# Changed — Bundle Modifications Report (Part 001 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `1 / 210` (**354** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [Part 002 →](part-002.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/css/108.css` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/css/108.css` (151 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0)

#### 1. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L1-L12` → after: `L1-L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L1-L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L1-L4) · [Before (L1-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L1-L12)

```diff
- .FullScreenMenu {
-   align-self: stretch;
-   box-sizing: border-box;
-   color: #fff;
-   display: flex;
-   flex: 1 1;
-   flex-direction: column;
-   min-height: 0;
-   overflow: hidden;
-   padding: var(--menuBarBottom, 0) 0 0 var(--notchLeft);
-   pointer-events: all;
-   width: 100%
+ .BottomScreenMessage {
+   font-size: 2rem;
+   font-weight: 600;
+   position: relative
```

#### 2. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L15-L21` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L7-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L7-L8) · [Before (L15-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L15-L21)

```diff
- .FullScreenMenu.FullScreenMenuBleed {
-   --menuBleed-left: var(--notchLeft);
-   --menuBleed-right: var(--notchRight);
-   --menuBleed-bottom: var(--notchBottom);
-   padding-bottom: var(--notchBottom);
-   padding-right: var(--notchRight);
-   width: calc(100% + var(--notchRight))
+ .BottomScreenMessage.Error {
+   color: #ff9d87
```

#### 3. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L24-L25` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L11-L12) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L24-L25)

```diff
- .FullScreenMenu.FullScreenMenuClearFoot {
-   padding-bottom: var(--notchBottom)
+ .BottomScreenMessage.Success {
+   color: #87ff9d
```

#### 4. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L28-L40` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L15-L16) · [Before (L28-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L28-L40)

```diff
- .TabbedMenu {
-   --tabbedMenuCornerClear: calc(var(--menuCornerBottom) - var(--notchTop));
-   align-self: stretch;
-   box-sizing: border-box;
-   color: #fff;
-   display: flex;
-   flex: 1 1;
-   min-height: 0;
-   overflow: hidden;
-   padding: var(--menuBarBottom, 0) 0 0 var(--notchLeft);
-   padding-left: 0;
-   pointer-events: all;
-   width: 100%
+ .BottomScreenMessage.Warning {
+   color: #ffff87
```

#### 5. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L43-L49` → after: `L19-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L19-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L19-L24) · [Before (L43-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L43-L49)

```diff
- .TabbedMenu .TabbedMenuSide {
-   background-color: #1d2540;
-   display: flex;
-   flex: none;
-   flex-direction: column;
-   font-size: max(1.4rem, 15px);
-   max-width: 30%
+ .BottomScreenMessage {
+   margin-bottom: 10px;
+   text-align: center;
+   text-shadow: 1px 1px 0 #000;
+   visibility: visible;
+   z-index: 1
```

#### 6. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L52-L53` → after: `L27-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L27-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L27-L35) · [Before (L52-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L52-L53)

```diff
- .TabbedMenu .TabbedMenuSide .MenuPageLeave {
-   margin: var(--menuCornerTop) 0 var(--menuCornerTop) var(--notchLeft)
+ .BottomScreenMessage.Raised {
+   font-size: min(2rem, 4.2vw);
+   left: 0;
+   margin: 0;
+   padding: 0 8px;
+   pointer-events: none;
+   position: fixed;
+   right: 0;
+   top: 34%
```

#### 7. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L56-L57` → after: `L38-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L38-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L38-L50) · [Before (L56-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L56-L57)

```diff
- .TabbedMenu .TabbedMenuSide .MenuPageLeave+.TabbedMenuTabs {
-   padding-top: 0
+ .ControlsTutorialDiv {
+   background-color: rgba(46, 58, 102, .5);
+   bottom: 5rem;
+   color: #fff;
+   display: flex;
+   flex-direction: row;
+   font-size: 3rem;
+   gap: 2rem;
+   left: 50%;
+   padding: 1rem;
+   position: absolute;
+   transform: translateX(-50%);
+   z-index: 7
```

#### 8. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L60-L69` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L53-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L53-L54) · [Before (L60-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L60-L69)

```diff
- .TabbedMenu .TabbedMenuSide .TabbedMenuTabs {
-   box-sizing: border-box;
-   display: flex;
-   flex: 1 1;
-   flex-direction: column;
-   min-height: 0;
-   overflow-x: hidden;
-   overflow-y: auto;
-   padding: var(--menuCornerTop) 0 calc(1rem + var(--notchBottom)) var(--notchLeft);
-   position: relative
+ .ControlsTutorialDiv.Covered {
+   visibility: hidden
```

#### 9. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L72-L73` → after: `L57-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L57-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L57-L59) · [Before (L72-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L72-L73)

```diff
- .TabbedMenu .TabbedMenuSide .TabbedMenuTabs .MenuSideBarBody {
-   flex: none
+ .ControlsTutorialDiv .KeyHeader {
+   margin-bottom: 1rem;
+   text-align: center
```

#### 10. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L76-L79` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L62-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L62-L63) · [Before (L76-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L76-L79)

```diff
- @media(max-height:500px) {
-   .TabbedMenu .TabbedMenuSide .TabbedMenuTabs .MenuSideBarTabs {
-     gap: 0
-   }
+ .ControlsTutorialDiv .WasdKeysTopRow {
+   margin: auto
```

#### 11. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L82-L83` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L66) · [Before (L82-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L82-L83)

```diff
- .TabbedMenu .TabbedMenuContent {
-   box-sizing: border-box;
+ .ControlsTutorialDiv .WasdKeysBottomRow {
```

#### 12. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L85-L88` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L68-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L68-L69) · [Before (L85-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L85-L88)

```diff
-   flex: 1 1;
-   flex-direction: column;
-   min-width: 0;
-   padding-top: var(--notchTop)
+   flex-direction: row;
+   gap: .5rem
```

#### 13. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L91-L93` → after: `L72-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L72-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L72-L75) · [Before (L91-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L91-L93)

```diff
- .TabbedMenu.TabbedMenuTabsInBar,
- .TabbedMenu.TabbedMenuUnderBar {
-   --tabbedMenuCornerClear: 0px
+ .ControlsTutorialDiv .KeyControlDiv {
+   display: flex;
+   flex-direction: column;
+   gap: .5rem
```

#### 14. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L96-L98` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L78-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L78-L79) · [Before (L96-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L96-L98)

```diff
- .TabbedMenu.TabbedMenuTabsInBar .TabbedMenuContent,
- .TabbedMenu.TabbedMenuUnderBar .TabbedMenuContent {
-   padding-top: 0
+ .ControlsTutorialDiv .KeyControlDiv .ControllerButtonRepresentation {
+   --pad-glyph-size: 1em
```

#### 15. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L101-L102` → after: `L82-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L82-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L82-L88) · [Before (L101-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L101-L102)

```diff
- .TabbedMenu.TabbedMenuTabsInBar {
-   padding-left: var(--notchLeft)
+ @media(min-height:800px) {
+   .BottomCentre:has(>.MiddleTextBottom .MiddleText)>.ControlsTutorialDiv {
+     align-self: center;
+     margin-bottom: 1rem;
+     position: static;
+     transform: none
+   }
```

#### 16. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L105-L106` → after: `L91-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L91-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L91-L93) · [Before (L105-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L105-L106)

```diff
- .TabbedMenu.TabbedMenuUnderBar .TabbedMenuSide .TabbedMenuTabs {
-   padding-top: 1rem
+ .TouchHand {
+   filter: drop-shadow(.2rem .25rem 0 rgba(0, 0, 0, .32));
+   position: absolute
```

#### 17. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L109-L116` → after: `L96-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L96-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L96-L98) · [Before (L109-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L109-L116)

```diff
- .MenuBarTabs {
-   display: flex;
-   font-size: 1.2rem;
-   min-width: 0;
-   overflow-x: auto;
-   overflow-y: hidden;
-   position: relative;
-   scrollbar-width: none
+ .TouchHand path {
+   fill: #fff;
+   stroke: #1d2540
```

#### 18. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L119-L120` → after: `L101-L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L101-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L101-L119) · [Before (L119-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L119-L120)

```diff
- .MenuBarTabs::-webkit-scrollbar {
-   display: none
+ .TouchControlsCard {
+   background-color: rgba(40, 51, 90, .85);
+   color: #fff;
+   display: flex;
+   flex-wrap: wrap;
+   font-size: 1.3rem;
+   font-weight: 700;
+   gap: 1rem;
+   justify-content: center;
+   left: 50%;
+   max-width: calc(100vw - 12rem);
+   padding: 1rem 1.2rem;
+   pointer-events: none;
+   position: fixed;
+   text-align: center;
+   top: 22%;
+ ... (3 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L123-L128` → after: `L122-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L122-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L122-L123) · [Before (L123-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L123-L128)

```diff
- .MenuBarTabs .SegmentedToggle {
-   background: none;
-   border: none;
-   box-shadow: none;
-   gap: .4rem;
-   margin: 0 auto
+ .TouchControlsCard.Covered {
+   visibility: hidden
```

#### 20. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L131` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L126) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L131)

```diff
- .MenuBarTabs .SegmentedToggle .SegmentedToggleOption {
+ .TouchControlsCard .TouchCardTile {
```

#### 21. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L137-L141` → after: `L129-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L129-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L129-L131) · [Before (L137-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L137-L141)

```diff
-   font-weight: 800;
-   justify-content: center;
-   min-width: 4em;
-   padding: 0 1.2em;
-   transition: background-color .12s, color .12s, box-shadow .12s
+   flex-direction: column;
+   gap: .5rem;
+   width: 6.5rem
```

#### 22. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L144-L149` → after: `L134-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L134-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L134-L138) · [Before (L144-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L144-L149)

```diff
- @media(hover:hover) {
-   .MenuBarTabs .SegmentedToggle .SegmentedToggleOption:hover {
-     background-color: #394980;
-     box-shadow: inset 0 -.2rem 0 #b3820e;
-     color: #fff
-   }
+ .TouchControlsCard .TouchCardPicture {
+   background-color: rgba(57, 73, 128, .4);
+   height: 5.5rem;
+   position: relative;
+   width: 5.5rem
```

#### 23. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L152-L155` → after: `L141-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L141-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L141-L148) · [Before (L152-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L152-L155)

```diff
- .MenuBarTabs .SegmentedToggle .SegmentedToggleOption.pad-focused {
-   background-color: #394980;
-   box-shadow: inset 0 -.2rem 0 #b3820e;
-   color: #fff
+ .TouchControlsCard .TouchCardPicture .TouchCardMark {
+   border: 3px solid #d2d2d2;
+   height: 2.4rem;
+   left: 50%;
+   position: absolute;
+   top: 50%;
+   transform: translate(-50%, -50%);
+   width: 2.4rem
```

#### 24. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L158-L163` → after: `L151-L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L151-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L151-L154) · [Before (L158-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L158-L163)

```diff
- @media(hover:none) {
-   .MenuBarTabs .SegmentedToggle .SegmentedToggleOption:active {
-     background-color: #394980;
-     box-shadow: inset 0 -.2rem 0 #b3820e;
-     color: #fff
-   }
+ .TouchControlsCard .TouchCardPicture .TouchHand {
+   left: 45%;
+   top: 45%;
+   width: 2.8rem
```

#### 25. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L166-L170` → after: `L157-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L157-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L157-L160) · [Before (L166-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L166-L170)

```diff
- .MenuBarTabs .SegmentedToggle .SegmentedToggleOption.SegmentedToggleOptionSelected {
-   background-color: #3c4b68;
-   box-shadow: inset 0 -.3rem 0 #ffb914;
-   color: #ffb914;
-   cursor: default
+ .TouchControlsCard .TouchCardPicture.Stick .TouchCardMark {
+   border-radius: 50%;
+   height: 4rem;
+   width: 4rem
```

#### 26. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L173-L178` → after: `L163-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L163-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L163-L167) · [Before (L173-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L173-L178)

```diff
- .MenuBarTabs .SegmentedToggle .SegmentedToggleOption:active,
- .MenuBarTabs .SegmentedToggle .SegmentedToggleOption[data-pressing] {
-   background-color: #2d384e;
-   box-shadow: inset 0 -.3rem 0 #ffb914;
-   color: #ffb914;
-   transition: none
+ .TouchControlsCard .TouchCardPicture.Swipe .TouchCardMark {
+   border-style: dashed;
+   border-width: 2px;
+   height: 0;
+   width: 4.4rem
```

#### 27. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L181-L182` → after: `L170-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L170-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L170-L171) · [Before (L181-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L181-L182)

```diff
- .MenuBarTabs .SegmentedToggle .SegmentedToggleOption:not(:first-child) {
-   border-left: none
+ .TouchControlsCard .TouchCardPicture.Hold .TouchCardMark {
+   border-color: #ffd572
```

#### 28. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L185-L188` → after: `L174-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L174-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L174-L176) · [Before (L185-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L185-L188)

```diff
- @media(max-width:600px) {
-   .MenuBarTabs .SegmentedToggle .SegmentedToggleOption {
-     padding: 0 1em
-   }
+ .TouchControlsCard .TouchCardPicture.Jump .TouchCardMark {
+   background-color: #1d2540
+ }
```

#### 29. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L190-L192` → after: `L178-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L178-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L178-L183) · [Before (L190-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L190-L192)

```diff
-   .MenuBarTabs .SegmentedToggle .SegmentedToggleOption:not(.SegmentedToggleOptionSelected) .MenuBarTabLabel {
-     display: none
-   }
+ .TouchControlsCard .TouchCardPicture.Jump .TouchCardMark:after {
+   content: "⇧";
+   font-size: 1.6rem;
+   inset: 0;
+   line-height: 2.1rem;
+   position: absolute
```

#### 30. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L195-L198` → after: `L186-L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L186-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L186-L190) · [Before (L195-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L195-L198)

```diff
- .MenuBarTabsDropdown {
-   align-self: flex-start;
-   font-size: 1.2rem;
-   min-width: 0
+ .TouchControlsCoach {
+   inset: 0;
+   pointer-events: none;
+   position: fixed;
+   z-index: 7
```

#### 31. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L201-L202` → after: `L193-L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L193-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L193-L194) · [Before (L201-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L201-L202)

```diff
- .MenuBarTabsDropdown .Dropdown-root {
-   min-width: 0
+ .TouchControlsCoach.Covered {
+   visibility: hidden
```

#### 32. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L205-L212` → after: `L197-L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L197-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L197-L201) · [Before (L205-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L205-L212)

```diff
- .MenuBarTabsDropdown .BloxdDropdownControl {
-   align-items: center;
-   box-sizing: border-box;
-   color: #ffb914;
-   display: flex;
-   font-weight: 800;
-   height: max(4rem, 48px);
-   padding: 0 2.6em 0 1em
+ .TouchControlsCoach .TouchCoachTarget {
+   height: 7rem;
+   position: absolute;
+   transform: translate(-50%, -50%);
+   width: 7rem
```

#### 33. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L215-L217` → after: `L204-L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L204-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L204-L208) · [Before (L215-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L215-L217)

```diff
- .MenuBarTabsDropdown .BloxdDropdownControl,
- .MenuBarTabsDropdown .BloxdDropdownControl:hover {
-   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour), inset 0 -.3rem 0 #ffb914
+ .TouchControlsCoach .TouchCoachRipple {
+   animation: TouchCoachRipple 1.4s ease-out infinite;
+   border: 4px solid #ffce5b;
+   inset: 0;
+   position: absolute
```

#### 34. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L220-L222` → after: `L211-L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L211-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L211-L214) · [Before (L220-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L220-L222)

```diff
- .MenuBarTabsDropdown .BloxdDropdownControl .Dropdown-placeholder {
-   min-width: 0;
-   width: auto
+ .TouchControlsCoach .TouchHand {
+   left: 40%;
+   top: 40%;
+   width: 4.5rem
```

#### 35. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L225-L226` → after: `L217-L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L217-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L217-L228) · [Before (L225-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L225-L226)

```diff
- .MenuBarTabsDropdown .MenuBarTabsDropdownMenu {
-   min-width: 100%;
+ .TouchControlsCoach .TouchCoachLabel {
+   background-color: rgba(40, 51, 90, .85);
+   color: #fff;
+   font-size: 1.6rem;
+   font-weight: 700;
+   left: 50%;
+   max-width: calc(100vw - 12rem);
+   padding: .6rem 1.2rem;
+   position: absolute;
+   text-align: center;
+   top: 18%;
+   transform: translateX(-50%);
```

#### 36. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L230-L236` → after: `L232-L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L232-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L232-L234) · [Before (L230-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L230-L236)

```diff
- .MenuBarTabs .MenuBarTab,
- .MenuBarTabsDropdown .MenuBarTab {
-   align-items: center;
-   display: flex;
-   gap: .5em;
-   min-width: 0;
-   white-space: nowrap
+ .TouchControlsCoach .TouchCoachLabel .TouchCoachCount {
+   color: #ffd572;
+   margin-right: .7rem
```

#### 37. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L239-L243` → after: `L237-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L237-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L237-L239) · [Before (L239-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L239-L243)

```diff
- .MenuBarTabs .MenuBarTab .MenuBarTabLabel,
- .MenuBarTabsDropdown .MenuBarTab .MenuBarTabLabel {
-   overflow-x: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
+ .TouchControlsCoach.Step-move .TouchCoachTarget {
+   height: 4.5rem;
+   width: 4.5rem
```

#### 38. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L246-L247` → after: `L242-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L242-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L242-L245) · [Before (L246-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L246-L247)

```diff
- .MenuBarTabIcon {
-   display: contents
+ .TouchControlsCoach.Step-move .TouchCoachTarget .TouchHand {
+   animation: TouchCoachPointLeft 1.2s ease-in-out infinite;
+   left: 0;
+   top: 0
```

#### 39. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L250-L252` → after: `L248-L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L248-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L248-L250) · [Before (L250-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L250-L252)

```diff
- .MenuPageLeave {
-   flex-shrink: 0;
-   height: 4rem
+ .TouchControlsCoach.Step-look .TouchCoachTarget {
+   left: 68%;
+   top: 45%
```

#### 40. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L255-L260` → after: `L253-L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L253-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L253-L255) · [Before (L255-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L255-L260)

```diff
- @media(pointer:coarse) {
-   .MenuPageLeave:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+ .TouchControlsCoach.Step-look .TouchCoachTarget .TouchCoachRipple {
+   left: -3.5rem;
+   width: 14rem
```

#### 41. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L263-L266` → after: `L258-L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L258-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L258-L259) · [Before (L263-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L263-L266)

```diff
- @media(max-width:600px) {
-   .MenuPageLeave {
-     height: max(4rem, 48px)
-   }
+ .TouchControlsCoach.Step-look .TouchCoachTarget .TouchHand {
+   animation: TouchCoachSwipe 1.8s ease-in-out infinite
```

#### 42. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L269-L275` → after: `L262-L9731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L262-L9731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L262-L9731) · [Before (L269-L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L269-L275)

```diff
- .MenuPageLeave .MenuPageLeaveLabel {
-   --leaveLabelGap: 0.5em;
-   align-items: center;
-   display: flex;
-   gap: var(--leaveLabelGap);
-   justify-content: center;
-   min-width: 0
+ .TouchControlsCoach.Step-break .TouchCoachTarget {
+   left: 58%;
+   top: 46%
+ }
+ 
+ .TouchControlsCoach.Step-break .TouchCoachTarget .TouchHand {
+   animation: TouchCoachHold 1.6s ease-in-out infinite
+ }
+ 
+ .TouchControlsCoach.Step-done .TouchCoachLabel .TouchCoachCount {
+   color: #1dd06d
+ }
+ 
+ @keyframes TouchCoachRipple {
+   0% {
+     opacity: 1;
+ ... (9454 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L282-L293` → after: `L9738-L12574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R9738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L9738-L12574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L9738-L12574) · [Before (L282-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L282-L293)

```diff
- @media(max-width:600px), (orientation:portrait) {
-   .MenuPageLeave.MenuPageLeaveInBar .LeaveLobbyText {
-     border: 0;
-     clip-path: inset(50%);
-     flex-shrink: 0;
-     margin-inline-end: calc(-1px - var(--leaveLabelGap));
-     max-height: 1px;
-     max-width: 1px;
-     overflow: hidden;
-     padding: 0;
-     white-space: nowrap
-   }
+ @media(max-width:600px), (orientation:portrait) {
+   .MenuPageLeave.MenuPageLeaveInBar .LeaveLobbyText {
+     border: 0;
+     clip-path: inset(50%);
+     flex-shrink: 0;
+     margin-inline-end: calc(-1px - var(--leaveLabelGap));
+     max-height: 1px;
+     max-width: 1px;
+     overflow: hidden;
+     padding: 0;
+     white-space: nowrap
+   }
+ }
+ 
+ .MenuSideBarBody {
+   box-sizing: border-box;
+ ... (2821 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L296-L297` → after: `L12577-L12593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R12577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L12577-L12593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L12577-L12593) · [Before (L296-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L296-L297)

```diff
- .MenuSideBarBody {
-   box-sizing: border-box;
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup.TimeGroup .ReplayViewerTimecodeControls .PlayButton {
+   font-size: 1.25rem;
+   padding: .5rem 1rem
+ }
+ 
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup.TimeGroup .ReplayViewerTimecodeControls .SkipButton {
+   font-size: 1rem;
+   padding: .25rem .75rem
+ }
+ 
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup.TimeGroup .ReplayViewerTimecodeControls .SkipButton svg {
+   font-size: 1rem
+ }
+ 
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlBox {
+   background: rgba(40, 51, 90, .55);
+ ... (1 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L300-L301` → after: `L12596-L12979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R12596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L12596-L12979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L12596-L12979) · [Before (L300-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L300-L301)

```diff
-   flex-grow: 1;
-   gap: 1rem
+   gap: .5rem;
+   padding: .5rem .75rem
+ }
+ 
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlBox .ReplayViewerControlBoxLabel {
+   color: #adadad;
+   display: flex;
+   flex-direction: row;
+   font-size: .75rem;
+   font-weight: 700;
+   gap: .5rem;
+   justify-content: flex-start;
+   letter-spacing: .06em;
+   text-transform: uppercase
+ }
+ 
+ ... (368 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L304-L308` → after: `L12982-L13108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R12982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L12982-L13108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L12982-L13108) · [Before (L304-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L304-L308)

```diff
- .MenuSideBarBody .MenuSideBarTabs {
-   display: flex;
-   flex-direction: column;
-   gap: .5rem
- }
+ @media(max-height:720px), (max-width:1100px) {
+   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup {
+     gap: .35rem
+   }
+ 
+   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup.FileGroup .ReplayViewerFileName {
+     font-size: .65rem
+   }
+ 
+   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup.TimeGroup {
+     gap: .35rem
+   }
+ 
+   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup.TimeGroup .ReplayViewerTimecode .ReplayViewerTimecodeDivider,
+   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup.TimeGroup .ReplayViewerTimecode .ReplayViewerTimecodeNow,
+   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup.TimeGroup .ReplayViewerTimecode .ReplayViewerTimecodeTotal {
+ ... (111 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L310-L329` → after: `L13110-L13112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13110-L13112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13110-L13112) · [Before (L310-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L310-L329)

```diff
- .MenuSideBarBody .MenuSideBarBodyTab {
-   background: none;
-   border: none;
-   border-right: .3rem solid #d2d2d2;
-   box-sizing: content-box;
-   color: inherit;
-   cursor: pointer;
-   display: flex;
-   font: inherit;
-   font-weight: 600;
-   gap: .5rem;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
-   padding: .2rem 1rem;
-   text-align: inherit;
- ... (4 more removed lines; see GitHub link above)
+   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerActionButton span {
+     font-size: .75rem
+   }
```

#### 48. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L331-L336` → after: `L13114-L13115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13114-L13115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13114-L13115) · [Before (L331-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L331-L336)

```diff
- @media(pointer:coarse) {
-   .MenuSideBarBody .MenuSideBarBodyTab {
-     align-items: center;
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
+   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerMediaButton {
+     padding: .25rem
```

#### 49. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L340-L343` → after: `L13118-L13119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13118-L13119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13118-L13119) · [Before (L340-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L340-L343)

```diff
- @media(hover:hover) {
-   .MenuSideBarBody .MenuSideBarBodyTab:hover {
-     background-color: #3c4b68;
-     border-right: .3rem solid #b3820e
+   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerMediaButton .ButtonBody {
+     gap: .15rem
```

#### 50. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L347-L350` → after: `L13122-L13124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13122-L13124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13122-L13124) · [Before (L347-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L347-L350)

```diff
- .MenuSideBarBody .MenuSideBarBodyTab.pad-focused {
-   background-color: #3c4b68;
-   border-right: .3rem solid #b3820e
- }
+   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerMediaButton svg {
+     font-size: 1.15rem
+   }
```

#### 51. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L352-L355` → after: `L13126-L13128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13126-L13128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13126-L13128) · [Before (L352-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L352-L355)

```diff
- @media(hover:none) {
-   .MenuSideBarBody .MenuSideBarBodyTab:active {
-     background-color: #3c4b68;
-     border-right: .3rem solid #b3820e
+   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerMediaButton.Compact {
+     font-size: 1.25rem;
+     padding: .25rem
```

#### 52. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L359-L361` → after: `L13132-L13141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13132-L13141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13132-L13141) · [Before (L359-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L359-L361)

```diff
- .MenuSideBarBody .MenuSideBarBodyTab:focus-visible {
-   outline: 2px solid #ffb914;
-   outline-offset: -2px
+ .ReplayViewerActionButton .ButtonBody {
+   align-items: center;
+   display: flex;
+   flex-direction: row;
+   gap: .5rem;
+   justify-content: space-between;
+   overflow: visible;
+   text-overflow: unset;
+   white-space: normal;
+   width: 100%
```

#### 53. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L364-L367` → after: `L13144-L13145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13144-L13145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13144-L13145) · [Before (L364-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L364-L367)

```diff
- .MenuSideBarBody .MenuSideBarBodyTab.ActiveMenuSideBarBodyTab {
-   background-color: rgba(255, 185, 20, .15);
-   border-right: .3rem solid #ffb914;
-   color: #ffb914
+ .ReplayViewerActionButton .KeyboardButtonRepresentation {
+   font-size: .65rem
```

#### 54. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L370-L372` → after: `L13148-L13151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13148-L13151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13148-L13151) · [Before (L370-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L370-L372)

```diff
- .MenuSideBarBody .MenuSideBarBodyTab .MenuSideBarBodyTabIcon .svg-inline--fa {
-   fill-opacity: .5;
-   font-size: .95em
+ .ReplayViewerActionButton span {
+   flex-grow: 1;
+   font-size: .85rem;
+   text-align: center
```

#### 55. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L375-L376` → after: `L13154-L13155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13154-L13155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13154-L13155) · [Before (L375-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L375-L376)

```diff
- .MenuSideBarBody .MenuSideBarBodyTab.MenuSideBarLink {
-   align-items: center
+ .ReplayViewerMediaButton {
+   padding: .5rem
```

#### 56. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L379-L382` → after: `L13158-L13166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13158-L13166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13158-L13166) · [Before (L379-L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L379-L382)

```diff
- .MenuSideBarBody .MenuSideBarBodyTab.MenuSideBarLink .MenuSideBarLinkArrow {
-   color: #d2d2d2;
-   font-size: .8em;
-   margin-left: auto
+ .ReplayViewerMediaButton .ButtonBody {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   gap: .5rem;
+   justify-content: center;
+   overflow: visible;
+   text-overflow: unset;
+   white-space: normal
```

#### 57. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L385-L389` → after: `L13169-L13170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13169-L13170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13169-L13170) · [Before (L385-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L385-L389)

```diff
- @media(pointer:fine) {
-   .MenuSideBarBody.MenuSideBarBodyTall .MenuSideBarBodyTab {
-     padding-bottom: .5rem;
-     padding-top: .5rem
-   }
+ .ReplayViewerMediaButton .KeyboardButtonRepresentation {
+   font-size: .5rem
```

#### 58. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L392-L398` → after: `L13173-L13174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13173-L13174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13173-L13174) · [Before (L392-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L392-L398)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup {
-   display: flex;
-   gap: .5rem;
-   max-height: 75vh;
-   max-width: 55rem;
-   min-width: 40rem;
-   text-align: left
+ .ReplayViewerMediaButton svg {
+   font-size: 1.75rem
```

#### 59. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L401-L405` → after: `L13177-L13180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13177-L13180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13177-L13180) · [Before (L401-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L401-L405)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupBody {
-   display: flex;
-   flex-direction: column;
-   gap: .5rem;
-   overflow-y: auto
+ .ReplayViewerMediaButton.Compact {
+   font-size: 1.5rem;
+   line-height: .75;
+   padding: .5rem .5rem .75rem
```

#### 60. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L408-L412` → after: `L13183-L13185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13183-L13185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13183-L13185) · [Before (L408-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L408-L412)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupSubtitle {
-   color: #d2d2d2;
-   font-size: 1rem;
-   font-weight: 700;
-   margin: 1rem 0 0
+ .ReplayViewerMediaButton.Compact .ButtonBody {
+   gap: .75rem;
+   overflow-y: hidden
```

#### 61. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L415-L416` → after: `L13188-L13190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13188-L13190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13188-L13190) · [Before (L415-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L415-L416)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupSubtitle.Hidden {
-   display: none
+ .ReplayViewerMediaButton.Compact .KeyboardButtonRepresentation {
+   font-size: .75rem;
+   line-height: 1.2
```

#### 62. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L419-L425` → after: `L13193-L13194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13193-L13194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13193-L13194) · [Before (L419-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L419-L425)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupSchematicListContainer {
-   --boxEdgeColour: #2e3a66;
-   border-width: 2px;
-   box-sizing: border-box;
-   overflow-y: auto;
-   padding: .5rem;
-   width: 100%
+ .ReplayViewerCompactButton {
+   font-size: .8rem
```

#### 63. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L428-L437` → after: `L13197-L13205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13197-L13205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13197-L13205) · [Before (L428-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L428-L437)

```diff
- .SchematicImageContainer {
-   align-items: center;
-   display: flex;
-   font-size: 2rem;
-   height: 100%;
-   justify-content: center;
-   left: 0;
-   top: 0;
-   width: 100%;
-   z-index: 1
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

#### 64. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L440-L441` → after: `L13208-L13209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13208-L13209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13208-L13209) · [Before (L440-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L440-L441)

```diff
- .SchematicImageContainer .LogoLoaderOuter {
-   border-color: #a4a4a4 #f6f6f6 #f6f6f6
+ .ReplayViewerPopover.Positioned {
+   visibility: visible
```

#### 65. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L444-L452` → after: `L13212-L13213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13212-L13213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13212-L13213) · [Before (L444-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L444-L452)

```diff
- .SchematicImageContainer .SchematicImage {
-   background-position: 50%;
-   background-repeat: no-repeat;
-   background-size: cover;
-   height: 100%;
-   left: 0;
-   position: absolute;
-   top: 0;
-   width: 100%
+ .ReplayViewerPopover.Below {
+   transform: translate(-50%)
```

#### 66. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L455-L460` → after: `L13216-L13217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13216-L13217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13216-L13217) · [Before (L455-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L455-L460)

```diff
- .SchematicImageContainer .SchematicImage.SchematicImageFadeIn {
-   animation-duration: .3s;
-   animation-fill-mode: backwards;
-   animation-iteration-count: 1;
-   animation-name: fadeIn;
-   isolation: isolate
+ .ReplayViewerPopover.ReplayKeyframePopover {
+   width: min(360px, 100vw - 24px)
```

#### 67. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L463-L465` → after: `L13220-L13225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13220-L13225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13220-L13225) · [Before (L463-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L463-L465)

```diff
- .SchematicImageContainer .SchematicImageError {
-   color: #d2d2d2;
-   opacity: .4
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverHeader {
+   align-items: baseline;
+   display: flex;
+   gap: 12px;
+   justify-content: space-between;
+   margin-bottom: 10px
```

#### 68. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L468-L469` → after: `L13228-L13231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13228-L13231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13228-L13231) · [Before (L468-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L468-L469)

```diff
- .GameBackgroundScreen.InviteLinkBoxBackgroundScreen {
-   z-index: 7
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverTitle {
+   color: #ffce5b;
+   font-size: 14px;
+   font-weight: 700
```

#### 69. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L472-L475` → after: `L13234-L13239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13234-L13239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13234-L13239) · [Before (L472-L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L472-L475)

```diff
- .InviteLinkBox {
-   --popupPadding: 1.5rem;
-   box-sizing: border-box;
-   color: #fff;
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverTick {
+   color: #adadad;
+   font-size: 12px
+ }
+ 
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 {
```

#### 70. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L478-L480` → after: `L13242-L13243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13242-L13243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13242-L13243) · [Before (L478-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L478-L480)

```diff
-   gap: 1.25rem;
-   padding: var(--popupPadding);
-   width: min(38rem, 94vw)
+   gap: 6px;
+   margin-bottom: 10px
```

#### 71. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L483-L487` → after: `L13246-L13251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13246-L13251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13246-L13251) · [Before (L483-L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L483-L487)

```diff
- .InviteLinkBoxGame {
-   font-size: 1.25rem;
-   line-height: 1.5em;
-   overflow-wrap: anywhere;
-   text-align: center
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Label {
+   color: #adadad;
+   font-size: 11px;
+   font-weight: 700;
+   letter-spacing: .05em;
+   text-transform: uppercase
```

#### 72. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L490-L491` → after: `L13254-L13257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13254-L13257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13254-L13257) · [Before (L490-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L490-L491)

```diff
- .InviteLinkBoxLobby {
-   color: #d2d2d2
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs {
+   display: flex;
+   flex-direction: column;
+   gap: 6px
```

#### 73. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L494` → after: `L13260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13260) · [Before (L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L494)

```diff
- .InviteLinkRow {
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs .ReplayKeyframePopoverAxis {
```

#### 74. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L497-L499` → after: `L13264-L13266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13264-L13266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13264-L13266) · [Before (L497-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L497-L499)

```diff
-   flex-shrink: 0;
-   gap: .5rem;
-   min-height: 2.75rem
+   flex-direction: row;
+   font-size: 11px;
+   gap: 8px
```

#### 75. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L502-L504` → after: `L13269-L13272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13269-L13272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13269-L13272) · [Before (L502-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L502-L504)

```diff
- .InviteLinkRow .InviteLinkRowCodeLabel {
-   color: #d2d2d2;
-   white-space: nowrap
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs .ReplayKeyframePopoverAxis>span {
+   color: #adadad;
+   flex: 0 0 14px;
+   font-weight: 700
```

#### 76. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L507-L508` → after: `L13275-L13277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13275-L13277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13275-L13277) · [Before (L507-L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L507-L508)

```diff
- .InviteLinkRow .InviteLinkRowLink {
-   box-sizing: border-box;
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs .ReplayKeyframePopoverAxis input {
+   background: rgba(40, 51, 90, .85);
+   border: 1px solid #3c4b68;
```

#### 77. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L511-L513` → after: `L13280-L13281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13280-L13281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13280-L13281) · [Before (L511-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L511-L513)

```diff
-   font: inherit;
-   font-size: .95rem;
-   height: 2.75rem;
+   font-size: 13px;
+   height: 30px;
```

#### 78. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L515-L517` → after: `L13283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13283) · [Before (L515-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L515-L517)

```diff
-   outline: none;
-   padding: 0 .6rem;
-   text-overflow: ellipsis
+   padding: 0 8px
```

#### 79. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L520-L521` → after: `L13286-L13288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13286-L13288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13286-L13288) · [Before (L520-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L520-L521)

```diff
- .InviteLinkRow .InviteLinkRowLink:focus {
-   --boxEdgeColour: #ffb914
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs .ReplayKeyframePopoverAxis input:focus {
+   border-color: #ffce5b;
+   outline: none
```

#### 80. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L524-L527` → after: `L13291-L13295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13291-L13295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13291-L13295) · [Before (L524-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L524-L527)

```diff
- @media(pointer:coarse) {
-   .InviteLinkRow .InviteLinkRowLink {
-     height: 44px
-   }
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing {
+   display: flex;
+   flex-direction: column;
+   gap: 8px;
+   margin-bottom: 10px
```

#### 81. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L530-L531` → after: `L13298-L13303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13298-L13303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13298-L13303) · [Before (L530-L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L530-L531)

```diff
- .InviteLinkRow.InviteLinkRowShares {
-   flex-wrap: wrap
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingLabel {
+   color: #adadad;
+   font-size: 11px;
+   font-weight: 700;
+   letter-spacing: .05em;
+   text-transform: uppercase
```

#### 82. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L534-L536` → after: `L13306-L13309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13306-L13309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13306-L13309) · [Before (L534-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L534-L536)

```diff
- .InviteLinkRow.InviteLinkRowShares .InviteLinkRowShare {
-   flex: 1 0 100%;
-   font-size: 1.25rem
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets {
+   display: flex;
+   flex-wrap: wrap;
+   gap: 4px
```

#### 83. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L539-L544` → after: `L13312-L13319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13312-L13319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13312-L13319) · [Before (L539-L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L539-L544)

```diff
- .InviteLinkRow.InviteLinkRowShares .InviteLinkRowShare .ButtonBody {
-   align-items: center;
-   display: flex;
-   gap: .4em;
-   justify-content: center;
-   min-height: 3rem
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset {
+   background: rgba(40, 51, 90, .85);
+   border: 1px solid #3c4b68;
+   color: #d2d2d2;
+   cursor: pointer;
+   font-size: 11px;
+   height: 26px;
+   padding: 0 8px
```

#### 84. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L547-L549` → after: `L13322-L13325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13322-L13325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13322-L13325) · [Before (L547-L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L547-L549)

```diff
- @media(max-height:500px)and (orientation:landscape) {
-   .InviteLinkRow.InviteLinkRowShares {
-     flex-wrap: nowrap
+ @media(hover:hover) {
+   .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset:hover {
+     border-color: #ffce5b;
+     color: #f6f6f6
```

#### 85. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L552-L555` → after: `L13329-L13331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13329-L13331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13329-L13331) · [Before (L552-L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L552-L555)

```diff
-   .InviteLinkRow.InviteLinkRowShares .InviteLinkRowShare {
-     flex: 0 0 auto;
-     font-size: 1.1rem
-   }
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset.pad-focused {
+   border-color: #ffce5b;
+   color: #f6f6f6
```

#### 86. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L558-L562` → after: `L13334-L13337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13334-L13337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13334-L13337) · [Before (L558-L562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L558-L562)

```diff
- @media(max-height:500px)and (orientation:landscape)and (pointer:coarse) {
-   .InviteLinkRow.InviteLinkRowShares .InviteLinkRowShare {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
+ @media(hover:none) {
+   .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset:active {
+     border-color: #ffce5b;
+     color: #f6f6f6
```

#### 87. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L566-L570` → after: `L13341-L13344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13341-L13344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13341-L13344) · [Before (L566-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L566-L570)

```diff
- @media(max-height:500px)and (orientation:landscape) {
-   .InviteLinkRow.InviteLinkRowShares .InviteLinkRowShare .ButtonBody {
-     min-height: 0;
-     padding-inline: 1.2em
-   }
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset.Active {
+   background: rgba(255, 185, 20, .15);
+   border-color: #ffb914;
+   color: #ffce5b
```

#### 88. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L573-L575` → after: `L13347-L13351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13347-L13351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13347-L13351) · [Before (L573-L575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L573-L575)

```diff
- .InviteLinkRow .InviteLinkRowCopy {
-   flex-shrink: 0;
-   white-space: nowrap
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverActions {
+   display: flex;
+   flex-wrap: wrap;
+   gap: 6px;
+   justify-content: flex-end
```

#### 89. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L578-L583` → after: `L13354-L13355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13354-L13355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13354-L13355) · [Before (L578-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L578-L583)

```diff
- @media(pointer:coarse) {
-   .InviteLinkRow .InviteLinkRowCopy {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .ReplayViewerPopover.ReplayTimelineSelectionPopover {
+   padding: 8px
```

#### 90. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L586` → after: `L13358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13358) · [Before (L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L586)

```diff
- .Crosshair {
+ .ReplayViewerPopover.ReplayTimelineSelectionPopover .ReplayTimelineSelectionPopoverActions {
```

#### 91. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L590-L601` → after: `L13361-L13362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13361-L13362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13361-L13362) · [Before (L590-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L590-L601)

```diff
-   font-size: 1.3rem;
-   font-weight: 900;
-   justify-content: center;
-   left: 50%;
-   line-height: 1;
-   margin-top: -2px;
-   pointer-events: none;
-   position: fixed;
-   text-shadow: -1.2px 0 #000, 0 1.2px #000, 1.2px 0 #000, 0 -1.2px #000;
-   top: 50%;
-   translate: -50% -50%;
-   z-index: 1
+   flex-wrap: wrap;
+   gap: 6px
```

#### 92. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L604-L605` → after: `L13365-L13366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13365-L13366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13365-L13366) · [Before (L604-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L604-L605)

```diff
- .Crosshair.Touch {
-   font-size: max(1.3rem, 18px)
+ .ReplayViewerPopover.ReplayTimelineSelectionPopover .ReplayTimelineSelectionPopoverActions .ReplayViewerActionButton.Quiet {
+   opacity: .75
```

#### 93. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L608-L614` → after: `L13369-L13373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13369-L13373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13369-L13373) · [Before (L608-L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L608-L614)

```diff
- .CrosshairPressSwap {
-   left: 0;
-   pointer-events: none;
-   position: fixed;
-   top: 0;
-   will-change: opacity;
-   z-index: 1
+ .ReplayViewerPopover.ReplayUiVisibilityPopover {
+   display: flex;
+   flex-direction: column;
+   max-height: calc(100vh - 48px - var(--boxEdgeWidth)*2 - var(--boxStripDepth));
+   width: min(360px, 100vw - 24px)
```

#### 94. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L617-L618` → after: `L13376-L13379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13376-L13379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13376-L13379) · [Before (L617-L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L617-L618)

```diff
- .GunCrosshairWrapper {
-   transition: opacity .2s
+ @supports(height:100dvh) {
+   .ReplayViewerPopover.ReplayUiVisibilityPopover {
+     max-height: calc(100dvh - 48px - var(--boxEdgeWidth)*2 - var(--boxStripDepth))
+   }
```

#### 95. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L621-L626` → after: `L13382-L13383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13382-L13383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13382-L13383) · [Before (L621-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L621-L626)

```diff
- .GunCrosshair {
-   background-color: #fff;
-   border: 1px solid #000;
-   position: fixed;
-   transition: transform .2s ease-out;
-   z-index: 1
+ .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverHeader {
+   margin-bottom: 10px
```

#### 96. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L629-L640` → after: `L13386-L13389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13386-L13389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13386-L13389) · [Before (L629-L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L629-L640)

```diff
- .GunCrosshairOverlayWrapper {
-   height: 104vh;
-   height: 104dvh;
-   left: 50%;
-   pointer-events: none;
-   position: fixed;
-   top: 50%;
-   transform: translate(-50%, -50%);
-   transition: filter .3s;
-   width: 104vw;
-   width: 104dvw;
-   z-index: 2
+ .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverTitle {
+   color: #ffce5b;
+   font-size: 14px;
+   font-weight: 700
```

#### 97. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L643-L651` → after: `L13392-L13402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13392-L13402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13392-L13402) · [Before (L643-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L643-L651)

```diff
- .GunCrosshairOverlayWrapper .GunCrosshairOverlay {
-   background-color: #000;
-   height: 100%;
-   left: 0;
-   -webkit-mask-image: radial-gradient(circle, transparent 40%, #000 41%);
-   mask-image: radial-gradient(circle, transparent 40%, #000 41%);
-   position: absolute;
-   top: 0;
-   width: 100%
+ .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverChecks {
+   display: flex;
+   flex-direction: column;
+   gap: 8px;
+   margin: -4px;
+   min-height: 0;
+   overflow-y: auto;
+   overscroll-behavior: contain;
+   padding: 4px;
+   scrollbar-color: #3c4b68 #1d2540;
+   scrollbar-width: thin
```

#### 98. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L654-L656` → after: `L13405-L13407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13405-L13407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13405-L13407) · [Before (L654-L656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L654-L656)

```diff
- .GunCrosshairOverlayWrapper .GunCrosshairOverlayLine1,
- .GunCrosshairOverlayWrapper .GunCrosshairOverlayLine2 {
-   position: absolute
+ .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverChecks::-webkit-scrollbar {
+   height: 6px;
+   width: 6px
```

#### 99. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L659-L665` → after: `L13410-L13411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13410-L13411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13410-L13411) · [Before (L659-L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L659-L665)

```diff
- .GunCrosshairOverlayWrapper .GunCrosshairOverlayLine1 {
-   border-top: 1px dashed #000;
-   height: 1px;
-   left: 0;
-   top: 50%;
-   translate: 0 -25%;
-   width: 100%
+ .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverChecks::-webkit-scrollbar-track {
+   background-color: #1d2540
```

#### 100. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L668-L674` → after: `L13414-L13416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13414-L13416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13414-L13416) · [Before (L668-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L668-L674)

```diff
- .GunCrosshairOverlayWrapper .GunCrosshairOverlayLine2 {
-   border-left: 1px dashed #000;
-   height: 100%;
-   left: 50%;
-   top: 0;
-   translate: -25% 0;
-   width: 1px
+ .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverChecks::-webkit-scrollbar-thumb {
+   background-color: #3c4b68;
+   border-radius: 0
```

#### 101. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L677-L686` → after: `L13419-L13425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13419-L13425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13419-L13425) · [Before (L677-L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L677-L686)

```diff
- .GunCrosshairOverlayWrapper .GunCrosshairOverlayDot {
-   border: 1px solid rgba(208, 44, 44, .5);
-   border-radius: 50%;
-   box-sizing: border-box;
-   height: 5px;
-   left: 50%;
-   position: absolute;
-   top: 50%;
-   translate: -50% -50%;
-   width: 5px
+ .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverCheck {
+   align-items: center;
+   color: #f6f6f6;
+   cursor: pointer;
+   display: flex;
+   font-size: 13px;
+   gap: 8px
```

#### 102. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L689-L690` → after: `L13428-L13432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13428-L13432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13428-L13432) · [Before (L689-L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L689-L690)

```diff
- .Crosshair.CrosshairInPreview {
-   position: absolute
+ .CubicBezierEasingEditor {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   gap: 8px
```

#### 103. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L693-L697` → after: `L13435-L13441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13435-L13441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13435-L13441) · [Before (L693-L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L693-L697)

```diff
- .CrosshairShapes {
-   inset: 0;
-   pointer-events: none;
-   position: fixed;
-   z-index: 1
+ .CubicBezierEasingEditor .CubicBezierEasingEditorCanvas {
+   border: 1px solid #3c4b68;
+   cursor: crosshair;
+   display: block;
+   touch-action: none;
+   -webkit-user-select: none;
+   user-select: none
```

#### 104. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L700-L702` → after: `L13444-L13449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13444-L13449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13444-L13449) · [Before (L700-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L700-L702)

```diff
- .CrosshairShapes.CrosshairInPreview {
-   position: absolute;
-   z-index: auto
+ .CubicBezierEasingEditor .CubicBezierEasingEditorReadout {
+   color: #adadad;
+   font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
+   font-size: 11px;
+   text-align: center;
+   word-break: break-all
```

#### 105. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L705-L708` → after: `L13452-L13457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13452-L13457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13452-L13457) · [Before (L705-L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L705-L708)

```diff
- .CrosshairShapes .CrosshairPart,
- .CrosshairShapes .CrosshairRing,
- .CrosshairShapes .CrosshairShapesOrigin,
- .CrosshairShapes .CrosshairShapesPress {
+ .ReplayTimelineMoments {
+   --replay-moment-size: 14px;
+   --replay-moment-spacing: var(--replay-moment-size);
+   --replay-moment-bottom: 1px;
+   inset: 0;
+   pointer-events: none;
```

#### 106. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L712-L714` → after: `L13461-L13478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13461-L13478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13461-L13478) · [Before (L712-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L712-L714)

```diff
- .CrosshairShapes .CrosshairShapesPress {
-   left: 0;
-   top: 0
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

#### 107. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L717-L718` → after: `L13481-L13490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13481-L13490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13481-L13490) · [Before (L717-L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L717-L718)

```diff
- .CrosshairShapes.CrosshairSpreads [data-arm] {
-   transition: left .2s ease-out, top .2s ease-out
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

#### 108. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L721-L724` → after: `L13493-L13495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13493-L13495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13493-L13495) · [Before (L721-L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L721-L724)

```diff
- .CrosshairShapes .CrosshairRing {
-   border-radius: 50%;
-   border-style: solid;
-   box-sizing: border-box
+ .ReplayTimelineMoment[data-tone=good] {
+   background: #1dd06d;
+   color: #1d2540
```

#### 109. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L727-L731` → after: `L13498-L13500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13498-L13500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13498-L13500) · [Before (L727-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L727-L731)

```diff
- .TexturePackList {
-   grid-gap: 10px;
-   display: grid;
-   gap: 10px;
-   grid-template-columns: repeat(3, 1fr)
+ .ReplayTimelineMoment[data-tone=bad] {
+   background: #e94646;
+   color: #fff
```

#### 110. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L734-L740` → after: `L13503-L13505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13503-L13505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13503-L13505) · [Before (L734-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L734-L740)

```diff
- .TexturePackList .TexturePack {
-   --boxEdgeWidth: 2px;
-   aspect-ratio: 3/2;
-   box-sizing: border-box;
-   cursor: pointer;
-   overflow: hidden;
-   position: relative
+ .ReplayTimelineMoment[data-tone=neutral] {
+   background: #d2d2d2;
+   color: #1d2540
```

#### 111. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L744-L745` → after: `L13509-L13511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13509-L13511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13509-L13511) · [Before (L744-L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L744-L745)

```diff
-   .TexturePackList .TexturePack:hover {
-     --boxEdgeColour: rgba(255, 185, 20, .5)
+   .ReplayTimelineMoment:hover {
+     outline: 2px solid #f6f6f6;
+     z-index: 6
```

#### 112. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L749-L750` → after: `L13515-L13517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13515-L13517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13515-L13517) · [Before (L749-L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L749-L750)

```diff
- .TexturePackList .TexturePack.pad-focused {
-   --boxEdgeColour: rgba(255, 185, 20, .5)
+ .ReplayTimelineMoment:focus-visible {
+   outline: 2px solid #f6f6f6;
+   z-index: 6
```

#### 113. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L753-L756` → after: `L13520-L13521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13520-L13521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13520-L13521) · [Before (L753-L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L753-L756)

```diff
- @media(hover:none) {
-   .TexturePackList .TexturePack:active {
-     --boxEdgeColour: rgba(255, 185, 20, .5)
-   }
+ .ReplayMomentTooltip {
+   text-align: left
```

#### 114. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L759-L760` → after: `L13524-L13527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13524-L13527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13524-L13527) · [Before (L759-L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L759-L760)

```diff
- .TexturePackList .TexturePack.Selected {
-   --boxEdgeColour: #ffb914
+ .ReplayMomentTooltip .ReplayMomentTooltipTime {
+   font-feature-settings: "tnum";
+   color: #adadad;
+   font-variant-numeric: tabular-nums
```

#### 115. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L763-L764` → after: `L13530-L13531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13530-L13531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13530-L13531) · [Before (L763-L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L763-L764)

```diff
- .TexturePackList .TexturePack.Disabled {
-   filter: grayscale(1)
+ .SegmentedToggle.ReplayMomentScope {
+   margin-right: auto
```

#### 116. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L767-L774` → after: `L13534-L13540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13534-L13540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13534-L13540) · [Before (L767-L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L767-L774)

```diff
- .TexturePackList .TexturePack .TexturePackBg {
-   background-position: 50%;
-   background-size: cover;
-   height: 100%;
-   left: 0;
-   position: absolute;
-   top: 0;
-   width: 100%
+ .SegmentedToggle.ReplayMomentScope .ReplayMomentScopeName {
+   display: inline-block;
+   max-width: 10rem;
+   overflow: hidden;
+   text-overflow: ellipsis;
+   vertical-align: bottom;
+   white-space: nowrap
```

#### 117. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L777-L790` → after: `L13543-L13548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13543-L13548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13543-L13548) · [Before (L777-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L777-L790)

```diff
- .TexturePackList .TexturePack .TexturePackName {
-   align-items: center;
-   background-color: rgba(0, 0, 0, .4);
-   display: flex;
-   font-size: 1.4rem;
-   font-weight: 700;
-   height: 100%;
-   justify-content: center;
-   left: 0;
-   position: absolute;
-   text-align: center;
-   top: 0;
-   white-space: pre-line;
-   width: 100%
+ @media not all and (pointer:coarse) {
+   .SegmentedToggle.ReplayMomentScope .SegmentedToggleOption {
+     font-size: .75rem;
+     min-width: 0;
+     padding: .125rem .5rem
+   }
```

#### 118. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L793-L798` → after: `L13551-L13565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13551-L13565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13551-L13565) · [Before (L793-L798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L793-L798)

```diff
- .TexturePackList .TexturePack .TexturePackAuthor {
-   bottom: .2rem;
-   font-size: 1rem;
-   opacity: .6;
-   position: absolute;
-   right: .5rem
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
+   }
```

#### 119. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L801-L807` → after: `L13568-L13571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13568-L13571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13568-L13571) · [Before (L801-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L801-L807)

```diff
- .CustomTexturePackContainer {
-   border: 1px solid #ffb914;
-   box-sizing: border-box;
-   flex-shrink: 0;
-   margin-top: 2rem;
-   overflow: hidden;
-   width: 100%
+ @media(pointer:coarse) {
+   .ReplayTimelineMoments {
+     --replay-moment-spacing: 44px
+   }
```

#### 120. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L810-L815` → after: `L13574-L13575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13574-L13575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13574-L13575) · [Before (L810-L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L810-L815)

```diff
- .CustomTexturePackContainer .CustomTextureWarning {
-   background-color: #ffb914;
-   color: #000;
-   font-size: 1rem;
-   padding: .4rem .5rem;
-   text-shadow: 0 0 0 #000
+ .ReplayFreecamTouchControls {
+   z-index: 1
```

#### 121. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L818-L824` → after: `L13578-L13582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13578-L13582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13578-L13582) · [Before (L818-L824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L818-L824)

```diff
- .CustomTexturePackContainer .CustomTextureError {
-   background-color: #e94646;
-   color: #fff;
-   font-size: 1rem;
-   overflow-wrap: anywhere;
-   padding: .4rem .5rem;
-   text-shadow: 0 0 0 #000
+ .ReplayFreecamTouchControls,
+ .ReplayFreecamTouchControls .ReplayFreecamJoystickWrap {
+   inset: 0;
+   pointer-events: none;
+   position: absolute
```

#### 122. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L827-L837` → after: `L13585-L13586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13585-L13586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13585-L13586) · [Before (L827-L837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L827-L837)

```diff
- .CustomTexturePackContainer .CustomTexturePackWarnings {
-   background-color: #ffb914;
-   border-top: 1px solid rgba(0, 0, 0, .4);
-   color: #000;
-   display: flex;
-   flex-direction: column;
-   font-size: 1rem;
-   gap: .5rem;
-   overflow-wrap: anywhere;
-   padding: .4rem .5rem;
-   text-shadow: 0 0 0 #000
+ .ReplayFreecamTouchControls .ReplayFreecamJoystickWrap .JoystickZone {
+   pointer-events: auto
```

#### 123. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L840-L847` → after: `L13589-L13590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13589-L13590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13589-L13590) · [Before (L840-L847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L840-L847)

```diff
- .CustomTexturePackContainer .CustomTextureFolderUpload {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   gap: 1rem;
-   justify-content: center;
-   min-height: 8rem;
-   padding: 2rem 1rem
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButtons {
+   --touch-unit: 1rem
```

#### 124. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L850-L854` → after: `L13593-L13596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13593-L13596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13593-L13596) · [Before (L850-L854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L850-L854)

```diff
- .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadIcon {
-   font-size: 3rem;
-   opacity: .4;
-   text-shadow: 0 0 0 #000;
-   transition: opacity .3s
+ @supports(width:1cqw) {
+   .ReplayFreecamTouchControls .ReplayFreecamVerticalButtons {
+     --touch-unit: clamp(1rem, 6cqw, 1.5rem)
+   }
```

#### 125. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L857-L859` → after: `L13599-L13607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13599-L13607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13599-L13607) · [Before (L857-L859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L857-L859)

```diff
- .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadIcon.Active {
-   color: #5899f1;
-   opacity: 1
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButtons {
+   bottom: 50vh;
+   display: flex;
+   flex-direction: column;
+   gap: calc(var(--touch-unit)*.75);
+   pointer-events: none;
+   position: absolute;
+   right: calc(var(--touch-unit)*1.25);
+   transform: translateY(50%)
```

#### 126. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L862-L865` → after: `L13610-L13624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13610-L13624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13610-L13624) · [Before (L862-L865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L862-L865)

```diff
- .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadInstructions {
-   color: #d2d2d2;
-   font-size: 1.2rem;
-   text-align: center
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButton {
+   align-items: center;
+   background-color: rgba(29, 37, 64, .6);
+   border: none;
+   display: flex;
+   height: calc(var(--touch-unit)*3.5);
+   justify-content: center;
+   padding: 0;
+   pointer-events: auto;
+   position: relative;
+   text-shadow: -1px -1px 0 #000, -1px 0 0 #000, -1px 1px 0 #000, 0 -1px 0 #000, 0 0 0 #000, 0 1px 0 #000, 1px -1px 0 #000, 1px 0 0 #000, 1px 1px 0 #000;
+   touch-action: none;
+   -webkit-user-select: none;
+   user-select: none;
+   width: calc(var(--touch-unit)*3.5)
```

#### 127. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L868-L869` → after: `L13627-L13629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13627-L13629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13627-L13629) · [Before (L868-L869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L868-L869)

```diff
- .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadInstructions.Active {
-   color: #fff
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButton .svg-inline--fa,
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButton.svg-inline--fa {
+   paint-order: stroke fill
```

#### 128. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L872-L873` → after: `L13632-L13637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13632-L13637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13632-L13637) · [Before (L872-L873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L872-L873)

```diff
- .CustomTexturePackContainer .CustomTextureFolderUpload.ActiveDrag .CustomTextureFolderUploadIcon {
-   opacity: 1
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButton .svg-inline--fa path:only-of-type,
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButton.svg-inline--fa path:only-of-type {
+   stroke: #000;
+   vector-effect: non-scaling-stroke;
+   stroke-width: 2px;
+   stroke-linejoin: round
```

#### 129. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L876-L877` → after: `L13640-L13645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13640-L13645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13640-L13645) · [Before (L876-L877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L876-L877)

```diff
- .CustomTexturePackContainer .CustomTextureFolderUpload.ActiveDrag .CustomTextureFolderUploadInstructions {
-   color: #fff
+ @media(pointer:coarse) {
+   .ReplayFreecamTouchControls .ReplayFreecamVerticalButton:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
```

#### 130. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L880-L882` → after: `L13648-L13649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13648-L13649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13648-L13649) · [Before (L880-L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L880-L882)

```diff
- .CustomTexturePackContainer .CustomTextureFolderUpload.Disabled {
-   opacity: .5;
-   pointer-events: none
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButton:active {
+   background-color: rgba(29, 37, 64, .85)
```

#### 131. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L885-L889` → after: `L13652-L13659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13652-L13659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13652-L13659) · [Before (L885-L889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L885-L889)

```diff
- .PackPickButtons {
-   display: flex;
-   flex-wrap: wrap;
-   gap: .75rem;
-   justify-content: center
+ .TouchKeysRound .ReplayFreecamTouchControls .ReplayFreecamVerticalButton {
+   border-radius: 50%
+ }
+ 
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalIcon {
+   color: #fff;
+   font-size: calc(var(--touch-unit)*2);
+   pointer-events: none
```

#### 132. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L1028-L1036` → after: `L13916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13916) · [Before (L1028-L1036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L1028-L1036)

```diff
- .SeasonPassTierNode {
-   --tier-node-size: 2.75rem;
-   --tier-node-font-size: 1.25rem;
-   --tier-node-fill: #171d33;
-   align-items: center;
-   background-color: var(--tier-node-fill);
-   border: 2px solid #101010;
-   box-sizing: border-box;
-   color: #d2d2d2;
+ .LobbyLeaderboardPage {
```

#### 133. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L1038-L1043` → after: `L13918-L13920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13918-L13920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13918-L13920) · [Before (L1038-L1043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L1038-L1043)

```diff
-   font-size: var(--tier-node-font-size);
-   font-weight: 900;
-   height: var(--tier-node-size);
-   justify-content: center;
-   position: relative;
-   width: var(--tier-node-size)
+   flex: 1 1;
+   flex-direction: column;
+   min-height: 0
```

#### 134. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L1046-L1049` → after: `L13923-L13930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13923-L13930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13923-L13930) · [Before (L1046-L1049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L1046-L1049)

```diff
- .SeasonPassTierNode.SeasonPassTierNodeSmall {
-   --tier-node-size: 1.6rem;
-   --tier-node-font-size: 0.7rem;
-   --tier-node-fill: #222c4d
+ .LobbyLeaderboard {
+   --headHeight: max(2.3rem, 20px);
+   --rowHeight: 2.7rem;
+   --cellPaddingX: 1rem;
+   --cellPaddingY: 0.3rem;
+   --sidewaysBar: min(1.5vmin, 12px);
+   background-color: #2e3a66;
+   font-size: 1.4rem
```

#### 135. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L1052` → after: `L13933-L14172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R13933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L13933-L14172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L13933-L14172) · [Before (L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L1052)

```diff
- .SeasonPassTierNode.SeasonPassTierNodeReached {
+ @media(pointer:coarse) {
+   .LobbyLeaderboard {
+     --rowHeight: 44px
+   }
+ }
+ 
+ .LobbyLeaderboard.NoHeadings {
+   --headHeight: 0px
+ }
+ 
+ .LobbyLeaderboard.NoHeadings thead {
+   display: none
+ }
+ 
+ .LobbyManage .LobbyLeaderboard {
+   --boxEdgeWidth: 2px;
+ ... (224 more added lines; see GitHub link above)
```

#### 136. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L1054` → after: `L14174-L14180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R14174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L14174-L14180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L14174-L14180) · [Before (L1054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L1054)

```diff
-   color: #171d33
+   bottom: 0;
+   content: "";
+   left: 0;
+   position: absolute;
+   top: 0;
+   width: .3rem;
+   z-index: 2
```

#### 137. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L1057-L1058` → after: `L14183-L14185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R14183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L14183-L14185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L14183-L14185) · [Before (L1057-L1058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L1057-L1058)

```diff
- .SeasonPassTierNode.SeasonPassTierNodeLarge {
-   border: 1px solid #101010
+ .LobbyLeaderboard table td {
+   padding: var(--cellPaddingY) var(--cellPaddingX);
+   position: relative
```

#### 138. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L1061-L1064` → after: `L14188-L14194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R14188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L14188-L14194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L14188-L14194) · [Before (L1061-L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L1061-L1064)

```diff
- .SeasonPassTierNode.SeasonPassTierNodeLarge.SeasonPassTierNodeReached {
-   box-shadow: inset 0 .2rem 0 #ffce5b, inset 0 -.25rem 0 #b3820e;
-   color: #fff;
-   text-shadow: -1px -1px 0 #101010, -1px 0 0 #101010, -1px 1px 0 #101010, 0 -1px 0 #101010, 0 0 0 #101010, 0 1px 0 #101010, 1px -1px 0 #101010, 1px 0 0 #101010, 1px 1px 0 #101010
+ .LobbyLeaderboard table td .PlayerPfpAndName {
+   align-items: center;
+   display: flex;
+   gap: .5em;
+   max-width: 100%;
+   width: -moz-fit-content;
+   width: fit-content
```

#### 139. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L1067-L1069` → after: `L14197-L14200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R14197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L14197-L14200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L14197-L14200) · [Before (L1067-L1069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L1067-L1069)

```diff
- .SeasonPassTierNode.SeasonPassTierNodeLarge.SeasonPassTierNodeReached .svg-inline--fa,
- .SeasonPassTierNode.SeasonPassTierNodeLarge.SeasonPassTierNodeReached.svg-inline--fa {
-   paint-order: stroke fill
+ .LobbyLeaderboard table td .PlayerPfpAndName .ProfilePicture {
+   flex: none;
+   font-size: min(1em, .55*var(--rowHeight));
+   transform: translateY(-.25em)
```

#### 140. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L1072-L1077` → after: `L14203-L14204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R14203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L14203-L14204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L14203-L14204) · [Before (L1072-L1077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L1072-L1077)

```diff
- .SeasonPassTierNode.SeasonPassTierNodeLarge.SeasonPassTierNodeReached .svg-inline--fa path:only-of-type,
- .SeasonPassTierNode.SeasonPassTierNodeLarge.SeasonPassTierNodeReached.svg-inline--fa path:only-of-type {
-   stroke: #101010;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+ .LobbyLeaderboard table td.LobbyLeaderboardNameColumn {
+   overflow: hidden
```

#### 141. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L1080-L1082` → after: `L14207-L14209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R14207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L14207-L14209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L14207-L14209) · [Before (L1080-L1082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L1080-L1082)

```diff
- .SeasonPassTierNode.SeasonPassTierNodeLarge.SeasonPassTierNodeEarning {
-   border: 3px solid #ffb914;
-   color: #fff
+ .LobbyLeaderboard table td.LobbyLeaderboardNameColumn .LobbyLeaderboardValueText {
+   margin: 0;
+   text-align: left
```

#### 142. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L1085-L1091` → after: `L14212-L14213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R14212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L14212-L14213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L14212-L14213) · [Before (L1085-L1091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L1085-L1091)

```diff
- .SeasonPassTierNode.SeasonPassTierNodeSmall.SeasonPassTierNodeEarning {
-   background-color: transparent;
-   border: none;
-   color: #171d33;
-   font-size: 1.05rem;
-   height: 3.5rem;
-   width: 3.5rem
+ .LobbyLeaderboard table td+td {
+   border-left: .1rem solid hsla(0, 0%, 96%, .1)
```

#### 143. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L1094` → after: `L14216-L14229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R14216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L14216-L14229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L14216-L14229) · [Before (L1094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L1094)

```diff
- .SeasonPassTierNode.SeasonPassTierNodeSmall.SeasonPassTierNodeEarning .SeasonPassTierNodeRing {
+ .LobbyLeaderboard table td.LobbyLeaderboardValueHighlighted .LobbyLeaderboardValueText {
+   color: #ffce5b
+ }
+ 
+ .LobbyLeaderboard table td .LobbyLeaderboardValueText {
+   margin: 0 auto;
+   max-width: 24em;
+   position: relative;
+   text-align: center;
+   width: max-content;
+   z-index: 2
+ }
+ 
+ .LobbyLeaderboard table td .LobbyLeaderboardValueBg {
```

#### 144. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L1096` → after: `L14231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R14231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L14231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L14231) · [Before (L1096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L1096)

```diff
-   inset: 0;
+   left: 0;
```

#### 145. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L1098` → after: `L14233-L14235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R14233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L14233-L14235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L14233-L14235) · [Before (L1098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L1098)

```diff
-   width: 100%
+   top: 0;
+   width: 100%;
+   z-index: 1
```

#### 146. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L1101-L1102` → after: `L14238-L14240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R14238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L14238-L14240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L14238-L14240) · [Before (L1101-L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L1101-L1102)

```diff
- .SeasonPassTierNode.SeasonPassTierNodeSmall.SeasonPassTierNodeEarning .SeasonPassTierNodeRingEdge {
-   fill: #101010
+ .LobbyLeaderboard.ByTeam table thead th {
+   background-color: color-mix(in srgb, var(--team) 55%, #171d33);
+   color: #d2d2d2
```

#### 147. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L1105-L1108` → after: `L14243-L14247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R14243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L14243-L14247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L14243-L14247) · [Before (L1105-L1108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L1105-L1108)

```diff
- .SeasonPassTierNode.SeasonPassTierNodeSmall.SeasonPassTierNodeEarning .SeasonPassTierNodeRingFill,
- .SeasonPassTierNode.SeasonPassTierNodeSmall.SeasonPassTierNodeEarning .SeasonPassTierNodeRingTrack {
-   fill: none;
-   stroke-width: 7
+ .LobbyLeaderboard.ByTeam table thead th .LobbyLeaderboardHeaderText.LobbyLeaderboardNameColumn {
+   letter-spacing: normal;
+   max-width: none;
+   text-transform: none;
+   white-space: nowrap
```

#### 148. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L1111-L1112` → after: `L14250-L14253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R14250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L14250-L14253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L14250-L14253) · [Before (L1111-L1112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L1111-L1112)

```diff
- .SeasonPassTierNode.SeasonPassTierNodeSmall.SeasonPassTierNodeEarning .SeasonPassTierNodeRingTrack {
-   stroke: var(--tier-node-fill)
+ .LobbyLeaderboard.ByTeam table thead th .LobbyLeaderboardHeaderText.LobbyLeaderboardNameColumn b {
+   color: #fff;
+   font-size: 1.5em;
+   margin-right: .5em
```

#### 149. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L1115-L1116` → after: `L14256-L14258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R14256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L14256-L14258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L14256-L14258) · [Before (L1115-L1116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L1115-L1116)

```diff
- .SeasonPassTierNode.SeasonPassTierNodeSmall.SeasonPassTierNodeEarning .SeasonPassTierNodeRingFill {
-   stroke: #ffb914
+ .LobbyLeaderboard.Stacked .LobbyLeaderboardTables {
+   align-content: start;
+   grid-auto-flow: row
```

#### 150. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L1119-L1120` → after: `L14261-L14262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R14261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L14261-L14262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L14261-L14262) · [Before (L1119-L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L1119-L1120)

```diff
- .SeasonPassTierNode.SeasonPassTierNodeSmall.SeasonPassTierNodeEarning .SeasonPassTierNodeRingCore {
-   fill: #ffb914
+ .LobbyLeaderboard.Stacked .LobbyLeaderboardTables table:not(:last-child) {
+   border-right: none
```

#### 151. `bundles/bloxd.io/chunks/css/108.css` (Changed code · before: `L1123-L1124` → after: `L14265-L14267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0R14265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b24c88fd764f4c3ba0477ebc5ef3db43ebe408484b2f72613b075beb23226ae0) · [After (L14265-L14267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/108.css#L14265-L14267) · [Before (L1123-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/108.css#L1123-L1124)

```diff
- .SeasonPassTierNode.SeasonPassTierNodeSmall.SeasonPassTierNodeEarning .SeasonPassTierNodeNumber {
-   position: relative
+ .Table {
+   border-collapse: collapse;
+   width: 100%
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/120.css` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/css/120.css` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-460b5727567cd840eff441148c06c7648735535b6ee16e86baa70c38295ee282)

#### 1. `bundles/bloxd.io/chunks/css/120.css` (Changed code · before: `L238` → after: `L238-L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-460b5727567cd840eff441148c06c7648735535b6ee16e86baa70c38295ee282R238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-460b5727567cd840eff441148c06c7648735535b6ee16e86baa70c38295ee282) · [After (L238-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/120.css#L238-L254) · [Before (L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/120.css#L238)

```diff
-     padding-left: 0
+     padding-left: 0;
+     scrollbar-color: #3c4b68 transparent;
+     scrollbar-width: thin
+   }
+ 
+   .StudioGamePage .StudioGamePageTabs::-webkit-scrollbar {
+     height: 6px;
+     width: 6px
+   }
+ 
+   .StudioGamePage .StudioGamePageTabs::-webkit-scrollbar-track {
+     background-color: transparent
+   }
+ 
+   .StudioGamePage .StudioGamePageTabs::-webkit-scrollbar-thumb {
+     background-color: #3c4b68;
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/146.css` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/css/146.css` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf)

#### 1. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L81` → after: `L83-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L83-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/146.css#L83-L85) · [Before (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/146.css#L81)

```diff
-   justify-content: center
+   justify-content: center;
+   padding: 0 1rem;
+   width: 100%
```

#### 2. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L85` → after: `L89-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L89-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/146.css#L89-L101) · [Before (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/146.css#L85)

```diff
-   font-size: 3rem
+   font-size: 3rem;
+   max-width: 100%
+ }
+ 
+ @supports(width:1cqw) {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessButtons .NewButton {
+     font-size: clamp(1.2rem, 98cqw/(var(--labelEm, 1) + 1.8), 3rem)
+   }
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessButtons .NewButton .ButtonBody {
+   overflow-wrap: anywhere;
+   white-space: normal
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/150.css` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/css/150.css` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776)

#### 1. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L254` → after: `L256-L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L256-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/150.css#L256-L258) · [Before (L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/150.css#L254)

```diff
-   justify-content: center
+   justify-content: center;
+   padding: 0 1rem;
+   width: 100%
```

#### 2. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L258` → after: `L262-L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L262-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/150.css#L262-L274) · [Before (L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/150.css#L258)

```diff
-   font-size: 3rem
+   font-size: 3rem;
+   max-width: 100%
+ }
+ 
+ @supports(width:1cqw) {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessButtons .NewButton {
+     font-size: clamp(1.2rem, 98cqw/(var(--labelEm, 1) + 1.8), 3rem)
+   }
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessButtons .NewButton .ButtonBody {
+   overflow-wrap: anywhere;
+   white-space: normal
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/198.css` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/css/198.css` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6e4481f123feed08efd4feef07c80fb910442649db3e3128e4901589d2bb163a)

#### 1. `bundles/bloxd.io/chunks/css/198.css` (Changed code · before: `L1-L243` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6e4481f123feed08efd4feef07c80fb910442649db3e3128e4901589d2bb163aR1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6e4481f123feed08efd4feef07c80fb910442649db3e3128e4901589d2bb163a) · [After (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/198.css#L1) · [Before (L1-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/198.css#L1-L243)

```diff
- .ShaderPackBrowse {
-   display: flex;
-   flex-direction: column;
-   font-weight: 700;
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
- ... (227 more removed lines; see GitHub link above)
+ .AuthCallback {
```

#### 2. `bundles/bloxd.io/chunks/css/198.css` (Changed code · before: `L247-L249` → after: `L5-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6e4481f123feed08efd4feef07c80fb910442649db3e3128e4901589d2bb163aR5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6e4481f123feed08efd4feef07c80fb910442649db3e3128e4901589d2bb163a) · [After (L5-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/198.css#L5-L8) · [Before (L247-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/198.css#L247-L249)

```diff
-   margin-top: .5rem;
-   transition: opacity .15s;
-   width: 100%
+   height: 100vh;
+   height: 100dvh;
+   justify-content: center;
+   width: 100vw
```

#### 3. `bundles/bloxd.io/chunks/css/198.css` (Changed code · before: `L252-L260` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6e4481f123feed08efd4feef07c80fb910442649db3e3128e4901589d2bb163aR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6e4481f123feed08efd4feef07c80fb910442649db3e3128e4901589d2bb163a) · [After (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/198.css#L11-L12) · [Before (L252-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/198.css#L252-L260)

```diff
- .ShaderPackBrowse .ShaderPackBrowseResults .ShaderPackBrowseMessage {
-   align-items: center;
-   color: #adadad;
-   display: flex;
-   flex-direction: column;
-   font-size: 1.2rem;
-   gap: 1rem;
-   padding-top: 4rem;
-   text-align: center
+ .AuthCallback .LogoLoader {
+   font-size: 14rem
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/213.css` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/css/213.css` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8620f5f6636889fc56311e1ed4d6c3ea14ec32c10a51cbcea0b5aac38b3540d8)

#### 1. `bundles/bloxd.io/chunks/css/213.css` (Changed code · before: `L1-L7` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8620f5f6636889fc56311e1ed4d6c3ea14ec32c10a51cbcea0b5aac38b3540d8R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8620f5f6636889fc56311e1ed4d6c3ea14ec32c10a51cbcea0b5aac38b3540d8) · [After (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/213.css#L1) · [Before (L1-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/213.css#L1-L7)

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

#### 2. `bundles/bloxd.io/chunks/css/213.css` (Changed code · before: `L13-L19` → after: `L87-L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8620f5f6636889fc56311e1ed4d6c3ea14ec32c10a51cbcea0b5aac38b3540d8R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8620f5f6636889fc56311e1ed4d6c3ea14ec32c10a51cbcea0b5aac38b3540d8) · [After (L87-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/213.css#L87-L338) · [Before (L13-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/213.css#L13-L19)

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

#### 3. `bundles/bloxd.io/chunks/css/213.css` (Changed code · before: `L24-L73` → after: `L343-L371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8620f5f6636889fc56311e1ed4d6c3ea14ec32c10a51cbcea0b5aac38b3540d8R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8620f5f6636889fc56311e1ed4d6c3ea14ec32c10a51cbcea0b5aac38b3540d8) · [After (L343-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/213.css#L343-L371) · [Before (L24-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/213.css#L24-L73)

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

#### 4. `bundles/bloxd.io/chunks/css/213.css` (Changed code · before: `L77-L338` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8620f5f6636889fc56311e1ed4d6c3ea14ec32c10a51cbcea0b5aac38b3540d8R375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8620f5f6636889fc56311e1ed4d6c3ea14ec32c10a51cbcea0b5aac38b3540d8) · [After (L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/213.css#L375) · [Before (L77-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/213.css#L77-L338)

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

#### 5. `bundles/bloxd.io/chunks/css/213.css` (Changed code · before: `L341` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8620f5f6636889fc56311e1ed4d6c3ea14ec32c10a51cbcea0b5aac38b3540d8R378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8620f5f6636889fc56311e1ed4d6c3ea14ec32c10a51cbcea0b5aac38b3540d8) · [After (L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/213.css#L378) · [Before (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/213.css#L341)

```diff
-   box-sizing: content-box;
+   bottom: 0;
```

#### 6. `bundles/bloxd.io/chunks/css/213.css` (Changed code · before: `L344-L493` → after: `L463-L464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8620f5f6636889fc56311e1ed4d6c3ea14ec32c10a51cbcea0b5aac38b3540d8R463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8620f5f6636889fc56311e1ed4d6c3ea14ec32c10a51cbcea0b5aac38b3540d8) · [After (L463-L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/213.css#L463-L464) · [Before (L344-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/213.css#L344-L493)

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

#### 7. `bundles/bloxd.io/chunks/css/213.css` (Changed code · before: `L640-L686` → after: `L467-L472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8620f5f6636889fc56311e1ed4d6c3ea14ec32c10a51cbcea0b5aac38b3540d8R467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8620f5f6636889fc56311e1ed4d6c3ea14ec32c10a51cbcea0b5aac38b3540d8) · [After (L467-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/213.css#L467-L472) · [Before (L640-L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/213.css#L640-L686)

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

#### 8. `bundles/bloxd.io/chunks/css/213.css` (Changed code · before: `L788-L789` → after: `L574-L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8620f5f6636889fc56311e1ed4d6c3ea14ec32c10a51cbcea0b5aac38b3540d8R574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8620f5f6636889fc56311e1ed4d6c3ea14ec32c10a51cbcea0b5aac38b3540d8) · [After (L574-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/213.css#L574-L605) · [Before (L788-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/213.css#L788-L789)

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

#### 9. `bundles/bloxd.io/chunks/css/213.css` (Changed code · before: `L823-L1120` → after: `L610-L612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8620f5f6636889fc56311e1ed4d6c3ea14ec32c10a51cbcea0b5aac38b3540d8R610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8620f5f6636889fc56311e1ed4d6c3ea14ec32c10a51cbcea0b5aac38b3540d8) · [After (L610-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/213.css#L610-L612) · [Before (L823-L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/213.css#L823-L1120)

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

## `bloxd.io` · `bundles/bloxd.io/chunks/css/214.css` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/css/214.css` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35)

#### 1. `bundles/bloxd.io/chunks/css/214.css` (Changed code · before: `L1` → after: `L1-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35) · [After (L1-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/214.css#L1-L7) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/214.css#L1)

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

#### 2. `bundles/bloxd.io/chunks/css/214.css` (Changed code · before: `L5-L22` → after: `L293-L316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35R293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35) · [After (L293-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/214.css#L293-L316) · [Before (L5-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/214.css#L5-L22)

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

#### 3. `bundles/bloxd.io/chunks/css/214.css` (Changed code · before: `L25-L91` → after: `L319-L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35R319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35) · [After (L319-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/214.css#L319-L338) · [Before (L25-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/214.css#L25-L91)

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

#### 4. `bundles/bloxd.io/chunks/css/214.css` (Changed code · before: `L96` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35) · [After (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/214.css#L343) · [Before (L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/214.css#L96)

```diff
-   color: #d2d2d2;
+   color: #fff;
```

#### 5. `bundles/bloxd.io/chunks/css/214.css` (Changed code · before: `L99` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35R348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35) · [After (L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/214.css#L348) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/214.css#L99)

```diff
-   font-size: .9rem;
+   font-size: inherit;
```

#### 6. `bundles/bloxd.io/chunks/css/214.css` (Changed code · before: `L102` → after: `L351-L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35R351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35) · [After (L351-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/214.css#L351-L354) · [Before (L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/214.css#L102)

```diff
-   margin: -.35rem 0 0;
+   margin: 0;
+   min-height: 40px;
+   min-width: 0;
+   overflow-wrap: anywhere;
```

#### 7. `bundles/bloxd.io/chunks/css/214.css` (Changed code · before: `L110-L173` → after: `L362-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35R362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35) · [After (L362-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/214.css#L362-L366) · [Before (L110-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/214.css#L110-L173)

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

#### 8. `bundles/bloxd.io/chunks/css/214.css` (Changed code · before: `L175-L179` → after: `L368-L420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35R368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35) · [After (L368-L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/214.css#L368-L420) · [Before (L175-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/214.css#L175-L179)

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

#### 9. `bundles/bloxd.io/chunks/css/214.css` (Changed code · before: `L197-L203` → after: `L443-L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35R443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35) · [After (L443-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/214.css#L443-L460) · [Before (L197-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/214.css#L197-L203)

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

#### 10. `bundles/bloxd.io/chunks/css/214.css` (Changed code · before: `L207-L264` → after: `L464-L483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35R464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35) · [After (L464-L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/214.css#L464-L483) · [Before (L207-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/214.css#L207-L264)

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

#### 11. `bundles/bloxd.io/chunks/css/214.css` (Changed code · before: `L268-L269` → after: `L487-L555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35R487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35) · [After (L487-L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/214.css#L487-L555) · [Before (L268-L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/214.css#L268-L269)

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

#### 12. `bundles/bloxd.io/chunks/css/214.css` (Changed code · before: `L271-L290` → after: `L557-L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35R557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35) · [After (L557-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/214.css#L557-L567) · [Before (L271-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/214.css#L271-L290)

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

#### 13. `bundles/bloxd.io/chunks/css/214.css` (Changed code · before: `L292-L385` → after: `L569-L681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35R569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35) · [After (L569-L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/214.css#L569-L681) · [Before (L292-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/214.css#L292-L385)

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

#### 14. `bundles/bloxd.io/chunks/css/214.css` (Changed code · before: `L387-L414` → after: `L683-L685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35R683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35) · [After (L683-L685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/214.css#L683-L685) · [Before (L387-L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/214.css#L387-L414)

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

#### 15. `bundles/bloxd.io/chunks/css/214.css` (Changed code · before: `L528-L534` → after: `L788-L1095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35R788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35) · [After (L788-L1095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/214.css#L788-L1095) · [Before (L528-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/214.css#L528-L534)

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

#### 16. `bundles/bloxd.io/chunks/css/214.css` (Changed code · before: `L537-L546` → after: `L1098-L1105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35R1098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35) · [After (L1098-L1105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/214.css#L1098-L1105) · [Before (L537-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/214.css#L537-L546)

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

#### 17. `bundles/bloxd.io/chunks/css/214.css` (Changed code · before: `L548-L626` → after: `L1107-L1120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35R1107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-42e4992a66132fae7c2606f39280ea91d0821543dc0c81f2dfb3efa1cf836a35) · [After (L1107-L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/214.css#L1107-L1120) · [Before (L548-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/214.css#L548-L626)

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

## `bloxd.io` · `bundles/bloxd.io/chunks/css/270.css` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/css/270.css` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-81f9eaaf9557e6b2447827f3de840b16800f04198d3c0a63357d3e852cd9aa6c)

#### 1. `bundles/bloxd.io/chunks/css/270.css` (Changed code · before: `L100-L104` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-81f9eaaf9557e6b2447827f3de840b16800f04198d3c0a63357d3e852cd9aa6cR100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-81f9eaaf9557e6b2447827f3de840b16800f04198d3c0a63357d3e852cd9aa6c) · [After (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/270.css#L100) · [Before (L100-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/270.css#L100-L104)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.LobbyPromoPanel {
-   animation: lobbyPromoIn .28s cubic-bezier(.2, 1.4, .4, 1) both;
-   background: #171d33;
-   border: .3rem solid var(--lobbyPromoTier, #f38ab6);
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+ .MiddleScreenPopupBackground .MiddleScreenPopup.RankBenefitPopupPanel {
```

#### 2. `bundles/bloxd.io/chunks/css/270.css` (Changed code · before: `L106` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-81f9eaaf9557e6b2447827f3de840b16800f04198d3c0a63357d3e852cd9aa6cR102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-81f9eaaf9557e6b2447827f3de840b16800f04198d3c0a63357d3e852cd9aa6c) · [After (L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/270.css#L102) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/270.css#L106)

```diff
-   max-height: calc(100dvh - 2rem);
+   max-height: calc(100dvh - 5rem);
```

#### 3. `bundles/bloxd.io/chunks/css/270.css` (Changed code · before: `L108-L113` → after: `L104-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-81f9eaaf9557e6b2447827f3de840b16800f04198d3c0a63357d3e852cd9aa6cR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-81f9eaaf9557e6b2447827f3de840b16800f04198d3c0a63357d3e852cd9aa6c) · [After (L104-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/270.css#L104-L171) · [Before (L108-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/270.css#L108-L113)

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

#### 4. `bundles/bloxd.io/chunks/css/270.css` (Changed code · before: `L115-L178` → after: `L173-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-81f9eaaf9557e6b2447827f3de840b16800f04198d3c0a63357d3e852cd9aa6cR173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-81f9eaaf9557e6b2447827f3de840b16800f04198d3c0a63357d3e852cd9aa6c) · [After (L173-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/270.css#L173-L196) · [Before (L115-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/270.css#L115-L178)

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

#### 5. `bundles/bloxd.io/chunks/css/270.css` (Changed code · before: `L181` → after: `L199-L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-81f9eaaf9557e6b2447827f3de840b16800f04198d3c0a63357d3e852cd9aa6cR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-81f9eaaf9557e6b2447827f3de840b16800f04198d3c0a63357d3e852cd9aa6c) · [After (L199-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/270.css#L199-L202) · [Before (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/270.css#L181)

```diff
-   top: .5rem;
+   text-shadow: none;
+   top: 0;
+   transform: translateY(-55%);
+   white-space: nowrap;
```

#### 6. `bundles/bloxd.io/chunks/css/270.css` (Changed code · before: `L185-L190` → after: `L206-L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-81f9eaaf9557e6b2447827f3de840b16800f04198d3c0a63357d3e852cd9aa6cR206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-81f9eaaf9557e6b2447827f3de840b16800f04198d3c0a63357d3e852cd9aa6c) · [After (L206-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/270.css#L206-L242) · [Before (L185-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/270.css#L185-L190)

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

#### 7. `bundles/bloxd.io/chunks/css/270.css` (Changed code · before: `L192-L280` → after: `L244-L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-81f9eaaf9557e6b2447827f3de840b16800f04198d3c0a63357d3e852cd9aa6cR244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-81f9eaaf9557e6b2447827f3de840b16800f04198d3c0a63357d3e852cd9aa6c) · [After (L244-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/270.css#L244-L247) · [Before (L192-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/270.css#L192-L280)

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

#### 8. `bundles/bloxd.io/chunks/css/270.css` (Changed code · before: `L284-L306` → after: `L251-L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-81f9eaaf9557e6b2447827f3de840b16800f04198d3c0a63357d3e852cd9aa6cR251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-81f9eaaf9557e6b2447827f3de840b16800f04198d3c0a63357d3e852cd9aa6c) · [After (L251-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/270.css#L251-L255) · [Before (L284-L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/270.css#L284-L306)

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

#### 9. `bundles/bloxd.io/chunks/css/270.css` (Changed code · before: `L309` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-81f9eaaf9557e6b2447827f3de840b16800f04198d3c0a63357d3e852cd9aa6cR258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-81f9eaaf9557e6b2447827f3de840b16800f04198d3c0a63357d3e852cd9aa6c) · [After (L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/270.css#L258) · [Before (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/270.css#L309)

```diff
-   gap: .75rem;
+   gap: .5rem;
```

#### 10. `bundles/bloxd.io/chunks/css/270.css` (Changed code · before: `L314` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-81f9eaaf9557e6b2447827f3de840b16800f04198d3c0a63357d3e852cd9aa6cR263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-81f9eaaf9557e6b2447827f3de840b16800f04198d3c0a63357d3e852cd9aa6c) · [After (L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/270.css#L263) · [Before (L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/270.css#L314)

```diff
- .LobbyPromo .LobbyPromoOwned {
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .RankBenefitPopupBuy .StoreCtaPrice {
```

#### 11. `bundles/bloxd.io/chunks/css/270.css` (Changed code · before: `L316-L385` → after: `L265-L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-81f9eaaf9557e6b2447827f3de840b16800f04198d3c0a63357d3e852cd9aa6cR265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-81f9eaaf9557e6b2447827f3de840b16800f04198d3c0a63357d3e852cd9aa6c) · [After (L265-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/270.css#L265-L335) · [Before (L316-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/270.css#L316-L385)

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

## `bloxd.io` · `bundles/bloxd.io/chunks/css/281.css` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/css/281.css` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709)

#### 1. `bundles/bloxd.io/chunks/css/281.css` (Changed code · before: `L1-L137` → after: `L1-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709) · [After (L1-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/281.css#L1-L104) · [Before (L1-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/281.css#L1-L137)

```diff
- .CharCustomisationBody {
-   display: flex;
-   flex-direction: column;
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
- ... (121 more removed lines; see GitHub link above)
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
+ ... (88 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/css/281.css` (Changed code · before: `L142-L143` → after: `L109-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709) · [After (L109-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/281.css#L109-L211) · [Before (L142-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/281.css#L142-L143)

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

#### 3. `bundles/bloxd.io/chunks/css/281.css` (Changed code · before: `L145-L150` → after: `L213-L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709R213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709) · [After (L213-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/281.css#L213-L233) · [Before (L145-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/281.css#L145-L150)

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

#### 4. `bundles/bloxd.io/chunks/css/281.css` (Changed code · before: `L152-L165` → after: `L235-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709) · [After (L235-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/281.css#L235-L245) · [Before (L152-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/281.css#L152-L165)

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

#### 5. `bundles/bloxd.io/chunks/css/281.css` (Changed code · before: `L167-L197` → after: `L247-L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709) · [After (L247-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/281.css#L247-L271) · [Before (L167-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/281.css#L167-L197)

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

#### 6. `bundles/bloxd.io/chunks/css/281.css` (Changed code · before: `L204-L546` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709) · [After (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/281.css#L278) · [Before (L204-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/281.css#L204-L546)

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
- ... (327 more removed lines; see GitHub link above)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMoreOptions {
```

#### 7. `bundles/bloxd.io/chunks/css/281.css` (Changed code · before: `L560-L562` → after: `L289-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709R289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709) · [After (L289-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/281.css#L289-L385) · [Before (L560-L562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/281.css#L560-L562)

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

#### 8. `bundles/bloxd.io/chunks/css/281.css` (Changed code · before: `L566-L582` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709R389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709) · [After (L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/281.css#L389) · [Before (L566-L582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/281.css#L566-L582)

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

#### 9. `bundles/bloxd.io/chunks/css/281.css` (Changed code · before: `L586-L650` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709R393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709) · [After (L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/281.css#L393) · [Before (L586-L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/281.css#L586-L650)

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

#### 10. `bundles/bloxd.io/chunks/css/281.css` (Changed code · before: `L657-L828` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709R400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709) · [After (L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/281.css#L400) · [Before (L657-L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/281.css#L657-L828)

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
- ... (156 more removed lines; see GitHub link above)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMore .OnboardingMoreColours .OnboardingColours .OnboardingSwatches .OnboardingSwatch {
```

#### 11. `bundles/bloxd.io/chunks/css/281.css` (Changed code · before: `L831-L835` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709R403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709) · [After (L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/281.css#L403) · [Before (L831-L835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/281.css#L831-L835)

```diff
-   flex-shrink: 0;
-   height: 2.6rem;
-   padding: 0;
-   transition: transform .15s;
-   width: 2.6rem
+   transition: transform .15s
```

#### 12. `bundles/bloxd.io/chunks/css/281.css` (Changed code · before: `L839` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709R407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709) · [After (L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/281.css#L407) · [Before (L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/281.css#L839)

```diff
-   .CharCustomisationPiecePanel .CharCustomisationPiecePanelColours .CosmeticColorOption:hover {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMore .OnboardingMoreColours .OnboardingColours .OnboardingSwatches .OnboardingSwatch:hover {
```

#### 13. `bundles/bloxd.io/chunks/css/281.css` (Changed code · before: `L844` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709R412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709) · [After (L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/281.css#L412) · [Before (L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/281.css#L844)

```diff
- .CharCustomisationPiecePanel .CharCustomisationPiecePanelColours .CosmeticColorOption.pad-focused {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMore .OnboardingMoreColours .OnboardingColours .OnboardingSwatches .OnboardingSwatch.pad-focused {
```

#### 14. `bundles/bloxd.io/chunks/css/281.css` (Changed code · before: `L849` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709) · [After (L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/281.css#L417) · [Before (L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/281.css#L849)

```diff
-   .CharCustomisationPiecePanel .CharCustomisationPiecePanelColours .CosmeticColorOption:active {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMore .OnboardingMoreColours .OnboardingColours .OnboardingSwatches .OnboardingSwatch:active {
```

#### 15. `bundles/bloxd.io/chunks/css/281.css` (Changed code · before: `L854` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709R422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-00442b73e6d284235636029f9a908e6c0d41c0ecb7c34c35976be19e0585d709) · [After (L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/281.css#L422) · [Before (L854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/281.css#L854)

```diff
- .CharCustomisationPiecePanel .CharCustomisationPiecePanelColours .CosmeticColorOption.CosmeticColorOptionSelected {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMore .OnboardingMoreColours .OnboardingColours .OnboardingSwatches .OnboardingSwatch.OnboardingSwatchSelected {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/282.css` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/css/282.css` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fc)

#### 1. `bundles/bloxd.io/chunks/css/282.css` (Changed code · before: `L1` → after: `L1-L3`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fcR1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fc) · [After (L1-L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/282.css#L1-L3) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/282.css#L1)

```diff
- .SeasonPassRewardPreviewCharacter {
+ .CharCustomisationBody {
+   display: flex;
+   flex-direction: column;
```

#### 2. `bundles/bloxd.io/chunks/css/282.css` (Changed code · before: `L6-L38` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fcR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fc) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/282.css#L8-L9) · [Before (L6-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/282.css#L6-L38)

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
- ... (17 more removed lines; see GitHub link above)
+ .CharCustomisationBody .CharCustomisationBodyInner {
+   --charItemsWidth: min(46rem, 60%);
```

#### 3. `bundles/bloxd.io/chunks/css/282.css` (Changed code · before: `L41-L92` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fcR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fc) · [After (L12-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/282.css#L12-L13) · [Before (L41-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/282.css#L41-L92)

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

#### 4. `bundles/bloxd.io/chunks/css/282.css` (Changed code · before: `L95-L104` → after: `L16-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fcR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fc) · [After (L16-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/282.css#L16-L225) · [Before (L95-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/282.css#L95-L104)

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
+ @media(orientation:portrait)and (max-width:1200px) {
+   .CharCustomisationBody .CharCustomisationBodyInner {
+     --charItemsWidth: min(calc(11.2rem + 1.5vmin), 60%)
+   }
+ }
+ 
+ .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper {
+   background: rgba(23, 29, 51, .6);
+   box-sizing: border-box;
+   flex-shrink: 0;
+   height: 100%;
+   isolation: isolate;
+   overflow-y: auto;
+ ... (194 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/css/282.css` (Changed code · before: `L108-L394` → after: `L314-L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fcR314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fc) · [After (L314-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/282.css#L314-L318) · [Before (L108-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/282.css#L108-L394)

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
- ... (271 more removed lines; see GitHub link above)
+   transform: translate(50%, -50%)
+ }
+ 
+ .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomPartWrapper .LockedCosmeticIcon .svg-inline--fa,
+ .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomPartWrapper .LockedCosmeticIcon.svg-inline--fa {
```

#### 6. `bundles/bloxd.io/chunks/css/282.css` (Changed code · before: `L398-L400` → after: `L322-L324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fcR322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fc) · [After (L322-L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/282.css#L322-L324) · [Before (L398-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/282.css#L398-L400)

```diff
- .SeasonGifting .SeasonGiftingCard .SeasonGiftingCardTitle .svg-inline--fa path:only-of-type,
- .SeasonGifting .SeasonGiftingCard .SeasonGiftingCardTitle.svg-inline--fa path:only-of-type {
-   stroke: #101010;
+ .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomPartWrapper .LockedCosmeticIcon .svg-inline--fa path:only-of-type,
+ .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomPartWrapper .LockedCosmeticIcon.svg-inline--fa path:only-of-type {
+   stroke: #2e3a66;
```

#### 7. `bundles/bloxd.io/chunks/css/282.css` (Changed code · before: `L406-L414` → after: `L330-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fcR330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fc) · [After (L330-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/282.css#L330-L380) · [Before (L406-L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/282.css#L406-L414)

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

#### 8. `bundles/bloxd.io/chunks/css/282.css` (Changed code · before: `L418-L452` → after: `L384-L538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fcR384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fc) · [After (L384-L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/282.css#L384-L538) · [Before (L418-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/282.css#L418-L452)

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
+ ... (139 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/css/282.css` (Changed code · before: `L456-L497` → after: `L542-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fcR542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fc) · [After (L542-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/282.css#L542-L546) · [Before (L456-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/282.css#L456-L497)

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

#### 10. `bundles/bloxd.io/chunks/css/282.css` (Changed code · before: `L507` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fcR555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fc) · [After (L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/282.css#L555) · [Before (L507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/282.css#L507)

```diff
-   gap: .15rem;
+   font-size: 1.2rem;
```

#### 11. `bundles/bloxd.io/chunks/css/282.css` (Changed code · before: `L511` → after: `L560-L562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fcR560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fc) · [After (L560-L562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/282.css#L560-L562) · [Before (L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/282.css#L511)

```diff
-   padding: 0;
+   padding: .4rem .65rem;
+   position: absolute;
+   right: .4rem;
```

#### 12. `bundles/bloxd.io/chunks/css/282.css` (Changed code · before: `L515` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fcR566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fc) · [After (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/282.css#L566) · [Before (L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/282.css#L515)

```diff
-   width: 8.5rem
+   z-index: 1
```

#### 13. `bundles/bloxd.io/chunks/css/282.css` (Changed code · before: `L519-L525` → after: `L570-L576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fcR570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fc) · [After (L570-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/282.css#L570-L576) · [Before (L519-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/282.css#L519-L525)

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

#### 14. `bundles/bloxd.io/chunks/css/282.css` (Changed code · before: `L529-L535` → after: `L580-L673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fcR580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fc) · [After (L580-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/282.css#L580-L673) · [Before (L529-L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/282.css#L529-L535)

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

#### 15. `bundles/bloxd.io/chunks/css/282.css` (Changed code · before: `L537-L636` → after: `L675-L684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fcR675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fc) · [After (L675-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/282.css#L675-L684) · [Before (L537-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/282.css#L537-L636)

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

#### 16. `bundles/bloxd.io/chunks/css/282.css` (Changed code · before: `L738-L812` → after: `L786-L787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fcR786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fc) · [After (L786-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/282.css#L786-L787) · [Before (L738-L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/282.css#L738-L812)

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

#### 17. `bundles/bloxd.io/chunks/css/282.css` (Changed code · before: `L814-L902` → after: `L789-L796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fcR789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fc) · [After (L789-L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/282.css#L789-L796) · [Before (L814-L902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/282.css#L814-L902)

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

#### 18. `bundles/bloxd.io/chunks/css/282.css` (Changed code · before: `L905-L913` → after: `L799-L829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fcR799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fc) · [After (L799-L829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/282.css#L799-L829) · [Before (L905-L913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/282.css#L905-L913)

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

#### 19. `bundles/bloxd.io/chunks/css/282.css` (Changed code · before: `L917-L1001` → after: `L832-L856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fcR832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5c6d351925a252b804ff839de2ab27df8b2a208a69bd2591d416f7befc06e5fc) · [After (L832-L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/282.css#L832-L856) · [Before (L917-L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/282.css#L917-L1001)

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

## `bloxd.io` · `bundles/bloxd.io/chunks/css/283.css` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/css/283.css` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-35f164ff48076b044737b1b4304fc31e69abbef7e10f4efd8cb74e86b75680d6)

#### 1. `bundles/bloxd.io/chunks/css/283.css` (Changed code · before: `L100-L107` → after: `L738-L813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-35f164ff48076b044737b1b4304fc31e69abbef7e10f4efd8cb74e86b75680d6R738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-35f164ff48076b044737b1b4304fc31e69abbef7e10f4efd8cb74e86b75680d6) · [After (L738-L813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/283.css#L738-L813) · [Before (L100-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/283.css#L100-L107)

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

#### 2. `bundles/bloxd.io/chunks/css/283.css` (Changed code · before: `L109-L140` → after: `L815-L821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-35f164ff48076b044737b1b4304fc31e69abbef7e10f4efd8cb74e86b75680d6R815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-35f164ff48076b044737b1b4304fc31e69abbef7e10f4efd8cb74e86b75680d6) · [After (L815-L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/283.css#L815-L821) · [Before (L109-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/283.css#L109-L140)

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

#### 3. `bundles/bloxd.io/chunks/css/283.css` (Changed code · before: `L143-L233` → after: `L824-L883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-35f164ff48076b044737b1b4304fc31e69abbef7e10f4efd8cb74e86b75680d6R824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-35f164ff48076b044737b1b4304fc31e69abbef7e10f4efd8cb74e86b75680d6) · [After (L824-L883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/283.css#L824-L883) · [Before (L143-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/283.css#L143-L233)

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

#### 4. `bundles/bloxd.io/chunks/css/283.css` (Changed code · before: `L235-L331` → after: `L885-L909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-35f164ff48076b044737b1b4304fc31e69abbef7e10f4efd8cb74e86b75680d6R885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-35f164ff48076b044737b1b4304fc31e69abbef7e10f4efd8cb74e86b75680d6) · [After (L885-L909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/283.css#L885-L909) · [Before (L235-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/283.css#L235-L331)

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

#### 5. `bundles/bloxd.io/chunks/css/283.css` (Changed code · before: `L335-L623` → after: `L915-L1001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-35f164ff48076b044737b1b4304fc31e69abbef7e10f4efd8cb74e86b75680d6R915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-35f164ff48076b044737b1b4304fc31e69abbef7e10f4efd8cb74e86b75680d6) · [After (L915-L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/283.css#L915-L1001) · [Before (L335-L623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/283.css#L335-L623)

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

## `bloxd.io` · `bundles/bloxd.io/chunks/css/286.css` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/css/286.css` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e53c73e783cc5cf759ec2a275ff88b60c8dd26b0634e8a01e276584bde67d106)

#### 1. `bundles/bloxd.io/chunks/css/286.css` (Changed code · before: `L1-L44` → after: `L1-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e53c73e783cc5cf759ec2a275ff88b60c8dd26b0634e8a01e276584bde67d106R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e53c73e783cc5cf759ec2a275ff88b60c8dd26b0634e8a01e276584bde67d106) · [After (L1-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/286.css#L1-L93) · [Before (L1-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/286.css#L1-L44)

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
- .MiddleScreenPopupBackground .MiddleScreenPopup.PremiumCurrencyPurchasePopup.TeamRacePopup {
-   margin-bottom: var(--pad-hint-bar-clearance, 0);
-   max-height: calc(100% - var(--pad-hint-bar-clearance, 0px))
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.PremiumCurrencyPurchasePopup.TeamRacePopup:not(.TeamRacePopupWide) .PremiumCurrencyPurchase {
- ... (28 more removed lines; see GitHub link above)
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

#### 2. `bundles/bloxd.io/chunks/css/286.css` (Changed code · before: `L47-L105` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e53c73e783cc5cf759ec2a275ff88b60c8dd26b0634e8a01e276584bde67d106R98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e53c73e783cc5cf759ec2a275ff88b60c8dd26b0634e8a01e276584bde67d106) · [After (L98-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/286.css#L98-L99) · [Before (L47-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/286.css#L47-L105)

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
- ... (43 more removed lines; see GitHub link above)
+   font-size: 1.6rem;
+   height: 3.2rem;
```

#### 3. `bundles/bloxd.io/chunks/css/286.css` (Changed code · before: `L107-L139` → after: `L101-L199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e53c73e783cc5cf759ec2a275ff88b60c8dd26b0634e8a01e276584bde67d106R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e53c73e783cc5cf759ec2a275ff88b60c8dd26b0634e8a01e276584bde67d106) · [After (L101-L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/286.css#L101-L199) · [Before (L107-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/286.css#L107-L139)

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

#### 4. `bundles/bloxd.io/chunks/css/286.css` (Changed code · before: `L143-L1136` → after: `L203-L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e53c73e783cc5cf759ec2a275ff88b60c8dd26b0634e8a01e276584bde67d106R203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e53c73e783cc5cf759ec2a275ff88b60c8dd26b0634e8a01e276584bde67d106) · [After (L203-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/286.css#L203-L233) · [Before (L143-L1136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/286.css#L143-L1136)

```diff
-   .PremiumCurrencyPurchase.TeamRace .TeamRaceReveal .TeamRaceRevealEmblem {
-     animation: none
-   }
- }
- 
- .PremiumCurrencyPurchase.TeamRace .TeamRaceReveal .TeamRaceRevealTitle {
-   animation: newPlayerDealRise .35s cubic-bezier(.2, .9, .3, 1) .45s backwards
- }
- 
- @media(prefers-reduced-motion:reduce) {
-   .PremiumCurrencyPurchase.TeamRace .TeamRaceReveal .TeamRaceRevealTitle {
-     animation: none
-   }
- }
- 
- @media(orientation:landscape)and (max-height:500px) {
- ... (978 more removed lines; see GitHub link above)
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

#### 5. `bundles/bloxd.io/chunks/css/286.css` (Changed code · before: `L1238-L1244` → after: `L335-L488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e53c73e783cc5cf759ec2a275ff88b60c8dd26b0634e8a01e276584bde67d106R335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e53c73e783cc5cf759ec2a275ff88b60c8dd26b0634e8a01e276584bde67d106) · [After (L335-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/286.css#L335-L488) · [Before (L1238-L1244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/286.css#L1238-L1244)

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

#### 6. `bundles/bloxd.io/chunks/css/286.css` (Changed code · before: `L1247-L1314` → after: `L491-L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e53c73e783cc5cf759ec2a275ff88b60c8dd26b0634e8a01e276584bde67d106R491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e53c73e783cc5cf759ec2a275ff88b60c8dd26b0634e8a01e276584bde67d106) · [After (L491-L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/286.css#L491-L508) · [Before (L1247-L1314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/286.css#L1247-L1314)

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

#### 7. `bundles/bloxd.io/chunks/css/286.css` (Changed code · before: `L1316-L1342` → after: `L510-L514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e53c73e783cc5cf759ec2a275ff88b60c8dd26b0634e8a01e276584bde67d106R510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e53c73e783cc5cf759ec2a275ff88b60c8dd26b0634e8a01e276584bde67d106) · [After (L510-L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/286.css#L510-L514) · [Before (L1316-L1342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/286.css#L1316-L1342)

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

#### 8. `bundles/bloxd.io/chunks/css/286.css` (Changed code · before: `L1344` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e53c73e783cc5cf759ec2a275ff88b60c8dd26b0634e8a01e276584bde67d106R516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e53c73e783cc5cf759ec2a275ff88b60c8dd26b0634e8a01e276584bde67d106) · [After (L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/286.css#L516) · [Before (L1344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/286.css#L1344)

```diff
-   box-shadow: 0 0 .6rem .2rem color-mix(in srgb, #fff 70%, transparent);
+   box-shadow: 0 0 .03em rgba(0, 0, 0, .35);
```

#### 9. `bundles/bloxd.io/chunks/css/286.css` (Changed code · before: `L1346` → after: `L518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e53c73e783cc5cf759ec2a275ff88b60c8dd26b0634e8a01e276584bde67d106R518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e53c73e783cc5cf759ec2a275ff88b60c8dd26b0634e8a01e276584bde67d106) · [After (L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/286.css#L518) · [Before (L1346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/286.css#L1346)

```diff
-   left: -.15rem;
+   left: 50%;
```

#### 10. `bundles/bloxd.io/chunks/css/286.css` (Changed code · before: `L1349-L1350` → after: `L521-L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e53c73e783cc5cf759ec2a275ff88b60c8dd26b0634e8a01e276584bde67d106R521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e53c73e783cc5cf759ec2a275ff88b60c8dd26b0634e8a01e276584bde67d106) · [After (L521-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/286.css#L521-L691) · [Before (L1349-L1350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/286.css#L1349-L1350)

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

## `bloxd.io` · `bundles/bloxd.io/chunks/css/297.css` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/css/297.css` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c04b6c78c449d728fc2d8e69c63ed0cd085f9cf08042023296b39e3b6be81157)

#### 1. `bundles/bloxd.io/chunks/css/297.css` (Changed code · before: `L1-L666` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c04b6c78c449d728fc2d8e69c63ed0cd085f9cf08042023296b39e3b6be81157R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c04b6c78c449d728fc2d8e69c63ed0cd085f9cf08042023296b39e3b6be81157) · [After (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/297.css#L1) · [Before (L1-L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/297.css#L1-L666)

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

#### 2. `bundles/bloxd.io/chunks/css/297.css` (Changed code · before: `L670-L684` → after: `L5-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c04b6c78c449d728fc2d8e69c63ed0cd085f9cf08042023296b39e3b6be81157R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c04b6c78c449d728fc2d8e69c63ed0cd085f9cf08042023296b39e3b6be81157) · [After (L5-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/297.css#L5-L8) · [Before (L670-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/297.css#L670-L684)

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

## `bloxd.io` · `bundles/bloxd.io/chunks/css/300.css` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/css/300.css` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-421ab6baeef1a2ed0633cd5be8f9875389b1b39bad3f917c54ba4a035c5d70a9)

#### 1. `bundles/bloxd.io/chunks/css/300.css` (Changed code · before: `L1-L74` → after: `L1-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-421ab6baeef1a2ed0633cd5be8f9875389b1b39bad3f917c54ba4a035c5d70a9R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-421ab6baeef1a2ed0633cd5be8f9875389b1b39bad3f917c54ba4a035c5d70a9) · [After (L1-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/300.css#L1-L11) · [Before (L1-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/300.css#L1-L74)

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

#### 2. `bundles/bloxd.io/chunks/css/300.css` (Changed code · before: `L78` → after: `L15-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-421ab6baeef1a2ed0633cd5be8f9875389b1b39bad3f917c54ba4a035c5d70a9R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-421ab6baeef1a2ed0633cd5be8f9875389b1b39bad3f917c54ba4a035c5d70a9) · [After (L15-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/300.css#L15-L30) · [Before (L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/300.css#L78)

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

#### 3. `bundles/bloxd.io/chunks/css/300.css` (Changed code · before: `L80-L96` → after: `L32-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-421ab6baeef1a2ed0633cd5be8f9875389b1b39bad3f917c54ba4a035c5d70a9R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-421ab6baeef1a2ed0633cd5be8f9875389b1b39bad3f917c54ba4a035c5d70a9) · [After (L32-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/300.css#L32-L37) · [Before (L80-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/300.css#L80-L96)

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

#### 4. `bundles/bloxd.io/chunks/css/300.css` (Changed code · before: `L99-L205` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-421ab6baeef1a2ed0633cd5be8f9875389b1b39bad3f917c54ba4a035c5d70a9R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-421ab6baeef1a2ed0633cd5be8f9875389b1b39bad3f917c54ba4a035c5d70a9) · [After (L40-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/300.css#L40-L41) · [Before (L99-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/300.css#L99-L205)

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

#### 5. `bundles/bloxd.io/chunks/css/300.css` (Changed code · before: `L207-L277` → after: `L43-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-421ab6baeef1a2ed0633cd5be8f9875389b1b39bad3f917c54ba4a035c5d70a9R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-421ab6baeef1a2ed0633cd5be8f9875389b1b39bad3f917c54ba4a035c5d70a9) · [After (L43-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/300.css#L43-L49) · [Before (L207-L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/300.css#L207-L277)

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

#### 6. `bundles/bloxd.io/chunks/css/300.css` (Changed code · before: `L280-L287` → after: `L52-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-421ab6baeef1a2ed0633cd5be8f9875389b1b39bad3f917c54ba4a035c5d70a9R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-421ab6baeef1a2ed0633cd5be8f9875389b1b39bad3f917c54ba4a035c5d70a9) · [After (L52-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/300.css#L52-L120) · [Before (L280-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/300.css#L280-L287)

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

## `bloxd.io` · `bundles/bloxd.io/chunks/css/301.css` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/css/301.css` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7607107b2d542665cbd6150d372fdbc293b9e8ea346f1c99cc25a6dcd156129e)

#### 1. `bundles/bloxd.io/chunks/css/301.css` (Changed code · before: `L1-L67` → after: `L1-L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7607107b2d542665cbd6150d372fdbc293b9e8ea346f1c99cc25a6dcd156129eR1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7607107b2d542665cbd6150d372fdbc293b9e8ea346f1c99cc25a6dcd156129e) · [After (L1-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/301.css#L1-L181) · [Before (L1-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/301.css#L1-L67)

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

## `bloxd.io` · `bundles/bloxd.io/chunks/css/335.css` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/css/335.css` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faede328d323817994d27bcf4fdc95990989476e498ed504021d4c894db6f8d1)

#### 1. `bundles/bloxd.io/chunks/css/335.css` (Changed code · before: `L457-L460` → after: `L100-L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faede328d323817994d27bcf4fdc95990989476e498ed504021d4c894db6f8d1R100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faede328d323817994d27bcf4fdc95990989476e498ed504021d4c894db6f8d1) · [After (L100-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/335.css#L100-L103) · [Before (L457-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/335.css#L457-L460)

```diff
- .GiftCardRedeemStep {
-   --columnGap: 1.25rem;
-   text-wrap: balance;
-   align-items: stretch;
+ .SleepingOverlay {
+   align-items: center;
+   background-color: rgba(23, 29, 51, .85);
+   contain: layout style paint;
```

#### 2. `bundles/bloxd.io/chunks/css/335.css` (Changed code · before: `L463-L464` → after: `L106-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faede328d323817994d27bcf4fdc95990989476e498ed504021d4c894db6f8d1R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faede328d323817994d27bcf4fdc95990989476e498ed504021d4c894db6f8d1) · [After (L106-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/335.css#L106-L145) · [Before (L463-L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/335.css#L463-L464)

```diff
-   gap: var(--columnGap);
-   position: relative;
+   height: 100%;
+   isolation: isolate;
+   justify-content: center;
+   left: 0;
+   pointer-events: auto;
+   position: fixed;
+   top: 0;
+   width: 100%;
+   z-index: 12
+ }
+ 
+ .SleepingOverlay.enter {
+   opacity: 0
+ }
+ 
+ .SleepingOverlay.enter-active,
+ ... (24 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/css/335.css` (Changed code · before: `L468` → after: `L149-L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faede328d323817994d27bcf4fdc95990989476e498ed504021d4c894db6f8d1R149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faede328d323817994d27bcf4fdc95990989476e498ed504021d4c894db6f8d1) · [After (L149-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/335.css#L149-L208) · [Before (L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/335.css#L468)

```diff
- .GiftCardRedeemStep .GiftCardRedeemText {
+ .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkList {
+   display: flex;
+   gap: 1.5rem;
+   justify-content: center;
+   min-width: auto;
+   width: 100%
+ }
+ 
+ @media(orientation:portrait) {
+   .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkList {
+     flex-wrap: wrap;
+     gap: .75rem;
+     max-width: 40rem
+   }
+ 
+   .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkList>.NewButton {
+ ... (44 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/css/335.css` (Changed code · before: `L470-L547` → after: `L210-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faede328d323817994d27bcf4fdc95990989476e498ed504021d4c894db6f8d1R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faede328d323817994d27bcf4fdc95990989476e498ed504021d4c894db6f8d1) · [After (L210-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/335.css#L210-L241) · [Before (L470-L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/335.css#L470-L547)

```diff
-   overflow-wrap: anywhere
- }
- 
- .GiftCardRedeemStep .GiftCardRedeemInput {
-   font-size: 1.5rem;
-   padding: .5rem
- }
- 
- @media(pointer:coarse) {
-   .GiftCardRedeemStep .GiftCardRedeemInput {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
- }
- 
- ... (62 more removed lines; see GitHub link above)
+   font-weight: 700;
+   white-space: normal
+ }
+ 
+ @media(orientation:portrait) {
+   .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkList .ButtonBody .SleepingOverlayPerkDescription {
+     font-size: 1rem;
+     overflow-wrap: anywhere
+   }
+ }
+ 
+ .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkList .GoldButton .SleepingOverlayPerkDescription {
+   color: var(--buttonTextColour)
+ }
+ 
+ .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkBottom {
+ ... (16 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/css/335.css` (Changed code · before: `L549-L561` → after: `L243-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faede328d323817994d27bcf4fdc95990989476e498ed504021d4c894db6f8d1R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faede328d323817994d27bcf4fdc95990989476e498ed504021d4c894db6f8d1) · [After (L243-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/335.css#L243-L293) · [Before (L549-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/335.css#L549-L561)

```diff
-   justify-content: center
- }
- 
- .GiftCardRedeemPopup {
-   max-width: calc(100vw - 2rem);
-   width: 30rem
- }
- 
- @media(pointer:coarse) {
-   .GiftCardRedeemPopup .GiftCardRedeemStep>.PopupHeader+* {
-     margin-top: 12px
-   }
- }
+   justify-content: flex-end
+ }
+ 
+ @media(orientation:portrait) {
+   .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkBottom .SleepingOverlayPerkBottomSide {
+     flex: none
+   }
+ 
+   .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkBottom .SleepingOverlayPerkBottomSide:empty {
+     display: none
+   }
+ }
+ 
+ .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkBottom .SleepingOverlayPerkBottomSide .SleepingOverlayBedIcon {
+   font-size: 2rem
+ }
+ ... (35 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/356.css` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/css/356.css` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68dd7622aa5cef1b5a145af563a897b4e21d36afed18d24be80a16b4d6d8f18)

#### 1. `bundles/bloxd.io/chunks/css/356.css` (Changed code · before: `L1-L2` → after: `L1-L3`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68dd7622aa5cef1b5a145af563a897b4e21d36afed18d24be80a16b4d6d8f18R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68dd7622aa5cef1b5a145af563a897b4e21d36afed18d24be80a16b4d6d8f18) · [After (L1-L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/356.css#L1-L3) · [Before (L1-L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/356.css#L1-L2)

```diff
- .BloxdInformation {
-   display: flex;
+ .AchievementCabinetView {
+   display: flex;
+   flex: 1 1;
```

#### 2. `bundles/bloxd.io/chunks/css/356.css` (Changed code · before: `L4-L7` → after: `L5-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68dd7622aa5cef1b5a145af563a897b4e21d36afed18d24be80a16b4d6d8f18R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68dd7622aa5cef1b5a145af563a897b4e21d36afed18d24be80a16b4d6d8f18) · [After (L5-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/356.css#L5-L123) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/356.css#L4-L7)

```diff
-   gap: 2rem
- }
- 
- .BloxdInformation .BloxdInformationSectionList {
+   gap: .8rem;
+   min-height: 0;
+   position: relative
+ }
+ 
+ .AchievementCabinetView .AchievementCabinetPanes {
+   display: flex;
+   flex: 1 1;
+   gap: 1.2rem;
+   min-height: 0
+ }
+ 
+ .AchievementCabinetView .AchievementCabinetShelvesColumn,
+ .AchievementCabinetView .AchievementCabinetShelvesInner {
+   display: flex;
+   flex-direction: column;
+ ... (103 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/css/356.css` (Changed code · before: `L11-L26` → after: `L1444-L1479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68dd7622aa5cef1b5a145af563a897b4e21d36afed18d24be80a16b4d6d8f18R1444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68dd7622aa5cef1b5a145af563a897b4e21d36afed18d24be80a16b4d6d8f18) · [After (L1444-L1479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/356.css#L1444-L1479) · [Before (L11-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/356.css#L11-L26)

```diff
-   width: 100%
- }
- 
- .BloxdInformation .BloxdInformationContentWrapper {
-   text-align: justify;
-   text-justify: inter-word;
-   user-select: text;
-   -moz-user-select: text;
-   -webkit-user-select: text;
-   -ms-user-select: text;
-   white-space: pre-line
- }
- 
- .BloxdInformation .BloxdInformationText {
-   border-top: 1px solid #a4a4a4;
-   color: #adadad;
+   overflow-x: auto;
+   scroll-padding-inline: 2rem;
+   scrollbar-width: none
+ }
+ 
+ .AchievementSetPicker::-webkit-scrollbar {
+   display: none
+ }
+ 
+ .AchievementSetPicker.FadeBefore {
+   mask-image: linear-gradient(90deg, transparent 0, #000 4rem, #000 100%, transparent);
+   -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 4rem, #000 100%, transparent)
+ }
+ 
+ .AchievementSetPicker.FadeAfter {
+   mask-image: linear-gradient(90deg, transparent 0, #000 0, #000 calc(100% - 4rem), transparent);
+ ... (20 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/css/356.css` (Changed code · before: `L28-L38` → after: `L1481-L1506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68dd7622aa5cef1b5a145af563a897b4e21d36afed18d24be80a16b4d6d8f18R1481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68dd7622aa5cef1b5a145af563a897b4e21d36afed18d24be80a16b4d6d8f18) · [After (L1481-L1506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/356.css#L1481-L1506) · [Before (L28-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/356.css#L28-L38)

```diff
-   padding-top: 1rem
- }
- 
- .BloxdInformation .BloxdInformationHeader {
-   font-size: 3rem;
-   padding-bottom: 1rem
- }
- 
- .BloxdInformation .PrivacyPolicyLink {
-   color: #82b3f5
- }
+   gap: .5rem;
+   letter-spacing: inherit;
+   line-height: inherit;
+   margin: 0;
+   padding: .4rem .8rem;
+   text-align: inherit;
+   text-shadow: inherit;
+   text-transform: inherit;
+   white-space: nowrap
+ }
+ 
+ @media(hover:hover) {
+   .AchievementSetPicker .AchievementSetPickerChip:hover {
+     background-color: #394980
+   }
+ }
+ ... (10 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/373.css` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/css/373.css` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-02ecc0681f8b68ee433d5eb7f2b7d827972907fcd0c38e0c3fbf642840fab7ba)

#### 1. `bundles/bloxd.io/chunks/css/373.css` (Changed code · before: `L1` → after: `L1-L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-02ecc0681f8b68ee433d5eb7f2b7d827972907fcd0c38e0c3fbf642840fab7baR1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-02ecc0681f8b68ee433d5eb7f2b7d827972907fcd0c38e0c3fbf642840fab7ba) · [After (L1-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/373.css#L1-L213) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/373.css#L1)

```diff
- .PromptGenericPopup.SeasonPassRewardsCreditedPopup {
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
+ ... (197 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/css/373.css` (Changed code · before: `L5-L10` → after: `L284-L291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-02ecc0681f8b68ee433d5eb7f2b7d827972907fcd0c38e0c3fbf642840fab7baR284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-02ecc0681f8b68ee433d5eb7f2b7d827972907fcd0c38e0c3fbf642840fab7ba) · [After (L284-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/373.css#L284-L291) · [Before (L5-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/373.css#L5-L10)

```diff
-   max-width: min(90vw, 30rem);
-   text-align: center
- }
- 
- .PromptGenericPopup.SeasonPassRewardsCreditedPopup .SeasonPassRewardsCreditedList {
-   color: #ffce5b;
+   min-height: 0;
+   min-width: 0
+ }
+ 
+ .DocsPanel .DocsContentWrapper .DocsMatchNav {
+   align-items: center;
+   background-color: #181825;
+   border-bottom: 1px solid #313244;
```

#### 3. `bundles/bloxd.io/chunks/css/373.css` (Changed code · before: `L12` → after: `L293-L359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-02ecc0681f8b68ee433d5eb7f2b7d827972907fcd0c38e0c3fbf642840fab7baR293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-02ecc0681f8b68ee433d5eb7f2b7d827972907fcd0c38e0c3fbf642840fab7ba) · [After (L293-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/373.css#L293-L359) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/373.css#L12)

```diff
-   flex-direction: column;
+   flex-shrink: 0;
+   gap: .4rem;
+   padding: .3rem .75rem
+ }
+ 
+ .DocsPanel .DocsContentWrapper .DocsMatchNav .DocsMatchNavLabel {
+   color: #a6adc8;
+   font-size: .8rem;
+   min-width: 3.5rem
+ }
+ 
+ .DocsPanel .DocsContentWrapper .DocsMatchNav .DocsMatchNavButton {
+   background: none;
+   border: 1px solid #45475a;
+   color: #cdd6f4;
+   cursor: pointer;
+ ... (51 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/css/373.css` (Changed code · before: `L14-L17` → after: `L361-L388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-02ecc0681f8b68ee433d5eb7f2b7d827972907fcd0c38e0c3fbf642840fab7baR361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-02ecc0681f8b68ee433d5eb7f2b7d827972907fcd0c38e0c3fbf642840fab7ba) · [After (L361-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/373.css#L361-L388) · [Before (L14-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/373.css#L14-L17)

```diff
-   font-weight: 800;
-   gap: .3rem;
-   list-style: none;
-   margin: .75rem 0 0;
+   font-weight: 700;
+   margin: 1.25rem 0 .5rem;
+   padding-bottom: .3rem
+ }
+ 
+ .DocsPanel .DocsContent .DocsH3 {
+   color: #a6e3a1;
+   font-size: 1.1rem;
+   font-weight: 700;
+   margin: 1rem 0 .4rem
+ }
+ 
+ .DocsPanel .DocsContent .DocsH4 {
+   color: #f9e2af;
+   font-size: 1rem;
+   font-weight: 700;
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/716.css` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/css/716.css` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9d651f3e2bc7e43b5b6bdbc281c1052133af533a9da4ee98e70dbc207e6df183)

#### 1. `bundles/bloxd.io/chunks/css/716.css` (Changed code · before: `L1-L4` → after: `L1-L3`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9d651f3e2bc7e43b5b6bdbc281c1052133af533a9da4ee98e70dbc207e6df183R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9d651f3e2bc7e43b5b6bdbc281c1052133af533a9da4ee98e70dbc207e6df183) · [After (L1-L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/716.css#L1-L3) · [Before (L1-L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/716.css#L1-L4)

```diff
- .ShaderPackPublishForm {
-   display: flex;
-   flex-direction: column;
-   gap: .75rem
+ .WorldCodeAiExternalLink {
+   text-decoration: underline;
+   white-space: nowrap
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/wasmReplayVideoExport.css` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/css/wasmReplayVideoExport.css` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dbe03a38ad4dfb70ff99145beec2a914c6854a3991a4b60cdea48b75e2198b4)

#### 1. `bundles/bloxd.io/chunks/css/wasmReplayVideoExport.css` (Changed code · before: `L109` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dbe03a38ad4dfb70ff99145beec2a914c6854a3991a4b60cdea48b75e2198b4R166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dbe03a38ad4dfb70ff99145beec2a914c6854a3991a4b60cdea48b75e2198b4) · [After (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/wasmReplayVideoExport.css#L166) · [Before (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/wasmReplayVideoExport.css#L109)

```diff
-   font-size: 1.35rem;
+   font-size: max(1.35rem, 12px);
```

#### 2. `bundles/bloxd.io/chunks/css/wasmReplayVideoExport.css` (Changed code · before: `L191` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dbe03a38ad4dfb70ff99145beec2a914c6854a3991a4b60cdea48b75e2198b4R255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dbe03a38ad4dfb70ff99145beec2a914c6854a3991a4b60cdea48b75e2198b4) · [After (L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/wasmReplayVideoExport.css#L255) · [Before (L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/wasmReplayVideoExport.css#L191)

```diff
-   font-size: 1.2rem;
+   font-size: max(1.2rem, 12px);
```

#### 3. `bundles/bloxd.io/chunks/css/wasmReplayVideoExport.css` (Changed code · before: `L201` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dbe03a38ad4dfb70ff99145beec2a914c6854a3991a4b60cdea48b75e2198b4R265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dbe03a38ad4dfb70ff99145beec2a914c6854a3991a4b60cdea48b75e2198b4) · [After (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/wasmReplayVideoExport.css#L265) · [Before (L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/wasmReplayVideoExport.css#L201)

```diff
-   font-size: .75rem;
+   font-size: max(.75rem, 12px);
```

#### 4. `bundles/bloxd.io/chunks/css/wasmReplayVideoExport.css` (Changed code · before: `L208` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dbe03a38ad4dfb70ff99145beec2a914c6854a3991a4b60cdea48b75e2198b4R272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dbe03a38ad4dfb70ff99145beec2a914c6854a3991a4b60cdea48b75e2198b4) · [After (L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/css/wasmReplayVideoExport.css#L272) · [Before (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/css/wasmReplayVideoExport.css#L208)

```diff
-   font-size: .85rem;
+   font-size: max(.85rem, 12px);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/101.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/101.js` (170 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8)

#### 1. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L4)

```diff
-   10634: (DD, ED, aD) => {
+   10760: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L529` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L529) · [Before (L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L529)

```diff
-   10498: (DD, ED, aD) => {
+   10602: (UU, pU, aU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L534` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L534) · [Before (L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L534)

```diff
-       j: () => YD
+       k: () => yU
```

#### 4. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L536-L543` → after: `L536-L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L536-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L536-L543) · [Before (L536-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L536-L543)

```diff
-     var cD = aD(148),
-       mD = aD(10551),
-       kD = aD(10592),
-       TD = aD(10504),
-       vD = aD(10624),
-       nD = aD(10531),
-       sD = aD(428),
-       ID = aD(10634);
+     var EU = aU(153),
+       cU = aU(10663),
+       XU = aU(10695),
+       dU = aU(10610),
+       HU = aU(10744),
+       sU = aU(10635),
+       hU = aU(447),
+       DU = aU(10760);
```

#### 5. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L555` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L555) · [Before (L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L555)

```diff
-         [`${DD}|meta|charging2`]: {
+         [`${UU}|meta|charging2`]: {
```

#### 6. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L557` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L557) · [Before (L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L557)

```diff
-           textureInfo: `${ED.textureName}_charging_2`
+           textureInfo: `${pU.textureName}_charging_2`
```

#### 7. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L559` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L559) · [Before (L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L559)

```diff
-         [`${DD}|meta|charging3`]: {
+         [`${UU}|meta|charging3`]: {
```

#### 8. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L561` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L561) · [Before (L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L561)

```diff
-           textureInfo: `${ED.textureName}_charging_3`
+           textureInfo: `${pU.textureName}_charging_3`
```

#### 9. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L563` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L563) · [Before (L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L563)

```diff
-         [`${DD}|meta|charging4`]: {
+         [`${UU}|meta|charging4`]: {
```

#### 10. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L565` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L565) · [Before (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L565)

```diff
-           textureInfo: `${ED.textureName}_charging_4`
+           textureInfo: `${pU.textureName}_charging_4`
```

#### 11. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L576-L577` → after: `L576-L577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L576-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L576-L577) · [Before (L576-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L576-L577)

```diff
-           heldItemGlb: `${ED}_${yD}`,
-           textureInfo: `${ED}_${yD}`
+           heldItemGlb: `${pU}_${AU}`,
+           textureInfo: `${pU}_${AU}`
```

#### 12. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L580` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L580) · [Before (L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L580)

```diff
-       for (const mD of SD) cD[`${DD}|meta|${mD}`] = {
+       for (const cU of nU) EU[`${UU}|meta|${cU}`] = {
```

#### 13. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L582-L583` → after: `L582-L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L582-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L582-L583) · [Before (L582-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L582-L583)

```diff
-         heldItemGlb: `${ED}_${mD}`,
-         textureInfo: `${ED}_${mD}`
+         heldItemGlb: `${pU}_${cU}`,
+         textureInfo: `${pU}_${cU}`
```

#### 14. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L588` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L588) · [Before (L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L588)

```diff
-       Sheep: sD.m.Sheep,
+       Sheep: hU.p.Sheep,
```

#### 15. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L608` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L608) · [Before (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L608)

```diff
-         [`${DD}|RequiresAmmo`]: {
+         [`${UU}|RequiresAmmo`]: {
```

#### 16. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L611) · [Before (L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L611)

```diff
-           heldItemGlb: null !== (aD = cD.heldItemGlb) && void 0 !== aD ? aD : DD
+           heldItemGlb: null !== (aU = EU.heldItemGlb) && void 0 !== aU ? aU : UU
```

#### 17. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L615-L616` → after: `L615-L616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L615-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L615-L616) · [Before (L615-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L615-L616)

```diff
-     var VD = aD(421),
-       eD = aD(154);
+     var bU = aU(438),
+       CU = aU(155);
```

#### 18. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L620` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L620) · [Before (L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L620)

```diff
-       return "" === ED ? DD : `${DD} ${ED}`
+       return "" === pU ? UU : `${UU} ${pU}`
```

#### 19. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L624) · [Before (L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L624)

```diff
-       const kD = DD.replace((0, cD.pd)(ED.material), (0, cD.pd)(aD));
+       const XU = UU.replace((0, EU.Gd)(pU.material), (0, EU.Gd)(aU));
```

#### 20. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L626-L628` → after: `L626-L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L626-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L626-L628) · [Before (L626-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L626-L628)

```diff
-       const TD = (0, cD.pd)(ED.kind);
-       if (!kD.includes(TD)) throw new Error(`Cannot name assets for "${WD(aD,mD)}": "${kD}" has no "${TD}" to replace`);
-       return kD.replace(TD, (0, cD.pd)(mD))
+       const dU = (0, EU.Gd)(pU.kind);
+       if (!XU.includes(dU)) throw new Error(`Cannot name assets for "${TU(aU,cU)}": "${XU}" has no "${dU}" to replace`);
+       return XU.replace(dU, (0, EU.Gd)(cU))
```

#### 21. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L632-L633` → after: `L632-L633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L632-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L632-L633) · [Before (L632-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L632-L633)

```diff
-       materials: eD.s,
-       kinds: eD.o.map((DD => DD.trimStart())),
+       materials: CU.q,
+       kinds: CU.m.map((UU => UU.trimStart())),
```

#### 22. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L649` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L649) · [Before (L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L649)

```diff
-         translationKey: `item:${(0,cD.nd)(DD)}`
+         translationKey: `item:${(0,EU.Ed)(UU)}`
```

#### 23. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L654-L655` → after: `L654-L655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L654-L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L654-L655) · [Before (L654-L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L654-L655)

```diff
-         materials: eD.h,
-         kinds: VD.e,
+         materials: CU.g,
+         kinds: bU.b,
```

#### 24. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L680-L681` → after: `L680-L681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L680-L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L680-L681) · [Before (L680-L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L680-L681)

```diff
-         materials: eD.u,
-         kinds: ["Shard", "Sword", "Bow", "Crossbow", "Crossbow Charged", "Spear", "Dagger", "Club", "Mace", "Whip", "Staff", ...VD.e],
+         materials: CU.s,
+         kinds: ["Shard", "Sword", "Bow", "Crossbow", "Crossbow Charged", "Spear", "Dagger", "Club", "Mace", "Whip", "Staff", ...bU.b],
```

#### 25. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L686` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L686) · [Before (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L686)

```diff
-             kind: null !== (ED = GD[DD]) && void 0 !== ED ? ED : DD
+             kind: null !== (pU = FU[UU]) && void 0 !== pU ? pU : UU
```

#### 26. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L697-L699` → after: `L697-L699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L697-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L697-L699) · [Before (L697-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L697-L699)

```diff
-     var KD = aD(10641),
-       HD = aD(10647),
-       QD = aD(10653);
+     var IU = aU(10765),
+       ZU = aU(10773),
+       xU = aU(10782);
```

#### 27. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1228` → after: `L1228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L1228) · [Before (L1228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L1228)

```diff
-         jK: [15, 15, 15],
+         mR: [15, 15, 15],
```

#### 28. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1247` → after: `L1247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L1247) · [Before (L1247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L1247)

```diff
-         jK: [15, 14, 11],
+         mR: [15, 14, 11],
```

#### 29. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2635-L2637` → after: `L2635-L2637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2635-L2637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L2635-L2637) · [Before (L2635-L2637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L2635-L2637)

```diff
-         const mD = `Partially Full ${DD}`,
-           kD = `Half Full ${DD}`,
-           TD = `Nearly Full ${DD}`,
+         const cU = `Partially Full ${UU}`,
+           XU = `Half Full ${UU}`,
+           dU = `Nearly Full ${UU}`,
```

#### 30. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2644` → after: `L2644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L2644) · [Before (L2644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L2644)

```diff
-             rootMetaDesc: `${mD}|meta|charging1`
+             rootMetaDesc: `${cU}|meta|charging1`
```

#### 31. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2650` → after: `L2650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L2650) · [Before (L2650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L2650)

```diff
-             rootMetaDesc: `${kD}|meta|charging1`
+             rootMetaDesc: `${XU}|meta|charging1`
```

#### 32. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2656` → after: `L2656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L2656) · [Before (L2656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L2656)

```diff
-             rootMetaDesc: `${TD}|meta|charging1`
+             rootMetaDesc: `${dU}|meta|charging1`
```

#### 33. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2662` → after: `L2662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L2662) · [Before (L2662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L2662)

```diff
-             rootMetaDesc: `${vD}|meta|charging1`
+             rootMetaDesc: `${HU}|meta|charging1`
```

#### 34. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2717` → after: `L2717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L2717) · [Before (L2717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L2717)

```diff
-         jK: [4, 11, 11],
+         mR: [4, 11, 11],
```

#### 35. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2792` → after: `L2792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L2792) · [Before (L2792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L2792)

```diff
-         jK: [12, 7, 2]
+         mR: [12, 7, 2]
```

#### 36. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2949` → after: `L2949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L2949) · [Before (L2949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L2949)

```diff
-       ...(0, nD.K)((DD => `${DD} Kart`), {
+       ...(0, sU.F)((UU => `${UU} Kart`), {
```

#### 37. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2951` → after: `L2951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L2951) · [Before (L2951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L2951)

```diff
-           translationKey: `item:${(0,cD.nd)(DD)}Kart`
+           translationKey: `item:${(0,EU.Ed)(UU)}Kart`
```

#### 38. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2953-L2954` → after: `L2953-L2954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2953-L2954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L2953-L2954) · [Before (L2953-L2954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L2953-L2954)

```diff
-         textureInfo: DD => `${(0,cD.pd)(DD)}_kart`,
-         heldItemGlb: DD => `${DD} Kart Item`,
+         textureInfo: UU => `${(0,EU.Gd)(UU)}_kart`,
+         heldItemGlb: UU => `${UU} Kart Item`,
```

#### 39. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2960-L2962` → after: `L2960-L2962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2960-L2962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L2960-L2962) · [Before (L2960-L2962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L2960-L2962)

```diff
-       ...(0, nD.K)((DD => `INTERNAL_MESH_${DD} Kart`), {
-         textureInfo: DD => `${(0,cD.pd)(DD)}_kart`,
-         heldItemGlb: DD => `${DD} Kart`,
+       ...(0, sU.F)((UU => `INTERNAL_MESH_${UU} Kart`), {
+         textureInfo: UU => `${(0,EU.Gd)(UU)}_kart`,
+         heldItemGlb: UU => `${UU} Kart`,
```

#### 40. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L3671` → after: `L3671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R3671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L3671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L3671) · [Before (L3671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L3671)

```diff
-           [`${DD}|meta|dir2`]: {
+           [`${UU}|meta|dir2`]: {
```

#### 41. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L3674` → after: `L3674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R3674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L3674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L3674) · [Before (L3674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L3674)

```diff
-             textureInfo: `${ED.textureName}_dir_2`
+             textureInfo: `${pU.textureName}_dir_2`
```

#### 42. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L3676` → after: `L3676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R3676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L3676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L3676) · [Before (L3676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L3676)

```diff
-           [`${DD}|meta|dir3`]: {
+           [`${UU}|meta|dir3`]: {
```

#### 43. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L3679` → after: `L3679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R3679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L3679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L3679) · [Before (L3679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L3679)

```diff
-             textureInfo: `${ED.textureName}_dir_3`
+             textureInfo: `${pU.textureName}_dir_3`
```

#### 44. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L3681` → after: `L3681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R3681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L3681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L3681) · [Before (L3681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L3681)

```diff
-           [`${DD}|meta|dir4`]: {
+           [`${UU}|meta|dir4`]: {
```

#### 45. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L3684` → after: `L3684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R3684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L3684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L3684) · [Before (L3684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L3684)

```diff
-             textureInfo: `${ED.textureName}_dir_4`
+             textureInfo: `${pU.textureName}_dir_4`
```

#### 46. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L3686` → after: `L3686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R3686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L3686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L3686) · [Before (L3686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L3686)

```diff
-           [`${DD}|meta|dir5`]: {
+           [`${UU}|meta|dir5`]: {
```

#### 47. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L3689` → after: `L3689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R3689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L3689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L3689) · [Before (L3689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L3689)

```diff
-             textureInfo: `${ED.textureName}_dir_5`
+             textureInfo: `${pU.textureName}_dir_5`
```

#### 48. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L3691` → after: `L3691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R3691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L3691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L3691) · [Before (L3691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L3691)

```diff
-           [`${DD}|meta|dir6`]: {
+           [`${UU}|meta|dir6`]: {
```

#### 49. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L3694` → after: `L3694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R3694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L3694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L3694) · [Before (L3694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L3694)

```diff
-             textureInfo: `${ED.textureName}_dir_6`
+             textureInfo: `${pU.textureName}_dir_6`
```

#### 50. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L3696` → after: `L3696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R3696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L3696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L3696) · [Before (L3696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L3696)

```diff
-           [`${DD}|meta|dir7`]: {
+           [`${UU}|meta|dir7`]: {
```

#### 51. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L3699` → after: `L3699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R3699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L3699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L3699) · [Before (L3699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L3699)

```diff
-             textureInfo: `${ED.textureName}_dir_7`
+             textureInfo: `${pU.textureName}_dir_7`
```

#### 52. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L3701` → after: `L3701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R3701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L3701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L3701) · [Before (L3701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L3701)

```diff
-           [`${DD}|meta|dir8`]: {
+           [`${UU}|meta|dir8`]: {
```

#### 53. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L3704` → after: `L3704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R3704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L3704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L3704) · [Before (L3704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L3704)

```diff
-             textureInfo: `${ED.textureName}_dir_8`
+             textureInfo: `${pU.textureName}_dir_8`
```

#### 54. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L3706` → after: `L3706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R3706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L3706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L3706) · [Before (L3706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L3706)

```diff
-           [`${DD}|meta|dir9`]: {
+           [`${UU}|meta|dir9`]: {
```

#### 55. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L3709` → after: `L3709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R3709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L3709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L3709) · [Before (L3709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L3709)

```diff
-             textureInfo: `${ED.textureName}_dir_9`
+             textureInfo: `${pU.textureName}_dir_9`
```

#### 56. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L3711` → after: `L3711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R3711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L3711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L3711) · [Before (L3711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L3711)

```diff
-           [`${DD}|meta|dir10`]: {
+           [`${UU}|meta|dir10`]: {
```

#### 57. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L3714` → after: `L3714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R3714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L3714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L3714) · [Before (L3714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L3714)

```diff
-             textureInfo: `${ED.textureName}_dir_10`
+             textureInfo: `${pU.textureName}_dir_10`
```

#### 58. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L3716` → after: `L3716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R3716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L3716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L3716) · [Before (L3716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L3716)

```diff
-           [`${DD}|meta|dir11`]: {
+           [`${UU}|meta|dir11`]: {
```

#### 59. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L3719` → after: `L3719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R3719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L3719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L3719) · [Before (L3719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L3719)

```diff
-             textureInfo: `${ED.textureName}_dir_11`
+             textureInfo: `${pU.textureName}_dir_11`
```

#### 60. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L3721` → after: `L3721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R3721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L3721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L3721) · [Before (L3721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L3721)

```diff
-           [`${DD}|meta|dir12`]: {
+           [`${UU}|meta|dir12`]: {
```

#### 61. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L3724` → after: `L3724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R3724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L3724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L3724) · [Before (L3724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L3724)

```diff
-             textureInfo: `${ED.textureName}_dir_12`
+             textureInfo: `${pU.textureName}_dir_12`
```

#### 62. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L6134` → after: `L6134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R6134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L6134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L6134) · [Before (L6134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L6134)

```diff
-       ...(0, nD.K)((DD => `${DD} Balloon`), {
+       ...(0, sU.F)((UU => `${UU} Balloon`), {
```

#### 63. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L6136` → after: `L6136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R6136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L6136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L6136) · [Before (L6136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L6136)

```diff
-           translationKey: `item:${(0,cD.nd)(DD)}Balloon`
+           translationKey: `item:${(0,EU.Ed)(UU)}Balloon`
```

#### 64. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L6138-L6139` → after: `L6138-L6139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R6138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L6138-L6139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L6138-L6139) · [Before (L6138-L6139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L6138-L6139)

```diff
-         textureInfo: DD => `${(0,cD.pd)(DD)}_balloon`,
-         heldItemGlb: DD => `${DD} Balloon Item`,
+         textureInfo: UU => `${(0,EU.Gd)(UU)}_balloon`,
+         heldItemGlb: UU => `${UU} Balloon Item`,
```

#### 65. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L6148-L6150` → after: `L6148-L6150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R6148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L6148-L6150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L6148-L6150) · [Before (L6148-L6150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L6148-L6150)

```diff
-       ...(0, nD.K)((DD => `INTERNAL_MESH_${DD} Balloon`), {
-         textureInfo: DD => `${(0,cD.pd)(DD)}_balloon`,
-         heldItemGlb: DD => `${DD} Balloon`,
+       ...(0, sU.F)((UU => `INTERNAL_MESH_${UU} Balloon`), {
+         textureInfo: UU => `${(0,EU.Gd)(UU)}_balloon`,
+         heldItemGlb: UU => `${UU} Balloon`,
```

#### 66. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L6156` → after: `L6156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R6156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L6156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L6156) · [Before (L6156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L6156)

```diff
-       ...(0, nD.K)((DD => `${DD} Popup Tower`), {
+       ...(0, sU.F)((UU => `${UU} Popup Tower`), {
```

#### 67. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L6158` → after: `L6158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R6158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L6158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L6158) · [Before (L6158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L6158)

```diff
-           translationKey: `item:${(0,cD.nd)(DD)}PopupTower`
+           translationKey: `item:${(0,EU.Ed)(UU)}PopupTower`
```

#### 68. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L6160` → after: `L6160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R6160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L6160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L6160) · [Before (L6160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L6160)

```diff
-         textureInfo: DD => `${(0,cD.pd)(DD)}_popup_tower`,
+         textureInfo: UU => `${(0,EU.Gd)(UU)}_popup_tower`,
```

#### 69. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L6169` → after: `L6169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R6169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L6169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L6169) · [Before (L6169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L6169)

```diff
-       ...(0, nD.K)((DD => `${DD} Paintball Gun`), {
+       ...(0, sU.F)((UU => `${UU} Paintball Gun`), {
```

#### 70. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L6171` → after: `L6171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R6171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L6171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L6171) · [Before (L6171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L6171)

```diff
-           translationKey: `item:${(0,cD.nd)(DD)}PaintballGun`
+           translationKey: `item:${(0,EU.Ed)(UU)}PaintballGun`
```

#### 71. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L6173` → after: `L6173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R6173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L6173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L6173) · [Before (L6173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L6173)

```diff
-         textureInfo: DD => `${(0,cD.pd)(DD)}_paintball_gun`,
+         textureInfo: UU => `${(0,EU.Gd)(UU)}_paintball_gun`,
```

#### 72. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L6186` → after: `L6186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R6186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L6186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L6186) · [Before (L6186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L6186)

```diff
-       ...(0, nD.K)((DD => `${DD} Paintball`), {
+       ...(0, sU.F)((UU => `${UU} Paintball`), {
```

#### 73. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L6188` → after: `L6188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R6188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L6188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L6188) · [Before (L6188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L6188)

```diff
-           translationKey: `item:${(0,cD.nd)(DD)}Paintball`
+           translationKey: `item:${(0,EU.Ed)(UU)}Paintball`
```

#### 74. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L6190` → after: `L6190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R6190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L6190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L6190) · [Before (L6190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L6190)

```diff
-         textureInfo: DD => `${(0,cD.pd)(DD)}_paintball`,
+         textureInfo: UU => `${(0,EU.Gd)(UU)}_paintball`,
```

#### 75. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L6199` → after: `L6199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R6199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L6199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L6199) · [Before (L6199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L6199)

```diff
-       ...(0, nD.K)((DD => `${DD} Heavy Paintball Gun`), {
+       ...(0, sU.F)((UU => `${UU} Heavy Paintball Gun`), {
```

#### 76. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L6201` → after: `L6201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R6201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L6201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L6201) · [Before (L6201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L6201)

```diff
-           translationKey: `item:${(0,cD.nd)(DD)}HeavyPaintballGun`
+           translationKey: `item:${(0,EU.Ed)(UU)}HeavyPaintballGun`
```

#### 77. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L6203` → after: `L6203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R6203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L6203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L6203) · [Before (L6203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L6203)

```diff
-         textureInfo: DD => `${(0,cD.pd)(DD)}_heavy_paintball_gun`,
+         textureInfo: UU => `${(0,EU.Gd)(UU)}_heavy_paintball_gun`,
```

#### 78. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L6216` → after: `L6216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R6216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L6216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L6216) · [Before (L6216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L6216)

```diff
-       ...(0, nD.K)((DD => `${DD} Paintball Explosive Item`), {
+       ...(0, sU.F)((UU => `${UU} Paintball Explosive Item`), {
```

#### 79. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L6218` → after: `L6218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R6218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L6218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L6218) · [Before (L6218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L6218)

```diff
-           translationKey: `item:${(0,cD.nd)(DD)}PaintballExplosive`
+           translationKey: `item:${(0,EU.Ed)(UU)}PaintballExplosive`
```

#### 80. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L6220` → after: `L6220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R6220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L6220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L6220) · [Before (L6220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L6220)

```diff
-         textureInfo: DD => `explosive_paint_${(0,cD.pd)(DD)}`,
+         textureInfo: UU => `explosive_paint_${(0,EU.Gd)(UU)}`,
```

#### 81. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L6229` → after: `L6229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R6229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L6229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L6229) · [Before (L6229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L6229)

```diff
-       ...(0, nD.K)((DD => `${DD} Sticky Paintball Explosive Item`), {
+       ...(0, sU.F)((UU => `${UU} Sticky Paintball Explosive Item`), {
```

#### 82. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L6231` → after: `L6231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R6231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L6231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/101.js#L6231) · [Before (L6231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/101.js#L6231)

```diff
-           translationKey: `item:${(0,cD.nd)(DD)}StickyPaintballExplosive`
+           translationKey: `item:${(0,EU.Ed)(UU)}StickyPaintballExplosive`
```
