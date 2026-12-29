# Changed — Bundle Modifications Report (Part 094 / 100)

- **Updated at**: `2026-12-30T01:02 JST`
- **Part**: `94 / 100` (**354** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 093](part-093.md) · [Part 095 →](part-095.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/main.css` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/preprod.bloxd.io/main.css` (1396 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a)

#### 986. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14252` → after: `L14055-L14067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14055-L14067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14055-L14067) · [Before (L14252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14252)

```diff
- .SeasonPassRewardTile .SeasonPassRewardTilePadlock {
+ .GiftMessagePanel .GiftMessageTabs {
+   font-size: 1.5rem
+ }
+ 
+ .GiftMessagePanel .GiftMessageList {
+   display: flex;
+   flex-direction: column;
+   gap: .4rem;
+   max-height: 26rem;
+   overflow-y: auto
+ }
+ 
+ .GiftMessagePanel .GiftMessageOption {
```

#### 987. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14254-L14256` → after: `L14069-L14073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14069-L14073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14069-L14073) · [Before (L14254-L14256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14254-L14256)

```diff
-   background-color: #ffb914;
-   border: 1px solid #101010;
-   color: #171d33;
+   background: #394980;
+   border: .2rem solid transparent;
+   box-sizing: border-box;
+   color: #fff;
+   cursor: pointer;
```

#### 988. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14258-L14265` → after: `L14075-L14080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14075-L14080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14075-L14080) · [Before (L14258-L14265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14258-L14265)

```diff
-   font-size: .7rem;
-   height: 1.4rem;
-   justify-content: center;
-   position: absolute;
-   right: -.5rem;
-   top: -.5rem;
-   width: 1.4rem;
-   z-index: 1
+   font-size: 1.5rem;
+   gap: .8rem;
+   justify-content: space-between;
+   min-height: 4rem;
+   padding: .4rem 1.2rem;
+   text-align: left
```

#### 989. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14268-L14273` → after: `L14083-L14088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14083-L14088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14083-L14088) · [Before (L14268-L14273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14268-L14273)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-small .SeasonPassRewardTilePadlock {
-   font-size: .55rem;
-   height: 1.1rem;
-   right: -.4rem;
-   top: -.4rem;
-   width: 1.1rem
+ @media(pointer:coarse) {
+   .GiftMessagePanel .GiftMessageOption {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
```

#### 990. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14276-L14278` → after: `L14091-L14092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14091-L14092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14091-L14092) · [Before (L14276-L14278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14276-L14278)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-small.SeasonPassRewardTile-needsHyper {
-   --boxEdgeColour: #ffce5b;
-   --boxEdgeWidth: 2px
+ .GiftMessagePanel .GiftMessageOption.GiftMessageOptionPicked {
+   border-color: #ffb914
```

#### 991. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14281-L14283` → after: `L14095-L14097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14095-L14097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14095-L14097) · [Before (L14281-L14283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14281-L14283)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-small.SeasonPassRewardTile-claimable {
-   outline: 3px solid #ffb914;
-   outline-offset: 1px
+ .SegmentedToggle {
+   display: flex;
+   flex-shrink: 0
```

#### 992. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14286-L14287` → after: `L14100-L14108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14100-L14108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14100-L14108) · [Before (L14286-L14287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14286-L14287)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-pressable {
-   cursor: pointer
+ .SegmentedToggle .SegmentedToggleOption {
+   background: none;
+   border: none;
+   color: #d2d2d2;
+   cursor: pointer;
+   font: inherit;
+   min-width: 5.5em;
+   padding: .4em 1em;
+   position: relative
```

#### 993. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14290-L14292` → after: `L14111-L14115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14111-L14115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14111-L14115) · [Before (L14290-L14292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14290-L14292)

```diff
- @media(hover:hover) {
-   .SeasonPassRewardTile.SeasonPassRewardTile-pressable:hover {
-     --boxBackground: #394980
+ @media(pointer:coarse) {
+   .SegmentedToggle .SegmentedToggleOption:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
```

#### 994. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14296-L14297` → after: `L14119-L14120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14119-L14120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14119-L14120) · [Before (L14296-L14297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14296-L14297)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-pressable.pad-focused {
-   --boxBackground: #394980
+ .SegmentedToggle .SegmentedToggleOption:before {
+   inset-inline: 0
```

#### 995. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14300-L14302` → after: `L14123-L14130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14123-L14130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14123-L14130) · [Before (L14300-L14302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14300-L14302)

```diff
- @media(hover:none) {
-   .SeasonPassRewardTile.SeasonPassRewardTile-pressable:active {
-     --boxBackground: #394980
+ .SegmentedToggle .SegmentedToggleOption:not(:first-child) {
+   border-left: 1px solid #101010
+ }
+ 
+ @media(hover:hover) {
+   .SegmentedToggle .SegmentedToggleOption:hover {
+     background-color: #394980;
+     color: #fff
```

#### 996. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14306-L14307` → after: `L14134-L14136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14134-L14136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14134-L14136) · [Before (L14306-L14307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14306-L14307)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-pressable:disabled {
-   cursor: default
+ .SegmentedToggle .SegmentedToggleOption.pad-focused {
+   background-color: #394980;
+   color: #fff
```

#### 997. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14310-L14311` → after: `L14139-L14143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14139-L14143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14139-L14143) · [Before (L14310-L14311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14310-L14311)

```diff
- .SeasonPassRewardIcon.SeasonPassRewardIcon-xpBoost {
-   color: #82b3f5
+ @media(hover:none) {
+   .SegmentedToggle .SegmentedToggleOption:active {
+     background-color: #394980;
+     color: #fff
+   }
```

#### 998. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14314-L14321` → after: `L14146-L14148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14146-L14148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14146-L14148) · [Before (L14314-L14321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14314-L14321)

```diff
- .SeasonPassRewardIcon .SeasonPassRewardIconMultiplier {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   font-size: .85em;
-   font-weight: 900;
-   line-height: 1;
-   white-space: nowrap
+ .SegmentedToggle .SegmentedToggleOption:focus-visible {
+   outline: 2px solid #ffb914;
+   outline-offset: -2px
```

#### 999. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14324-L14325` → after: `L14151-L14154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14151-L14154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14151-L14154) · [Before (L14324-L14325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14324-L14325)

```diff
- .SeasonPassRewardIcon .SeasonPassRewardIconMultiplier .SeasonPassRewardIconMultiplierXp {
-   font-size: .5em
+ .SegmentedToggle .SegmentedToggleOption.SegmentedToggleOptionSelected {
+   background-color: #2e80ee;
+   color: #fff;
+   cursor: default
```

#### 1000. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14328-L14329` → after: `L14157-L14160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14157-L14160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14157-L14160) · [Before (L14328-L14329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14328-L14329)

```diff
- .SeasonPassRewardIcon.SeasonPassRewardIcon-cosmetic {
-   color: #ffce5b
+ .SegmentedToggle .SegmentedToggleOption:disabled:not(.SegmentedToggleOptionSelected) {
+   background: none;
+   color: #adadad;
+   cursor: default
```

#### 1001. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14332-L14333` → after: `L14163-L14167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14163-L14167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14163-L14167) · [Before (L14332-L14333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14332-L14333)

```diff
- .SeasonPassRewardIcon.SeasonPassRewardIcon-gameCurrency {
-   color: #ffb914
+ .GiftWrapLook_classic {
+   --gift-paper: repeating-linear-gradient(45deg, #e63946 0 0.1em, #fff4f0 0.1em 0.2em);
+   --gift-ribbon: #ffd166;
+   --gift-ribbon-solid: #ffd166;
+   --gift-glow: #ffd84a
```

#### 1002. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14336-L14339` → after: `L14170-L14175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14170-L14175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14170-L14175) · [Before (L14336-L14339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14336-L14339)

```diff
- .SeasonPassRewardIcon .SeasonPassRewardIconEffect {
-   display: block;
-   overflow: hidden;
-   position: relative
+ .GiftWrapLook_blocks {
+   --gift-paper: radial-gradient(#6d4426 18%, transparent 20%) 0 0 /0.2em 0.2em, linear-gradient(#6abe30 0 24%, #8a5a33 24%);
+   --gift-lid-paper: radial-gradient(#4f9a20 20%, transparent 22%) 0 0 /0.18em 0.18em, #6abe30;
+   --gift-ribbon: #7ff3f0;
+   --gift-ribbon-solid: #7ff3f0;
+   --gift-glow: #b6f27a
```

#### 1003. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14342-L14343` → after: `L14178-L14182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14178-L14182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14178-L14182) · [Before (L14342-L14343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14342-L14343)

```diff
- .SeasonPassRewardIcon .SeasonPassRewardIconEffect .PackBackground {
-   font-size: .25em
+ .GiftWrapLook_sweater {
+   --gift-paper: repeating-linear-gradient(90deg, transparent 0 0.06em, rgba(0, 0, 0, .08) 0.06em 0.07em), linear-gradient(#c1121f 0 30%, #fff 30% 36%, #2d6a4f 36% 64%, #fff 64% 70%, #c1121f 70%);
+   --gift-ribbon: #f8f9fa;
+   --gift-ribbon-solid: #f8f9fa;
+   --gift-glow: #dff3ff
```

#### 1004. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14346-L14348` → after: `L14185-L14189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14185-L14189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14185-L14189) · [Before (L14346-L14348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14346-L14348)

```diff
- .SeasonPassRewardIcon .SeasonPassRewardIconCharacter {
-   display: block;
-   position: relative
+ .GiftWrapLook_festive {
+   --gift-paper: radial-gradient(circle, #2fa155 20%, transparent 22%) 0 0 /0.2em 0.2em, #1f7a3a;
+   --gift-ribbon: #e63946;
+   --gift-ribbon-solid: #e63946;
+   --gift-glow: #fff1b0
```

#### 1005. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14351` → after: `L14192-L14194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14192-L14194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14192-L14194) · [Before (L14351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14351)

```diff
- .SeasonPassRewardIcon .SeasonPassRewardIconCharacter img {
+ .GiftWrapSwatch {
+   background: var(--gift-paper);
+   display: block;
```

#### 1006. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14353-L14355` → after: `L14196-L14197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14196-L14197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14196-L14197) · [Before (L14353-L14355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14353-L14355)

```diff
-   inset: 0;
-   object-fit: contain;
-   position: absolute;
+   overflow: hidden;
+   position: relative;
```

#### 1007. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14359-L14362` → after: `L14201-L14205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14201-L14205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14201-L14205) · [Before (L14359-L14362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14359-L14362)

```diff
- .SeasonPassRewardTile .SeasonPassRewardTileConfetti {
-   font-size: 4rem;
-   inset: 0;
-   pointer-events: none;
+ .GiftWrapSwatch:after {
+   background: var(--gift-ribbon);
+   bottom: 0;
+   content: "";
+   left: 50%;
```

#### 1008. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14364-L14368` → after: `L14207-L14209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14207-L14209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14207-L14209) · [Before (L14364-L14368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14364-L14368)

```diff
-   z-index: 1
- }
- 
- .SeasonPassRewardTile.SeasonPassRewardTile-small .SeasonPassRewardTileConfetti {
-   font-size: 2.5rem
+   top: 0;
+   transform: translateX(-50%);
+   width: .16em
```

#### 1009. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14371-L14376` → after: `L14212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14212) · [Before (L14371-L14376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14371-L14376)

```diff
- .SeasonPassRewardTile .SeasonPassRewardTileClaimFlash {
-   animation: SeasonPassRewardTileClaimFlash .65s ease-out;
-   background-color: rgba(255, 206, 91, .35);
-   border: 3px solid #ffce5b;
-   border-radius: inherit;
-   box-shadow: 0 0 1rem .3rem rgba(255, 185, 20, .7);
+ .MiddleScreenPopupBackground .MiddleScreenPopup.AppStoreSubscribePopup {
```

#### 1010. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14378-L14382` → after: `L14214-L14217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14214-L14217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14214-L14217) · [Before (L14378-L14382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14378-L14382)

```diff
-   inset: 0;
-   opacity: 0;
-   pointer-events: none;
-   position: absolute;
-   z-index: 1
+   max-height: 100%;
+   overflow-x: hidden;
+   overflow-y: auto;
+   overflow: hidden auto
```

#### 1011. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14385-L14387` → after: `L14220-L14224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14220-L14224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14220-L14224) · [Before (L14385-L14387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14385-L14387)

```diff
- @media(prefers-reduced-motion:reduce) {
-   .SeasonPassRewardTile .SeasonPassRewardTileClaimFlash {
-     animation-name: SeasonPassRewardTileClaimFade
+ @media(orientation:portrait)and (max-width:600px) {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.AppStoreSubscribePopup {
+     box-sizing: border-box;
+     max-width: none;
+     width: calc(100vw - 2rem)
```

#### 1012. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14391-L14392` → after: `L14228-L14235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14228-L14235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14228-L14235) · [Before (L14391-L14392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14391-L14392)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-justClaimed .SeasonPassRewardIcon {
-   animation: SeasonPassRewardTilePop .6s ease-out
+ .AppStoreSubscribe {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   gap: 1.2rem;
+   max-width: 100%;
+   text-align: center;
+   width: 30rem
```

#### 1013. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14395-L14396` → after: `L14238-L14242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14238-L14242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14238-L14242) · [Before (L14395-L14396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14395-L14396)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-justClaimed .SeasonPassRewardTileStateMark {
-   animation: SeasonPassRewardTileMarkPop .45s ease-out .2s backwards
+ .AppStoreSubscribe .AppStoreSubscribeName {
+   align-items: center;
+   display: flex;
+   font-size: 1.8rem;
+   min-height: max(2.4rem, 44px)
```

#### 1014. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14399-L14404` → after: `L14245-L14248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14245-L14248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14245-L14248) · [Before (L14399-L14404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14399-L14404)

```diff
- @media(prefers-reduced-motion:reduce) {
- 
-   .SeasonPassRewardTile.SeasonPassRewardTile-justClaimed .SeasonPassRewardIcon,
-   .SeasonPassRewardTile.SeasonPassRewardTile-justClaimed .SeasonPassRewardTileStateMark {
-     animation: none
-   }
+ .AppStoreSubscribe .AppStoreSubscribeBuy {
+   font-size: 1.8rem;
+   min-height: 44px;
+   width: 100%
```

#### 1015. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14407-L14416` → after: `L14251-L14258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14251-L14258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14251-L14258) · [Before (L14407-L14416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14407-L14416)

```diff
- @keyframes SeasonPassRewardTileClaimFlash {
-   0% {
-     opacity: 1;
-     transform: scale(1)
-   }
- 
-   to {
-     opacity: 0;
-     transform: scale(1.5)
-   }
+ .AppStoreSubscribeTerms {
+   align-items: center;
+   color: #d2d2d2;
+   display: flex;
+   flex-direction: column;
+   font-size: 1.2rem;
+   gap: .2rem;
+   text-align: center
```

#### 1016. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14419-L14426` → after: `L14261-L14266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14261-L14266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14261-L14266) · [Before (L14419-L14426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14419-L14426)

```diff
- @keyframes SeasonPassRewardTileClaimFade {
-   0% {
-     opacity: 1
-   }
- 
-   to {
-     opacity: 0
-   }
+ .AppStoreSubscribeTerms .AppLegalDocument {
+   max-height: 40vh;
+   max-height: 40dvh;
+   overflow-wrap: break-word;
+   overflow-y: auto;
+   text-align: left
```

#### 1017. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14429-L14445` → after: `L14269-L14270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14269-L14270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14269-L14270) · [Before (L14429-L14445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14429-L14445)

```diff
- @keyframes SeasonPassRewardTilePop {
-   0% {
-     transform: scale(1)
-   }
- 
-   35% {
-     filter: brightness(1.7);
-     transform: scale(1.3)
-   }
- 
-   70% {
-     transform: scale(.95)
-   }
- 
-   to {
-     transform: scale(1)
- ... (1 more removed lines; see GitHub link above)
+ .AppStoreSubscribeTerms .AppLegalDocument table {
+   font-size: .8em
```

#### 1018. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14448-L14451` → after: `L14273-L14278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14273-L14278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14273-L14278) · [Before (L14448-L14451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14448-L14451)

```diff
- @keyframes SeasonPassRewardTileMarkPop {
-   0% {
-     transform: scale(0)
-   }
+ .AppStoreSubscribeLinks {
+   display: flex;
+   flex-wrap: wrap;
+   gap: 1.2rem;
+   justify-content: center
+ }
```

#### 1019. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14453-L14454` → after: `L14280-L14283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14280-L14283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14280-L14283) · [Before (L14453-L14454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14453-L14454)

```diff
-   60% {
-     transform: scale(1.4)
+ @media(pointer:coarse) {
+   .AppStoreSubscribeLinks {
+     row-gap: max(.4rem, 44px - 1.2em);
+     row-gap: max(.4rem, 44px - 1lh)
```

#### 1020. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14457-L14459` → after: `L14287-L14289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14287-L14289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14287-L14289) · [Before (L14457-L14459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14457-L14459)

```diff
-   to {
-     transform: scale(1)
-   }
+ .AppStoreSubscribeLinks a {
+   color: #82b3f5;
+   position: relative
```

#### 1021. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14462-L14473` → after: `L14292-L14297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14292-L14297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14292-L14297) · [Before (L14462-L14473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14462-L14473)

```diff
- .TextLinkButton.HyperRankOneOff {
-   align-items: center;
-   color: #adadad;
-   display: inline-flex;
-   flex-wrap: wrap;
-   font-size: max(1.15rem, 12px);
-   font-weight: 400;
-   gap: 0 .4rem;
-   justify-content: center;
-   max-width: 100%;
-   text-align: center;
-   text-decoration: none
+ @media(pointer:coarse) {
+   .AppStoreSubscribeLinks a:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) max(1.2rem/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
```

#### 1022. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14477-L14479` → after: `L14301-L14302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14301-L14302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14301-L14302) · [Before (L14477-L14479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14477-L14479)

```diff
-   .TextLinkButton.HyperRankOneOff:hover {
-     color: #d2d2d2;
-     text-decoration: underline
+   .AppStoreSubscribeLinks a:hover {
+     color: #f6f6f6
```

#### 1023. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14483-L14485` → after: `L14306-L14307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14306-L14307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14306-L14307) · [Before (L14483-L14485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14483-L14485)

```diff
- .TextLinkButton.HyperRankOneOff.pad-focused {
-   color: #d2d2d2;
-   text-decoration: underline
+ .AppStoreSubscribeLinks a.pad-focused {
+   color: #f6f6f6
```

#### 1024. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14489-L14491` → after: `L14311-L14312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14311-L14312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14311-L14312) · [Before (L14489-L14491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14489-L14491)

```diff
-   .TextLinkButton.HyperRankOneOff:active {
-     color: #d2d2d2;
-     text-decoration: underline
+   .AppStoreSubscribeLinks a:active {
+     color: #f6f6f6
```

#### 1025. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14495-L14497` → after: `L14316-L14319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14316-L14319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14316-L14319) · [Before (L14495-L14497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14495-L14497)

```diff
- .TextLinkButton.HyperRankOneOff:disabled {
-   color: #adadad;
-   text-decoration: none
+ .PremiumCurrencyPurchase.GemPackSubPopup {
+   align-items: stretch;
+   gap: 1.2rem;
+   width: 36rem
```

#### 1026. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14500` → after: `L14322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14322) · [Before (L14500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14500)

```diff
- .TextLinkButton.HyperRankOneOff .HyperRankOneOffPrice {
+ .PremiumCurrencyPurchase.GemPackSubPopup .GemPackSubHero {
```

#### 1027. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14502-L14504` → after: `L14324-L14326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14324-L14326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14324-L14326) · [Before (L14502-L14504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14502-L14504)

```diff
-   display: inline-flex;
-   gap: .4rem;
-   white-space: nowrap
+   display: flex;
+   flex-direction: column;
+   gap: .4rem
```

#### 1028. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14507-L14519` → after: `L14329-L14334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14329-L14334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14329-L14334) · [Before (L14507-L14519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14507-L14519)

```diff
- .NewButton.GemSalientB {
-   --boxEdgeWidth: 1px;
-   --boxRimWidth: 0px;
-   --boxStripDepth: 0px;
-   --boxLift: 0px;
-   --boxSink: 0px;
-   --buttonTextColour: #fff;
-   --buttonTextBorderColour: #303a59;
-   --gemSalientShadow: inset 0 0.21em 0 var(--gemSalientTop), inset 0 -0.21em 0 var(--gemSalientBottom), var(--gemSalientGlow, 0 0 transparent), 0.2rem 0.25rem 0 rgba(0, 0, 0, .32);
-   box-shadow: var(--gemSalientShadow);
-   font-family: -apple-system, BlinkMacSystemFont, Segoe UI, Verdana, Candara, Local Roboto, Oxygen, Local Ubuntu, Trebuchet MS, Cantarell, Fira Sans, Droid Sans, Helvetica Neue, sans-serif;
-   font-weight: 800;
-   transition: transform .2s
+ .PremiumCurrencyPurchase.GemPackSubPopup .GemPackSubPile {
+   align-items: center;
+   display: flex;
+   height: 11rem;
+   justify-content: center;
+   width: 100%
```

#### 1029. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14522-L14526` → after: `L14337-L14340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14337-L14340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14337-L14340) · [Before (L14522-L14526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14522-L14526)

```diff
- .NewButton.GemSalientB:not(.DisabledNewButton).DarkBlueButton {
-   --boxBackground: #3c4b68;
-   --gemSalientHover: #394980;
-   --gemSalientTop: #394980;
-   --gemSalientBottom: #22283b
+ .PremiumCurrencyPurchase.GemPackSubPopup .GemPackSubPile img {
+   max-height: 100%;
+   max-width: 100%;
+   object-fit: contain
```

#### 1030. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14529-L14538` → after: `L14343-L14347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14343-L14347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14343-L14347) · [Before (L14529-L14538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14529-L14538)

```diff
- .NewButton.GemSalientB:not(.DisabledNewButton).HyperButton {
-   --boxArt: linear-gradient(180deg, transparent 50%, rgba(70, 59, 217, .75));
-   --boxArtOrigin: padding-box;
-   --boxArtPosition: 0 0;
-   --boxArtSize: auto;
-   --boxArtRepeat: repeat;
-   --boxBackground: #2e80ee;
-   --gemSalientHover: #4f94f1;
-   --gemSalientTop: #3fd2f2;
-   --gemSalientBottom: #222a9f
+ .PremiumCurrencyPurchase.GemPackSubPopup .GemPackSubGems {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   gap: .5rem
```

#### 1031. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14541-L14545` → after: `L14350-L14359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14350-L14359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14350-L14359) · [Before (L14541-L14545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14541-L14545)

```diff
- .NewButton.GemSalientB:not(.DisabledNewButton).GoldButton {
-   --boxBackground: #ffb914;
-   --gemSalientHover: #fcd373;
-   --gemSalientTop: #fcd373;
-   --gemSalientBottom: #b6830e
+ .PremiumCurrencyPurchase.GemPackSubPopup .GemPackSubAmount {
+   align-items: center;
+   color: #fff;
+   display: flex;
+   font-size: 2.8rem;
+   font-weight: 900;
+   gap: .6rem;
+   line-height: 1.1;
+   text-align: center;
+   text-shadow: -1px -1px 0 #171d33, -1px 0 0 #171d33, -1px 1px 0 #171d33, 0 -1px 0 #171d33, 0 0 0 #171d33, 0 1px 0 #171d33, 1px -1px 0 #171d33, 1px 0 0 #171d33, 1px 1px 0 #171d33
```

#### 1032. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14548-L14550` → after: `L14362-L14364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14362-L14364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14362-L14364) · [Before (L14548-L14550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14548-L14550)

```diff
- .NewButton.GemSalientB.DisabledNewButton {
-   --gemSalientTop: #cfcfcf;
-   --gemSalientBottom: #838383
+ .PremiumCurrencyPurchase.GemPackSubPopup .GemPackSubAmount .svg-inline--fa,
+ .PremiumCurrencyPurchase.GemPackSubPopup .GemPackSubAmount.svg-inline--fa {
+   paint-order: stroke fill
```

#### 1033. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14553-L14557` → after: `L14367-L14372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14367-L14372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14367-L14372) · [Before (L14553-L14557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14553-L14557)

```diff
- @media(hover:hover) {
-   .NewButton.GemSalientB:not(.DisabledNewButton, .LoadingNewButton):hover {
-     --boxBackground: var(--gemSalientHover);
-     transform: scale(1.05)
-   }
+ .PremiumCurrencyPurchase.GemPackSubPopup .GemPackSubAmount .svg-inline--fa path:only-of-type,
+ .PremiumCurrencyPurchase.GemPackSubPopup .GemPackSubAmount.svg-inline--fa path:only-of-type {
+   stroke: #171d33;
+   vector-effect: non-scaling-stroke;
+   stroke-width: 2px;
+   stroke-linejoin: round
```

#### 1034. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14560-L14562` → after: `L14375-L14378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14375-L14378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14375-L14378) · [Before (L14560-L14562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14560-L14562)

```diff
- .NewButton.GemSalientB:not(.DisabledNewButton, .LoadingNewButton).pad-focused {
-   --boxBackground: var(--gemSalientHover);
-   transform: scale(1.05)
+ .PremiumCurrencyPurchase.GemPackSubPopup .GemPackSubAmount .PremiumCurrencyIcon {
+   flex-shrink: 0;
+   height: 2.8rem;
+   width: 2.8rem
```

#### 1035. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14565-L14569` → after: `L14381-L14382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14381-L14382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14381-L14382) · [Before (L14565-L14569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14565-L14569)

```diff
- @media(hover:none) {
-   .NewButton.GemSalientB:not(.DisabledNewButton, .LoadingNewButton):active {
-     --boxBackground: var(--gemSalientHover);
-     transform: scale(1.05)
-   }
+ .PremiumCurrencyPurchase.GemPackSubPopup .GemPackSubHeldBonus {
+   color: #1dd06d
```

#### 1036. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14572-L14574` → after: `L14385-L14392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14385-L14392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14385-L14392) · [Before (L14572-L14574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14572-L14574)

```diff
- .NewButton.GemSalientB:not(.DisabledNewButton, .LoadingNewButton):active {
-   filter: brightness(.92);
-   transform: translateY(1px)
+ .PremiumCurrencyPurchase.GemPackSubPopup .GemPackSubBonus {
+   background-color: #1dd06d;
+   color: #171d33;
+   font-size: .8rem;
+   font-size: 1.6rem;
+   font-weight: 800;
+   padding: .1rem .6rem;
+   text-shadow: none
```

#### 1037. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14577-L14580` → after: `L14395-L14397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14395-L14397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14395-L14397) · [Before (L14577-L14580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14577-L14580)

```diff
- .NewButton.GemSalientB:not(.DisabledNewButton, .LoadingNewButton)[data-pressing] {
-   filter: brightness(.92);
-   transform: translateY(1px);
-   transition: none
+ .PremiumCurrencyPurchase.GemPackSubPopup .GemPackSubBuyOnce {
+   font-size: 1.6rem;
+   min-height: max(4rem, 44px)
```

#### 1038. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14583-L14584` → after: `L14400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14400) · [Before (L14583-L14584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14583-L14584)

```diff
- .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits {
-   align-items: stretch;
+ .PremiumCurrencyPurchase.GemPackSubPopup .GemPackSubPanel {
```

#### 1039. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14587-L14588` → after: `L14403-L14404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14403-L14404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14403-L14404) · [Before (L14587-L14588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14587-L14588)

```diff
-   gap: .5rem;
-   grid-column: 1/-1
+   gap: .8rem;
+   padding: 1rem
```

#### 1040. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14591` → after: `L14407-L14408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14407-L14408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14407-L14408) · [Before (L14591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14591)

```diff
- .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitsTitle {
+ .PremiumCurrencyPurchase.GemPackSubPopup .GemPackSubTitle {
+   color: #fff;
```

#### 1041. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14593-L14600` → after: `L14410-L14411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14410-L14411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14410-L14411) · [Before (L14593-L14600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14593-L14600)

```diff
-   font-weight: 900
- }
- 
- .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroups {
-   grid-gap: .6rem 1.2rem;
-   display: grid;
-   gap: .6rem 1.2rem;
-   grid-template-columns: repeat(2, minmax(0, 1fr))
+   font-weight: 800;
+   text-align: center
```

#### 1042. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14603` → after: `L14414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14414) · [Before (L14603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14603)

```diff
- .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroup {
+ .PremiumCurrencyPurchase.GemPackSubPopup .GemPackSubPeriods {
```

#### 1043. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14605-L14617` → after: `L14416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14416) · [Before (L14605-L14617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14605-L14617)

```diff
-   flex-direction: column;
-   gap: .2rem;
-   min-width: 0
- }
- 
- .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroup ul {
-   grid-gap: .4rem 1.2rem;
-   display: grid;
-   gap: .4rem 1.2rem;
-   grid-template-columns: minmax(0, 1fr);
-   list-style: none;
-   margin: 0;
-   padding: 0
+   gap: .8rem
```

#### 1044. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14620-L14623` → after: `L14419-L14422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14419-L14422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14419-L14422) · [Before (L14620-L14623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14620-L14623)

```diff
- .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroup.HyperRankGameBenefitGroupWide {
-   border-top: .1rem solid hsla(0, 0%, 96%, .1);
-   grid-column: 1/-1;
-   padding-top: .4rem
+ @media(orientation:portrait)and (max-width:600px) {
+   .PremiumCurrencyPurchase.GemPackSubPopup .GemPackSubPeriods {
+     flex-direction: column
+   }
```

#### 1045. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14626-L14627` → after: `L14425-L14430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14425-L14430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14425-L14430) · [Before (L14626-L14627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14626-L14627)

```diff
- .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroup.HyperRankGameBenefitGroupWide ul {
-   grid-template-columns: repeat(2, minmax(0, 1fr))
+ .PremiumCurrencyPurchase.GemPackSubPopup .GemPackSubPeriod {
+   flex: 1 1;
+   font-size: 1.3rem;
+   min-height: max(4rem, 44px);
+   min-width: 0;
+   text-align: center
```

#### 1046. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14630-L14634` → after: `L14433-L14436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14433-L14436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14433-L14436) · [Before (L14630-L14634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14630-L14634)

```diff
- .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroupTitle {
-   font-size: 1.15rem;
-   font-weight: 900;
-   margin: 0;
-   padding: 0 .3rem
+ .PremiumCurrencyPurchase.GemPackSubPopup .GemPackSubBuyOnce .ButtonBody,
+ .PremiumCurrencyPurchase.GemPackSubPopup .GemPackSubPeriod .ButtonBody {
+   overflow-wrap: anywhere;
+   white-space: normal
```

#### 1047. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14637-L14641` → after: `L14439-L14443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14439-L14443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14439-L14443) · [Before (L14637-L14641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14637-L14641)

```diff
- .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroupTitle small {
-   color: #d2d2d2;
-   font-size: 1rem;
-   font-weight: 800;
-   margin-left: .5em
+ .PremiumCurrencyPurchase.GemPackSubPopup .GemPackSubTerms {
+   color: #adadad;
+   font-size: max(1rem, 10px);
+   font-weight: 600;
+   text-align: center
```

#### 1048. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14644-L14645` → after: `L14446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14446) · [Before (L14644-L14645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14644-L14645)

```diff
- .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefit {
-   grid-gap: .6rem;
+ .PremiumCurrencyPurchase.GemPackSubPopup .GemPackSubSubscribed {
```

#### 1049. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14647-L14650` → after: `L14448-L14453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14448-L14453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14448-L14453) · [Before (L14647-L14650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14647-L14650)

```diff
-   display: grid;
-   gap: .6rem;
-   grid-template-columns: auto minmax(0, 1fr) auto auto auto;
-   padding: .3rem .5rem .3rem .3rem
+   color: #fff;
+   flex-direction: row;
+   flex-wrap: wrap;
+   font-size: 1.3rem;
+   gap: .4rem 1rem;
+   justify-content: center
```

#### 1050. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14653-L14657` → after: `L14456-L14460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14456-L14460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14456-L14460) · [Before (L14653-L14657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14653-L14657)

```diff
- .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankPerkIcon {
-   font-size: 1.15rem;
-   height: 2.4rem;
-   width: 2.4rem
- }
+ @media(orientation:landscape)and (max-height:500px) {
+   .PremiumCurrencyPurchase.GemPackSubPopup {
+     gap: .8rem;
+     width: 44rem
+   }
```

#### 1051. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14659-L14661` → after: `L14462-L14466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14462-L14466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14462-L14466) · [Before (L14659-L14661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14659-L14661)

```diff
- .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitText {
-   min-width: 0
- }
+   .PremiumCurrencyPurchase.GemPackSubPopup .GemPackSubHero {
+     flex-direction: row;
+     gap: 1rem;
+     justify-content: center
+   }
```

#### 1052. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14663-L14669` → after: `L14468-L14471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14468-L14471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14468-L14471) · [Before (L14663-L14669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14663-L14669)

```diff
- .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitText b,
- .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitText small {
-   display: block;
-   overflow: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
- }
+   .PremiumCurrencyPurchase.GemPackSubPopup .GemPackSubPile {
+     height: 6rem;
+     width: 7rem
+   }
```

#### 1053. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14671-L14674` → after: `L14473-L14475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14473-L14475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14473-L14475) · [Before (L14671-L14674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14671-L14674)

```diff
- .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitText b {
-   font-size: 1.3rem;
-   font-weight: 900
- }
+   .PremiumCurrencyPurchase.GemPackSubPopup .GemPackSubAmount {
+     font-size: 2.2rem
+   }
```

#### 1054. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14676-L14681` → after: `L14477-L14480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14477-L14480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14477-L14480) · [Before (L14676-L14681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14676-L14681)

```diff
- .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitText small {
-   color: #d2d2d2;
-   font-size: 1.05rem;
-   font-weight: 800;
-   white-space: normal
- }
+   .PremiumCurrencyPurchase.GemPackSubPopup .GemPackSubAmount .PremiumCurrencyIcon {
+     height: 2.2rem;
+     width: 2.2rem
+   }
```

#### 1055. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14683-L14689` → after: `L14482-L14485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14482-L14485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14482-L14485) · [Before (L14683-L14689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14683-L14689)

```diff
- .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitFree {
-   color: #d2d2d2;
-   font-size: 1.2rem;
-   font-weight: 800;
-   text-align: right;
-   white-space: nowrap;
-   width: 2.2em
+   .PremiumCurrencyPurchase.GemPackSubPopup .GemPackSubPanel {
+     gap: .5rem;
+     padding: .6rem .8rem
+   }
```

#### 1056. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14692-L14694` → after: `L14488-L14490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14488-L14490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14488-L14490) · [Before (L14692-L14694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14692-L14694)

```diff
- .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitArrow {
-   color: #d2d2d2;
-   font-size: .9rem
+ .SubscriptionManage.GemPackSubscriptionManage {
+   align-self: stretch;
+   gap: .8rem
```

#### 1057. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14697-L14698` → after: `L14493-L14494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14493-L14494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14493-L14494) · [Before (L14697-L14698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14697-L14698)

```diff
- .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitHyper {
-   color: #3fd2f2;
+ .GemPackSubscriptionManage .GemPackSubscriptionManageTitle:not(.AccountSettingsLabel) {
+   color: #fff;
```

#### 1058. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14700-L14715` → after: `L14496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14496) · [Before (L14700-L14715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14700-L14715)

```diff
-   font-weight: 900;
-   text-align: right;
-   white-space: nowrap;
-   width: 2.4em
- }
- 
- .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitFocused {
-   animation: HyperRankGameBenefitPulse .9s ease-in-out 2;
-   background-color: rgba(255, 185, 20, .15);
-   box-shadow: inset 0 0 0 .15rem #ffb914
- }
- 
- @media(prefers-reduced-motion:reduce) {
-   .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitFocused {
-     animation: none
-   }
+   font-weight: 800
```

#### 1059. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14718-L14721` → after: `L14499-L14503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14499-L14503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14499-L14503) · [Before (L14718-L14721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14718-L14721)

```diff
- @keyframes HyperRankGameBenefitPulse {
-   50% {
-     background-color: transparent
-   }
+ .GemPackSubscriptionManage .GemPackSubscriptionManageRow {
+   align-items: flex-start;
+   display: flex;
+   flex-direction: column;
+   gap: .4rem
```

#### 1060. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14724-L14726` → after: `L14506-L14507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14506-L14507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14506-L14507) · [Before (L14724-L14726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14724-L14726)

```diff
- .StorePortrait .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroup.HyperRankGameBenefitGroupWide ul,
- .StorePortrait .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroups {
-   grid-template-columns: minmax(0, 1fr)
+ .GemPackSubscriptionManage .GemPackSubscriptionManagePack {
+   color: #fff
```

#### 1061. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14729-L14731` → after: `L14510-L14516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14510-L14516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14510-L14516) · [Before (L14729-L14731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14729-L14731)

```diff
- .StorePortrait .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroup+.HyperRankGameBenefitGroup {
-   border-top: .1rem solid hsla(0, 0%, 96%, .1);
-   padding-top: .4rem
+ .SubscriptionManage {
+   align-items: flex-start;
+   display: flex;
+   flex-direction: column;
+   font-size: max(1.4rem, 13px);
+   gap: .6rem;
+   text-align: left
```

#### 1062. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14734-L14737` → after: `L14519-L14520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14519-L14520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14519-L14520) · [Before (L14734-L14737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14734-L14737)

```diff
- .StorePortrait .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankPerkIcon {
-   font-size: 1.1rem;
-   height: 2.2rem;
-   width: 2.2rem
+ .SubscriptionManage .SubscriptionManageStatus {
+   color: #fff
```

#### 1063. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14740-L14742` → after: `L14523-L14525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14523-L14525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14523-L14525) · [Before (L14740-L14742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14740-L14742)

```diff
- .StoreRecipientStrip .StoreRecipientMeMenu {
-   flex-shrink: 0;
-   height: 100%
+ .SubscriptionManage .SubscriptionManageNote {
+   color: #d2d2d2;
+   font-size: max(1.1rem, 12px)
```

#### 1064. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14745-L14746` → after: `L14528-L14529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14528-L14529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14528-L14529) · [Before (L14745-L14746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14745-L14746)

```diff
- .StoreRecipientStrip .StoreRecipientMeMenu .StoreRecipientMeCaret {
-   font-size: .7em
+ .SubscriptionManage .SubscriptionManageWarning {
+   color: #ffd572
```

#### 1065. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14749-L14756` → after: `L14532-L14536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14532-L14536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14532-L14536) · [Before (L14749-L14756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14749-L14756)

```diff
- .StoreRecipientStrip .StoreRecipientMeMenu .StoreRecipientMeMenuList {
-   font-size: 1.4rem;
-   left: 0;
-   margin: 0;
-   max-height: none;
-   min-width: 100%;
-   top: calc(100% + max(.6rem, 8px));
-   width: max-content
+ .SubscriptionManage .SubscriptionManageActions {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .6rem
```

#### 1066. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14759` → after: `L14539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14539) · [Before (L14759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14759)

```diff
- .StoreRecipientStrip .StoreRecipientMeMenu .StoreRecipientMeMenuList .Dropdown-option {
+ .SubscriptionManage .SubscriptionManageActions .SubscriptionManageCancel {
```

#### 1067. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14762-L14764` → after: `L14542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14542) · [Before (L14762-L14764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14762-L14764)

```diff
-   gap: .6rem;
-   min-height: 3.4rem;
-   padding: .4rem 1.4rem
+   font-size: max(1.1rem, 12px)
```

#### 1068. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14768` → after: `L14546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14546) · [Before (L14768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14768)

```diff
-   .StoreRecipientStrip .StoreRecipientMeMenu .StoreRecipientMeMenuList .Dropdown-option {
+   .SubscriptionManage .SubscriptionManageActions .SubscriptionManageCancel {
```

#### 1069. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14775-L14777` → after: `L14553-L14555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14553-L14555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14553-L14555) · [Before (L14775-L14777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14775-L14777)

```diff
- .StorePortrait .StoreRecipientStrip .StoreRecipientMeMenu {
-   grid-column: 1;
-   grid-row: 2
+ .SubscriptionManage .SubscriptionManageError,
+ .SubscriptionManage.SubscriptionManageError {
+   color: #f39898
```

#### 1070. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14780-L14783` → after: `L14558-L14566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14558-L14566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14558-L14566) · [Before (L14780-L14783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14780-L14783)

```diff
- .StorePortrait .StoreRecipientStrip .StoreRecipientMeMenu .StoreRecipientMe {
-   min-width: 7rem;
-   padding: 0 1rem;
-   width: auto
+ .HyperRankTilePerks {
+   grid-gap: .35rem 1.6rem;
+   display: grid;
+   font-weight: 800;
+   gap: .35rem 1.6rem;
+   grid-template-columns: repeat(2, max-content);
+   list-style: none;
+   margin: 0 0 auto;
+   padding: 0
```

#### 1071. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14786-L14791` → after: `L14569-L14573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14569-L14573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14569-L14573) · [Before (L14786-L14791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14786-L14791)

```diff
- @media(pointer:coarse) {
-   .StorePortrait .StoreRecipientStrip .StoreRecipientMeMenu .StoreRecipientMe {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .HyperRankTilePerks li {
+   align-items: center;
+   display: flex;
+   gap: .5rem;
+   white-space: nowrap
```

#### 1072. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14794-L14804` → after: `L14576-L14585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14576-L14585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14576-L14585) · [Before (L14794-L14804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14794-L14804)

```diff
- .Dropdown-control {
-   background-color: #fff;
-   border: 1px solid #ccc;
-   border-radius: 2px;
-   box-sizing: border-box;
-   color: #333;
-   cursor: default;
-   outline: none;
-   padding: 8px 52px 8px 10px;
-   position: relative;
-   transition: all .2s ease
+ .HyperRankTilePerks .HyperRankPerkIcon {
+   align-items: center;
+   box-shadow: inset 0 0 0 .12em #2973d6;
+   color: #82b3f5;
+   display: inline-flex;
+   flex: none;
+   font-size: .85em;
+   height: 1.4em;
+   justify-content: center;
+   width: 1.4em
```

#### 1073. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14807-L14808` → after: `L14588-L14592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14588-L14592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14588-L14592) · [Before (L14807-L14808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14807-L14808)

```diff
- .Dropdown-control:hover {
-   box-shadow: 0 1px 0 rgba(0, 0, 0, .06)
+ .HyperRankPerkTiles {
+   grid-gap: .7rem;
+   display: grid;
+   gap: .7rem;
+   grid-template-columns: repeat(2, minmax(0, 1fr))
```

#### 1074. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14811-L14822` → after: `L14595-L14600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14595-L14600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14595-L14600) · [Before (L14811-L14822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14811-L14822)

```diff
- .Dropdown-arrow {
-   border-color: #999 transparent transparent;
-   border-style: solid;
-   border-width: 5px 5px 0;
-   content: " ";
-   display: block;
-   height: 0;
-   margin-top: -ceil(2.5);
-   position: absolute;
-   right: 10px;
-   top: 14px;
-   width: 0
+ .HyperRankPerkTiles .HyperRankPerkTile {
+   align-items: center;
+   display: flex;
+   gap: .8rem;
+   min-width: 0;
+   padding: .7rem
```

#### 1075. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14825-L14827` → after: `L14603-L14612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14603-L14612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14603-L14612) · [Before (L14825-L14827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14825-L14827)

```diff
- .is-open .Dropdown-arrow {
-   border-color: transparent transparent #999;
-   border-width: 0 5px 5px
+ .HyperRankPerkTiles .HyperRankPerkIcon {
+   align-items: center;
+   box-shadow: inset 0 0 0 .12em #2973d6;
+   color: #82b3f5;
+   display: inline-flex;
+   flex: none;
+   font-size: 1.4rem;
+   height: 2.8rem;
+   justify-content: center;
+   width: 2.8rem
```

#### 1076. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14830-L14842` → after: `L14615-L14616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14615-L14616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14615-L14616) · [Before (L14830-L14842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14830-L14842)

```diff
- .Dropdown-menu {
-   -webkit-overflow-scrolling: touch;
-   background-color: #fff;
-   border: 1px solid #ccc;
-   box-shadow: 0 1px 0 rgba(0, 0, 0, .06);
-   box-sizing: border-box;
-   margin-top: -1px;
-   max-height: 200px;
-   overflow-y: auto;
-   position: absolute;
-   top: 100%;
-   width: 100%;
-   z-index: 1000
+ .HyperRankPerkTiles .HyperRankPerkText {
+   min-width: 0
```

#### 1077. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14845-L14849` → after: `L14619-L14622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14619-L14622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14619-L14622) · [Before (L14845-L14849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14845-L14849)

```diff
- .Dropdown-menu .Dropdown-group>.Dropdown-title {
-   color: #333;
-   font-weight: 700;
-   padding: 8px 10px;
-   text-transform: capitalize
+ .HyperRankPerkTiles .HyperRankPerkText b {
+   display: block;
+   font-size: 1.5rem;
+   font-weight: 900
```

#### 1078. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14852-L14855` → after: `L14625-L14626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14625-L14626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14625-L14626) · [Before (L14852-L14855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14852-L14855)

```diff
- .Dropdown-option {
-   box-sizing: border-box;
-   color: rgba(51, 51, 51, .8);
-   cursor: pointer;
+ .HyperRankPerkTiles .HyperRankPerkText small {
+   color: #d2d2d2;
```

#### 1079. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14857` → after: `L14628-L14629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14628-L14629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14628-L14629) · [Before (L14857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14857)

```diff
-   padding: 8px 10px
+   font-size: 1.2rem;
+   font-weight: 800
```

#### 1080. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14860-L14862` → after: `L14632-L14644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14632-L14644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14632-L14644) · [Before (L14860-L14862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14860-L14862)

```diff
- .Dropdown-option:last-child {
-   border-bottom-left-radius: 2px;
-   border-bottom-right-radius: 2px
+ .HyperRankPerkTiles .HyperRankBattlePassPerk {
+   grid-gap: .7rem .8rem;
+   --boxArt: radial-gradient(circle at 78% 42%, #2e80ee, transparent 50%), linear-gradient(135deg, #171d33, #312998 58%, #2973d6);
+   --boxArtOrigin: padding-box, padding-box;
+   --boxArtPosition: 0 0, 0 0;
+   --boxArtSize: auto, auto;
+   --boxArtRepeat: repeat, repeat;
+   align-items: center;
+   display: grid;
+   gap: .7rem .8rem;
+   grid-column: 1/-1;
+   grid-template-areas: "icon text" "rewards rewards" "facts facts";
+   grid-template-columns: auto minmax(0, 1fr)
```

#### 1081. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14865-L14868` → after: `L14647-L14648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14647-L14648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14647-L14648) · [Before (L14865-L14868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14865-L14868)

```diff
- .Dropdown-option.is-selected,
- .Dropdown-option:hover {
-   background-color: #f2f9fc;
-   color: #333
+ .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankPerkIcon {
+   grid-area: icon
```

#### 1082. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14871-L14876` → after: `L14651-L14652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14651-L14652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14651-L14652) · [Before (L14871-L14876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14871-L14876)

```diff
- .Dropdown-noresults {
-   box-sizing: border-box;
-   color: #ccc;
-   cursor: default;
-   display: block;
-   padding: 8px 10px
+ .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankPerkText {
+   grid-area: text
```

#### 1083. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14879-L14884` → after: `L14655-L14660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14655-L14660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14655-L14660) · [Before (L14879-L14884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14879-L14884)

```diff
- .BloxdDropdownControl {
-   background-color: #3c4b68;
-   border-radius: 0;
-   color: #fff;
-   font-size: 1em;
-   padding-right: 6em
+ .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassFeatured {
+   grid-gap: .6rem;
+   display: grid;
+   gap: .6rem;
+   grid-area: rewards;
+   grid-template-columns: repeat(var(--rewardColumns), minmax(0, 1fr))
```

#### 1084. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14887-L14890` → after: `L14663-L14664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14663-L14664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14663-L14664) · [Before (L14887-L14890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14887-L14890)

```diff
- .BloxdDropdownControl.Dropdown-disabled {
-   color: #949494;
-   cursor: not-allowed;
-   opacity: .6
+ .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassFeatured .SeasonPassRewardTile {
+   height: 8rem
```

#### 1085. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14893-L14896` → after: `L14667-L14668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14667-L14668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14667-L14668) · [Before (L14893-L14896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14893-L14896)

```diff
- .BloxdDropdownArrow {
-   border-color: #f6f6f6 transparent transparent;
-   top: 50%;
-   transform: translateY(-50%)
+ .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassFeatured .SeasonPassRewardTile .SeasonPassRewardIcon {
+   font-size: 2.5rem
```

#### 1086. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14899-L14900` → after: `L14671-L14672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14671-L14672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14671-L14672) · [Before (L14899-L14900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14899-L14900)

```diff
- .is-open .BloxdDropdownArrow {
-   border-color: transparent transparent #f6f6f6
+ .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassFeatured .SeasonPassRewardTile .SeasonPassRewardTileName {
+   height: 2.3rem
```

#### 1087. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14903-L14905` → after: `L14675-L14687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14675-L14687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14675-L14687) · [Before (L14903-L14905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14903-L14905)

```diff
- .Dropdown-root {
-   position: relative;
-   white-space: nowrap
+ .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassMore {
+   --tileFrame: inset 0 0.4rem 0 hsla(0, 0%, 96%, .1);
+   --boxArt: linear-gradient(165deg, #6b62e1, #312998 55%, #171d33);
+   --boxEdgeColour: #ffb914;
+   align-items: center;
+   box-shadow: var(--tileFrame), inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour);
+   box-sizing: border-box;
+   color: #ffce5b;
+   display: flex;
+   font-size: 2.2rem;
+   font-weight: 900;
+   height: 8rem;
+   justify-content: center
```

#### 1088. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14908-L14933` → after: `L14690-L14699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14690-L14699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14690-L14699) · [Before (L14908-L14933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14908-L14933)

```diff
- .Dropdown-control {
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
- ... (10 more removed lines; see GitHub link above)
+ .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassFacts {
+   display: flex;
+   flex-wrap: wrap;
+   font-size: 1.2rem;
+   font-weight: 800;
+   gap: .3rem 1.6rem;
+   grid-area: facts;
+   list-style: none;
+   margin: 0;
+   padding: 0
```

#### 1089. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14936-L14938` → after: `L14702-L14705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14702-L14705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14702-L14705) · [Before (L14936-L14938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14936-L14938)

```diff
- .Dropdown-control,
- .Dropdown-control:hover {
-   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour)
+ .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassFacts li {
+   align-items: center;
+   display: flex;
+   gap: .5rem
```

#### 1090. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14941-L14942` → after: `L14708-L14710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14708-L14710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14708-L14710) · [Before (L14941-L14942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14941-L14942)

```diff
- .Dropdown-menu {
-   margin-top: .1rem
+ .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassFacts li svg {
+   color: #3fd2f2;
+   flex: none
```

#### 1091. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14945-L14950` → after: `L14713-L14714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14713-L14714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14713-L14714) · [Before (L14945-L14950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14945-L14950)

```diff
- .BloxdDropdownMenu {
-   background-color: #3c4b68;
-   border-color: #101010;
-   color: #fff;
-   font-size: 1em;
-   max-height: 20rem
+ .StorePortrait .HyperRankPerkTiles {
+   gap: .5rem
```

#### 1092. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14953-L14956` → after: `L14717-L14719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14717-L14719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14717-L14719) · [Before (L14953-L14956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14953-L14956)

```diff
- .Dropdown-option {
-   overflow-x: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
+ .StorePortrait .HyperRankPerkTiles .HyperRankPerkTile {
+   gap: .5rem;
+   padding: .5rem
```

#### 1093. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14959-L14961` → after: `L14722-L14725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14722-L14725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14722-L14725) · [Before (L14959-L14961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14959-L14961)

```diff
- .Dropdown-option,
- .Dropdown-option:hover {
-   color: #fff
+ .StorePortrait .HyperRankPerkTiles .HyperRankPerkIcon {
+   font-size: 1.1rem;
+   height: 2.2rem;
+   width: 2.2rem
```

#### 1094. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14964-L14965` → after: `L14728-L14729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14728-L14729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14728-L14729) · [Before (L14964-L14965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14964-L14965)

```diff
- .Dropdown-option:hover {
-   background-color: transparent
+ .StorePortrait .HyperRankPerkTiles .HyperRankPerkText b {
+   font-size: 1.25rem
```

#### 1095. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14968-L14971` → after: `L14732-L14733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14732-L14733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14732-L14733) · [Before (L14968-L14971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14968-L14971)

```diff
- @media(hover:hover) {
-   .Dropdown-option:hover {
-     background-color: rgba(57, 73, 128, .6)
-   }
+ .StorePortrait .HyperRankPerkTiles .HyperRankPerkTile:not(.HyperRankBattlePassPerk) .HyperRankPerkText small {
+   display: none
```

#### 1096. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14974-L14975` → after: `L14736-L14737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14736-L14737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14736-L14737) · [Before (L14974-L14975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14974-L14975)

```diff
- .Dropdown-option.pad-focused {
-   background-color: rgba(57, 73, 128, .6)
+ .StorePortrait .HyperRankPerkTiles .HyperRankBattlePassPerk {
+   gap: .5rem
```

#### 1097. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14978-L14981` → after: `L14740-L14741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14740-L14741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14740-L14741) · [Before (L14978-L14981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14978-L14981)

```diff
- @media(hover:none) {
-   .Dropdown-option:active {
-     background-color: rgba(57, 73, 128, .6)
-   }
+ .StorePortrait .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassFeatured {
+   gap: .4rem
```

#### 1098. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14984-L14986` → after: `L14744-L14745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14744-L14745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14744-L14745) · [Before (L14984-L14986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14984-L14986)

```diff
- .Dropdown-option.is-selected {
-   background-color: #394980;
-   color: #82b3f5
+ .StorePortrait .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassFeatured .SeasonPassRewardTile {
+   height: 6rem
```

#### 1099. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14989-L14990` → after: `L14748-L14749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14748-L14749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14748-L14749) · [Before (L14989-L14990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14989-L14990)

```diff
- .Dropdown-placeholder {
-   width: 5rem
+ .StorePortrait .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassFeatured .SeasonPassRewardTile .SeasonPassRewardIcon {
+   padding: .25rem
```

#### 1100. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14993-L14994` → after: `L14752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14752) · [Before (L14993-L14994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14993-L14994)

```diff
- .BloxdDropdownControl.BloxdDropdownCompact {
-   color: #d2d2d2;
+ .StorePortrait .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassFeatured .SeasonPassRewardTile .SeasonPassRewardTileName {
```

#### 1101. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14996-L14997` → after: `L14754-L14755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14754-L14755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14754-L14755) · [Before (L14996-L14997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L14996-L14997)

```diff
-   overflow: visible;
-   padding: .15rem 1.5rem .15rem .5rem
+   height: 2rem;
+   padding: 0 .2rem .2rem
```

#### 1102. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15000-L15005` → after: `L14758-L14760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14758-L14760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14758-L14760) · [Before (L15000-L15005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15000-L15005)

```diff
- @media(pointer:coarse) {
-   .BloxdDropdownControl.BloxdDropdownCompact:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) max(.5rem/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+ .StorePortrait .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassMore {
+   font-size: 1.6rem;
+   height: 6rem
```

#### 1103. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15008-L15009` → after: `L14763-L14764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14763-L14764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14763-L14764) · [Before (L15008-L15009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15008-L15009)

```diff
- .BloxdDropdownControl.BloxdDropdownCompact .Dropdown-placeholder {
-   width: auto
+ .HyperRankTilePerks.HyperRankTilePerksSummary {
+   grid-template-columns: max-content
```

#### 1104. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15012-L15013` → after: `L14767-L14770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14767-L14770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14767-L14770) · [Before (L15012-L15013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15012-L15013)

```diff
- .BloxdDropdownControl.BloxdDropdownCompact .Dropdown-arrow {
-   right: .5rem
+ .HyperRankTilePerks.HyperRankTilePerksSummary .HyperRankSeeAllBenefits span {
+   border: .15rem solid #3fd2f2;
+   color: #3fd2f2;
+   padding: .1rem .6rem
```

#### 1105. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15016-L15020` → after: `L14773-L14782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14773-L14782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14773-L14782) · [Before (L15016-L15020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15016-L15020)

```diff
- .BloxdDropdownControl.BloxdDropdownPlain {
-   background-image: none;
-   border-radius: 0;
-   overflow: visible;
-   text-shadow: none
+ .SeasonPassRewardTile {
+   align-items: center;
+   box-sizing: border-box;
+   color: #fff;
+   display: flex;
+   flex-direction: column;
+   font: inherit;
+   justify-content: center;
+   margin: 0;
+   position: relative
```

#### 1106. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15023-L15025` → after: `L14785-L14786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14785-L14786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14785-L14786) · [Before (L15023-L15025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15023-L15025)

```diff
- .BloxdDropdownControl.BloxdDropdownPlain,
- .BloxdDropdownControl.BloxdDropdownPlain:hover {
-   box-shadow: none
+ .SeasonPassRewardTile.SeasonPassRewardTile-hyper {
+   --boxBackground: #5d4a22
```

#### 1107. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15028-L15029` → after: `L14789-L14792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14789-L14792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14789-L14792) · [Before (L15028-L15029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15028-L15029)

```diff
- .BloxdDropdownControl.BloxdDropdownPlain .svg-inline--fa path {
-   stroke: none
+ .SeasonPassRewardTile.SeasonPassRewardTile-small {
+   gap: 0;
+   height: 2.5rem;
+   width: 2.75rem
```

#### 1108. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15032-L15036` → after: `L14795-L14796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14795-L14796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14795-L14796) · [Before (L15032-L15036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15032-L15036)

```diff
- .BloxdDropdownControl.BloxdDropdownPlain .Dropdown-placeholder {
-   align-items: center;
-   display: flex;
-   gap: .6rem;
-   width: auto
+ .SeasonPassRewardTile.SeasonPassRewardTile-small .SeasonPassRewardIcon {
+   font-size: 1.1rem
```

#### 1109. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15039-L15040` → after: `L14799-L14801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14799-L14801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14799-L14801) · [Before (L15039-L15040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15039-L15040)

```diff
- .BloxdDropdownControl.BloxdDropdownPlain .Dropdown-arrow-wrapper {
-   display: none
+ .SeasonPassRewardTile.SeasonPassRewardTile-small .SeasonPassRewardTileHyperMark,
+ .SeasonPassRewardTile.SeasonPassRewardTile-small .SeasonPassRewardTileStateMark {
+   font-size: .55rem
```

#### 1110. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15043-L15047` → after: `L14804-L14809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14804-L14809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14804-L14809) · [Before (L15043-L15047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15043-L15047)

```diff
- .BloxdDropdownMenu.BloxdDropdownCompactMenu {
-   font-size: .75rem;
-   min-width: 100%;
-   right: 0;
-   width: max-content
+ .SeasonPassRewardTile.SeasonPassRewardTile-large {
+   --tileRing: 0 0 0 0 transparent;
+   --tileFrame: inset 0 0.25rem 0 hsla(0, 0%, 96%, .1), inset 0 -0.3rem 0 rgba(23, 29, 51, .6);
+   box-shadow: var(--tileRing), var(--tileFrame), inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour);
+   justify-content: flex-start;
+   min-width: 0
```

#### 1111. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15050-L15053` → after: `L14812-L14821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14812-L14821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14812-L14821) · [Before (L15050-L15053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15050-L15053)

```diff
- .BloxdDropdownMenu.BloxdDropdownCompactMenu .Dropdown-option {
-   align-items: center;
-   display: flex;
-   padding: .3rem .5rem
+ .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardIcon {
+   container-type: size;
+   align-self: stretch;
+   background: radial-gradient(circle closest-side, #394980, transparent);
+   box-sizing: border-box;
+   flex: 1 1;
+   font-size: 3.75rem;
+   min-height: 0;
+   overflow: hidden;
+   padding: .4rem
```

#### 1112. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15056-L15061` → after: `L14824-L14826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14824-L14826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14824-L14826) · [Before (L15056-L15061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15056-L15061)

```diff
- @media(pointer:coarse) {
-   .BloxdDropdownMenu.BloxdDropdownCompactMenu .Dropdown-option {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardIcon .SeasonPassRewardIconPreview {
+   height: min(100cqw, 100cqh);
+   width: min(100cqw, 100cqh)
```

#### 1113. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15064-L15065` → after: `L14829-L14842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14829-L14842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14829-L14842) · [Before (L15064-L15065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15064-L15065)

```diff
- .BloxdDropdownWrapper {
-   display: contents
+ .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardTileName {
+   align-items: center;
+   align-self: stretch;
+   background-color: rgba(23, 29, 51, .6);
+   border-top: 1px solid #101010;
+   box-sizing: border-box;
+   display: flex;
+   flex: none;
+   font-size: .85rem;
+   height: 3.1rem;
+   justify-content: center;
+   line-height: 1.2;
+   padding: 0 .4rem .3rem;
+   text-align: center
```

#### 1114. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15068-L15070` → after: `L14845-L14853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14845-L14853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14845-L14853) · [Before (L15068-L15070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15068-L15070)

```diff
- .BloxdDropdownWrapper .Dropdown-control:focus-visible {
-   outline: 2px solid #ffb914;
-   outline-offset: -2px
+ .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardTileName .SeasonPassRewardTileNameText {
+   -webkit-line-clamp: 2;
+   -webkit-box-orient: vertical;
+   display: -webkit-box;
+   overflow-x: hidden;
+   overflow-y: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap;
+   white-space: normal
```

#### 1115. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15073-L15074` → after: `L14856-L14859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14856-L14859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14856-L14859) · [Before (L15073-L15074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15073-L15074)

```diff
- .BloxdDropdownWrapper .Dropdown-option.KeyboardActiveOption {
-   background-color: rgba(57, 73, 128, .6)
+ .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-hyper {
+   --tileFrame: inset 0 0.4rem 0 hsla(0, 0%, 96%, .1);
+   --boxArt: linear-gradient(165deg, #6b62e1, #312998 55%, #171d33);
+   --boxEdgeColour: #b3820e
```

#### 1116. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15077-L15078` → after: `L14862-L14863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14862-L14863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14862-L14863) · [Before (L15077-L15078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15077-L15078)

```diff
- .BloxdDropdownWrapper.RevealsOnOpen .Dropdown-menu {
-   scroll-margin-bottom: calc(var(--notchBottom) + .5rem)
+ .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-hyper .SeasonPassRewardIcon {
+   background: radial-gradient(circle closest-side, #2e80ee, transparent)
```

#### 1117. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15081-L15089` → after: `L14866-L14867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14866-L14867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14866-L14867) · [Before (L15081-L15089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15081-L15089)

```diff
- .BloxdDropdownWrapper.RevealsOnOpen .Dropdown-root.is-open:after {
-   content: "";
-   height: calc(20.6rem + var(--notchBottom));
-   left: 0;
-   pointer-events: none;
-   position: absolute;
-   top: 100%;
-   visibility: hidden;
-   width: 1px
+ .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-hyper .SeasonPassRewardTileName {
+   border-top: 2px solid #b3820e
```

#### 1118. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15092-L15096` → after: `L14870-L14871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14870-L14871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14870-L14871) · [Before (L15092-L15096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15092-L15096)

```diff
- @keyframes friendGiftPickerMenuPop {
-   0% {
-     opacity: 0;
-     transform: translateY(-.4rem)
-   }
+ .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-claimed .SeasonPassRewardTileName {
+   background-color: #156342
```

#### 1119. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15099-L15106` → after: `L14874-L14875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14874-L14875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14874-L14875) · [Before (L15099-L15106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15099-L15106)

```diff
- .FriendGiftPicker {
-   --pickerHeight: 4rem;
-   align-items: stretch;
-   display: flex;
-   flex-direction: column;
-   gap: .3rem;
-   min-width: 0;
-   position: relative
+ .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-claimable {
+   --tileRing: 0 0 0 3px #ffb914, 0 0 1.4rem 0.25rem rgba(255, 185, 20, .55)
```

#### 1120. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15109-L15112` → after: `L14878-L14879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14878-L14879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14878-L14879) · [Before (L15109-L15112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15109-L15112)

```diff
- @media(pointer:coarse) {
-   .FriendGiftPicker {
-     gap: .8rem
-   }
+ .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-claimable.SeasonPassRewardTile-hyper {
+   --boxEdgeColour: #ffb914
```

#### 1121. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15115-L15118` → after: `L14882-L14883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14882-L14883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14882-L14883) · [Before (L15115-L15118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15115-L15118)

```diff
- .FriendGiftPicker .FriendGiftPickerBox {
-   display: flex;
-   min-width: 0;
-   position: relative
+ .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-claimable .SeasonPassRewardIcon {
+   background: radial-gradient(circle closest-side, #b3820e, transparent)
```

#### 1122. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15121-L15146` → after: `L14886-L14888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14886-L14888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14886-L14888) · [Before (L15121-L15146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15121-L15146)

```diff
- .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger {
-   align-items: center;
-   background: none;
-   background-color: #2e3a66;
-   border: .2rem solid #3c4b68;
-   box-sizing: content-box;
-   box-sizing: border-box;
-   color: inherit;
-   color: #fff;
-   cursor: pointer;
-   display: flex;
-   flex: 1 1 auto;
-   font: inherit;
-   font-size: 1.5rem;
-   font-weight: 800;
-   gap: .6rem;
- ... (10 more removed lines; see GitHub link above)
+ .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-claimable .SeasonPassRewardTileName {
+   align-items: flex-start;
+   padding-top: .2rem
```

#### 1123. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15149-L15151` → after: `L14891-L14892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14891-L14892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14891-L14892) · [Before (L15149-L15151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15149-L15151)

```diff
- .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger:focus-visible {
-   outline: .3rem solid #fff;
-   outline-offset: -.3rem
+ .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-claimable .SeasonPassRewardTileName .SeasonPassRewardTileNameText {
+   -webkit-line-clamp: 1
```

#### 1124. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15154-L15157` → after: `L14895-L14898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14895-L14898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14895-L14898) · [Before (L15154-L15157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15154-L15157)

```diff
- @media(hover:hover) {
-   .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger:not(:disabled):hover {
-     border-color: rgba(255, 185, 20, .6)
-   }
+ .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-claimable.SeasonPassRewardTile-superGemBonus .SeasonPassRewardTileName {
+   height: 4rem;
+   line-height: 1.1;
+   padding-top: .1rem
```

#### 1125. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15160-L15161` → after: `L14901-L14902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14901-L14902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14901-L14902) · [Before (L15160-L15161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15160-L15161)

```diff
- .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger:not(:disabled).pad-focused {
-   border-color: rgba(255, 185, 20, .6)
+ .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-claimable.SeasonPassRewardTile-superGemBonus .SeasonPassRewardTileName .SeasonPassRewardTileNameText {
+   -webkit-line-clamp: 2
```

#### 1126. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15164-L15167` → after: `L14905-L14906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14905-L14906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14905-L14906) · [Before (L15164-L15167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15164-L15167)

```diff
- @media(hover:none) {
-   .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger:not(:disabled):active {
-     border-color: rgba(255, 185, 20, .6)
-   }
+ .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-needsHyper {
+   --boxEdgeColour: #ffb914
```

#### 1127. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15170-L15172` → after: `L14909-L14911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14909-L14911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14909-L14911) · [Before (L15170-L15172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15170-L15172)

```diff
- .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger.FriendGiftPickerChosen,
- .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger.FriendGiftPickerOpen {
-   border-color: #ffb914
+ .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-locked {
+   --tileFrame: inset 0 -0.3rem 0 rgba(23, 29, 51, .6);
+   --boxBackground: #222c4d
```

#### 1128. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15175-L15176` → after: `L14914-L14915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14914-L14915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14914-L14915) · [Before (L15175-L15176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15175-L15176)

```diff
- .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger.FriendGiftPickerPulse {
-   animation: storeSearchPulse .5s ease-in-out 3
+ .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-locked .SeasonPassRewardIcon {
+   background: none
```

#### 1129. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15179-L15207` → after: `L14918-L14919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14918-L14919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14918-L14919) · [Before (L15179-L15207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15179-L15207)

```diff
- .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger:disabled {
-   color: #949494;
-   cursor: default
- }
- 
- .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger .FriendGiftPickerIcon {
-   color: #ffb914;
-   flex-shrink: 0;
-   font-size: 1.4rem
- }
- 
- .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger .FriendGiftPickerLabel {
-   flex: 1 1 auto;
-   min-width: 0;
-   overflow: hidden;
-   text-overflow: ellipsis;
- ... (13 more removed lines; see GitHub link above)
+ .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-locked .SeasonPassRewardIcon>* {
+   filter: saturate(.6) brightness(.65)
```

#### 1130. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15210-L15213` → after: `L14922-L14923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14922-L14923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14922-L14923) · [Before (L15210-L15213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15210-L15213)

```diff
- .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger .FriendGiftPickerLoader {
-   flex-shrink: 0;
-   font-size: 1.4rem;
-   width: 1em
+ .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-locked .SeasonPassRewardTileName {
+   color: #adadad
```

#### 1131. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15216-L15220` → after: `L14926-L14929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14926-L14929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14926-L14929) · [Before (L15216-L15220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15216-L15220)

```diff
- .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger .FriendGiftPickerChevron {
-   color: #d2d2d2;
-   flex-shrink: 0;
-   font-size: 1.4rem;
-   transition: transform .15s
+ .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-locked.SeasonPassRewardTile-hyper {
+   --tileFrame: 0 0 0 0 transparent;
+   --boxArt: linear-gradient(165deg, #272470, #171d33);
+   --boxEdgeColour: #6d551f
```

#### 1132. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15223-L15224` → after: `L14932-L14933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14932-L14933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14932-L14933) · [Before (L15223-L15224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15223-L15224)

```diff
- .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger.FriendGiftPickerOpen .FriendGiftPickerChevron {
-   transform: rotate(180deg)
+ .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-gameArt .SeasonPassRewardIcon {
+   background: linear-gradient(rgba(23, 29, 51, .6), rgba(23, 29, 51, .6)), var(--tileGameArt) center/cover
```

#### 1133. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15227` → after: `L14936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14936) · [Before (L15227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15227)

```diff
- .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerClear {
+ .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardTilePreview {
```

#### 1134. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15236-L15237` → after: `L14943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14943) · [Before (L15236-L15237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15236-L15237)

```diff
-   font-size: 1.4rem;
-   height: var(--pickerHeight);
+   inset: 0;
```

#### 1135. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15242` → after: `L14948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14948) · [Before (L15242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15242)

```diff
-   position: relative;
+   position: absolute;
```

#### 1136. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15246-L15254` → after: `L14952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14952) · [Before (L15246-L15254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15246-L15254)

```diff
-   width: var(--pickerHeight)
- }
- 
- @media(pointer:coarse) {
-   .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerClear:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+   z-index: 1
```

#### 1137. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15258-L15259` → after: `L14956-L14957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14956-L14957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14956-L14957) · [Before (L15258-L15259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15258-L15259)

```diff
-   .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerClear:hover {
-     color: #fff
+   .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardTilePreview:hover {
+     background-color: rgba(57, 73, 128, .4)
```

#### 1138. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15263-L15264` → after: `L14961-L14962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14961-L14962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14961-L14962) · [Before (L15263-L15264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15263-L15264)

```diff
- .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerClear.pad-focused {
-   color: #fff
+ .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardTilePreview.pad-focused {
+   background-color: rgba(57, 73, 128, .4)
```

#### 1139. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15268-L15269` → after: `L14966-L14967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14966-L14967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14966-L14967) · [Before (L15268-L15269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15268-L15269)

```diff
-   .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerClear:active {
-     color: #fff
+   .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardTilePreview:active {
+     background-color: rgba(57, 73, 128, .4)
```

#### 1140. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15273-L15277` → after: `L14971-L14989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14971-L14989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14971-L14989) · [Before (L15273-L15277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15273-L15277)

```diff
- .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu {
-   background-color: #3c4b68;
-   border: .2rem solid #101010;
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
-   box-sizing: border-box;
+ .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardTileClaim {
+   bottom: calc(-1.2rem - var(--boxOffset, 0px));
+   font-size: .95rem;
+   left: 0;
+   margin: 0 auto;
+   padding: .35rem 1.1rem;
+   position: absolute;
+   right: 0;
+   top: auto;
+   width: max-content;
+   z-index: 1
+ }
+ 
+ .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardTileHyperMark {
+   align-items: center;
+   background-color: #ffb914;
+ ... (3 more added lines; see GitHub link above)
```

#### 1141. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15279-L15288` → after: `L14991-L14997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14991-L14997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L14991-L14997) · [Before (L15279-L15288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15279-L15288)

```diff
-   flex-direction: column;
-   max-height: min(var(--menuRoom, 100vh), 23.2rem);
-   overflow-y: auto;
-   overscroll-behavior: contain;
-   padding: .4rem;
-   position: fixed;
-   scrollbar-color: #3c4b68 #171d33;
-   scrollbar-width: thin;
-   visibility: hidden;
-   z-index: 22
+   font-size: .85rem;
+   height: 1.6rem;
+   justify-content: center;
+   left: -.6rem;
+   top: -.6rem;
+   width: 1.6rem;
+   z-index: 1
```

#### 1142. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15291-L15293` → after: `L15000-L15014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15000-L15014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15000-L15014) · [Before (L15291-L15293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15291-L15293)

```diff
- .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu::-webkit-scrollbar {
-   height: 6px;
-   width: 6px
+ .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardTileStateMark {
+   align-items: center;
+   background-color: #1dd06d;
+   border: 1px solid #101010;
+   box-shadow: inset 0 -.2rem 0 #14924c;
+   color: #fff;
+   display: flex;
+   font-size: 1rem;
+   height: 1.85rem;
+   justify-content: center;
+   left: auto;
+   right: -.6rem;
+   top: -.6rem;
+   width: 1.85rem;
+   z-index: 1
```

#### 1143. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15296-L15297` → after: `L15017-L15023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15017-L15023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15017-L15023) · [Before (L15296-L15297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15296-L15297)

```diff
- .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu::-webkit-scrollbar-track {
-   background-color: #171d33
+ .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardTilePadlock {
+   box-shadow: inset 0 -.2rem 0 #b3820e;
+   font-size: .95rem;
+   height: 1.85rem;
+   right: -.6rem;
+   top: -.75rem;
+   width: 1.85rem
```

#### 1144. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15300-L15302` → after: `L15026-L15029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15026-L15029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15026-L15029) · [Before (L15300-L15302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15300-L15302)

```diff
- .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu::-webkit-scrollbar-thumb {
-   background-color: #3c4b68;
-   border-radius: 0
+ .SeasonPassRewardTile .SeasonPassRewardIcon {
+   align-items: center;
+   display: flex;
+   justify-content: center
```

#### 1145. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15305-L15308` → after: `L15032-L15035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15032-L15035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15032-L15035) · [Before (L15305-L15308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15305-L15308)

```diff
- @media(pointer:coarse) {
-   .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu {
-     max-height: min(var(--menuRoom, 100vh), 242px + 1.2rem)
-   }
+ .SeasonPassRewardTile .SeasonPassRewardIcon .SeasonPassRewardIconPreview {
+   height: 1.8em;
+   object-fit: contain;
+   width: 1.8em
```

#### 1146. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15311-L15313` → after: `L15038-L15043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15038-L15043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15038-L15043) · [Before (L15311-L15313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15311-L15313)

```diff
- .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu.FriendGiftPickerMenuPlaced {
-   animation: friendGiftPickerMenuPop .15s ease-out;
-   visibility: visible
+ .SeasonPassRewardTile .SeasonPassRewardTileHyperMark {
+   color: #ffb914;
+   font-size: .65rem;
+   position: absolute;
+   right: .2rem;
+   top: .15rem
```

#### 1147. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15316-L15325` → after: `L15046-L15051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15046-L15051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15046-L15051) · [Before (L15316-L15325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15316-L15325)

```diff
- .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu .FriendGiftPickerOption {
-   align-items: center;
-   box-sizing: border-box;
-   cursor: pointer;
-   display: flex;
-   flex-shrink: 0;
-   font-size: 1.3rem;
-   min-height: 4rem;
-   overflow: hidden;
-   padding: .2rem .6rem
+ .SeasonPassRewardTile .SeasonPassRewardTileStateMark {
+   color: #d2d2d2;
+   font-size: .65rem;
+   left: .2rem;
+   position: absolute;
+   top: .15rem
```

#### 1148. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15328-L15332` → after: `L15054-L15057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15054-L15057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15054-L15057) · [Before (L15328-L15332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15328-L15332)

```diff
- .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu .FriendGiftPickerOption .ProfilePreview {
-   align-items: center;
-   flex: 1 1 auto;
-   font-size: inherit;
-   min-width: 0
+ .SeasonPassRewardTile.SeasonPassRewardTile-empty .SeasonPassRewardIcon,
+ .SeasonPassRewardTile.SeasonPassRewardTile-owned .SeasonPassRewardIcon,
+ .SeasonPassRewardTile.SeasonPassRewardTile-small.SeasonPassRewardTile-claimed .SeasonPassRewardIcon {
+   filter: grayscale(.6) brightness(.6)
```

#### 1149. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15335-L15336` → after: `L15060-L15068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15060-L15068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15060-L15068) · [Before (L15335-L15336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15335-L15336)

```diff
- .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu .FriendGiftPickerOption .ProfilePreview .ProfilePicture {
-   font-size: .8em
+ .SeasonPassRewardTile .SeasonPassRewardTileOwnedGems {
+   font-size: .6rem;
+   left: 50%;
+   pointer-events: none;
+   position: absolute;
+   top: 50%;
+   transform: translate(-50%, -50%);
+   white-space: nowrap;
+   z-index: 1
```

#### 1150. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15339-L15341` → after: `L15071-L15073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15071-L15073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15071-L15073) · [Before (L15339-L15341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15339-L15341)

```diff
- .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu .FriendGiftPickerOption:focus-visible {
-   outline: .3rem solid #fff;
-   outline-offset: -.3rem
+ .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardTileOwnedGems {
+   font-size: 1.4rem;
+   top: calc(50% - 1.55rem)
```

#### 1151. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15344-L15347` → after: `L15076-L15089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15076-L15089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15076-L15089) · [Before (L15344-L15347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15344-L15347)

```diff
- @media(hover:hover) {
-   .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu .FriendGiftPickerOption:hover {
-     background-color: rgba(57, 73, 128, .6)
-   }
+ .SeasonPassRewardTile .SeasonPassRewardTilePadlock {
+   align-items: center;
+   background-color: #ffb914;
+   border: 1px solid #101010;
+   color: #171d33;
+   display: flex;
+   font-size: .7rem;
+   height: 1.4rem;
+   justify-content: center;
+   position: absolute;
+   right: -.5rem;
+   top: -.5rem;
+   width: 1.4rem;
+   z-index: 1
```

#### 1152. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15350-L15351` → after: `L15092-L15097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15092-L15097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15092-L15097) · [Before (L15350-L15351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15350-L15351)

```diff
- .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu .FriendGiftPickerOption.pad-focused {
-   background-color: rgba(57, 73, 128, .6)
+ .SeasonPassRewardTile.SeasonPassRewardTile-small .SeasonPassRewardTilePadlock {
+   font-size: .55rem;
+   height: 1.1rem;
+   right: -.4rem;
+   top: -.4rem;
+   width: 1.1rem
```

#### 1153. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15354-L15357` → after: `L15100-L15102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15100-L15102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15100-L15102) · [Before (L15354-L15357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15354-L15357)

```diff
- @media(hover:none) {
-   .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu .FriendGiftPickerOption:active {
-     background-color: rgba(57, 73, 128, .6)
-   }
+ .SeasonPassRewardTile.SeasonPassRewardTile-small.SeasonPassRewardTile-needsHyper {
+   --boxEdgeColour: #ffce5b;
+   --boxEdgeWidth: 2px
```

#### 1154. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15360-L15361` → after: `L15105-L15107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15105-L15107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15105-L15107) · [Before (L15360-L15361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15360-L15361)

```diff
- .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu .FriendGiftPickerOption.FriendGiftPickerOptionSelected {
-   background-color: rgba(255, 185, 20, .15)
+ .SeasonPassRewardTile.SeasonPassRewardTile-small.SeasonPassRewardTile-claimable {
+   outline: 3px solid #ffb914;
+   outline-offset: 1px
```

#### 1155. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15364-L15395` → after: `L15110-L15111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15110-L15111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15110-L15111) · [Before (L15364-L15395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15364-L15395)

```diff
- .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu .FriendGiftPickerOption.FriendGiftPickerOptionPending {
-   min-height: var(--friendRowHeight, 4rem)
- }
- 
- @media(pointer:coarse) {
-   .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu .FriendGiftPickerOption {
-     min-height: 44px
-   }
- }
- 
- .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu .FriendGiftPickerEmpty {
-   align-items: center;
-   color: #d2d2d2;
-   display: flex;
-   font-size: 1.3rem;
-   gap: .6rem;
- ... (16 more removed lines; see GitHub link above)
+ .SeasonPassRewardTile.SeasonPassRewardTile-pressable {
+   cursor: pointer
```

#### 1156. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15399-L15400` → after: `L15115-L15116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15115-L15116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15115-L15116) · [Before (L15399-L15400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15399-L15400)

```diff
-   .TextLinkButton.FriendGiftPickerTypeName:hover {
-     color: #f6f6f6
+   .SeasonPassRewardTile.SeasonPassRewardTile-pressable:hover {
+     --boxBackground: #394980
```

#### 1157. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15404-L15405` → after: `L15120-L15121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15120-L15121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15120-L15121) · [Before (L15404-L15405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15404-L15405)

```diff
- .TextLinkButton.FriendGiftPickerTypeName.pad-focused {
-   color: #f6f6f6
+ .SeasonPassRewardTile.SeasonPassRewardTile-pressable.pad-focused {
+   --boxBackground: #394980
```

#### 1158. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15409-L15410` → after: `L15125-L15126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15125-L15126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15125-L15126) · [Before (L15409-L15410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15409-L15410)

```diff
-   .TextLinkButton.FriendGiftPickerTypeName:active {
-     color: #f6f6f6
+   .SeasonPassRewardTile.SeasonPassRewardTile-pressable:active {
+     --boxBackground: #394980
```

#### 1159. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15414-L15418` → after: `L15130-L15131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15130-L15131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15130-L15131) · [Before (L15414-L15418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15414-L15418)

```diff
- .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientNameColumn,
- .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientPicker {
-   flex: 1 1;
-   max-width: 30rem;
-   min-width: 0
+ .SeasonPassRewardTile.SeasonPassRewardTile-pressable:disabled {
+   cursor: default
```

#### 1160. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15421` → after: `L15134-L15139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15134-L15139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15134-L15139) · [Before (L15421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15421)

```diff
- .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientNameColumn {
+ .SeasonPassRewardIcon.SeasonPassRewardIcon-xpBoost {
+   color: #82b3f5
+ }
+ 
+ .SeasonPassRewardIcon .SeasonPassRewardIconMultiplier {
+   align-items: center;
```

#### 1161. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15424` → after: `L15142-L15145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15142-L15145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15142-L15145) · [Before (L15424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15424)

```diff
-   gap: .3rem
+   font-size: .85em;
+   font-weight: 900;
+   line-height: 1;
+   white-space: nowrap
```

#### 1162. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15427-L15430` → after: `L15148-L15149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15148-L15149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15148-L15149) · [Before (L15427-L15430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15427-L15430)

```diff
- @media(pointer:coarse) {
-   .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientNameColumn {
-     gap: .8rem
-   }
+ .SeasonPassRewardIcon .SeasonPassRewardIconMultiplier .SeasonPassRewardIconMultiplierXp {
+   font-size: .5em
```

#### 1163. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15433-L15435` → after: `L15152-L15153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15152-L15153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15152-L15153) · [Before (L15433-L15435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15433-L15435)

```diff
- .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientNameColumn .StoreRecipientSearch {
-   flex: 0 0 auto;
-   max-width: none
+ .SeasonPassRewardIcon.SeasonPassRewardIcon-cosmetic {
+   color: #ffce5b
```

#### 1164. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15438-L15445` → after: `L15156-L15157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15156-L15157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15156-L15157) · [Before (L15438-L15445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15438-L15445)

```diff
- .StoreBarControls .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientNameColumn,
- .StoreBarControls .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientPicker {
-   --pickerHeight: calc(var(--stripHeight) - (var(--stripPad) + var(--stripBorder))*2);
-   align-items: center;
-   flex-direction: row;
-   gap: 1rem;
-   height: var(--pickerHeight);
-   max-width: 44rem
+ .SeasonPassRewardIcon.SeasonPassRewardIcon-gameCurrency {
+   color: #ffb914
```

#### 1165. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15448-L15452` → after: `L15160-L15163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15160-L15163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15160-L15163) · [Before (L15448-L15452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15448-L15452)

```diff
- .StoreBarControls .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientNameColumn .FriendGiftPickerBox,
- .StoreBarControls .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientNameColumn .StoreRecipientSearch,
- .StoreBarControls .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientPicker .FriendGiftPickerBox,
- .StoreBarControls .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientPicker .StoreRecipientSearch {
-   flex: 1 1 auto
+ .SeasonPassRewardIcon .SeasonPassRewardIconEffect {
+   display: block;
+   overflow: hidden;
+   position: relative
```

#### 1166. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15455-L15459` → after: `L15166-L15167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15166-L15167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15166-L15167) · [Before (L15455-L15459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15455-L15459)

```diff
- .StoreBarControls .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientNameColumn .FriendGiftPickerTypeName,
- .StoreBarControls .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientPicker .FriendGiftPickerTypeName {
-   align-self: center;
-   flex-shrink: 0;
-   white-space: nowrap
+ .SeasonPassRewardIcon .SeasonPassRewardIconEffect .PackBackground {
+   font-size: .25em
```

#### 1167. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15462-L15469` → after: `L15170-L15172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15170-L15172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15170-L15172) · [Before (L15462-L15469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15462-L15469)

```diff
- @media(pointer:coarse) {
- 
-   .StoreBarControls .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientNameColumn .FriendGiftPickerTypeName:before,
-   .StoreBarControls .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientPicker .FriendGiftPickerTypeName:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) max(1rem/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+ .SeasonPassRewardIcon .SeasonPassRewardIconCharacter {
+   display: block;
+   position: relative
```

#### 1168. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15472-L15476` → after: `L15175-L15180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15175-L15180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15175-L15180) · [Before (L15472-L15476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15472-L15476)

```diff
- .StoreBarControls .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientNameColumn .FriendGiftPickerBox,
- .StoreBarControls .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientNameColumn .StoreRecipientSearch,
- .StoreBarControls .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientPicker .FriendGiftPickerBox,
- .StoreBarControls .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientPicker .StoreRecipientSearch {
-   height: 100%
+ .SeasonPassRewardIcon .SeasonPassRewardIconCharacter img {
+   height: 100%;
+   inset: 0;
+   object-fit: contain;
+   position: absolute;
+   width: 100%
```

#### 1169. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15479-L15480` → after: `L15183-L15188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15183-L15188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15183-L15188) · [Before (L15479-L15480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15479-L15480)

```diff
- .StorePortrait .StoreRecipientStrip.StoreRecipientStripPicker {
-   grid-auto-rows: auto
+ .SeasonPassRewardTile .SeasonPassRewardTileConfetti {
+   font-size: 4rem;
+   inset: 0;
+   pointer-events: none;
+   position: absolute;
+   z-index: 1
```

#### 1170. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15483-L15485` → after: `L15191-L15192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15191-L15192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15191-L15192) · [Before (L15483-L15485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15483-L15485)

```diff
- .StorePortrait .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientMe {
-   align-self: start;
-   height: var(--stripRow)
+ .SeasonPassRewardTile.SeasonPassRewardTile-small .SeasonPassRewardTileConfetti {
+   font-size: 2.5rem
```

#### 1171. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15488-L15493` → after: `L15195-L15206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15195-L15206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15195-L15206) · [Before (L15488-L15493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15488-L15493)

```diff
- .StorePortrait .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientNameColumn,
- .StorePortrait .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientPicker {
-   --pickerHeight: var(--stripRow);
-   grid-column: 2;
-   grid-row: 2;
-   max-width: none
+ .SeasonPassRewardTile .SeasonPassRewardTileClaimFlash {
+   animation: SeasonPassRewardTileClaimFlash .65s ease-out;
+   background-color: rgba(255, 206, 91, .35);
+   border: 3px solid #ffce5b;
+   border-radius: inherit;
+   box-shadow: 0 0 1rem .3rem rgba(255, 185, 20, .7);
+   box-sizing: border-box;
+   inset: 0;
+   opacity: 0;
+   pointer-events: none;
+   position: absolute;
+   z-index: 1
```

#### 1172. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15496-L15497` → after: `L15209-L15212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15209-L15212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15209-L15212) · [Before (L15496-L15497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15496-L15497)

```diff
- .StorePortrait .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientNameColumn .StoreRecipientSearch {
-   height: var(--stripRow)
+ @media(prefers-reduced-motion:reduce) {
+   .SeasonPassRewardTile .SeasonPassRewardTileClaimFlash {
+     animation-name: SeasonPassRewardTileClaimFade
+   }
```

#### 1173. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15500-L15504` → after: `L15215-L15216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15215-L15216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15215-L15216) · [Before (L15500-L15504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15500-L15504)

```diff
- .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip.StoreRecipientStripPicker .StoreRecipientNameColumn,
- .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip.StoreRecipientStripPicker .StoreRecipientPicker {
-   --pickerHeight: var(--chipHeight);
-   flex: 1 1 100%;
-   max-width: none
+ .SeasonPassRewardTile.SeasonPassRewardTile-justClaimed .SeasonPassRewardIcon {
+   animation: SeasonPassRewardTilePop .6s ease-out
```

#### 1174. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15507-L15508` → after: `L15219-L15220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15219-L15220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15219-L15220) · [Before (L15507-L15508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15507-L15508)

```diff
- .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip.StoreRecipientStripPicker .StoreRecipientNameColumn .StoreRecipientSearch {
-   height: var(--chipHeight)
+ .SeasonPassRewardTile.SeasonPassRewardTile-justClaimed .SeasonPassRewardTileStateMark {
+   animation: SeasonPassRewardTileMarkPop .45s ease-out .2s backwards
```

#### 1175. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15511` → after: `L15223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15223) · [Before (L15511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15511)

```diff
- @media(orientation:landscape)and (max-height:500px) {
+ @media(prefers-reduced-motion:reduce) {
```

#### 1176. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15513-L15518` → after: `L15225-L15227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15225-L15227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15225-L15227) · [Before (L15513-L15518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15513-L15518)

```diff
-   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip.StoreRecipientStripPicker .StoreRecipientNameColumn,
-   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip.StoreRecipientStripPicker .StoreRecipientPicker {
-     align-items: center;
-     flex: 1 1;
-     flex-direction: row;
-     gap: 1rem
+   .SeasonPassRewardTile.SeasonPassRewardTile-justClaimed .SeasonPassRewardIcon,
+   .SeasonPassRewardTile.SeasonPassRewardTile-justClaimed .SeasonPassRewardTileStateMark {
+     animation: none
```

#### 1177. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15521-L15525` → after: `L15231-L15234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15231-L15234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15231-L15234) · [Before (L15521-L15525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15521-L15525)

```diff
-   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip.StoreRecipientStripPicker .StoreRecipientNameColumn .FriendGiftPickerBox,
-   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip.StoreRecipientStripPicker .StoreRecipientNameColumn .StoreRecipientSearch,
-   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip.StoreRecipientStripPicker .StoreRecipientPicker .FriendGiftPickerBox,
-   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip.StoreRecipientStripPicker .StoreRecipientPicker .StoreRecipientSearch {
-     flex: 1 1 auto
+ @keyframes SeasonPassRewardTileClaimFlash {
+   0% {
+     opacity: 1;
+     transform: scale(1)
```

#### 1178. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15528-L15532` → after: `L15237-L15239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15237-L15239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15237-L15239) · [Before (L15528-L15532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15528-L15532)

```diff
-   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip.StoreRecipientStripPicker .StoreRecipientNameColumn .FriendGiftPickerTypeName,
-   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip.StoreRecipientStripPicker .StoreRecipientPicker .FriendGiftPickerTypeName {
-     align-self: center;
-     flex-shrink: 0;
-     white-space: nowrap
+   to {
+     opacity: 0;
+     transform: scale(1.5)
```

#### 1179. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15536` → after: `L15243-L15246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15243-L15246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15243-L15246) · [Before (L15536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15536)

```diff
- @media(orientation:landscape)and (max-height:500px)and (pointer:coarse) {
+ @keyframes SeasonPassRewardTileClaimFade {
+   0% {
+     opacity: 1
+   }
```

#### 1180. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15538-L15542` → after: `L15248-L15249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15248-L15249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15248-L15249) · [Before (L15538-L15542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15538-L15542)

```diff
-   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip.StoreRecipientStripPicker .StoreRecipientNameColumn .FriendGiftPickerTypeName:before,
-   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip.StoreRecipientStripPicker .StoreRecipientPicker .FriendGiftPickerTypeName:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) max(1rem/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
-     position: absolute
+   to {
+     opacity: 0
```

#### 1181. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15546` → after: `L15253-L15256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15253-L15256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15253-L15256) · [Before (L15546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15546)

```diff
- @media(pointer:coarse) {
+ @keyframes SeasonPassRewardTilePop {
+   0% {
+     transform: scale(1)
+   }
```

#### 1182. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15548-L15550` → after: `L15258-L15260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15258-L15260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15258-L15260) · [Before (L15548-L15550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15548-L15550)

```diff
-   .CosmeticShopGiftPicker,
-   .MetaInventoryGiftPopupPicker {
-     --pickerHeight: 44px
+   35% {
+     filter: brightness(1.7);
+     transform: scale(1.3)
```

#### 1183. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15554-L15556` → after: `L15263-L15265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15263-L15265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15263-L15265) · [Before (L15554-L15556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15554-L15556)

```diff
- .StoreCta.StoreSubscribeCta .NewButton .ButtonBody {
-   height: auto
- }
+   70% {
+     transform: scale(.95)
+   }
```

#### 1184. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15558-L15564` → after: `L15267-L15269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15267-L15269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15267-L15269) · [Before (L15558-L15564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15558-L15564)

```diff
- .StoreSubscribeLabel {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   line-height: 1.15;
-   max-width: 100%;
-   min-width: 0
+   to {
+     transform: scale(1)
+   }
```

#### 1185. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15567-L15572` → after: `L15272-L15275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15272-L15275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15272-L15275) · [Before (L15567-L15572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15567-L15572)

```diff
- .StoreSubscribeLabel .StoreCtaLabel {
-   max-width: 100%;
-   overflow: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
- }
+ @keyframes SeasonPassRewardTileMarkPop {
+   0% {
+     transform: scale(0)
+   }
```

#### 1186. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15574-L15578` → after: `L15277-L15279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15277-L15279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15277-L15279) · [Before (L15574-L15578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15574-L15578)

```diff
- .StoreSubscribeRecurring {
-   color: var(--buttonTextColour, #d2d2d2);
-   font-size: max(.6em, 11px);
-   font-weight: 400
- }
+   60% {
+     transform: scale(1.4)
+   }
```

#### 1187. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15580-L15589` → after: `L15281-L15283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15281-L15283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15281-L15283) · [Before (L15580-L15589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15580-L15589)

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

#### 1188. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15592-L15594` → after: `L15286-L15297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15286-L15297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15286-L15297) · [Before (L15592-L15594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15592-L15594)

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

#### 1189. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15597-L15598` → after: `L15300-L15304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15300-L15304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15300-L15304) · [Before (L15597-L15598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15597-L15598)

```diff
- .InPlaceSubscribeConfirm .InPlaceSubscribeConfirmButtons .InPlaceSubscribeConfirmBuy {
-   flex: 1 1 auto
+ @media(hover:hover) {
+   .TextLinkButton.HyperRankOneOff:hover {
+     color: #d2d2d2;
+     text-decoration: underline
+   }
```

#### 1190. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15601-L15602` → after: `L15307-L15309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15307-L15309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15307-L15309) · [Before (L15601-L15602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15601-L15602)

```diff
- .InPlaceSubscribeConfirm .InPlaceSubscribeConfirmButtons .NewButton .ButtonBody {
-   height: auto
+ .TextLinkButton.HyperRankOneOff.pad-focused {
+   color: #d2d2d2;
+   text-decoration: underline
```

#### 1191. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15605-L15607` → after: `L15312-L15315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15312-L15315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15312-L15315) · [Before (L15605-L15607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15605-L15607)

```diff
- @media(pointer:coarse) {
-   .InPlaceSubscribeConfirm .InPlaceSubscribeConfirmButtons>* {
-     min-height: 44px
+ @media(hover:none) {
+   .TextLinkButton.HyperRankOneOff:active {
+     color: #d2d2d2;
+     text-decoration: underline
```

#### 1192. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15611-L15614` → after: `L15319-L15321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15319-L15321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15319-L15321) · [Before (L15611-L15614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15611-L15614)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .InPlaceSubscribeConfirm .InPlaceSubscribeConfirmButtons {
-     flex-direction: column-reverse
-   }
+ .TextLinkButton.HyperRankOneOff:disabled {
+   color: #adadad;
+   text-decoration: none
```

#### 1193. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15617-L15618` → after: `L15324-L15328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15324-L15328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15324-L15328) · [Before (L15617-L15618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15617-L15618)

```diff
- .StoreSubscribeCtaGemSalientB .StoreSubscribeSave {
-   font-family: -apple-system, BlinkMacSystemFont, Segoe UI, Verdana, Candara, Local Roboto, Oxygen, Local Ubuntu, Trebuchet MS, Cantarell, Fira Sans, Droid Sans, Helvetica Neue, sans-serif
+ .TextLinkButton.HyperRankOneOff .HyperRankOneOffPrice {
+   align-items: center;
+   display: inline-flex;
+   gap: .4rem;
+   white-space: nowrap
```

#### 1194. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15621-L15629` → after: `L15331-L15343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15331-L15343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15331-L15343) · [Before (L15621-L15629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15621-L15629)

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

#### 1195. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15632-L15636` → after: `L15346-L15350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15346-L15350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15346-L15350) · [Before (L15632-L15636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15632-L15636)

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

#### 1196. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15639-L15641` → after: `L15353-L15362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15353-L15362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15353-L15362) · [Before (L15639-L15641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15639-L15641)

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

#### 1197. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15644-L15645` → after: `L15365-L15369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15365-L15369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15365-L15369) · [Before (L15644-L15645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15644-L15645)

```diff
- .StoreSubscribeSmall {
-   display: flex
+ .NewButton.GemSalientB:not(.DisabledNewButton).GoldButton {
+   --boxBackground: #ffb914;
+   --gemSalientHover: #fcd373;
+   --gemSalientTop: #fcd373;
+   --gemSalientBottom: #b6830e
```

#### 1198. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15648-L15653` → after: `L15372-L15374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15372-L15374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15372-L15374) · [Before (L15648-L15653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15648-L15653)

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

#### 1199. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15656-L15658` → after: `L15377-L15380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15377-L15380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15377-L15380) · [Before (L15656-L15658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15656-L15658)

```diff
- @media(pointer:coarse) {
-   .StoreSubscribeSmall .StoreSubscribeSmallButton {
-     min-height: 44px
+ @media(hover:hover) {
+   .NewButton.GemSalientB:not(.DisabledNewButton, .LoadingNewButton):hover {
+     --boxBackground: var(--gemSalientHover);
+     transform: scale(1.05)
```

#### 1200. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15662-L15663` → after: `L15384-L15386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15384-L15386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15384-L15386) · [Before (L15662-L15663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15662-L15663)

```diff
- .StoreSubscribeSmall .StoreSubscribeSmallButton .StoreSubscribeRecurring {
-   font-size: min(.85em, max(.6em, 11px))
+ .NewButton.GemSalientB:not(.DisabledNewButton, .LoadingNewButton).pad-focused {
+   --boxBackground: var(--gemSalientHover);
+   transform: scale(1.05)
```

#### 1201. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15666-L15667` → after: `L15389-L15393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15389-L15393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15389-L15393) · [Before (L15666-L15667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15666-L15667)

```diff
- .RestorePurchases {
-   margin-top: 1rem
+ @media(hover:none) {
+   .NewButton.GemSalientB:not(.DisabledNewButton, .LoadingNewButton):active {
+     --boxBackground: var(--gemSalientHover);
+     transform: scale(1.05)
+   }
```

#### 1202. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15670-L15673` → after: `L15396-L15398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15396-L15398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15396-L15398) · [Before (L15670-L15673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15670-L15673)

```diff
- .RestorePurchases .RestorePurchasesButton {
-   font-size: 1.4rem;
-   width: -moz-fit-content;
-   width: fit-content
+ .NewButton.GemSalientB:not(.DisabledNewButton, .LoadingNewButton):active {
+   filter: brightness(.92);
+   transform: translateY(1px)
```

#### 1203. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15676-L15677` → after: `L15401-L15404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15401-L15404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15401-L15404) · [Before (L15676-L15677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15676-L15677)

```diff
- .RestorePurchases .RestorePurchasesNotice {
-   margin-top: .5rem
+ .NewButton.GemSalientB:not(.DisabledNewButton, .LoadingNewButton)[data-pressing] {
+   filter: brightness(.92);
+   transform: translateY(1px);
+   transition: none
```

#### 1204. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15680-L15681` → after: `L15407-L15412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15407-L15412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15407-L15412) · [Before (L15680-L15681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15680-L15681)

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

#### 1205. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15684-L15685` → after: `L15415-L15417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15415-L15417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15415-L15417) · [Before (L15684-L15685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15684-L15685)

```diff
- .RestorePurchases .RestorePurchasesNotice .RestorePurchasesInfo {
-   color: #82b3f5
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitsTitle {
+   font-size: 1.5rem;
+   font-weight: 900
```

#### 1206. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15688-L15689` → after: `L15420-L15424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15420-L15424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15420-L15424) · [Before (L15688-L15689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15688-L15689)

```diff
- .RestorePurchases .RestorePurchasesNotice .RestorePurchasesLoginBelow {
-   display: block
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroups {
+   grid-gap: .6rem 1.2rem;
+   display: grid;
+   gap: .6rem 1.2rem;
+   grid-template-columns: repeat(2, minmax(0, 1fr))
```

#### 1207. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15692-L15693` → after: `L15427-L15431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15427-L15431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15427-L15431) · [Before (L15692-L15693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15692-L15693)

```diff
- .LabelKeepingPriceWholePrice {
-   white-space: nowrap
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroup {
+   display: flex;
+   flex-direction: column;
+   gap: .2rem;
+   min-width: 0
```

#### 1208. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15696-L15699` → after: `L15434-L15441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15434-L15441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15434-L15441) · [Before (L15696-L15699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15696-L15699)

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

#### 1209. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15702-L15707` → after: `L15444-L15447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15444-L15447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15444-L15447) · [Before (L15702-L15707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15702-L15707)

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

#### 1210. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15710-L15713` → after: `L15450-L15451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15450-L15451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15450-L15451) · [Before (L15710-L15713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15710-L15713)

```diff
- .PremiumCurrencyPurchase .PremiumCurrencyPurchaseIcon.SeasonPassSkipCardIcon .SeasonPassRewardIcon .SeasonPassRewardIconPreview {
-   height: 80%;
-   object-fit: contain;
-   width: 80%
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroup.HyperRankGameBenefitGroupWide ul {
+   grid-template-columns: repeat(2, minmax(0, 1fr))
```

#### 1211. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15716-L15719` → after: `L15454-L15458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15454-L15458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15454-L15458) · [Before (L15716-L15719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15716-L15719)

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

#### 1212. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15722-L15723` → after: `L15461-L15465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15461-L15465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15461-L15465) · [Before (L15722-L15723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15722-L15723)

```diff
- .PremiumCurrencyPurchase.SeasonPassSkipGift .SeasonPassSkipGiftChoices:empty {
-   display: none
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroupTitle small {
+   color: #d2d2d2;
+   font-size: 1rem;
+   font-weight: 800;
+   margin-left: .5em
```

#### 1213. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15726-L15729` → after: `L15468-L15474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15468-L15474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15468-L15474) · [Before (L15726-L15729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15726-L15729)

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

#### 1214. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15732-L15736` → after: `L15477-L15480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15477-L15480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15477-L15480) · [Before (L15732-L15736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15732-L15736)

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

#### 1215. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15739-L15744` → after: `L15483-L15484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15483-L15484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15483-L15484) · [Before (L15739-L15744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15739-L15744)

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

#### 1216. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15747-L15752` → after: `L15487-L15493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15487-L15493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15487-L15493) · [Before (L15747-L15752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15747-L15752)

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

#### 1217. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15754-L15760` → after: `L15495-L15498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15495-L15498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15495-L15498) · [Before (L15754-L15760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15754-L15760)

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

#### 1218. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15762-L15764` → after: `L15500-L15505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15500-L15505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15500-L15505) · [Before (L15762-L15764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15762-L15764)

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

#### 1219. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15766-L15768` → after: `L15507-L15514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15507-L15514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15507-L15514) · [Before (L15766-L15768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15766-L15768)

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

#### 1220. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15770-L15776` → after: `L15516-L15519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15516-L15519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15516-L15519) · [Before (L15770-L15776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15770-L15776)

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

#### 1221. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15778-L15780` → after: `L15521-L15528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15521-L15528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15521-L15528) · [Before (L15778-L15780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15778-L15780)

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

#### 1222. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15782-L15787` → after: `L15530-L15534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15530-L15534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15530-L15534) · [Before (L15782-L15787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15782-L15787)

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

#### 1223. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15789-L15790` → after: `L15536-L15538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15536-L15538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15536-L15538) · [Before (L15789-L15790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15789-L15790)

```diff
-   .MiddleScreenPopupBackground .MiddleScreenPopup.PremiumCurrencyPurchasePopup.SeasonPassSkipGiftPopup>.PremiumCurrencyPurchase.SeasonPassSkipGift .StoreRecipientPopover {
-     scroll-margin-bottom: 0
+ @media(prefers-reduced-motion:reduce) {
+   .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitFocused {
+     animation: none
```

#### 1224. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15794-L15802` → after: `L15542-L15545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15542-L15545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15542-L15545) · [Before (L15794-L15802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15794-L15802)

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

#### 1225. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15805-L15806` → after: `L15548-L15550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15548-L15550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15548-L15550) · [Before (L15805-L15806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15805-L15806)

```diff
- .SocialBarContainer .SocialBarOuter {
-   height: 100%
+ .StorePortrait .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroup.HyperRankGameBenefitGroupWide ul,
+ .StorePortrait .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroups {
+   grid-template-columns: minmax(0, 1fr)
```

#### 1226. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15809-L15814` → after: `L15553-L15555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15553-L15555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15553-L15555) · [Before (L15809-L15814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15809-L15814)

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

#### 1227. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15817-L15821` → after: `L15558-L15561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15558-L15561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15558-L15561) · [Before (L15817-L15821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15817-L15821)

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

#### 1228. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15824-L15825` → after: `L15564-L15568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15564-L15568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15564-L15568) · [Before (L15824-L15825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15824-L15825)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .SocialBarDividerContainer {
-   background-color: rgba(57, 73, 128, .4)
+ .DragCover {
+   cursor: grabbing;
+   inset: 0;
+   position: fixed;
+   z-index: 5
```

#### 1229. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15828-L15833` → after: `L15571-L15573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15571-L15573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15571-L15573) · [Before (L15828-L15833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15828-L15833)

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

#### 1230. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15836-L15840` → after: `L15576-L15577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15576-L15577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15576-L15577) · [Before (L15836-L15840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15836-L15840)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   width: var(--collapsed-width)
+ .StoreRecipientStrip .StoreRecipientMeMenu .StoreRecipientMeCaret {
+   font-size: .7em
```

#### 1231. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15843-L15847` → after: `L15580-L15587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15580-L15587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15580-L15587) · [Before (L15843-L15847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15843-L15847)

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

#### 1232. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15850` → after: `L15590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15590) · [Before (L15850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15850)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections .CondensedSection {
+ .StoreRecipientStrip .StoreRecipientMeMenu .StoreRecipientMeMenuList .Dropdown-option {
```

#### 1233. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15854-L15857` → after: `L15593-L15595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15593-L15595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15593-L15595) · [Before (L15854-L15857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15854-L15857)

```diff
-   flex-direction: row;
-   gap: .3rem;
-   justify-content: center;
-   padding: .2rem .5rem
+   gap: .6rem;
+   min-height: 3.4rem;
+   padding: .4rem 1.4rem
```

#### 1234. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15860-L15865` → after: `L15598-L15603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15598-L15603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15598-L15603) · [Before (L15860-L15865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15860-L15865)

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

#### 1235. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15868-L15875` → after: `L15606-L15608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15606-L15608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15606-L15608) · [Before (L15868-L15875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15868-L15875)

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

#### 1236. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15878-L15879` → after: `L15611-L15614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15611-L15614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15611-L15614) · [Before (L15878-L15879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15878-L15879)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections .CondensedSection:first-of-type {
-   border-radius: 0 0 0 0
+ .StorePortrait .StoreRecipientStrip .StoreRecipientMeMenu .StoreRecipientMe {
+   min-width: 7rem;
+   padding: 0 1rem;
+   width: auto
```

#### 1237. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15882-L15884` → after: `L15617-L15622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15617-L15622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15617-L15622) · [Before (L15882-L15884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15882-L15884)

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

#### 1238. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15887-L15888` → after: `L15625-L15635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15625-L15635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15625-L15635) · [Before (L15887-L15888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15887-L15888)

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

#### 1239. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15891-L15893` → after: `L15638-L15639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15638-L15639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15638-L15639) · [Before (L15891-L15893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15891-L15893)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections .CondensedSection.CondensedSectionFriendRequests,
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections .CondensedSection.CondensedSectionOnlineFriends {
-   background-color: rgba(57, 73, 128, .4)
+ .Dropdown-control:hover {
+   box-shadow: 0 1px 0 rgba(0, 0, 0, .06)
```

#### 1240. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15896-L15897` → after: `L15642-L15653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15642-L15653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15642-L15653) · [Before (L15896-L15897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15896-L15897)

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

#### 1241. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15900-L15902` → after: `L15656-L15658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15656-L15658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15656-L15658) · [Before (L15900-L15902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15900-L15902)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar {
-   position: relative;
-   width: 100%
+ .is-open .Dropdown-arrow {
+   border-color: transparent transparent #999;
+   border-width: 0 5px 5px
```

#### 1242. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15905-L15906` → after: `L15661-L15665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15661-L15665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15661-L15665) · [Before (L15905-L15906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15905-L15906)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner {
-   background-color: #1d2540;
+ .Dropdown-menu {
+   -webkit-overflow-scrolling: touch;
+   background-color: #fff;
+   border: 1px solid #ccc;
+   box-shadow: 0 1px 0 rgba(0, 0, 0, .06);
```

#### 1243. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15908-L15911` → after: `L15667-L15668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15667-L15668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15667-L15668) · [Before (L15908-L15911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15908-L15911)

```diff
-   display: flex;
-   flex-direction: column;
-   height: 100%;
-   overflow-x: hidden;
+   margin-top: -1px;
+   max-height: 200px;
```

#### 1244. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15913-L15932` → after: `L15670-L15673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15670-L15673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15670-L15673) · [Before (L15913-L15932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15913-L15932)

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

#### 1245. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15935-L15937` → after: `L15676-L15680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15676-L15680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15676-L15680) · [Before (L15935-L15937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15935-L15937)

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

#### 1246. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15940-L15942` → after: `L15683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15683) · [Before (L15940-L15942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15940-L15942)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPeople,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection {
+ .Dropdown-option {
```

#### 1247. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15944` → after: `L15685-L15688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15685-L15688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15685-L15688) · [Before (L15944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15944)

```diff
-   width: 100%
+   color: rgba(51, 51, 51, .8);
+   cursor: pointer;
+   display: block;
+   padding: 8px 10px
```

#### 1248. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15947-L15953` → after: `L15691-L15693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15691-L15693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15691-L15693) · [Before (L15947-L15953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15947-L15953)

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

#### 1249. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15956-L15962` → after: `L15696-L15699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15696-L15699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15696-L15699) · [Before (L15956-L15962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15956-L15962)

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

#### 1250. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15965-L15973` → after: `L15702-L15707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15702-L15707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15702-L15707) · [Before (L15965-L15973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15965-L15973)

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

#### 1251. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15976-L15978` → after: `L15710-L15715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15710-L15715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15710-L15715) · [Before (L15976-L15978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15976-L15978)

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

#### 1252. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15981-L15982` → after: `L15718-L15721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15718-L15721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15718-L15721) · [Before (L15981-L15982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15981-L15982)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPeople::-webkit-scrollbar-track {
-   background-color: #1d2540
+ .BloxdDropdownControl.Dropdown-disabled {
+   color: #949494;
+   cursor: not-allowed;
+   opacity: .6
```

#### 1253. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15985-L15987` → after: `L15724-L15727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15724-L15727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15724-L15727) · [Before (L15985-L15987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15985-L15987)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPeople::-webkit-scrollbar-thumb {
-   background-color: #3c4b68;
-   border-radius: 0
+ .BloxdDropdownArrow {
+   border-color: #f6f6f6 transparent transparent;
+   top: 50%;
+   transform: translateY(-50%)
```

#### 1254. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15990-L15992` → after: `L15730-L15731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15730-L15731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15730-L15731) · [Before (L15990-L15992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15990-L15992)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection {
-   flex: 0 0 auto;
-   padding-bottom: .9rem
+ .is-open .BloxdDropdownArrow {
+   border-color: transparent transparent #f6f6f6
```

#### 1255. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15995-L15996` → after: `L15734-L15736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15734-L15736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15734-L15736) · [Before (L15995-L15996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15995-L15996)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection.SocialBarFooter {
-   margin-top: auto
+ .Dropdown-root {
+   position: relative;
+   white-space: nowrap
```

#### 1256. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L15999-L16001` → after: `L15739-L15764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15739-L15764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15739-L15764) · [Before (L15999-L16001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L15999-L16001)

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

#### 1257. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16004-L16005` → after: `L15767-L15769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15767-L15769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15767-L15769) · [Before (L16004-L16005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16004-L16005)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection.SocialBarSameNetwork .SocialSectionTitle {
-   color: #4ad98a
+ .Dropdown-control,
+ .Dropdown-control:hover {
+   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour)
```

#### 1258. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16008-L16009` → after: `L15772-L15773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15772-L15773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15772-L15773) · [Before (L16008-L16009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16008-L16009)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection.SocialBarSameNetwork .SocialSectionTitleLabel .svg-inline--fa {
-   margin-right: .3rem
+ .Dropdown-menu {
+   margin-top: .1rem
```

#### 1259. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16012-L16014` → after: `L15776-L15781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15776-L15781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15776-L15781) · [Before (L16012-L16014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16012-L16014)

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

#### 1260. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16017-L16022` → after: `L15784-L15787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15784-L15787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15784-L15787) · [Before (L16017-L16022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16017-L16022)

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

#### 1261. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16025-L16029` → after: `L15790-L15792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15790-L15792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15790-L15792) · [Before (L16025-L16029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16025-L16029)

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

#### 1262. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16032-L16035` → after: `L15795-L15796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15795-L15796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15795-L15796) · [Before (L16032-L16035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16032-L16035)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarIdentityTop .TitleContainer {
-   flex: 0 1 auto;
-   min-width: 0;
-   padding-right: .4rem
+ .Dropdown-option:hover {
+   background-color: transparent
```

#### 1263. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16038-L16039` → after: `L15799-L15802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15799-L15802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15799-L15802) · [Before (L16038-L16039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16038-L16039)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarIdentityTop .NotificationBellContainer {
-   padding: calc(1.3rem + var(--notchTop)) .5rem 0 0
+ @media(hover:hover) {
+   .Dropdown-option:hover {
+     background-color: rgba(57, 73, 128, .6)
+   }
```

#### 1264. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16042-L16043` → after: `L15805-L15806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15805-L15806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15805-L15806) · [Before (L16042-L16043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16042-L16043)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialSectionTitle {
-   padding: 0 .5rem .4rem
+ .Dropdown-option.pad-focused {
+   background-color: rgba(57, 73, 128, .6)
```

#### 1265. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16046-L16047` → after: `L15809-L15812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15809-L15812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15809-L15812) · [Before (L16046-L16047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16046-L16047)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .OwnProfilePreview {
-   flex: 0 0 auto
+ @media(hover:none) {
+   .Dropdown-option:active {
+     background-color: rgba(57, 73, 128, .6)
+   }
```

#### 1266. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16050-L16051` → after: `L15815-L15817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15815-L15817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15815-L15817) · [Before (L16050-L16051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16050-L16051)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarIdentity {
-   padding-bottom: 0
+ .Dropdown-option.is-selected {
+   background-color: #394980;
+   color: #82b3f5
```

#### 1267. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16054-L16058` → after: `L15820-L15821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15820-L15821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15820-L15821) · [Before (L16054-L16058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16054-L16058)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPartySection {
-   display: flex;
-   flex: 0 0 auto;
-   flex-direction: column;
-   width: 100%
+ .Dropdown-placeholder {
+   width: 5rem
```

#### 1268. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16061-L16062` → after: `L15824-L15828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15824-L15828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15824-L15828) · [Before (L16061-L16062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16061-L16062)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPartySection .PartyBar {
-   padding: 0 .5rem
+ .BloxdDropdownControl.BloxdDropdownCompact {
+   color: #d2d2d2;
+   font-size: .75rem;
+   overflow: visible;
+   padding: .15rem 1.5rem .15rem .5rem
```

#### 1269. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16065-L16067` → after: `L15831-L15836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15831-L15836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15831-L15836) · [Before (L16065-L16067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16065-L16067)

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

#### 1270. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16070-L16071` → after: `L15839-L15840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15839-L15840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15839-L15840) · [Before (L16070-L16071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16070-L16071)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPartySection:has(.PartyInformation) .SocialSectionTitle {
-   color: #cd9cea
+ .BloxdDropdownControl.BloxdDropdownCompact .Dropdown-placeholder {
+   width: auto
```

#### 1271. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16074-L16075` → after: `L15843-L15844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15843-L15844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15843-L15844) · [Before (L16074-L16075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16074-L16075)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPartySection:has(.PartyInformation) .PartyInformationMembers {
-   max-height: none
+ .BloxdDropdownControl.BloxdDropdownCompact .Dropdown-arrow {
+   right: .5rem
```

#### 1272. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16078-L16079` → after: `L15847-L15851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15847-L15851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15847-L15851) · [Before (L16078-L16079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16078-L16079)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPlayWithFriends {
-   padding-inline: .5rem
+ .BloxdDropdownControl.BloxdDropdownPlain {
+   background-image: none;
+   border-radius: 0;
+   overflow: visible;
+   text-shadow: none
```

#### 1273. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16082-L16085` → after: `L15854-L15856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15854-L15856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15854-L15856) · [Before (L16082-L16085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16082-L16085)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPlayWithFriends .PlayWithFriendsButton {
-   font-size: 1.3rem;
-   justify-content: center;
-   width: 100%
+ .BloxdDropdownControl.BloxdDropdownPlain,
+ .BloxdDropdownControl.BloxdDropdownPlain:hover {
+   box-shadow: none
```

#### 1274. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16088-L16094` → after: `L15859-L15860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15859-L15860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15859-L15860) · [Before (L16088-L16094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16088-L16094)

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

#### 1275. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16097` → after: `L15863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15863) · [Before (L16097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16097)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarBody .SocialBarHiddenLocationWarningContainer {
+ .BloxdDropdownControl.BloxdDropdownPlain .Dropdown-placeholder {
```

#### 1276. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16100-L16102` → after: `L15866-L15867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15866-L15867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15866-L15867) · [Before (L16100-L16102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16100-L16102)

```diff
-   justify-content: center;
-   padding-bottom: .5rem;
-   width: 100%
+   gap: .6rem;
+   width: auto
```

#### 1277. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16105-L16118` → after: `L15870-L15871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15870-L15871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15870-L15871) · [Before (L16105-L16118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16105-L16118)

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

#### 1278. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16121-L16123` → after: `L15874-L15878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15874-L15878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15874-L15878) · [Before (L16121-L16123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16121-L16123)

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

#### 1279. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16126` → after: `L15881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15881) · [Before (L16126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16126)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarBody .SocialBarLoadingContainer {
+ .BloxdDropdownMenu.BloxdDropdownCompactMenu .Dropdown-option {
```

#### 1280. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16129-L16132` → after: `L15884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15884) · [Before (L16129-L16132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16129-L16132)

```diff
-   font-size: 2rem;
-   justify-content: center;
-   padding: 1rem 0;
-   width: 100%
+   padding: .3rem .5rem
```

#### 1281. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16135-L16138` → after: `L15887-L15892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15887-L15892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15887-L15892) · [Before (L16135-L16138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16135-L16138)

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

#### 1282. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16141-L16145` → after: `L15895-L15896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15895-L15896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15895-L15896) · [Before (L16141-L16145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16141-L16145)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarBody .SocialBarNetworkPlayers {
-   box-sizing: border-box;
-   flex: 0 0 auto;
-   padding: 0 .5rem;
-   width: 100%
+ .BloxdDropdownWrapper {
+   display: contents
```

#### 1283. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16148-L16149` → after: `L15899-L15901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15899-L15901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15899-L15901) · [Before (L16148-L16149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16148-L16149)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriendsHeader {
-   padding-bottom: 0
+ .BloxdDropdownWrapper .Dropdown-control:focus-visible {
+   outline: 2px solid #ffb914;
+   outline-offset: -2px
```

#### 1284. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16152-L16153` → after: `L15904-L15905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15904-L15905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15904-L15905) · [Before (L16152-L16153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16152-L16153)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriendsHeader.SocialBarFriendsHeaderAlone {
-   padding-bottom: .9rem
+ .BloxdDropdownWrapper .Dropdown-option.KeyboardActiveOption {
+   background-color: rgba(57, 73, 128, .6)
```

#### 1285. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16156-L16159` → after: `L15908-L15909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15908-L15909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15908-L15909) · [Before (L16156-L16159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16156-L16159)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends {
-   flex: 0 0 auto;
-   overflow: hidden;
-   padding: .5rem
+ .BloxdDropdownWrapper.RevealsOnOpen .Dropdown-menu {
+   scroll-margin-bottom: calc(var(--notchBottom) + .5rem)
```

#### 1286. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16162-L16167` → after: `L15912-L15920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15912-L15920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15912-L15920) · [Before (L16162-L16167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16162-L16167)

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

#### 1287. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16170-L16172` → after: `L15923-L15927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15923-L15927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15923-L15927) · [Before (L16170-L16172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16170-L16172)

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

#### 1288. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16175` → after: `L15930-L15931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15930-L15931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15930-L15931) · [Before (L16175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16175)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsAddOnly .SocialBarFriendsAddButtons {
+ .FriendGiftPicker {
+   --pickerHeight: 4rem;
```

#### 1289. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16179-L16184` → after: `L15935-L15937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15935-L15937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15935-L15937) · [Before (L16179-L16184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16179-L16184)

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

#### 1290. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16187-L16189` → after: `L15940-L15943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15940-L15943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15940-L15943) · [Before (L16187-L16189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16187-L16189)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsEmptyMessage,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsPlaceholderRows {
-   grid-area: 1/1
+ @media(pointer:coarse) {
+   .FriendGiftPicker {
+     gap: .8rem
+   }
```

#### 1291. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16192` → after: `L15946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15946) · [Before (L16192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16192)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsPlaceholderRows {
+ .FriendGiftPicker .FriendGiftPickerBox {
```

#### 1292. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16194-L16197` → after: `L15948-L15949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15948-L15949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15948-L15949) · [Before (L16194-L16197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16194-L16197)

```diff
-   flex-direction: column;
-   gap: .5rem;
-   -webkit-mask-image: linear-gradient(180deg, rgba(0, 0, 0, .6), transparent);
-   mask-image: linear-gradient(180deg, rgba(0, 0, 0, .6), transparent)
+   min-width: 0;
+   position: relative
```

#### 1293. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16200` → after: `L15952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15952) · [Before (L16200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16200)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsPlaceholderRows .SocialBarFriendsPlaceholderRow {
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger {
```

#### 1294. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16202` → after: `L15954-L15957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15954-L15957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15954-L15957) · [Before (L16202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16202)

```diff
-   border-radius: 0;
+   background: none;
+   background-color: #2e3a66;
+   border: .2rem solid #3c4b68;
+   box-sizing: content-box;
```

#### 1295. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16206-L16207` → after: `L15968-L15977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15968-L15977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15968-L15977) · [Before (L16206-L16207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16206-L16207)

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

#### 1296. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16210-L16214` → after: `L15980-L15982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15980-L15982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15980-L15982) · [Before (L16210-L16214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16210-L16214)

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

#### 1297. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16217-L16221` → after: `L15985-L15988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15985-L15988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15985-L15988) · [Before (L16217-L16221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16217-L16221)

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

#### 1298. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16224-L16227` → after: `L15991-L15992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15991-L15992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15991-L15992) · [Before (L16224-L16227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16224-L16227)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsPlaceholderRows .SocialBarFriendsPlaceholderRow .SocialBarFriendsPlaceholderLines .SocialBarFriendsPlaceholderLine {
-   background-color: hsla(0, 0%, 96%, .12);
-   height: .5rem;
-   width: 55%
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger:not(:disabled).pad-focused {
+   border-color: rgba(255, 185, 20, .6)
```

#### 1299. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16230-L16231` → after: `L15995-L15998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR15995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L15995-L15998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L15995-L15998) · [Before (L16230-L16231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16230-L16231)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsPlaceholderRows .SocialBarFriendsPlaceholderRow .SocialBarFriendsPlaceholderLines .SocialBarFriendsPlaceholderLine+.SocialBarFriendsPlaceholderLine {
-   width: 35%
+ @media(hover:none) {
+   .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger:not(:disabled):active {
+     border-color: rgba(255, 185, 20, .6)
+   }
```

#### 1300. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16234-L16242` → after: `L16001-L16003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16001-L16003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16001-L16003) · [Before (L16234-L16242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16234-L16242)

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

#### 1301. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16245-L16247` → after: `L16006-L16007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16006-L16007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16006-L16007) · [Before (L16245-L16247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16245-L16247)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsEmptyMessage .SocialBarFriendsEmptyText {
-   color: #d2d2d2;
-   font-size: 1rem
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger.FriendGiftPickerPulse {
+   animation: storeSearchPulse .5s ease-in-out 3
```

#### 1302. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16250-L16254` → after: `L16010-L16012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16010-L16012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16010-L16012) · [Before (L16250-L16254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16250-L16254)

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

#### 1303. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16257-L16259` → after: `L16015-L16018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16015-L16018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16015-L16018) · [Before (L16257-L16259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16257-L16259)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions {
-   flex: 0 0 auto;
-   width: 100%
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger .FriendGiftPickerIcon {
+   color: #ffb914;
+   flex-shrink: 0;
+   font-size: 1.4rem
```

#### 1304. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16262-L16269` → after: `L16021-L16026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16021-L16026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16021-L16026) · [Before (L16262-L16269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16262-L16269)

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

#### 1305. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16272-L16277` → after: `L16029-L16030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16029-L16030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16029-L16030) · [Before (L16272-L16277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16272-L16277)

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

#### 1306. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16280-L16285` → after: `L16033-L16038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16033-L16038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16033-L16038) · [Before (L16280-L16285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16280-L16285)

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

#### 1307. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16288-L16293` → after: `L16041-L16044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16041-L16044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16041-L16044) · [Before (L16288-L16293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16288-L16293)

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

#### 1308. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16296-L16300` → after: `L16047-L16051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16047-L16051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16047-L16051) · [Before (L16296-L16300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16296-L16300)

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

#### 1309. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16303-L16320` → after: `L16054-L16055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16054-L16055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16054-L16055) · [Before (L16303-L16320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16303-L16320)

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

#### 1310. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16323-L16326` → after: `L16058-L16077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16058-L16077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16058-L16077) · [Before (L16323-L16326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16323-L16326)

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

#### 1311. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16329-L16331` → after: `L16080-L16084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16080-L16084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16080-L16084) · [Before (L16329-L16331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16329-L16331)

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

#### 1312. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16335-L16337` → after: `L16088-L16090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16088-L16090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16088-L16090) · [Before (L16335-L16337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16335-L16337)

```diff
- @supports not (overflow-x:clip) {
-   .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarActionButton:not(.NewButton) {
-     overflow-y: hidden
+ @media(hover:hover) {
+   .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerClear:hover {
+     color: #fff
```

#### 1313. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16341-L16353` → after: `L16094-L16095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16094-L16095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16094-L16095) · [Before (L16341-L16353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16341-L16353)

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

#### 1314. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16356-L16358` → after: `L16098-L16101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16098-L16101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16098-L16101) · [Before (L16356-L16358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16356-L16358)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarActionsRow.SocialBarActionsRowDeal .SocialBarActionButton {
-   height: auto;
-   min-height: 3.1rem
+ @media(hover:none) {
+   .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerClear:active {
+     color: #fff
+   }
```

#### 1315. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16361-L16362` → after: `L16104-L16108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16104-L16108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16104-L16108) · [Before (L16361-L16362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16361-L16362)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarShopButton .SocialBarShopLabel {
-   align-items: center;
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu {
+   background-color: #3c4b68;
+   border: .2rem solid #101010;
+   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+   box-sizing: border-box;
```

#### 1316. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16365-L16367` → after: `L16111-L16119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16111-L16119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16111-L16119) · [Before (L16365-L16367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16365-L16367)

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

#### 1317. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16370-L16373` → after: `L16122-L16124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16122-L16124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16122-L16124) · [Before (L16370-L16373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16370-L16373)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarShopButton .SocialBarShopLabel .SocialBarShopLine {
-   align-items: center;
-   display: flex;
-   gap: .5rem
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu::-webkit-scrollbar {
+   height: 6px;
+   width: 6px
```

#### 1318. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16376-L16379` → after: `L16127-L16128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16127-L16128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16127-L16128) · [Before (L16376-L16379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16376-L16379)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarDealChipRow {
-   display: flex;
-   justify-content: flex-end;
-   margin-top: .3rem
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu::-webkit-scrollbar-track {
+   background-color: #171d33
```

#### 1319. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16382-L16386` → after: `L16131-L16133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16131-L16133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16131-L16133) · [Before (L16382-L16386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16382-L16386)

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

#### 1320. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16390-L16393` → after: `L16137-L16138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16137-L16138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16137-L16138) · [Before (L16390-L16393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16390-L16393)

```diff
-   .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarDealChipRow .SocialBarDealChipButton {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
+   .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu {
+     max-height: min(var(--menuRoom, 100vh), 242px + 1.2rem)
```

#### 1321. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16397-L16398` → after: `L16142-L16144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16142-L16144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16142-L16144) · [Before (L16397-L16398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16397-L16398)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .HomeLinkButtons {
-   padding: 0 .5rem
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu.FriendGiftPickerMenuPlaced {
+   animation: friendGiftPickerMenuPop .15s ease-out;
+   visibility: visible
```

#### 1322. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16401-L16402` → after: `L16147-L16148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16147-L16148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16147-L16148) · [Before (L16401-L16402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16401-L16402)

```diff
- .OwnProfilePreview {
-   align-items: stretch;
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu .FriendGiftPickerOption {
+   align-items: center;
```

#### 1323. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16405-L16406` → after: `L16152-L16156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16152-L16156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16152-L16156) · [Before (L16405-L16406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16405-L16406)

```diff
-   flex-direction: column;
-   margin: .8rem .5rem
+   flex-shrink: 0;
+   font-size: 1.3rem;
+   min-height: 4rem;
+   overflow: hidden;
+   padding: .2rem .6rem
```

#### 1324. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16409-L16411` → after: `L16159-L16162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16159-L16162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16159-L16162) · [Before (L16409-L16411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16409-L16411)

```diff
- .OwnProfilePreview .OwnProfilePreviewTop {
-   align-items: stretch;
-   display: flex;
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu .FriendGiftPickerOption .ProfilePreview {
+   align-items: center;
+   flex: 1 1 auto;
+   font-size: inherit;
```

#### 1325. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16415-L16419` → after: `L16166-L16167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16166-L16167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16166-L16167) · [Before (L16415-L16419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16415-L16419)

```diff
- .OwnProfilePreview .OwnProfilePreviewCardWithEdit {
-   align-items: stretch;
-   display: flex;
-   flex: 1 1 auto;
-   min-width: 0
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu .FriendGiftPickerOption .ProfilePreview .ProfilePicture {
+   font-size: .8em
```

#### 1326. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16422-L16426` → after: `L16170-L16172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16170-L16172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16170-L16172) · [Before (L16422-L16426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16422-L16426)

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

#### 1327. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16429-L16433` → after: `L16175-L16178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16175-L16178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16175-L16178) · [Before (L16429-L16433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16429-L16433)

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

#### 1328. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16436-L16439` → after: `L16181-L16187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16181-L16187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16181-L16187) · [Before (L16436-L16439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16436-L16439)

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

#### 1329. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16442-L16445` → after: `L16191-L16201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16191-L16201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16191-L16201) · [Before (L16442-L16445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16442-L16445)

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

#### 1330. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16449-L16453` → after: `L16205-L16215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16205-L16215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16205-L16215) · [Before (L16449-L16453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16449-L16453)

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

#### 1331. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16458-L16465` → after: `L16218-L16226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16218-L16226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16218-L16226) · [Before (L16458-L16465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16458-L16465)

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

#### 1332. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16469-L16471` → after: `L16230-L16231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16230-L16231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16230-L16231) · [Before (L16469-L16471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16469-L16471)

```diff
-   .OwnProfilePreview .OwnProfilePreviewEdit:hover {
-     background-color: rgba(57, 73, 128, .6);
-     color: #fff
+   .TextLinkButton.FriendGiftPickerTypeName:hover {
+     color: #f6f6f6
```

#### 1333. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16475-L16477` → after: `L16235-L16236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16235-L16236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16235-L16236) · [Before (L16475-L16477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16475-L16477)

```diff
- .OwnProfilePreview .OwnProfilePreviewEdit.pad-focused {
-   background-color: rgba(57, 73, 128, .6);
-   color: #fff
+ .TextLinkButton.FriendGiftPickerTypeName.pad-focused {
+   color: #f6f6f6
```

#### 1334. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16481-L16483` → after: `L16240-L16241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16240-L16241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16240-L16241) · [Before (L16481-L16483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16481-L16483)

```diff
-   .OwnProfilePreview .OwnProfilePreviewEdit:active {
-     background-color: rgba(57, 73, 128, .6);
-     color: #fff
+   .TextLinkButton.FriendGiftPickerTypeName:active {
+     color: #f6f6f6
```

#### 1335. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16487-L16490` → after: `L16245-L16249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16245-L16249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16245-L16249) · [Before (L16487-L16490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16487-L16490)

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

#### 1336. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16493-L16499` → after: `L16252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16252) · [Before (L16493-L16499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16493-L16499)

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

#### 1337. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16501-L16512` → after: `L16254-L16255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16254-L16255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16254-L16255) · [Before (L16501-L16512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16501-L16512)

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

#### 1338. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16516-L16521` → after: `L16259-L16260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16259-L16260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16259-L16260) · [Before (L16516-L16521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16516-L16521)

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

#### 1339. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L16525-L16528` → after: `L16264-L16266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR16264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L16264-L16266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L16264-L16266) · [Before (L16525-L16528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L16525-L16528)

```diff
- .OwnProfilePreview .OwnProfilePreviewSettingsButton {
-   color: #adadad;
-   cursor: pointer;
-   transition: color .2s, background-color .2s
+ .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientNameColumn .StoreRecipientSearch {
+   flex: 0 0 auto;
+   max-width: none
```
