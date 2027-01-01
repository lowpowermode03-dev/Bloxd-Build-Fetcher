# Changed — Bundle Modifications Report (Part 132 / 172)

- **Updated at**: `2027-01-01T22:02 JST`
- **Part**: `132 / 172` (**416** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 131](part-131.md) · [Part 133 →](part-133.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmInGameUi.js` (emduab.0f45d2ca → uvb2m.710711b0 · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmInGameUi.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d2de5d683223f569900b09dfda6637030b2314ad0ddd0915125d8c3f19999d14)

#### 16. `bundles/bloxd.io/chunks/js/wasmInGameUi.js` (Changed code · before: `L108-L111` → after: `L108-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d2de5d683223f569900b09dfda6637030b2314ad0ddd0915125d8c3f19999d14R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d2de5d683223f569900b09dfda6637030b2314ad0ddd0915125d8c3f19999d14) · [After (L108-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmInGameUi.js#L108-L111) · [Before (L108-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmInGameUi.js#L108-L111)

```diff
-       if (!UU.toLowerCase().endsWith(".wgsl")) return `${UU} isn't a .wgsl file.`;
-       if (UU.length > sU) return `A file path is over ${sU} characters.`;
-       if (UU.includes("\\") || /[\u0000-\u001f]/.test(UU)) return `${UU} isn't a valid file path.`;
-       return UU.split("/").some((UU => "" === UU || "." === UU || ".." === UU)) ? `${UU} isn't a valid file path.` : null
+       if (!CC.toLowerCase().endsWith(".wgsl")) return `${CC} isn't a .wgsl file.`;
+       if (CC.length > kC) return `A file path is over ${kC} characters.`;
+       if (CC.includes("\\") || /[\u0000-\u001f]/.test(CC)) return `${CC} isn't a valid file path.`;
+       return CC.split("/").some((CC => "" === CC || "." === CC || ".." === CC)) ? `${CC} isn't a valid file path.` : null
```

#### 17. `bundles/bloxd.io/chunks/js/wasmInGameUi.js` (Changed code · before: `L144` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d2de5d683223f569900b09dfda6637030b2314ad0ddd0915125d8c3f19999d14R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d2de5d683223f569900b09dfda6637030b2314ad0ddd0915125d8c3f19999d14) · [After (L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmInGameUi.js#L144) · [Before (L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmInGameUi.js#L144)

```diff
-           return (pU[aU]?.numAnimStates ?? 0) > 1 && !HU.has(EU) ? EU : UU
+           return (FC[zC]?.numAnimStates ?? 0) > 1 && !yC.has(IC) ? IC : CC
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmMatchmaking.js` (emduab.0f45d2ca → uvb2m.710711b0)

- **File**: `bundles/bloxd.io/chunks/js/wasmMatchmaking.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-787fe7d0f5e4635459abe693aae2740434b466e8ed172491002d4a75a95f81db)

#### 1. `bundles/bloxd.io/chunks/js/wasmMatchmaking.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-787fe7d0f5e4635459abe693aae2740434b466e8ed172491002d4a75a95f81dbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-787fe7d0f5e4635459abe693aae2740434b466e8ed172491002d4a75a95f81db) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmMatchmaking.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmMatchmaking.js#L4)

```diff
-   43710: (UU, pU, aU) => {
+   43468: (CC, FC, zC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/wasmMatchmaking.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-787fe7d0f5e4635459abe693aae2740434b466e8ed172491002d4a75a95f81dbR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-787fe7d0f5e4635459abe693aae2740434b466e8ed172491002d4a75a95f81db) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmMatchmaking.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmMatchmaking.js#L6)

```diff
-       InGameUi: () => cU.c,
+       InGameUi: () => wC.d,
```

#### 3. `bundles/bloxd.io/chunks/js/wasmMatchmaking.js` (Changed code · before: `L16-L19` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-787fe7d0f5e4635459abe693aae2740434b466e8ed172491002d4a75a95f81dbR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-787fe7d0f5e4635459abe693aae2740434b466e8ed172491002d4a75a95f81db) · [After (L16-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmMatchmaking.js#L16-L19) · [Before (L16-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmMatchmaking.js#L16-L19)

```diff
-     var EU = aU(43214),
-       cU = aU(43273),
-       XU = aU(43708),
-       dU = aU(43683)
+     var IC = zC(42945),
+       wC = zC(43014),
+       cC = zC(43461),
+       gC = zC(43440)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmMatchmakingCore.js` (emduab.0f45d2ca → uvb2m.710711b0)

- **File**: `bundles/bloxd.io/chunks/js/wasmMatchmakingCore.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-892b101e7bcb3786e1e38553def531bd56b15d7ac9f1026a167e184af712b341)

#### 1. `bundles/bloxd.io/chunks/js/wasmMatchmakingCore.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-892b101e7bcb3786e1e38553def531bd56b15d7ac9f1026a167e184af712b341R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-892b101e7bcb3786e1e38553def531bd56b15d7ac9f1026a167e184af712b341) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmMatchmakingCore.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmMatchmakingCore.js#L4)

```diff
-   43242: (UU, pU, aU) => {
+   42974: (CC, FC, zC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/wasmMatchmakingCore.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-892b101e7bcb3786e1e38553def531bd56b15d7ac9f1026a167e184af712b341R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-892b101e7bcb3786e1e38553def531bd56b15d7ac9f1026a167e184af712b341) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmMatchmakingCore.js#L6-L7) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmMatchmakingCore.js#L6-L7)

```diff
-       e: () => HU,
-       f: () => dU,
+       d: () => yC,
+       h: () => gC,
```

#### 3. `bundles/bloxd.io/chunks/js/wasmMatchmakingCore.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-892b101e7bcb3786e1e38553def531bd56b15d7ac9f1026a167e184af712b341R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-892b101e7bcb3786e1e38553def531bd56b15d7ac9f1026a167e184af712b341) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmMatchmakingCore.js#L9) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmMatchmakingCore.js#L9)

```diff
-       k: () => hU
+       l: () => GC
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmPlay.js` (emduab.0f45d2ca → uvb2m.710711b0)

- **File**: `bundles/bloxd.io/chunks/js/wasmPlay.js` (1328 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f)

#### 1. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4)

```diff
-   43678: (UU, pU, aU) => {
+   43432: (CC, FC, zC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L6)

```diff
-       d: () => vU,
+       c: () => pC,
```

#### 3. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L8-L11)

```diff
-       h: () => AU,
-       l: () => DU,
-       o: () => hU,
-       r: () => sU
+       j: () => nC,
+       n: () => vC,
+       q: () => GC,
+       t: () => kC
```

#### 4. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L13-L14` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L13-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L13-L14) · [Before (L13-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L13-L14)

```diff
-     var EU = aU(76),
-       cU = aU(979);
+     var IC = zC(81),
+       wC = zC(1021);
```

#### 5. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L34) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L34)

```diff
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cU.i,
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wC.g,
```

#### 6. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L136) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L136)

```diff
-   8416: (UU, pU, aU) => {
+   8440: (CC, FC, zC) => {
```

#### 7. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L140-L143` → after: `L140-L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L140-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L140-L143) · [Before (L140-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L140-L143)

```diff
-     var EU = aU(28),
-       cU = aU(31),
-       XU = aU(1705),
-       dU = aU(2387);
+     var IC = zC(29),
+       wC = zC(37),
+       cC = zC(1694),
+       gC = zC(2370);
```

#### 8. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L155` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L155) · [Before (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L155)

```diff
-       return "visible" === document.visibilityState && "inGame" === EU.e.get("gameState") && (0, XU.C)()
+       return "visible" === document.visibilityState && "inGame" === IC.b.get("gameState") && (0, cC.y)()
```

#### 9. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L159) · [Before (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L159)

```diff
-       (0, dU.o)() || hU(HU, DU, (() => {
+       (0, gC.r)() || GC(yC, vC, (() => {
```

#### 10. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L161` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L161) · [Before (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L161)

```diff
-           UU(`saved for the player after ${HU/1e3} s of play`), (0, dU.v)(), cU.n.Ov("chat", {
+           CC(`saved for the player after ${yC/1e3} s of play`), (0, gC.z)(), wC.k.sp("chat", {
```

#### 11. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L173` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L173) · [Before (L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L173)

```diff
-   13939: (UU, pU, aU) => {
+   13928: (CC, FC, zC) => {
```

#### 12. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L183` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L183) · [Before (L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L183)

```diff
-       d: () => EU
+       c: () => IC
```

#### 13. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L186` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L186) · [Before (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L186)

```diff
-   43107: (UU, pU, aU) => {
+   42843: (CC, FC, zC) => {
```

#### 14. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L193-L196` → after: `L193-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L193-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L193-L196) · [Before (L193-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L193-L196)

```diff
-     var EU = aU(8673),
-       cU = aU(2387),
-       XU = aU(2708);
-     const dU = new Map(Object.entries(EU.L).map((UU => {
+     var IC = zC(8710),
+       wC = zC(2370),
+       cC = zC(2707);
+     const gC = new Map(Object.entries(IC.F).map((CC => {
```

#### 15. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L202` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L202) · [Before (L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L202)

```diff
-       return (0, XU.B)(UU).toFixed(1)
+       return (0, cC.n)(CC).toFixed(1)
```

#### 16. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L206` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L206) · [Before (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L206)

```diff
-       return `camera set by ${dU.get(UU[pU+1])}: heading ${`${HU(UU[pU+2])} -> ${HU(UU[pU+4])}`} deg, pitch ${`${HU(UU[pU+3])} -> ${HU(UU[pU+5])}`} deg, at ${UU[pU].toFixed(1)} ms`
+       return `camera set by ${gC.get(CC[FC+1])}: heading ${`${yC(CC[FC+2])} -> ${yC(CC[FC+4])}`} deg, pitch ${`${yC(CC[FC+3])} -> ${yC(CC[FC+5])}`} deg, at ${CC[FC].toFixed(1)} ms`
```

#### 17. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L208-L209` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L208-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L208-L209) · [Before (L208-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L208-L209)

```diff
-     var hU = aU(43110),
-       DU = aU(1288);
+     var GC = zC(42852),
+       vC = zC(1321);
```

#### 18. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L221` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L221) · [Before (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L221)

```diff
-         this.frames = 0, this.looked = 0, this.idle = 0, this.nB = 0, this.pastLimit = 0, this.lockSkips = 0, this.jM = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned  … [truncated]
+         this.frames = 0, this.looked = 0, this.idle = 0, this.qD = 0, this.pastLimit = 0, this.lockSkips = 0, this.jN = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned  … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L224` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L224) · [Before (L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L224)

```diff
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.nB > 0 || this.dropped > 0 || this.cameraSets > 0
+         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.qD > 0 || this.dropped > 0 || this.cameraSets > 0
```

#### 20. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L233` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L233) · [Before (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L233)

```diff
-         return this.nB > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
+         return this.qD > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
```

#### 21. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L239` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L239) · [Before (L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L239)

```diff
-         this.topicOn = (0, cU.m)("look"), this.remote = (0, cU.o)(), this.tally = new MU, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(pU) {
+         this.topicOn = (0, wC.o)("look"), this.remote = (0, wC.r)(), this.tally = new NC, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(FC) {
```

#### 22. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L241) · [Before (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L241)

```diff
-           if (hU.l.step(pU, aU), !UU.topicOn) return;
+           if (GC.p.step(FC, zC), !CC.topicOn) return;
```

#### 23. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L254` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L254) · [Before (L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L254)

```diff
-             case hU.i.idle:
+             case GC.l.idle:
```

#### 24. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L256-L259` → after: `L256-L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L256-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L256-L259) · [Before (L256-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L256-L259)

```diff
-             case hU.i.jM:
-               return void VU.jM++;
-             case hU.i.qB:
-               return VU.lockSkips++, void(0 === XU && 0 === dU || UU.outlier(`lock skip dropped raw (${AU(XU)}, ${AU(dU)}) at ${nU(EU)} ms`))
+             case GC.l.jN:
+               return void tC.jN++;
+             case GC.l.dD:
+               return tC.lockSkips++, void(0 === cC && 0 === gC || CC.outlier(`lock skip dropped raw (${nC(cC)}, ${nC(gC)}) at ${MC(IC)} ms`))
```

#### 25. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L263-L264` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L263-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L263-L264) · [Before (L263-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L263-L264)

```diff
-             CU = `raw (${AU(XU)}, ${AU(dU)}) over ${nU(cU)} ms, limit ${AU(KU)}, filter v (${vU.toFixed(3)}, ${MU.toFixed(3)}) px/ms, at ${nU(EU)} ms`;
-           DU === hU.i.nB ? (VU.nB++, UU.outlier(`spike put right: ${CU} -> turned (${AU(HU)}, ${AU(sU)})`)) : bU ? (VU.pastLimit++, UU.outlier(`kept past limit: ${CU}`)) : cU > 50 && (VU.longFrames++, UU.remote || UU.outlier(`long frame: ${CU}, turned in full`))
+             fC = `raw (${nC(cC)}, ${nC(gC)}) over ${MC(wC)} ms, limit ${nC(iC)}, filter v (${pC.toFixed(3)}, ${NC.toFixed(3)}) px/ms, at ${MC(IC)} ms`;
+           vC === GC.l.qD ? (tC.qD++, CC.outlier(`spike put right: ${fC} -> turned (${nC(yC)}, ${nC(kC)})`)) : JC ? (tC.pastLimit++, CC.outlier(`kept past limit: ${fC}`)) : wC > 50 && (tC.longFrames++, CC.remote || CC.outlier(`long frame: ${fC}, turned in full`))
```

#### 26. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L270` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L270) · [Before (L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L270)

```diff
-           if (hU.l.mouseMove(UU, aU), !this.topicOn) return;
+           if (GC.p.mouseMove(CC, zC), !this.topicOn) return;
```

#### 27. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L276) · [Before (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L276)

```diff
-           EU.events++, EU.pointers.set(this.pointerType, (null !== (pU = EU.pointers.get(this.pointerType)) && void 0 !== pU ? pU : 0) + 1);
+           IC.events++, IC.pointers.set(this.pointerType, (null !== (FC = IC.pointers.get(this.pointerType)) && void 0 !== FC ? FC : 0) + 1);
```

#### 28. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L278` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L278) · [Before (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L278)

```diff
-           EU.eventMax = Math.max(EU.eventMax, dU), dU > 0 && ("touch" !== this.pointerType || this.pointerMoved) && EU.pointerMoves++, dU >= 200 && (EU.bigEvents++, this.eventOutlier(`big mousemove (${cU}, ${XU}) at ${nU(UU.timeStamp)} ms, lock ${aU?"held":"free"}`))
+           IC.eventMax = Math.max(IC.eventMax, gC), gC > 0 && ("touch" !== this.pointerType || this.pointerMoved) && IC.pointerMoves++, gC >= 200 && (IC.bigEvents++, this.eventOutlier(`big mousemove (${wC}, ${cC}) at ${MC(CC.timeStamp)} ms, lock ${zC?"held":"free"}`))
```

#### 29. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L281) · [Before (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L281)

```diff
-           UU ? hU.l.lockGained() : hU.l.change(hU.c.lockLost), this.topicOn && (0, cU.h)("look", `pointer lock ${UU?`gained (${UU.tagName.toLowerCase()})`:"lost"} at ${nU(performance.now())} ms`)
+           CC ? GC.p.lockGained() : GC.p.change(GC.e.lockLost), this.topicOn && (0, wC.l)("look", `pointer lock ${CC?`gained (${CC.tagName.toLowerCase()})`:"lost"} at ${MC(performance.now())} ms`)
```

#### 30. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L283` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L283) · [Before (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L283)

```diff
-           hU.l.change(hU.c.lockError), this.topicOn && (0, cU.h)("look", `pointer lock request failed at ${nU(performance.now())} ms`)
+           GC.p.change(GC.e.lockError), this.topicOn && (0, wC.l)("look", `pointer lock request failed at ${MC(performance.now())} ms`)
```

#### 31. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L285) · [Before (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L285)

```diff
-           hU.l.change("hidden" === document.visibilityState ? hU.c.hidden : hU.c.visible), this.topicOn && (0, cU.h)("look", `page ${document.visibilityState} at ${nU(performance.now())} ms`)
+           GC.p.change("hidden" === document.visibilityState ? GC.e.hidden : GC.e.visible), this.topicOn && (0, wC.l)("look", `page ${document.visibilityState} at ${MC(performance.now())} ms`)
```

#### 32. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L287` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L287) · [Before (L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L287)

```diff
-           hU.l.change(hU.c.focus)
+           GC.p.change(GC.e.focus)
```

#### 33. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L289) · [Before (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L289)

```diff
-           hU.l.change(hU.c.blur)
+           GC.p.change(GC.e.blur)
```

#### 34. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L300-L301` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L300-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L300-L301) · [Before (L300-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L300-L301)

```diff
-             aU = [`${UU.frames} frames (${UU.looked} looked, ${UU.idle} idle${"wasm"===hU.l.client?`, ${UU.jM} carried`:""})`, `dt avg ${nU(pU)} min ${nU(UU.dtMin)} max ${nU(UU.dtMax)}, ${UU.longFrames} long`, `${UU.events} mousemoves (max ${AU(UU.eventMax)} px, ${UU.bigEvents} b … [truncated]
-           UU.dropped > 0 && aU.push(`${UU.dropped} doubled spike copies dropped`), UU.cameraSets > 0 && aU.push(`${UU.cameraSets} camera sets`), UU.cameraSetsLost > 0 && aU.push(`${UU.cameraSetsLost} camera set records lost`), UU.lost > 0 && aU.push(`${UU.lost} records lost`), UU … [truncated]
+             zC = [`${CC.frames} frames (${CC.looked} looked, ${CC.idle} idle${"wasm"===GC.p.client?`, ${CC.jN} carried`:""})`, `dt avg ${MC(FC)} min ${MC(CC.dtMin)} max ${MC(CC.dtMax)}, ${CC.longFrames} long`, `${CC.events} mousemoves (max ${nC(CC.eventMax)} px, ${CC.bigEvents} b … [truncated]
+           CC.dropped > 0 && zC.push(`${CC.dropped} doubled spike copies dropped`), CC.cameraSets > 0 && zC.push(`${CC.cameraSets} camera sets`), CC.cameraSetsLost > 0 && zC.push(`${CC.cameraSetsLost} camera set records lost`), CC.lost > 0 && zC.push(`${CC.lost} records lost`), CC … [truncated]
```

#### 35. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L303` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L303) · [Before (L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L303)

```diff
-           UU.events > 0 && EU.push(`moves by pointer: ${Array.from(UU.pointers,(UU=>{let[pU,aU]=UU;return`${pU} ${aU}`})).join(", ")}`), "wasm" === hU.l.client && EU.push(`menu ${UU.menuFrames}, frozen ${UU.frozenFrames}, lockless ${UU.locklessFrames} frames`, `moves dropped: unp … [truncated]
+           CC.events > 0 && IC.push(`moves by pointer: ${Array.from(CC.pointers,(CC=>{let[FC,zC]=CC;return`${FC} ${zC}`})).join(", ")}`), "wasm" === GC.p.client && IC.push(`menu ${CC.menuFrames}, frozen ${CC.frozenFrames}, lockless ${CC.locklessFrames} frames`, `moves dropped: unp … [truncated]
```

#### 36. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L307` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L307) · [Before (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L307)

```diff
-         if (hU.l.start(UU, null !== document.pointerLockElement), this.takes = pU, this.topicOn) {
+         if (GC.p.start(CC, null !== document.pointerLockElement), this.takes = FC, this.topicOn) {
```

#### 37. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L311) · [Before (L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L311)

```diff
-           (0, cU.h)("look", `start: ${UU} client, dpr ${window.devicePixelRatio}, screen ${pU.width}x${pU.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
+           (0, wC.l)("look", `start: ${CC} client, dpr ${window.devicePixelRatio}, screen ${FC.width}x${FC.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
```

#### 38. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L314` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L314) · [Before (L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L314)

```diff
-           if (this.started = !0, (0, DU.d)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror" … [truncated]
+           if (this.started = !0, (0, vC.c)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror" … [truncated]
```

#### 39. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L319) · [Before (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L319)

```diff
-           this.topicOn && !this.remote && (0, cU.g)("look", (() => hU.l.dumpText()))
+           this.topicOn && !this.remote && (0, wC.j)("look", (() => GC.p.dumpText()))
```

#### 40. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L324` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L324) · [Before (L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L324)

```diff
-         pU.outliers >= 20 ? pU.suppressed++ : (pU.outliers++, (0, cU.h)("look", UU))
+         FC.outliers >= 20 ? FC.suppressed++ : (FC.outliers++, (0, wC.l)("look", CC))
```

#### 41. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L328` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L328) · [Before (L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L328)

```diff
-         pU.eventLines >= 10 ? pU.suppressed++ : (pU.eventLines++, (0, cU.h)("look", UU))
+         FC.eventLines >= 10 ? FC.suppressed++ : (FC.eventLines++, (0, wC.l)("look", CC))
```

#### 42. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L334-L335` → after: `L334-L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L334-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L334-L335) · [Before (L334-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L334-L335)

```diff
-           this.counted(hU.c.stepsLost, UU[0]), this.counted(hU.c.droppedCopies, UU[1]);
-           for (let pU = vU; pU + hU.e <= UU.length; pU += hU.e) this.record(UU, pU)
+           this.counted(GC.e.stepsLost, CC[0]), this.counted(GC.e.droppedCopies, CC[1]);
+           for (let FC = pC; FC + GC.h <= CC.length; FC += GC.h) this.record(CC, FC)
```

#### 43. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L338-L340` → after: `L338-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L338-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L338-L340) · [Before (L338-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L338-L340)

```diff
-         if (pU.length >= EU.z) {
-           this.counted(hU.c.cameraSetsLost, pU[0]);
-           for (let UU = EU.z; UU + EU.B <= pU.length; UU += EU.B) hU.l.cameraSet(pU, UU), this.topicOn && (this.tally.cameraSets++, this.outlier(sU(pU, UU)))
+         if (FC.length >= IC.w) {
+           this.counted(GC.e.cameraSetsLost, FC[0]);
+           for (let CC = IC.w; CC + IC.x <= FC.length; CC += IC.x) GC.p.cameraSet(FC, CC), this.topicOn && (this.tally.cameraSets++, this.outlier(kC(FC, CC)))
```

#### 44. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L345` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L345) · [Before (L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L345)

```diff
-         if (hU.l.change(UU, pU), !this.topicOn) return;
+         if (GC.p.change(CC, FC), !this.topicOn) return;
```

#### 45. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L347` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L347) · [Before (L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L347)

```diff
-         UU === hU.c.droppedCopies ? aU.dropped += pU : UU === hU.c.stepsLost ? aU.lost += pU : aU.cameraSetsLost += pU
+         CC === GC.e.droppedCopies ? zC.dropped += FC : CC === GC.e.stepsLost ? zC.lost += FC : zC.cameraSetsLost += FC
```

#### 46. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L370-L371` → after: `L370-L371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L370-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L370-L371) · [Before (L370-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L370-L371)

```diff
-       } = await aU.e(38).then((() => aU(14410)));
-       await EU, hU.l.save({
+       } = await zC.e(38).then((() => zC(14486)));
+       await IC, GC.p.save({
```

#### 47. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L377` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L377) · [Before (L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L377)

```diff
-   40150: (UU, pU, aU) => {
+   39843: (CC, FC, zC) => {
```

#### 48. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L379` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L379) · [Before (L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L379)

```diff
-       b: () => EU
+       c: () => IC
```

#### 49. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L383` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L383) · [Before (L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L383)

```diff
-   43475: (UU, pU, aU) => {
+   43204: (CC, FC, zC) => {
```

#### 50. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L385-L386` → after: `L385-L386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L385-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L385-L386) · [Before (L385-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L385-L386)

```diff
-       e: () => cU,
-       g: () => EU
+       d: () => wC,
+       f: () => IC
```

#### 51. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L396` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L396) · [Before (L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L396)

```diff
-   40435: (UU, pU, aU) => {
+   40126: (CC, FC, zC) => {
```

#### 52. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L398-L399` → after: `L398-L399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L398-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L398-L399) · [Before (L398-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L398-L399)

```diff
-       e: () => XU,
-       h: () => hU
+       c: () => cC,
+       d: () => GC
```

#### 53. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L401-L402` → after: `L401-L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L401-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L401-L402) · [Before (L401-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L401-L402)

```diff
-     var EU = aU(2125),
-       cU = aU(3828);
+     var IC = zC(2124),
+       wC = zC(3857);
```

#### 54. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L407-L408` → after: `L407-L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L407-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L407-L408) · [Before (L407-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L407-L408)

```diff
-         ...cU.b.store,
-         yaw: cU.b.store.yaw + (null !== (pU = EU.c[UU].previewYaw) && void 0 !== pU ? pU : 0)
+         ...wC.c.store,
+         yaw: wC.c.store.yaw + (null !== (FC = IC.c[CC].previewYaw) && void 0 !== FC ? FC : 0)
```

#### 55. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L511` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L511) · [Before (L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L511)

```diff
-         return null !== (UU = null === (pU = this.opened) || void 0 === pU ? void 0 : pU.lastShown()) && void 0 !== UU ? UU : null
+         return null !== (CC = null === (FC = this.opened) || void 0 === FC ? void 0 : FC.lastShown()) && void 0 !== CC ? CC : null
```

#### 56. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L517` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L517) · [Before (L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L517)

```diff
-         } : null !== (UU = null === (pU = (aU = this.opened).drawWaitState) || void 0 === pU ? void 0 : pU.call(aU)) && void 0 !== UU ? UU : {}
+         } : null !== (CC = null === (FC = (zC = this.opened).drawWaitState) || void 0 === FC ? void 0 : FC.call(zC)) && void 0 !== CC ? CC : {}
```

#### 57. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L569` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L569) · [Before (L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L569)

```diff
-   45085: (UU, pU, aU) => {
+   44834: (CC, FC, zC) => {
```

#### 58. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L576-L583` → after: `L576-L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L576-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L576-L583) · [Before (L576-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L576-L583)

```diff
-     var EU = aU(434),
-       cU = aU(945),
-       XU = aU(2044),
-       dU = aU(2526),
-       HU = aU(2056),
-       sU = aU(43231),
-       hU = aU(1274),
-       DU = aU(43220);
+     var IC = zC(453),
+       wC = zC(984),
+       cC = zC(2040),
+       gC = zC(2511),
+       yC = zC(2052),
+       kC = zC(42964),
+       GC = zC(1312),
+       vC = zC(42955);
```

#### 59. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L594` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L594) · [Before (L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L594)

```diff
-           } = await aU.e(204).then((() => aU(11259)));
+           } = await zC.e(204).then((() => zC(11384)));
```

#### 60. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L599` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L599) · [Before (L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L599)

```diff
-           } = await Promise.resolve().then((() => aU(6617)));
+           } = await Promise.resolve().then((() => zC(6619)));
```

#### 61. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L612` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L612) · [Before (L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L612)

```diff
-           } = await aU.e(204).then((() => aU(11259)));
+           } = await zC.e(204).then((() => zC(11384)));
```

#### 62. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L617` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L617) · [Before (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L617)

```diff
-           } = await Promise.resolve().then((() => aU(6617)));
+           } = await Promise.resolve().then((() => zC(6619)));
```

#### 63. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L628` → after: `L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L628) · [Before (L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L628)

```diff
-       EU && null !== dU && await HU.e.reportShaderPackSession(UU, {
+       IC && null !== gC && await yC.d.reportShaderPackSession(CC, {
```

#### 64. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L631` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L631) · [Before (L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L631)

```diff
-         game: (0, XU.f)(pU, cU.P, "other"),
+         game: (0, cC.i)(FC, wC.K, "other"),
```

#### 65. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L633` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L633) · [Before (L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L633)

```diff
-         visitSessionId: (0, hU.l)()
+         visitSessionId: (0, GC.j)()
```

#### 66. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L637` → after: `L637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L637) · [Before (L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L637)

```diff
-   43280: (UU, pU, aU) => {
+   43016: (CC, FC, zC) => {
```

#### 67. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L639-L640` → after: `L639-L640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L639-L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L639-L640) · [Before (L639-L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L639-L640)

```diff
-       e: () => cU,
-       g: () => XU
+       c: () => wC,
+       f: () => cC
```

#### 68. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L657` → after: `L657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L657) · [Before (L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L657)

```diff
-   14056: (UU, pU, aU) => {
+   14070: (CC, FC, zC) => {
```

#### 69. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L661-L662` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L662) · [Before (L661-L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L661-L662)

```diff
-       k: () => HU,
-       l: () => XU
+       i: () => cC
```

#### 70. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L687) · [Before (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L687)

```diff
-   43242: (UU, pU, aU) => {
+   42974: (CC, FC, zC) => {
```

#### 71. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L689-L690` → after: `L689-L690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L689-L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L689-L690) · [Before (L689-L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L689-L690)

```diff
-       e: () => HU,
-       f: () => dU,
+       d: () => yC,
+       h: () => gC,
```

#### 72. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L692` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L692) · [Before (L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L692)

```diff
-       k: () => hU
+       l: () => GC
```

#### 73. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L727` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L727) · [Before (L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L727)

```diff
-   43236: (UU, pU, aU) => {
+   42968: (CC, FC, zC) => {
```

#### 74. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L730` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L730) · [Before (L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L730)

```diff
-       g: () => XU
+       i: () => cC
```

#### 75. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L732` → after: `L732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L732) · [Before (L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L732)

```diff
-     var EU = aU(43242);
+     var IC = zC(42974);
```

#### 76. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L737` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L737) · [Before (L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L737)

```diff
-       const pU = (0, EU.f)(),
+       const FC = (0, IC.h)(),
```

#### 77. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L748` → after: `L748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L748) · [Before (L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L748)

```diff
-   43218: (UU, pU, aU) => {
+   42947: (CC, FC, zC) => {
```

#### 78. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L750` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L750) · [Before (L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L750)

```diff
-       e: () => HU,
+       c: () => yC,
```

#### 79. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L757` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L757) · [Before (L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L757)

```diff
-       return !0 !== (null === UU || void 0 === UU ? void 0 : UU.saveData) && !/2g$/.test(null !== (pU = null === UU || void 0 === UU ? void 0 : UU.effectiveType) && void 0 !== pU ? pU : "")
+       return !0 !== (null === CC || void 0 === CC ? void 0 : CC.saveData) && !/2g$/.test(null !== (FC = null === CC || void 0 === CC ? void 0 : CC.effectiveType) && void 0 !== FC ? FC : "")
```

#### 80. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L772` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L772) · [Before (L772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L772)

```diff
-   11416: (UU, pU, aU) => {
+   11527: (CC, FC, zC) => {
```

#### 81. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L774-L775` → after: `L774-L775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L774-L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L774-L775) · [Before (L774-L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L774-L775)

```diff
-       c: () => XU,
-       e: () => cU
+       e: () => cC,
+       h: () => wC
```

#### 82. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L787` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L787) · [Before (L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L787)

```diff
-   45089: (UU, pU, aU) => {
+   44838: (CC, FC, zC) => {
```

#### 83. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L790` → after: `L790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L790) · [Before (L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L790)

```diff
-       g: () => DU
+       f: () => vC
```

#### 84. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L792-L795` → after: `L792-L795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L792-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L792-L795) · [Before (L792-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L792-L795)

```diff
-     var EU = aU(951),
-       cU = aU(2437),
-       XU = aU(1572),
-       dU = aU(14022);
+     var IC = zC(990),
+       wC = zC(2418),
+       cC = zC(1555),
+       gC = zC(14036);
```

#### 85. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L804-L805` → after: `L804-L805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L804-L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L804-L805) · [Before (L804-L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L804-L805)

```diff
-       } = UU, cU = EU.c.duplicateLobbyNameError;
-       return (pU === cU.code || pU === sU) && (aU === cU.text || aU === cU.text + EU.h)
+       } = CC, wC = IC.d.duplicateLobbyNameError;
+       return (FC === wC.code || FC === kC) && (zC === wC.text || zC === wC.text + IC.o)
```

#### 86. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L808` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L808) · [Before (L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L808)

```diff
-       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cU.b;
+       let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wC.e;
```

#### 87. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L811` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L811) · [Before (L811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L811)

```diff
-         (0, XU.w)(pU);
+         (0, cC.m)(FC);
```

#### 88. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L820` → after: `L820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L820) · [Before (L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L820)

```diff
-     const vU = new Set([EU.c.duplicateLobbyNameError.code, EU.c.lobbyCantBeCreated.code, EU.c.roomDisposedEarlyError.code, EU.c.roomDisposedLateError.code, EU.c.serverRoomLimitReached.code]);
+     const pC = new Set([IC.d.duplicateLobbyNameError.code, IC.d.lobbyCantBeCreated.code, IC.d.roomDisposedEarlyError.code, IC.d.roomDisposedLateError.code, IC.d.serverRoomLimitReached.code]);
```

#### 89. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L824` → after: `L824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L824) · [Before (L824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L824)

```diff
-       const pU = (0, dU.g)(UU);
+       const FC = (0, gC.f)(CC);
```

#### 90. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L828` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L828) · [Before (L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L828)

```diff
-   45175: (UU, pU, aU) => {
+   44935: (CC, FC, zC) => {
```

#### 91. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L830` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L830) · [Before (L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L830)

```diff
-       e: () => dU
+       d: () => gC
```

#### 92. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L832-L833` → after: `L832-L833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L832-L833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L832-L833) · [Before (L832-L833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L832-L833)

```diff
-     var EU = aU(996),
-       cU = aU(106);
+     var IC = zC(1031),
+       wC = zC(119);
```

#### 93. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L837` → after: `L837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L837) · [Before (L837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L837)

```diff
-       return "undefined" !== typeof window && (UU = (0, cU.isMobile)(), pU = (0, EU.e)(), UU && null !== pU && XU.has(pU));
+       return "undefined" !== typeof window && (CC = (0, wC.isMobile)(), FC = (0, IC.b)(), CC && null !== FC && cC.has(FC));
```

#### 94. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L841` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L841) · [Before (L841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L841)

```diff
-   14017: (UU, pU, aU) => {
+   14034: (CC, FC, zC) => {
```

#### 95. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L843-L844` → after: `L843-L844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L843-L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L843-L844) · [Before (L843-L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L843-L844)

```diff
-       c: () => DU,
-       d: () => hU
+       e: () => vC,
+       f: () => GC
```

#### 96. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L846` → after: `L846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L846) · [Before (L846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L846)

```diff
-     var EU = aU(153);
+     var IC = zC(169);
```

#### 97. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L856` → after: `L856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L856) · [Before (L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L856)

```diff
-       return XU(pU) ? pU : UU
+       return cC(FC) ? FC : CC
```

#### 98. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L860` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L860) · [Before (L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L860)

```diff
-       if (null === (0, EU.Id)(UU)) return !1;
+       if (null === (0, IC.od)(CC)) return !1;
```

#### 99. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L866-L867` → after: `L866-L867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L866-L867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L866-L867) · [Before (L866-L867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L866-L867)

```diff
-     var dU = aU(1609),
-       HU = aU(1628);
+     var gC = zC(1598),
+       yC = zC(1623);
```

#### 100. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L870` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L870) · [Before (L870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L870)

```diff
-       return (0, dU.G)(HU.f.get().getCurrentLanguageCode(), UU.translationKey, UU.params)
+       return (0, gC.x)(yC.e.get().getCurrentLanguageCode(), CC.translationKey, CC.params)
```

#### 101. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L875` → after: `L875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L875) · [Before (L875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L875)

```diff
-       return "string" === typeof pU ? pU : sU(pU)
+       return "string" === typeof FC ? FC : kC(FC)
```

#### 102. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L880` → after: `L880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L880) · [Before (L880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L880)

```diff
-       return "string" === typeof pU ? pU : sU({
+       return "string" === typeof FC ? FC : kC({
```

#### 103. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L888` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L888) · [Before (L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L888)

```diff
-   43288: (UU, pU, aU) => {
+   43029: (CC, FC, zC) => {
```

#### 104. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L893` → after: `L891-L893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L891-L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L891-L893) · [Before (L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L893)

```diff
-       f: () => hU
+       h: () => kC,
+       j: () => vC,
+       k: () => GC
```

#### 105. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L895-L897` → after: `L895-L897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L895-L897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L895-L897) · [Before (L895-L897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L895-L897)

```diff
-     var EU = aU(467),
-       cU = aU(871),
-       XU = aU(43);
+     var IC = zC(481),
+       wC = zC(921),
+       cC = zC(53);
```

#### 106. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L900` → after: `L900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L900) · [Before (L900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L900)

```diff
-       XU.g.setItem(EU.jc, XU.g.getItem(EU.jc) + 1), (0, cU.is99NightsCrazyGamesBundle)() && XU.g.setItem(EU.ic, XU.g.getItem(EU.ic) + 1)
+       cC.k.setItem(IC.Zb, cC.k.getItem(IC.Zb) + 1), (0, wC.is99NightsCrazyGamesBundle)() && cC.k.setItem(IC.Wb, cC.k.getItem(IC.Wb) + 1)
```

#### 107. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L905` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L905) · [Before (L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L905)

```diff
-       XU.g.setItem(HU, XU.g.getItem(HU) + 1)
+       cC.k.setItem(yC, cC.k.getItem(yC) + 1)
```

#### 108. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L909` → after: `L909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L909) · [Before (L909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L909)

```diff
-       XU.g.setItem(HU, XU.g.getItem(HU) - 1)
+       cC.k.setItem(yC, cC.k.getItem(yC) - 1)
```

#### 109. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L913` → after: `L913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L913) · [Before (L913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L913)

```diff
-       return XU.g.getItem(EU.jc) - XU.g.getItem(HU)
+       return cC.k.getItem(IC.Zb) - cC.k.getItem(yC)
```

#### 110. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L916` → after: `L916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L916) · [Before (L916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L916)

```diff
-   43224: (UU, pU, aU) => {
+   42962: (CC, FC, zC) => {
```

#### 111. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L918-L919` → after: `L918-L919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L918-L919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L918-L919) · [Before (L918-L919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L918-L919)

```diff
-       c: () => PU,
-       f: () => IU
+       d: () => OC,
+       e: () => bC
```

#### 112. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L921-L944` → after: `L921-L944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L921-L944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L921-L944) · [Before (L921-L944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L921-L944)

```diff
-     var EU = aU(144),
-       cU = aU(139),
-       XU = aU(1064),
-       dU = aU(3977),
-       HU = aU(463),
-       sU = aU(4793),
-       hU = aU(153),
-       DU = aU(473),
-       vU = aU(2597),
-       AU = aU(1722),
-       nU = aU(7792),
-       MU = aU(106),
-       KU = aU(871),
-       VU = aU(2485),
-       bU = aU(823),
-       CU = aU(43231),
- ... (8 more removed lines; see GitHub link above)
+     var IC = zC(162),
+       wC = zC(156),
+       cC = zC(1104),
+       gC = zC(3995),
+       yC = zC(474),
+       kC = zC(4804),
+       GC = zC(169),
+       vC = zC(491),
+       pC = zC(2593),
+       nC = zC(1712),
+       MC = zC(7823),
+       NC = zC(119),
+       iC = zC(921),
+       tC = zC(2470),
+       JC = zC(862),
+       fC = zC(42964),
+ ... (8 more added lines; see GitHub link above)
```

#### 113. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L948` → after: `L948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L948) · [Before (L948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L948)

```diff
-       return [...null !== (UU = navigator.languages) && void 0 !== UU ? UU : [null !== (pU = navigator.language) && void 0 !== pU ? pU : "none"], "En-Gb"]
+       return [...null !== (CC = navigator.languages) && void 0 !== CC ? CC : [null !== (FC = navigator.language) && void 0 !== FC ? FC : "none"], "En-Gb"]
```

#### 114. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L952-L953` → after: `L952-L953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L952-L953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L952-L953) · [Before (L952-L953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L952-L953)

```diff
-       const xU = (0, EU.i)(pU) ? (0, EU.s)(pU) : null,
-         zU = UU.isLoggedIn() && void 0 !== (0, cU.c)(XU.n, KU.siteUsed) ? (0, WU.e)() : null,
+       const ZC = (0, IC.k)(FC) ? (0, IC.u)(FC) : null,
+         EC = CC.isLoggedIn() && void 0 !== (0, wC.b)(cC.m, iC.siteUsed) ? (0, WC.d)() : null,
```

#### 115. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L962` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L962) · [Before (L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L962)

```diff
-             joinDiscord: !!rU.g.getItem("DiscordPressed"),
+             joinDiscord: !!UC.k.getItem("DiscordPressed"),
```

#### 116. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L964` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L964) · [Before (L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L964)

```diff
-             ...(0, fU.e)(UU.getMetricsCookies()),
+             ...(0, PC.c)(CC.getMetricsCookies()),
```

#### 117. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L967` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L967) · [Before (L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L967)

```diff
-             [dU.c]: String(!(0, RU.c)())
+             [gC.e]: String(!(0, HC.b)())
```

#### 118. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L975` → after: `L975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L975) · [Before (L975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L975)

```diff
-             deviceType: (0, bU.c)()
+             deviceType: (0, JC.d)()
```

#### 119. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L980` → after: `L980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L980) · [Before (L980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L980)

```diff
-           version: HU.b,
+           version: yC.e,
```

#### 120. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L983-L984` → after: `L983-L984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L983-L984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L983-L984) · [Before (L983-L984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L983-L984)

```diff
-           playSessionId: (0, CU.g)(pU),
-           visitSessionId: (0, TU.l)(),
+           playSessionId: (0, fC.m)(FC),
+           visitSessionId: (0, SC.j)(),
```

#### 121. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L987-L990` → after: `L987-L990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L987-L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L987-L990) · [Before (L987-L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L987-L990)

```diff
-           utcOffsetMinutes: (0, sU.h)(),
-           inputClass: (0, FU.e)(),
-           ...null !== AU.u && {
-             diagClaim: AU.u.claimId
+           utcOffsetMinutes: (0, kC.i)(),
+           inputClass: (0, RC.b)(),
+           ...null !== nC.o && {
+             diagClaim: nC.o.claimId
```

#### 122. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L999-L1000` → after: `L999-L1000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L999-L1000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L999-L1000) · [Before (L999-L1000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L999-L1000)

```diff
-       return null !== xU && (0, hU.Ic)(xU) ? (uU.lobbyName = (0, EU.e)(xU, (0, EU.p)(pU), aU), {
-         roomName: `classic_${DU.f}`,
+       return null !== ZC && (0, GC.pc)(ZC) ? (DC.lobbyName = (0, IC.h)(ZC, (0, IC.r)(FC), zC), {
+         roomName: `classic_${vC.g}`,
```

#### 123. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1008` → after: `L1008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1008) · [Before (L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1008)

```diff
-   10423: (UU, pU, aU) => {
+   10484: (CC, FC, zC) => {
```

#### 124. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1010-L1012` → after: `L1010-L1012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1010-L1012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1010-L1012) · [Before (L1010-L1012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1010-L1012)

```diff
-       d: () => AU,
-       e: () => nU,
-       i: () => VU
+       b: () => nC,
+       c: () => MC,
+       d: () => tC
```

#### 125. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1014-L1020` → after: `L1014-L1020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1014-L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1014-L1020) · [Before (L1014-L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1014-L1020)

```diff
-     var EU = aU(10437),
-       cU = aU(1690),
-       XU = aU(1572),
-       dU = aU(1566),
-       HU = aU(10426),
-       sU = aU(10432),
-       hU = aU(1182);
+     var IC = zC(10497),
+       wC = zC(1684),
+       cC = zC(1555),
+       gC = zC(1546),
+       yC = zC(10489),
+       kC = zC(10494),
+       GC = zC(1229);
```

#### 126. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1028` → after: `L1028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1028) · [Before (L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1028)

```diff
-           (0, XU.f)(UU) === AU && pU.abort()
+           (0, cC.d)(CC) === nC && FC.abort()
```

#### 127. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1046` → after: `L1046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1046) · [Before (L1046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1046)

```diff
-         const cU = new XU.d(pU),
+         const wC = new cC.b(FC),
```

#### 128. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1071-L1073` → after: `L1071-L1073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1071-L1073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1071-L1073) · [Before (L1071-L1073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1071-L1073)

```diff
-             EU ? aU() : cU.aborted || (XU = this.askOwn(UU, HU.w, cU), (await XU.ended).answered && aU())
-           })), await this.deps.wait(HU.d - HU.s, cU), !pU()) return null;
-         const [dU, hU] = await Promise.all([this.deps.probe((0, sU.h)((0, EU.c)(UU)), (HU.r - HU.s) / HU.n), this.deps.isOnNow(this.country)]);
+             IC ? zC() : wC.aborted || (cC = this.askOwn(CC, yC.u, wC), (await cC.ended).answered && zC())
+           })), await this.deps.wait(yC.e - yC.s, wC), !FC()) return null;
+         const [gC, GC] = await Promise.all([this.deps.probe((0, kC.h)((0, IC.g)(CC)), (yC.q - yC.s) / yC.p), this.deps.isOnNow(this.country)]);
```

#### 129. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1075` → after: `L1075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1075) · [Before (L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1075)

```diff
-         const DU = Math.max(HU.m - HU.s, HU.n * dU.ms),
+         const vC = Math.max(yC.m - yC.s, yC.p * gC.ms),
```

#### 130. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1078` → after: `L1078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1078) · [Before (L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1078)

```diff
-         return await this.deps.wait(HU.g, cU), pU() ? {
+         return await this.deps.wait(yC.f, wC), FC() ? {
```

#### 131. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1085` → after: `L1085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1085) · [Before (L1085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1085)

```diff
-         const EU = new hU.b(pU + HU.x, (() => {}));
+         const IC = new GC.e(FC + yC.x, (() => {}));
```

#### 132. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1114-L1115` → after: `L1114-L1115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1114-L1115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1114-L1115) · [Before (L1114-L1115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1114-L1115)

```diff
-         const cU = await this.deps.probe((0, sU.h)((0, EU.c)(UU)), HU.i);
-         return (await this.ask(UU, aU.ranOut ? HU.i : HU.x)).answered ? "answered" : "ours" === cU.answer ? "silent" : "unknown"
+         const wC = await this.deps.probe((0, kC.h)((0, IC.g)(CC)), yC.j);
+         return (await this.ask(CC, zC.ranOut ? yC.j : yC.x)).answered ? "answered" : "ours" === wC.answer ? "silent" : "unknown"
```

#### 133. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1135` → after: `L1135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1135) · [Before (L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1135)

```diff
-         (0, hU.j)() === ("hidden" === UU) && pU()
+         (0, GC.k)() === ("hidden" === CC) && FC()
```

#### 134. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1144` → after: `L1144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1144) · [Before (L1144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1144)

```diff
-         isOn: UU => !0 === (0, dU.j)(cU.m, {
+         isOn: CC => !0 === (0, gC.h)(wC.n, {
```

#### 135. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1153` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1153) · [Before (L1153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1153)

```diff
-           return !0 === await (0, dU.v)(cU.m, pU)
+           return !0 === await (0, gC.p)(wC.n, FC)
```

#### 136. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1156-L1157` → after: `L1156-L1157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1156-L1157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1156-L1157) · [Before (L1156-L1157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1156-L1157)

```diff
-         seats: HU.F,
-         wait: hU.k,
+         seats: yC.C,
+         wait: GC.n,
```

#### 137. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1162` → after: `L1162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1162) · [Before (L1162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1162)

```diff
-   13930: (UU, pU, aU) => {
+   13925: (CC, FC, zC) => {
```

#### 138. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1164-L1165` → after: `L1164-L1165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1164-L1165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1164-L1165) · [Before (L1164-L1165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1164-L1165)

```diff
-       c: () => XU,
-       g: () => cU
+       e: () => cC,
+       i: () => wC
```

#### 139. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1177` → after: `L1177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1177) · [Before (L1177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1177)

```diff
-   40249: (UU, pU, aU) => {
+   39944: (CC, FC, zC) => {
```

#### 140. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1181` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1181) · [Before (L1181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1181)

```diff
-       i: () => dU
+       h: () => gC
```

#### 141. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1183` → after: `L1183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1183) · [Before (L1183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1183)

```diff
-     var EU = aU(40100);
+     var IC = zC(39796);
```

#### 142. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1193` → after: `L1193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1193) · [Before (L1193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1193)

```diff
-       return null === cU ? UU : {
+       return null === wC ? CC : {
```

#### 143. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1200` → after: `L1200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1200) · [Before (L1200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1200)

```diff
-       const [pU, aU] = (0, EU.b)(UU);
+       const [FC, zC] = (0, IC.c)(CC);
```

#### 144. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1204` → after: `L1204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1204) · [Before (L1204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1204)

```diff
-   10432: (UU, pU, aU) => {
+   10494: (CC, FC, zC) => {
```

#### 145. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1209-L1210` → after: `L1209-L1210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1209-L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1209-L1210) · [Before (L1209-L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1209-L1210)

```diff
-     var EU = aU(10437),
-       cU = aU(1572);
+     var IC = zC(10497),
+       wC = zC(1555);
```

#### 146. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1213` → after: `L1213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1213) · [Before (L1213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1213)

```diff
-       return `https://${UU}/version`
+       return `https://${CC}/version`
```

#### 147. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1217` → after: `L1217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1217) · [Before (L1217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1217)

```diff
-         EU = await (0, cU.p)(UU, {
+         IC = await (0, wC.i)(CC, {
```

#### 148. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1226` → after: `L1226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1226) · [Before (L1226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1226)

```diff
-       return null !== EU && void 0 !== EU ? EU : {
+       return null !== IC && void 0 !== IC ? IC : {
```

#### 149. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1234` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1234) · [Before (L1234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1234)

```diff
-         return 403 === UU.status && pU === EU.b ? "ipv6Refused" : "other"
+         return 403 === CC.status && FC === IC.d ? "ipv6Refused" : "other"
```

#### 150. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1240` → after: `L1240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1240) · [Before (L1240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1240)

```diff
-   8660: (UU, pU, aU) => {
+   8695: (CC, FC, zC) => {
```

#### 151. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1243` → after: `L1243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1243) · [Before (L1243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1243)

```diff
-       C: () => FU,
+       D: () => bC,
```

#### 152. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1247-L1250` → after: `L1247-L1248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1247-L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1247-L1248) · [Before (L1247-L1250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1247-L1250)

```diff
-       M: () => dU,
-       Q: () => HU,
-       U: () => RU,
-       e: () => lU,
+       N: () => HC,
+       c: () => aC,
```

#### 153. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1252` → after: `L1250-L1251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1250-L1251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1250-L1251) · [Before (L1252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1252)

```diff
-       k: () => xU,
+       h: () => ZC,
+       l: () => xC,
```

#### 154. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1255` → after: `L1255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1255) · [Before (L1255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1255)

```diff
-       u: () => WU,
+       t: () => PC,
```

#### 155. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1258` → after: `L1258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1258) · [Before (L1258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1258)

```diff
-     var EU = aU(8662);
+     var IC = zC(8702);
```

#### 156. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1267` → after: `L1267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1267) · [Before (L1267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1267)

```diff
-       XU = null !== UU && void 0 !== UU ? UU : cU
+       cC = null !== CC && void 0 !== CC ? CC : wC
```

#### 157. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1359` → after: `L1359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1359) · [Before (L1359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1359)

```diff
-       const XU = (0, EU.i)(pU),
+       const cC = (0, IC.e)(FC),
```

#### 158. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1391` → after: `L1391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1391) · [Before (L1391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1391)

```diff
-   43489: (UU, pU, aU) => {
+   43224: (CC, FC, zC) => {
```

#### 159. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1394` → after: `L1394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1394) · [Before (L1394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1394)

```diff
-       f: () => XU
+       d: () => cC
```

#### 160. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1396` → after: `L1396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1396) · [Before (L1396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1396)

```diff
-     var EU = aU(42730);
+     var IC = zC(42489);
```

#### 161. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1405-L1406` → after: `L1405-L1406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1405-L1406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1405-L1406) · [Before (L1405-L1406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1405-L1406)

```diff
-       if (void 0 === (null === UU || void 0 === UU ? void 0 : UU.pL)) return null;
-       if ((0, EU.i)(UU)) return !1;
+       if (void 0 === (null === CC || void 0 === CC ? void 0 : CC.BX)) return null;
+       if ((0, IC.h)(CC)) return !1;
```

#### 162. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1408` → after: `L1408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1408) · [Before (L1408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1408)

```diff
-         return UU.pL()
+         return CC.BX()
```

#### 163. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1414` → after: `L1414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1414) · [Before (L1414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1414)

```diff
-   8684: (UU, pU, aU) => {
+   8724: (CC, FC, zC) => {
```

#### 164. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1417-L1420` → after: `L1417-L1420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1417-L1420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1417-L1420) · [Before (L1417-L1420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1417-L1420)

```diff
-       f: () => XU,
-       j: () => dU,
-       m: () => EU,
-       n: () => HU
+       d: () => cC,
+       g: () => gC,
+       k: () => IC,
+       m: () => yC
```

#### 165. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1695` → after: `L1695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1695) · [Before (L1695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1695)

```diff
-   45e3: (UU, pU, aU) => {
+   44755: (CC, FC, zC) => {
```

#### 166. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1697-L1698` → after: `L1697-L1698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1697-L1698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1697-L1698) · [Before (L1697-L1698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1697-L1698)

```diff
-       d: () => dU,
-       e: () => XU,
+       c: () => gC,
+       f: () => cC,
```

#### 167. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1716` → after: `L1716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1716) · [Before (L1716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1716)

```diff
-   44814: (UU, pU, aU) => {
+   44606: (CC, FC, zC) => {
```

#### 168. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1720-L1721` → after: `L1720-L1721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1720-L1721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1720-L1721) · [Before (L1720-L1721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1720-L1721)

```diff
-     var EU = aU(5061),
-       cU = aU(5065);
+     var IC = zC(5071),
+       wC = zC(5074);
```

#### 169. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1729` → after: `L1729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1729) · [Before (L1729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1729)

```diff
-       (0, cU.v)(EU.f.PointerLock, EU.g.Releasing, 0, 0, 0), UU()
+       (0, wC.t)(IC.m.PointerLock, IC.n.Releasing, 0, 0, 0), CC()
```

#### 170. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1732` → after: `L1732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1732) · [Before (L1732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1732)

```diff
-   43353: (UU, pU, aU) => {
+   43086: (CC, FC, zC) => {
```

#### 171. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1735` → after: `L1735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1735) · [Before (L1735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1735)

```diff
-       g: () => AU,
+       h: () => nC,
```

#### 172. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1738` → after: `L1738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1738) · [Before (L1738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1738)

```diff
-       o: () => vU
+       n: () => pC
```

#### 173. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1740-L1745` → after: `L1740-L1745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1740-L1745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1740-L1745) · [Before (L1740-L1745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1740-L1745)

```diff
-     var EU = aU(28),
-       cU = aU(5061),
-       XU = aU(5065),
-       dU = aU(5072),
-       HU = aU(5271),
-       sU = aU(31);
+     var IC = zC(29),
+       wC = zC(5071),
+       cC = zC(5074),
+       gC = zC(5082),
+       yC = zC(5257),
+       kC = zC(37);
```

#### 174. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1750-L1751` → after: `L1750-L1751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1750-L1751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1750-L1751) · [Before (L1750-L1751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1750-L1751)

```diff
-       if (hU = 0 !== UU || 0 !== pU, (0, dU.d)() && hU) return !1;
-       const aU = (0, XU.v)(cU.f.Joystick, 0, UU, pU, 0);
+       if (GC = 0 !== CC || 0 !== FC, (0, gC.c)() && GC) return !1;
+       const zC = (0, cC.t)(wC.m.Joystick, 0, CC, FC, 0);
```

#### 175. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1783` → after: `L1783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1783) · [Before (L1783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1783)

```diff
-       return document.documentElement.classList.contains(HU.m)
+       return document.documentElement.classList.contains(yC.p)
```

#### 176. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1847` → after: `L1847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1847) · [Before (L1847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1847)

```diff
-         if (!pU) return void this.write(cU.f.TouchZone, UU, 0, 0, 0);
+         if (!FC) return void this.write(wC.m.TouchZone, CC, 0, 0, 0);
```

#### 177. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1852` → after: `L1852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1852) · [Before (L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1852)

```diff
-         this.write(cU.f.TouchZone, UU, XU.x - this.canvasLeft, XU.y - this.canvasTop, CU(aU.width, aU.height));
+         this.write(wC.m.TouchZone, CC, cC.x - this.canvasLeft, cC.y - this.canvasTop, fC(zC.width, zC.height));
```

#### 178. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1854` → after: `L1854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1854) · [Before (L1854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1854)

```diff
-         this.write(cU.f.TouchZone, 256 | UU, 0, 0, dU ? CU(dU.width, dU.height) : 0)
+         this.write(wC.m.TouchZone, 256 | CC, 0, 0, gC ? fC(gC.width, gC.height) : 0)
```

#### 179. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1858` → after: `L1858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1858) · [Before (L1858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1858)

```diff
-           aU = EU.e.get("worldPanelHud");
+           zC = IC.b.get("worldPanelHud");
```

#### 180. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1866-L1867` → after: `L1866-L1867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1866-L1867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1866-L1867) · [Before (L1866-L1867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1866-L1867)

```diff
-     }(XU.v);
-     (0, sU.o)(HU.c, (() => {
+     }(cC.t);
+     (0, kC.o)(yC.i, (() => {
```

#### 181. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1871` → after: `L1871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1871) · [Before (L1871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1871)

```diff
-   8477: (UU, pU, aU) => {
+   8506: (CC, FC, zC) => {
```

#### 182. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1873` → after: `L1873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1873) · [Before (L1873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1873)

```diff
-       c: () => HU,
+       b: () => yC,
```

#### 183. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1875` → after: `L1875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1875) · [Before (L1875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1875)

```diff
-       i: () => hU
+       g: () => GC
```

#### 184. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1877-L1878` → after: `L1877-L1878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1877-L1878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1877-L1878) · [Before (L1877-L1878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1877-L1878)

```diff
-     var EU = aU(5061),
-       cU = aU(5065);
+     var IC = zC(5071),
+       wC = zC(5074);
```

#### 185. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1889` → after: `L1889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1889) · [Before (L1889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1889)

```diff
-           cU !== pU && (pU = cU, UU(EU.f.UiCapture, EU.s.Keyboard, 0, 0, cU ? EU.s.Keyboard : 0))
+           wC !== FC && (FC = wC, CC(IC.m.UiCapture, IC.z.Keyboard, 0, 0, wC ? IC.z.Keyboard : 0))
```

#### 186. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1913` → after: `L1913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1913) · [Before (L1913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1913)

```diff
-       sU.set(EU, (null !== (aU = sU.get(EU)) && void 0 !== aU ? aU : 0) & ~UU | pU & UU);
+       kC.set(IC, (null !== (zC = kC.get(IC)) && void 0 !== zC ? zC : 0) & ~CC | FC & CC);
```

#### 187. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1916` → after: `L1916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1916) · [Before (L1916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1916)

```diff
-       return (0, cU.B)(UU, XU & UU)
+       return (0, wC.x)(CC, cC & CC)
```

#### 188. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1919` → after: `L1919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1919) · [Before (L1919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1919)

```diff
-   45099: (UU, pU, aU) => {
+   44848: (CC, FC, zC) => {
```

#### 189. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1921-L1922` → after: `L1921-L1922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1921-L1922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1921-L1922) · [Before (L1921-L1922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1921-L1922)

```diff
-       e: () => TU,
-       h: () => fU
+       b: () => SC,
+       c: () => PC
```

#### 190. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1924-L1931` → after: `L1924-L1931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1924-L1931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1924-L1931) · [Before (L1924-L1931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1924-L1931)

```diff
-     var EU = aU(45101),
-       cU = aU(2426),
-       XU = aU(951),
-       dU = aU(2395),
-       HU = aU(2595),
-       sU = aU(1577),
-       hU = aU(871),
-       DU = aU(1484);
+     var IC = zC(44855),
+       wC = zC(2410),
+       cC = zC(990),
+       gC = zC(2376),
+       yC = zC(2586),
+       kC = zC(1558),
+       GC = zC(921),
+       vC = zC(1479);
```

#### 191. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1938` → after: `L1938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1938) · [Before (L1938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1938)

```diff
-       return "object" === typeof UU && null !== UU && UU.code === XU.c.VpnIp.code
+       return "object" === typeof CC && null !== CC && CC.code === cC.d.VpnIp.code
```

#### 192. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1943` → after: `L1943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1943) · [Before (L1943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1943)

```diff
-       } = await (0, DU.postJsonWithMetricsCookiesAndJsonResponse)(`${sU.clientSideServerUrls.indexUrl}/index/app-attestation`, pU, {
+       } = await (0, vC.postJsonWithMetricsCookiesAndJsonResponse)(`${kC.clientSideServerUrls.indexUrl}/index/app-attestation`, FC, {
```

#### 193. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1967` → after: `L1967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1967) · [Before (L1967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1967)

```diff
-         return pU instanceof cU.e && "failed" === pU.code ? (console.warn("The app couldn't get an App Check token:", pU), UU.markAppAttestationTried()) : console.error("Failed to attest the app:", pU), !1
+         return FC instanceof wC.d && "failed" === FC.code ? (console.warn("The app couldn't get an App Check token:", FC), CC.markAppAttestationTried()) : console.error("Failed to attest the app:", FC), !1
```

#### 194. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1973-L1975` → after: `L1973-L1975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1973-L1975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1973-L1975) · [Before (L1973-L1975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1973-L1975)

```diff
-     var bU = aU(43224),
-       CU = aU(42715),
-       rU = aU(10439);
+     var JC = zC(42962),
+       fC = zC(42471),
+       UC = zC(10505);
```

#### 195. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1982` → after: `L1982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1982) · [Before (L1982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1982)

```diff
-         throw console.error("[bloxd-wasm-client] could not get a traffic code", DU), new rU.z(DU)
+         throw console.error("[bloxd-wasm-client] could not get a traffic code", vC), new UC.v(vC)
```

#### 196. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1988` → after: `L1988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1988) · [Before (L1988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1988)

```diff
-         const pU = (0, bU.f)(UU, XU, dU, cU, (UU => {
+         const FC = (0, JC.e)(CC, cC, gC, wC, (CC => {
```

#### 197. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1993` → after: `L1993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L1993) · [Before (L1993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L1993)

```diff
-         const HU = (0, CU.O)();
+         const yC = (0, fC.Q)();
```

#### 198. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2012` → after: `L2012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2012) · [Before (L2012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2012)

```diff
-   45287: (UU, pU, aU) => {
+   45043: (CC, FC, zC) => {
```

#### 199. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2014-L2017` → after: `L2014-L2017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2014-L2017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2014-L2017) · [Before (L2014-L2017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2014-L2017)

```diff
-       c: () => MU,
-       g: () => AU,
-       i: () => vU,
-       m: () => nU
+       b: () => NC,
+       f: () => nC,
+       h: () => pC,
+       l: () => MC
```

#### 200. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2019-L2023` → after: `L2019-L2023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2019-L2023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2019-L2023) · [Before (L2019-L2023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2019-L2023)

```diff
-     var EU = aU(6790),
-       cU = aU(40249),
-       XU = aU(6760),
-       dU = aU(45168),
-       HU = aU(42982);
+     var IC = zC(6787),
+       wC = zC(39944),
+       cC = zC(6762),
+       gC = zC(44926),
+       yC = zC(42715);
```

#### 201. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2034` → after: `L2034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2034) · [Before (L2034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2034)

```diff
-       return null !== (UU = null === (pU = sU) || void 0 === pU ? void 0 : pU.footprint()) && void 0 !== UU ? UU : null
+       return null !== (CC = null === (FC = kC) || void 0 === FC ? void 0 : FC.footprint()) && void 0 !== CC ? CC : null
```

#### 202. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2043` → after: `L2043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2043) · [Before (L2043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2043)

```diff
-       return DU ??= new HU.b((0, XU.j)(), {
+       return vC ??= new yC.e((0, cC.l)(), {
```

#### 203. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2045` → after: `L2045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2045) · [Before (L2045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2045)

```diff
-           const UU = (0, EU.c)();
+           const CC = (0, IC.e)();
```

#### 204. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2059` → after: `L2059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2059) · [Before (L2059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2059)

```diff
-           return null === UU || null === hU ? null : hU + (0, XU.h)() - UU
+           return null === CC || null === GC ? null : GC + (0, cC.k)() - CC
```

#### 205. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2063` → after: `L2063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2063) · [Before (L2063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2063)

```diff
-           return null !== (UU = null === (pU = sU) || void 0 === pU ? void 0 : pU.sheds()) && void 0 !== UU ? UU : 0
+           return null !== (CC = null === (FC = kC) || void 0 === FC ? void 0 : FC.sheds()) && void 0 !== CC ? CC : 0
```

#### 206. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2065` → after: `L2065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2065) · [Before (L2065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2065)

```diff
-         reachable: cU.i
+         reachable: wC.h
```

#### 207. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2076` → after: `L2076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2076) · [Before (L2076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2076)

```diff
-         null !== UU && (0, dU.n)(UU)
+         null !== CC && (0, gC.l)(CC)
```

#### 208. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2078` → after: `L2078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2078) · [Before (L2078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2078)

```diff
-         console.info(`[bloxd-wasm-client] first-play ramp: ${UU}`)
+         console.info(`[bloxd-wasm-client] first-play ramp: ${CC}`)
```

#### 209. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2082` → after: `L2082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2082) · [Before (L2082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2082)

```diff
-   8923: (UU, pU, aU) => {
+   8963: (CC, FC, zC) => {
```

#### 210. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2094-L2097` → after: `L2094-L2097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2094-L2097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2094-L2097) · [Before (L2094-L2097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2094-L2097)

```diff
-         textureOverrides: null !== (pU = UU.textureOverrides) && void 0 !== pU ? pU : {},
-         modelOverrides: null !== (aU = UU.modelOverrides) && void 0 !== aU ? aU : {},
-         skyBoxes: null !== (EU = UU.skyBoxes) && void 0 !== EU ? EU : {},
-         customCss: null !== (cU = UU.customCss) && void 0 !== cU ? cU : {
+         textureOverrides: null !== (FC = CC.textureOverrides) && void 0 !== FC ? FC : {},
+         modelOverrides: null !== (zC = CC.modelOverrides) && void 0 !== zC ? zC : {},
+         skyBoxes: null !== (IC = CC.skyBoxes) && void 0 !== IC ? IC : {},
+         customCss: null !== (wC = CC.customCss) && void 0 !== wC ? wC : {
```

#### 211. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2101` → after: `L2101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2101) · [Before (L2101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2101)

```diff
-         animations: null !== (XU = UU.animations) && void 0 !== XU ? XU : {}
+         animations: null !== (cC = CC.animations) && void 0 !== cC ? cC : {}
```

#### 212. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2114-L2115` → after: `L2114-L2115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2114-L2115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2114-L2115) · [Before (L2114-L2115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2114-L2115)

```diff
-       d: () => cU,
-       g: () => EU
+       c: () => wC,
+       e: () => IC
```

#### 213. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2118` → after: `L2118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2118) · [Before (L2118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2118)

```diff
-   45160: (UU, pU, aU) => {
+   44919: (CC, FC, zC) => {
```

#### 214. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2120-L2122` → after: `L2120-L2122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2120-L2122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2120-L2122) · [Before (L2120-L2122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2120-L2122)

```diff
-       e: () => lU,
-       i: () => PU,
-       j: () => RU,
+       d: () => aC,
+       h: () => OC,
+       k: () => HC,
```

#### 215. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2124` → after: `L2124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2124) · [Before (L2124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2124)

```diff
-       o: () => CU
+       m: () => fC
```

#### 216. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2126-L2137` → after: `L2126-L2137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2126-L2137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2126-L2137) · [Before (L2126-L2137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2126-L2137)

```diff
-     var EU = aU(10437),
-       cU = aU(1715),
-       XU = aU(2437),
-       dU = aU(1572),
-       HU = aU(45089),
-       sU = aU(10426),
-       hU = aU(42946),
-       DU = aU(10439),
-       vU = aU(851);
- 
-     function AU(UU) {
-       return (0, EU.j)(new URL(UU).hostname) ? "no_cookies" === vU.b.seat_no_cookies_v1 ? {
+     var IC = zC(10497),
+       wC = zC(1701),
+       cC = zC(2418),
+       gC = zC(1555),
+       yC = zC(44838),
+       kC = zC(10489),
+       GC = zC(42680),
+       vC = zC(10505),
+       pC = zC(895);
+ 
+     function nC(CC) {
+       return (0, IC.q)(new URL(CC).hostname) ? "no_cookies" === pC.d.seat_no_cookies_v1 ? {
```

#### 217. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2171` → after: `L2171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2171) · [Before (L2171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2171)

```diff
-       return `${EU?"https":"http"}://${cU}${XU}/matchmake/${pU}/${encodeURIComponent(aU)}${dU?`?${dU}`:""}`
+       return `${IC?"https":"http"}://${wC}${cC}/matchmake/${FC}/${encodeURIComponent(zC)}${gC?`?${gC}`:""}`
```

#### 218. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2176-L2177` → after: `L2176-L2177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2176-L2177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2176-L2177) · [Before (L2176-L2177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2176-L2177)

```diff
-       const EU = null !== (aU = pU.protocol) && void 0 !== aU ? aU : "ws";
-       if ("ws" !== EU) throw new Error(`seat reservation asks for the ${EU} transport`);
+       const IC = null !== (zC = FC.protocol) && void 0 !== zC ? zC : "ws";
+       if ("ws" !== IC) throw new Error(`seat reservation asks for the ${IC} transport`);
```

#### 219. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2185` → after: `L2185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2185) · [Before (L2185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2185)

```diff
-       return `${cU?"wss":"ws"}://${pU.room.publicAddress||`${XU}${dU}`}/${pU.room.processId}/${pU.room.roomId}?${sU.toString()}`
+       return `${wC?"wss":"ws"}://${FC.room.publicAddress||`${cC}${gC}`}/${FC.room.processId}/${FC.room.roomId}?${kC.toString()}`
```

#### 220. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2190-L2191` → after: `L2190-L2191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2190-L2191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2190-L2191) · [Before (L2190-L2191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2190-L2191)

```diff
-       const hU = null !== (EU = cU.sleep) && void 0 !== EU ? EU : XU.b,
-         DU = new dU.d(cU.signal),
+       const GC = null !== (IC = wC.sleep) && void 0 !== IC ? IC : cC.e,
+         vC = new gC.b(wC.signal),
```

#### 221. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2193` → after: `L2193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2193) · [Before (L2193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2193)

```diff
-           (0, dU.i)(DU.controller, new sU.D("seat"))
+           (0, gC.f)(vC.controller, new kC.B("seat"))
```

#### 222. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2199` → after: `L2199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2199) · [Before (L2199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2199)

```diff
-         const EU = await (0, HU.g)((() => TU(UU, pU, aU, {
+         const IC = await (0, yC.f)((() => SC(CC, FC, zC, {
```

#### 223. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2224` → after: `L2224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2224) · [Before (L2224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2224)

```diff
-         if (AU > 0) await sU(null !== (rU = KU[AU - 1]) && void 0 !== rU ? rU : 1500, HU);
+         if (nC > 0) await kC(null !== (UC = iC[nC - 1]) && void 0 !== UC ? UC : 1500, yC);
```

#### 224. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2226` → after: `L2226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2226) · [Before (L2226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2226)

```diff
-         (0, dU.w)(HU), (0, cU.kb)("wasm_seat_asked", performance.now(), VU);
+         (0, gC.m)(yC), (0, wC.jb)("wasm_seat_asked", performance.now(), tC);
```

#### 225. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2230` → after: `L2230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2230) · [Before (L2230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2230)

```diff
-           (0, dU.w)(HU), CU = fU(TU);
+           (0, gC.m)(yC), fC = PC(SC);
```

#### 226. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2241-L2242` → after: `L2241-L2242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2241-L2242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2241-L2242) · [Before (L2241-L2242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2241-L2242)

```diff
-           if (pU.ok && null !== aU && ZU(aU)) return (0, cU.kb)("wasm_seat_answered", performance.now(), VU), aU;
-           CU = new DU.w(`seat request answered HTTP ${pU.status}${null===aU?" without JSON":" without a seat"}`, !1, void 0, pU.status)
+           if (FC.ok && null !== zC && xC(zC)) return (0, wC.jb)("wasm_seat_answered", performance.now(), tC), zC;
+           fC = new vC.r(`seat request answered HTTP ${FC.status}${null===zC?" without JSON":" without a seat"}`, !1, void 0, FC.status)
```

#### 227. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2245` → after: `L2245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2245) · [Before (L2245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2245)

```diff
-       throw null !== (XU = CU) && void 0 !== XU ? XU : new DU.w("seat request made no attempt", !1)
+       throw null !== (cC = fC) && void 0 !== cC ? cC : new vC.r("seat request made no attempt", !1)
```

#### 228. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2249` → after: `L2249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2249) · [Before (L2249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2249)

```diff
-       return new DU.w(UU instanceof Error ? UU.message : String(UU), !0, UU)
+       return new vC.r(CC instanceof Error ? CC.message : String(CC), !0, CC)
```

#### 229. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2255` → after: `L2255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2255) · [Before (L2255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2255)

```diff
-       } = EU, sU = null !== (cU = EU.fetch) && void 0 !== cU ? cU : fetch, hU = await sU(UU, {
+       } = IC, kC = null !== (wC = IC.fetch) && void 0 !== wC ? wC : fetch, GC = await kC(CC, {
```

#### 230. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2273` → after: `L2273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2273) · [Before (L2273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2273)

```diff
-       return (0, dU.w)(HU), {
+       return (0, gC.m)(yC), {
```

#### 231. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2282` → after: `L2282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2282) · [Before (L2282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2282)

```diff
-       return new DU.q(UU, "number" === typeof(null === pU || void 0 === pU ? void 0 : pU.code) ? pU.code : 0, (0, hU.k)(UU).text)
+       return new vC.k(CC, "number" === typeof(null === FC || void 0 === FC ? void 0 : FC.code) ? FC.code : 0, (0, GC.j)(CC).text)
```

#### 232. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2298` → after: `L2298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2298) · [Before (L2298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2298)

```diff
-       }), !0 === cU.sharesQuestionConnection && (0, EU.j)(VU(UU).host) ? "omit" : "include", cU);
+       }), !0 === wC.sharesQuestionConnection && (0, IC.q)(tC(CC).host) ? "omit" : "include", wC);
```

#### 233. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2302` → after: `L2302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2302) · [Before (L2302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2302)

```diff
-         throw new lU(`the seat's reconnect was refused: ${null!==HU&&void 0!==HU?HU:`HTTP ${XU.status}`}`, null !== UU && void 0 !== UU ? UU : XU.status, null !== UU)
+         throw new aC(`the seat's reconnect was refused: ${null!==yC&&void 0!==yC?yC:`HTTP ${cC.status}`}`, null !== CC && void 0 !== CC ? CC : cC.status, null !== CC)
```

#### 234. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2322` → after: `L2322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2322) · [Before (L2322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2322)

```diff
-           answer: "object" === typeof pU && null !== pU ? pU : null,
+           answer: "object" === typeof FC && null !== FC ? FC : null,
```

#### 235. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2340` → after: `L2340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2340) · [Before (L2340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2340)

```diff
-   8919: (UU, pU, aU) => {
+   8961: (CC, FC, zC) => {
```

#### 236. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2342` → after: `L2342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2342) · [Before (L2342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2342)

```diff
-       d: () => dU,
+       e: () => gC,
```

#### 237. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2345-L2346` → after: `L2345-L2346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2345-L2346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2345-L2346) · [Before (L2345-L2346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2345-L2346)

```diff
-     var EU = aU(3255),
-       cU = aU(8923);
+     var IC = zC(3244),
+       wC = zC(8963);
```

#### 238. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2351` → after: `L2351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2351) · [Before (L2351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2351)

```diff
-         pack: UU.metaData.id === EU.e ? null : UU
+         pack: CC.metaData.id === IC.d ? null : CC
```

#### 239. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2356` → after: `L2356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2356) · [Before (L2356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2356)

```diff
-       return !(null === XU || !(0, cU.g)(XU.pack, UU)) && (XU = null, !0)
+       return !(null === cC || !(0, wC.e)(cC.pack, CC)) && (cC = null, !0)
```

#### 240. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2359` → after: `L2359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2359) · [Before (L2359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2359)

```diff
-   42582: (UU, pU, aU) => {
+   42348: (CC, FC, zC) => {
```

#### 241. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2361` → after: `L2361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2361) · [Before (L2361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2361)

```diff
-       d: () => EU
+       b: () => IC
```

#### 242. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2370` → after: `L2370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2370) · [Before (L2370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2370)

```diff
-   45303: (UU, pU, aU) => {
+   45059: (CC, FC, zC) => {
```

#### 243. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2373` → after: `L2373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2373) · [Before (L2373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2373)

```diff
-       f: () => EU
+       e: () => IC
```

#### 244. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2378` → after: `L2378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2378) · [Before (L2378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2378)

```diff
-   45073: (UU, pU, aU) => {
+   44822: (CC, FC, zC) => {
```

#### 245. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2389-L2407` → after: `L2389-L2407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2389-L2407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2389-L2407) · [Before (L2389-L2407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2389-L2407)

```diff
-     var EU = aU(951),
-       cU = aU(1584),
-       XU = aU(434),
-       dU = aU(45082),
-       HU = aU(2760),
-       sU = aU(31),
-       hU = aU(7781),
-       DU = aU(8134),
-       vU = aU(1832),
-       AU = aU(2439),
-       nU = aU(1846),
-       MU = aU(11066),
-       KU = aU(1715),
-       VU = aU(14056),
-       bU = aU(945),
-       CU = aU(1718),
- ... (3 more removed lines; see GitHub link above)
+     var IC = zC(990),
+       wC = zC(1574),
+       cC = zC(453),
+       gC = zC(44825),
+       yC = zC(2744),
+       kC = zC(37),
+       GC = zC(7812),
+       vC = zC(8155),
+       pC = zC(1812),
+       nC = zC(2425),
+       MC = zC(1817),
+       NC = zC(11172),
+       iC = zC(1701),
+       tC = zC(14070),
+       JC = zC(984),
+       fC = zC(1707),
+ ... (3 more added lines; see GitHub link above)
```

#### 246. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2426` → after: `L2426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2426) · [Before (L2426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2426)

```diff
-       return null !== (pU = bU.h.find((UU => UU === aU))) && void 0 !== pU ? pU : "other"
+       return null !== (FC = JC.g.find((CC => CC === zC))) && void 0 !== FC ? FC : "other"
```

#### 247. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2444` → after: `L2444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2444) · [Before (L2444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2444)

```diff
-         loadMs: Math.round(Math.max(0, (null !== (pU = qU) && void 0 !== pU ? pU : aU) - aU)),
+         loadMs: Math.round(Math.max(0, (null !== (FC = VC) && void 0 !== FC ? FC : zC) - zC)),
```

#### 248. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2458` → after: `L2458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2458) · [Before (L2458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2458)

```diff
-       null !== qU && null !== PU && (0, KU.kb)("wasm_loaded", qU, `${PU}:${(0,rU.h)()}`)
+       null !== VC && null !== OC && (0, iC.jb)("wasm_loaded", VC, `${OC}:${(0,UC.h)()}`)
```

#### 249. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2462` → after: `L2462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2462) · [Before (L2462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2462)

```diff
-       SU(), UU || IU || null !== PU && "ok" !== PU || (IU = !0, (0, KU.kb)("wasm_boot_wait", performance.now(), `${FU}:${pU()}:${(0,rU.h)()}`)), zU++;
+       TC(), CC || bC || null !== OC && "ok" !== OC || (bC = !0, (0, iC.jb)("wasm_boot_wait", performance.now(), `${RC}:${FC()}:${(0,UC.h)()}`)), EC++;
```

#### 250. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2471` → after: `L2471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2471) · [Before (L2471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2471)

```diff
-       if (TU.b.markGameEngineConstructed(), RU) return;
+       if (SC.c.markGameEngineConstructed(), HC) return;
```

#### 251. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2473-L2474` → after: `L2473-L2474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2473-L2474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2473-L2474) · [Before (L2473-L2474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2473-L2474)

```diff
-       const EU = Math.max(UU, null !== (pU = WU) && void 0 !== pU ? pU : UU);
-       (0, fU.g)("ready", Math.max(0, (null !== (aU = qU) && void 0 !== aU ? aU : EU) - EU) / 1e3)
+       const IC = Math.max(CC, null !== (FC = WC) && void 0 !== FC ? FC : CC);
+       (0, PC.g)("ready", Math.max(0, (null !== (zC = VC) && void 0 !== zC ? zC : IC) - IC) / 1e3)
```

#### 252. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2478` → after: `L2478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2478) · [Before (L2478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2478)

```diff
-         TU.b.markAdmissionAwaited()
+         SC.c.markAdmissionAwaited()
```

#### 253. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2481` → after: `L2481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2481) · [Before (L2481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2481)

```diff
-         TU.b.markJoinAdEnded()
+         SC.c.markJoinAdEnded()
```

#### 254. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2484` → after: `L2484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2484) · [Before (L2484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2484)

```diff
-         TU.b.markAdmitted()
+         SC.c.markAdmitted()
```

#### 255. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2487-L2506` → after: `L2487-L2506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2487-L2506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2487-L2506) · [Before (L2487-L2506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2487-L2506)

```diff
-     var QU = aU(45085),
-       tU = aU(43288),
-       JU = aU(43231),
-       yU = aU(2056),
-       kU = aU(45089),
-       oU = aU(14022),
-       gU = aU(10426),
-       mU = aU(43811),
-       wU = aU(45091),
-       OU = aU(42946),
-       Up = aU(42927),
-       pp = aU(8044),
-       ap = aU(10439),
-       Ep = aU(42938),
-       cp = aU(45099),
-       Xp = aU(1637),
- ... (4 more removed lines; see GitHub link above)
+     var LC = zC(44834),
+       lC = zC(43029),
+       eC = zC(42964),
+       sC = zC(2052),
+       jC = zC(44838),
+       KC = zC(14036),
+       YC = zC(10489),
+       rC = zC(43602),
+       AC = zC(44846),
+       oC = zC(42680),
+       CF = zC(42653),
+       FF = zC(8043),
+       zF = zC(10505),
+       IF = zC(42671),
+       wF = zC(44848),
+       cF = zC(1626),
+ ... (4 more added lines; see GitHub link above)
```

#### 256. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2508-L2510` → after: `L2508-L2510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2508-L2510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2508-L2510) · [Before (L2508-L2510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2508-L2510)

```diff
-       Dh: () => (0, Xp.e)(),
-       inbuiltOverwritten: () => Hp.g,
-       inbuiltHidden: () => Hp.c,
+       gG: () => (0, cF.g)(),
+       inbuiltOverwritten: () => yF.h,
+       inbuiltHidden: () => yF.f,
```

#### 257. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2514-L2516` → after: `L2514-L2516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2514-L2516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2514-L2516) · [Before (L2514-L2516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2514-L2516)

```diff
-       confirmMesh: () => (0, sp.f)(),
-       decodeReplaced: () => (0, sp.e)(),
-       confirmMeshHitStack: () => (0, sp.j)()
+       confirmMesh: () => (0, kF.g)(),
+       decodeReplaced: () => (0, kF.c)(),
+       confirmMeshHitStack: () => (0, kF.i)()
```

#### 258. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2518-L2519` → after: `L2518-L2519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2518-L2519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2518-L2519) · [Before (L2518-L2519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2518-L2519)

```diff
-     var vp = aU(42954),
-       Ap = aU(45108);
+     var pF = zC(42689),
+       nF = zC(44860);
```

#### 259. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2535-L2541` → after: `L2535-L2541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2535-L2541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2535-L2541) · [Before (L2535-L2541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2535-L2541)

```diff
-     var Mp = aU(28),
-       Kp = aU(2766),
-       Vp = aU(2728),
-       bp = aU(2826),
-       Cp = aU(1609),
-       rp = aU(1628),
-       Tp = aU(42682);
+     var NF = zC(29),
+       iF = zC(2753),
+       tF = zC(2722),
+       JF = zC(2814),
+       fF = zC(1598),
+       UF = zC(1623),
+       SF = zC(42447);
```

#### 260. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2544` → after: `L2544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2544) · [Before (L2544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2544)

```diff
-       return rp.f.get().getCurrentLanguageCode()
+       return UF.e.get().getCurrentLanguageCode()
```

#### 261. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2550` → after: `L2550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2550) · [Before (L2550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2550)

```diff
-           translate: (UU, pU) => (0, Cp.E)(fp(), UU, pU),
+           translate: (CC, FC) => (0, fF.v)(PF(), CC, FC),
```

#### 262. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2552-L2553` → after: `L2552-L2553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2552-L2553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2552-L2553) · [Before (L2552-L2553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2552-L2553)

```diff
-             const pU = (0, Vp.u)(UU, Mp.e.get("isTouchScreen"));
-             return null !== pU ? (0, Cp.G)(fp(), pU.translationKey, pU.params) : (0, Vp.q)((0, Vp.t)(UU))
+             const FC = (0, tF.t)(CC, NF.b.get("isTouchScreen"));
+             return null !== FC ? (0, fF.x)(PF(), FC.translationKey, FC.params) : (0, tF.n)((0, tF.p)(CC))
```

#### 263. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2555-L2557` → after: `L2555-L2557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2555-L2557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2555-L2557) · [Before (L2555-L2557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2555-L2557)

```diff
-           socialBadge: bp.f,
-           hiddenNames: Kp.c.shown,
-           loadsFontRest: (0, Tp.d)(fp())
+           socialBadge: JF.g,
+           hiddenNames: iF.d.shown,
+           loadsFontRest: (0, SF.c)(PF())
```

#### 264. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2563` → after: `L2563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2563) · [Before (L2563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2563)

```diff
-         (0, Cp.o)(UU).then((() => {
+         (0, fF.n)(CC).then((() => {
```

#### 265. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2567` → after: `L2567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2567) · [Before (L2567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2567)

```diff
-       let cU = (0, bp.i)();
+       let wC = (0, JF.k)();
```

#### 266. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2569` → after: `L2569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2569) · [Before (L2569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2569)

```diff
-       const XU = [(0, rp.h)((() => {
+       const cC = [(0, UF.i)((() => {
```

#### 267. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2571-L2572` → after: `L2571-L2572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2571-L2572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2571-L2572) · [Before (L2571-L2572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2571-L2572)

```diff
-       })), (0, sU.o)("customBindingsChanged", pU), (0, sU.o)("appManagerUpdated|isTouchScreen", pU), (0, bp.d)((() => {
-         const UU = (0, bp.i)();
+       })), (0, kC.o)("customBindingsChanged", FC), (0, kC.o)("appManagerUpdated|isTouchScreen", FC), (0, JF.b)((() => {
+         const CC = (0, JF.k)();
```

#### 268. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2574` → after: `L2574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2574) · [Before (L2574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2574)

```diff
-       })), Kp.c.subscribe(pU)];
+       })), iF.d.subscribe(FC)];
```

#### 269. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2580-L2583` → after: `L2580-L2583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2580-L2583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2580-L2583) · [Before (L2580-L2583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2580-L2583)

```diff
-     var qp = aU(1673),
-       lp = aU(1613),
-       Rp = aU(44814),
-       Fp = aU(43023);
+     var VF = zC(1654),
+       aF = zC(1606),
+       HF = zC(44606),
+       RF = zC(42768);
```

#### 270. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2644` → after: `L2644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2644) · [Before (L2644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2644)

```diff
-       return (null !== (pU = null === (aU = Pp[cU]) || void 0 === aU ? void 0 : aU[XU]) && void 0 !== pU ? pU : UU).replace(/\{\{(\w+)\}\}/g, ((UU, pU) => {
+       return (null !== (FC = null === (zC = OF[wC]) || void 0 === zC ? void 0 : zC[cC]) && void 0 !== FC ? FC : CC).replace(/\{\{(\w+)\}\}/g, ((CC, FC) => {
```

#### 271. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2646` → after: `L2646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2646) · [Before (L2646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2646)

```diff
-         return null !== (aU = EU[pU]) && void 0 !== aU ? aU : UU
+         return null !== (zC = IC[FC]) && void 0 !== zC ? zC : CC
```

#### 272. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2670` → after: `L2670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2670) · [Before (L2670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2670)

```diff
-       const aU = `failureScreen-${Yp}`,
+       const zC = `failureScreen-${DF}`,
```

#### 273. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2672` → after: `L2672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2672) · [Before (L2672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2672)

```diff
-       EU.className = "GenericPopup", EU.style.cssText = "position:relative;z-index:100", EU.setAttribute("role", "alertdialog"), EU.setAttribute("aria-modal", "true"), EU.setAttribute("aria-labelledby", `${aU}-title`), EU.setAttribute("aria-describedby", `${aU}-help`);
+       IC.className = "GenericPopup", IC.style.cssText = "position:relative;z-index:100", IC.setAttribute("role", "alertdialog"), IC.setAttribute("aria-modal", "true"), IC.setAttribute("aria-labelledby", `${zC}-title`), IC.setAttribute("aria-describedby", `${zC}-help`);
```

#### 274. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2678` → after: `L2678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2678) · [Before (L2678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2678)

```diff
-       HU.id = `${aU}-title`, HU.textContent = Zp(UU.title);
+       yC.id = `${zC}-title`, yC.textContent = xF(CC.title);
```

#### 275. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2680-L2681` → after: `L2680-L2681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2680-L2681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2680-L2681) · [Before (L2680-L2681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2680-L2681)

```diff
-       sU.id = `${aU}-help`;
-       const hU = void 0 === UU.note ? "" : `\n${Zp(UU.note)}`;
+       kC.id = `${zC}-help`;
+       const GC = void 0 === CC.note ? "" : `\n${xF(CC.note)}`;
```

#### 276. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2684` → after: `L2684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2684) · [Before (L2684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2684)

```diff
-         UU.href = Fp.e, UU.target = "_blank", UU.rel = "noreferrer", UU.setAttribute("data-pad-mouse-only", "true"), UU.style.cssText = "display:inline-flex;align-items:center;align-self:center;min-height:44px;padding:0;color:#82b3f5", UU.textContent = Zp("wasmScreens:reportOnDis … [truncated]
+         CC.href = RF.b, CC.target = "_blank", CC.rel = "noreferrer", CC.setAttribute("data-pad-mouse-only", "true"), CC.style.cssText = "display:inline-flex;align-items:center;align-self:center;min-height:44px;padding:0;color:#82b3f5", CC.textContent = xF("wasmScreens:reportOnDis … [truncated]
```

#### 277. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2689-L2690` → after: `L2689-L2690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2689-L2690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2689-L2690) · [Before (L2689-L2690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2689-L2690)

```diff
-       vU || (cU.style.cssText = zp.background, XU.style.cssText += `;${zp.panel}`, dU.style.cssText = zp.content, HU.style.cssText = zp.title, sU.style.cssText += `;${zp.help}`, DU.style.cssText = zp.buttons);
-       const AU = (0, qp.r)({
+       pC || (wC.style.cssText = EF.background, cC.style.cssText += `;${EF.panel}`, gC.style.cssText = EF.content, yC.style.cssText = EF.title, kC.style.cssText += `;${EF.help}`, vC.style.cssText = EF.buttons);
+       const nC = (0, VF.f)({
```

#### 278. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2699` → after: `L2699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2699) · [Before (L2699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2699)

```diff
-           sU.style.setProperty("-webkit-mask-image", UU ? Bp : ""), sU.style.setProperty("mask-image", UU ? Bp : "")
+           kC.style.setProperty("-webkit-mask-image", CC ? QF : ""), kC.style.setProperty("mask-image", CC ? QF : "")
```

#### 279. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2716-L2717` → after: `L2716-L2717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2716-L2717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2716-L2717) · [Before (L2716-L2717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2716-L2717)

```diff
-           const aU = Np("button", `Box BoxLevel3 Box-small BoxInteractive NewButton ${pU?"GoldButton PromptGenericPopupBodyPrimaryButton":"RedButton"} PromptGenericPopupBodyButton`, DU);
-           aU.type = "button", aU.setAttribute(pU ? "data-pad-default-focus" : "data-pad-destructive", "true"), vU || (aU.style.cssText = `${zp.button};${pU?zp.confirm:zp.cancel}`), Np("div", "ButtonClip", aU), Np("div", "ButtonBody", aU).textContent = Zp(UU), aU.addEventListener( … [truncated]
+           const zC = uF("button", `Box BoxLevel3 Box-small BoxInteractive NewButton ${FC?"GoldButton PromptGenericPopupBodyPrimaryButton":"RedButton"} PromptGenericPopupBodyButton`, vC);
+           zC.type = "button", zC.setAttribute(FC ? "data-pad-default-focus" : "data-pad-destructive", "true"), pC || (zC.style.cssText = `${EF.button};${FC?EF.confirm:EF.cancel}`), uF("div", "ButtonClip", zC), uF("div", "ButtonBody", zC).textContent = xF(CC), zC.addEventListener( … [truncated]
```

#### 280. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2724-L2731` → after: `L2724-L2731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2724-L2731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2724-L2731) · [Before (L2724-L2731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2724-L2731)

```diff
-     var Gp = aU(14017),
-       Sp = aU(463),
-       ip = aU(144),
-       jp = aU(2794),
-       ep = aU(467),
-       Qp = aU(4231),
-       tp = aU(45064),
-       Jp = aU(4233);
+     var dF = zC(14034),
+       hF = zC(474),
+       TF = zC(162),
+       BF = zC(2785),
+       XF = zC(481),
+       mF = zC(4226),
+       LF = zC(44816),
+       lF = zC(4229);
```

#### 281. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2735` → after: `L2735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2735) · [Before (L2735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2735)

```diff
-       const pU = new Uint32Array((0, Qp.p)().buffer, UU, 17),
+       const FC = new Uint32Array((0, mF.j)().buffer, CC, 17),
```

#### 282. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2759` → after: `L2759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2759) · [Before (L2759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2759)

```diff
-       const UU = () => (0, Qp.t)();
+       const CC = () => (0, mF.v)();
```

#### 283. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2761-L2763` → after: `L2761-L2763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2761-L2763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2761-L2763) · [Before (L2761-L2763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2761-L2763)

```diff
-         memoryBytes: () => (0, Qp.p)().buffer.byteLength,
-         reserveUpFront: pU => UU().gA(pU),
-         reserveAhead: pU => UU().oA(pU),
+         memoryBytes: () => (0, mF.j)().buffer.byteLength,
+         reserveUpFront: FC => CC().wM(FC),
+         reserveAhead: FC => CC().zM(FC),
```

#### 284. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2765` → after: `L2765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2765) · [Before (L2765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2765)

```diff
-           UU().mA(pU)
+           CC().cM(FC)
```

#### 285. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2767-L2805` → after: `L2767-L2805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2767-L2805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2767-L2805) · [Before (L2767-L2805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2767-L2805)

```diff
-         lowWater: () => yp[UU().kA()] ?? "none",
-         stats: () => kp(UU().wA()),
-         takeBallast: () => UU().OA(),
-         takePressure: () => UU().Un()
-       }
-     }
-     var gp = aU(8427),
-       mp = aU(6837);
-     var wp = aU(45014),
-       Op = aU(1722),
-       Ua = aU(2597),
-       pa = aU(6584),
-       aa = aU(2791),
-       Ea = aU(43280),
-       ca = aU(43236),
-       Xa = aU(43242),
- ... (23 more removed lines; see GitHub link above)
+         lowWater: () => eF[CC().rn()] ?? "none",
+         stats: () => sF(CC().gM()),
+         takeBallast: () => CC().yM(),
+         takePressure: () => CC().kM()
+       }
+     }
+     var KF = zC(8458),
+       YF = zC(6831);
+     var rF = zC(44769),
+       AF = zC(1712),
+       oF = zC(2593),
+       Cz = zC(6577),
+       Fz = zC(2778),
+       zz = zC(43016),
+       Iz = zC(42968),
+       wz = zC(42974),
+ ... (23 more added lines; see GitHub link above)
```

#### 286. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2810` → after: `L2810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2810) · [Before (L2810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2810)

```diff
-       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, Ta.k)((0, ba.i)()),
+       let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, Uz.n)((0, tz.i)()),
```

#### 287. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2812` → after: `L2812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2812) · [Before (L2812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2812)

```diff
-       return !("hidden" !== pU || void 0 === UU || !(0, Fa.n)(UU)) && (0, Ia.e)(Za, aU, xa)
+       return !("hidden" !== FC || void 0 === CC || !(0, Hz.p)(CC)) && (0, Oz.f)(bz, zC, xz)
```

#### 288. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2814` → after: `L2814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2814) · [Before (L2814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2814)

```diff
-     var Ba = aU(45125);
+     var Ez = zC(44873);
```

#### 289. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2832-L2833` → after: `L2832-L2833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2832-L2833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2832-L2833) · [Before (L2832-L2833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2832-L2833)

```diff
-     var Ya = aU(7683),
-       Na = aU(43);
+     var Dz = zC(7732),
+       uz = zC(53);
```

#### 290. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2846-L2849` → after: `L2846-L2849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2846-L2849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2846-L2849) · [Before (L2846-L2849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2846-L2849)

```diff
-     var Ga = aU(45127),
-       Sa = aU(45037),
-       ia = aU(43218),
-       ja = aU(45046);
+     var dz = zC(44880),
+       hz = zC(44792),
+       Tz = zC(42947),
+       Bz = zC(44800);
```

#### 291. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2855` → after: `L2855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2855) · [Before (L2855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2855)

```diff
-       if (!(0, ia.e)(ja.c)) return "gate";
+       if (!(0, Tz.c)(Bz.b)) return "gate";
```

#### 292. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2871` → after: `L2871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2871) · [Before (L2871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2871)

```diff
-           } = (0, Sa.d)(), dU = ya(pU, cU, XU);
+           } = (0, hz.c)(), gC = ez(FC, wC, cC);
```

#### 293. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2877` → after: `L2877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2877) · [Before (L2877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2877)

```diff
-               result: null !== dU && void 0 !== dU ? dU : "filling"
+               result: null !== gC && void 0 !== gC ? gC : "filling"
```

#### 294. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2879` → after: `L2879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2879) · [Before (L2879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2879)

```diff
-             console.info(`${ea} wasm cache fill: downloading ${cU} module(s) for the HTTP cache, ${EU/1e3} s after playable`);
+             console.info(`${Xz} wasm cache fill: downloading ${wC} module(s) for the HTTP cache, ${IC/1e3} s after playable`);
```

#### 295. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2881` → after: `L2881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2881) · [Before (L2881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2881)

```diff
-             return void(0, Sa.h)().then((pU => {
+             return void(0, hz.f)().then((FC => {
```

#### 296. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2886` → after: `L2886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2886) · [Before (L2886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2886)

```diff
-               const cU = (0, Sa.d)().due,
+               const wC = (0, hz.c)().due,
```

#### 297. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2896` → after: `L2896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2896) · [Before (L2896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2896)

```diff
-               }), console.info(`${ea} wasm cache fill ${dU}: ${aU} downloaded, ${EU} failed, ${cU} still due, ${XU} ms`)
+               }), console.info(`${Xz} wasm cache fill ${gC}: ${zC} downloaded, ${IC} failed, ${wC} still due, ${cC} ms`)
```

#### 298. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2900` → after: `L2900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2900) · [Before (L2900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2900)

```diff
-             sU = `${ea} wasm cache fill skipped: ${dU}, ${EU/1e3} s after playable, ${`${cU} module(s) due, ${XU} filled before`}${void 0===HU?"":"; checking again later"}`;
+             kC = `${Xz} wasm cache fill skipped: ${gC}, ${IC/1e3} s after playable, ${`${wC} module(s) due, ${cC} filled before`}${void 0===yC?"":"; checking again later"}`;
```

#### 299. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2906-L2907` → after: `L2906-L2907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2906-L2907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2906-L2907) · [Before (L2906-L2907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2906-L2907)

```diff
-     var ga = aU(42833),
-       ma = aU(1182);
+     var Kz = zC(42582),
+       Yz = zC(1229);
```

#### 300. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2913-L2914` → after: `L2913-L2914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2913-L2914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2913-L2914) · [Before (L2913-L2914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2913-L2914)

```diff
-     var Oa = aU(8660),
-       UE = aU(45129);
+     var Az = zC(8695),
+       oz = zC(44889);
```

#### 301. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2918` → after: `L2918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2918) · [Before (L2918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2918)

```diff
-         (0, Oa.Q)().leaveGame(UU)
+         (0, Az.J)().leaveGame(CC)
```

#### 302. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2920` → after: `L2920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2920) · [Before (L2920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2920)

```diff
-         (0, nU.s)({
+         (0, MC.u)({
```

#### 303. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2930` → after: `L2930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2930) · [Before (L2930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2930)

```diff
-         (0, qa.G)()
+         (0, Wz.O)()
```

#### 304. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2933` → after: `L2933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2933) · [Before (L2933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2933)

```diff
-         return (0, qa.Q)()
+         return (0, Wz.eb)()
```

#### 305. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2938` → after: `L2938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2938) · [Before (L2938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2938)

```diff
-           value: String((0, qa.z)())
+           value: String((0, Wz.G)())
```

#### 306. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2945` → after: `L2945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2945) · [Before (L2945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2945)

```diff
-         (0, UE.j)(UU)
+         (0, oz.l)(CC)
```

#### 307. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2967` → after: `L2967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2967) · [Before (L2967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2967)

```diff
-         return (0, Oa.w)(UU)
+         return (0, Az.q)(CC)
```

#### 308. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2970` → after: `L2970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2970) · [Before (L2970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2970)

```diff
-         return (0, Oa.u)(UU)
+         return (0, Az.o)(CC)
```

#### 309. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2973` → after: `L2973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2973) · [Before (L2973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2973)

```diff
-         return (0, Oa.C)(UU)
+         return (0, Az.w)(CC)
```

#### 310. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2979-L2981` → after: `L2979-L2981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2979-L2981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L2979-L2981) · [Before (L2979-L2981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L2979-L2981)

```diff
-     var XE = aU(43036),
-       dE = aU(1849),
-       HE = aU(45136);
+     var wI = zC(42776),
+       cI = zC(1821),
+       gI = zC(44896);
```

#### 311. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3029` → after: `L3029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3029) · [Before (L3029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3029)

```diff
-       return DE((await aU.e(9).then((() => aU(40599)))).averageColors)
+       return GI((await zC.e(9).then((() => zC(40297)))).averageColors)
```

#### 312. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3035-L3045` → after: `L3035-L3045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3035-L3045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3035-L3045) · [Before (L3035-L3045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3035-L3045)

```diff
-     var ME = aU(8668),
-       KE = aU(8673),
-       VE = aU(42873),
-       bE = aU(7052),
-       CE = aU(43027),
-       rE = aU(42817),
-       TE = aU(447),
-       fE = aU(10765),
-       WE = aU(438),
-       qE = aU(153),
-       lE = aU(42730);
+     var MI = zC(8707),
+       NI = zC(8710),
+       iI = zC(42602),
+       tI = zC(7051),
+       JI = zC(42772),
+       fI = zC(42563),
+       UI = zC(462),
+       SI = zC(10843),
+       PI = zC(460),
+       WI = zC(169),
+       VI = zC(42489);
```

#### 313. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3049-L3052` → after: `L3049-L3052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3049-L3052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3049-L3052) · [Before (L3049-L3052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3049-L3052)

```diff
-       mobTypes: TE.n,
-       vehicleTypes: fE.c,
-       mobAiStates: TE.j,
-       playerPoses: WE.i
+       mobTypes: UI.j,
+       vehicleTypes: SI.b,
+       mobAiStates: UI.g,
+       playerPoses: PI.n
```

#### 314. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3057` → after: `L3057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3057) · [Before (L3057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3057)

```diff
-         ("error" === UU[pU] ? console.error : console.warn)(`Animation for the texture pack: ${UU[pU+1]}: ${UU[pU+2]}`)
+         ("error" === CC[FC] ? console.error : console.warn)(`Animation for the texture pack: ${CC[FC+1]}: ${CC[FC+2]}`)
```

#### 315. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3060-L3063` → after: `L3060-L3063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3060-L3063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3060-L3063) · [Before (L3060-L3063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3060-L3063)

```diff
-     var ZE = aU(42720),
-       xE = aU(43017),
-       zE = aU(42739),
-       BE = aU(42771);
+     var bI = zC(42475),
+       xI = zC(42754),
+       ZI = zC(42491),
+       EI = zC(42513);
```

#### 316. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3076` → after: `L3076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3076) · [Before (L3076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3076)

```diff
-         lossCause: void 0 === pU ? "none" : (0, Fa.k)(!1, pU.message, "destroyed" === pU.reason),
+         lossCause: void 0 === FC ? "none" : (0, Hz.o)(!1, FC.message, "destroyed" === FC.reason),
```

#### 317. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3085-L3087` → after: `L3085-L3087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3085-L3087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3085-L3087) · [Before (L3085-L3087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3085-L3087)

```diff
-     var NE = aU(6806),
-       LE = aU(42514),
-       GE = aU(42973);
+     var uI = zC(6803),
+       qI = zC(42280),
+       dI = zC(42703);
```

#### 318. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3097` → after: `L3097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3097) · [Before (L3097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3097)

```diff
-       return "not_ios" !== EU && pU < 1 / ("rust_webgpu" === aU ? iE : jE)
+       return "not_ios" !== IC && FC < 1 / ("rust_webgpu" === zC ? TI : BI)
```

#### 319. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3114` → after: `L3114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3114) · [Before (L3114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3114)

```diff
-       return null !== (pU = SE[tE(UU) - 1]) && void 0 !== pU ? pU : 0
+       return null !== (FC = hI[LI(CC) - 1]) && void 0 !== FC ? FC : 0
```

#### 320. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3118` → after: `L3118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3118) · [Before (L3118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3118)

```diff
-       return Math.round(UU / LE.e)
+       return Math.round(CC / qI.d)
```

#### 321. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3120` → after: `L3120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3120) · [Before (L3120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3120)

```diff
-     var oE = aU(42774);
+     var jI = zC(42520);
```

#### 322. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3144` → after: `L3144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3144) · [Before (L3144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3144)

```diff
-       return null !== OE && gE.has(OE) ? wE : null
+       return null !== AI && KI.has(AI) ? rI : null
```

#### 323. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3149` → after: `L3149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3149) · [Before (L3149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3149)

```diff
-       mE && Uc && Xc() && (null === (UU = (0, oE.e)(mE)) || void 0 === UU || UU.ensure("classic").catch((() => {})))
+       YI && oI && ww() && (null === (CC = (0, jI.g)(YI)) || void 0 === CC || CC.ensure("classic").catch((() => {})))
```

#### 324. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3155` → after: `L3155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3155) · [Before (L3155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3155)

```diff
-       if (void 0 === (null === UU || void 0 === UU ? void 0 : UU.uL) || (0, lE.i)(UU)) return;
+       if (void 0 === (null === CC || void 0 === CC ? void 0 : CC.Rm) || (0, VI.h)(CC)) return;
```

#### 325. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3159` → after: `L3159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3159) · [Before (L3159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3159)

```diff
-       } = null !== pU && void 0 !== pU ? pU : {
+       } = null !== FC && void 0 !== FC ? FC : {
```

#### 326. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3164` → after: `L3164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3164) · [Before (L3164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3164)

```diff
-         UU.uL(null !== pU, aU, EU)
+         CC.Rm(null !== FC, zC, IC)
```

#### 327. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3170-L3178` → after: `L3170-L3178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3170-L3178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3170-L3178) · [Before (L3170-L3178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3170-L3178)

```diff
-     var sc = aU(42865),
-       hc = aU(45138),
-       Dc = aU(1322),
-       vc = aU(11416),
-       Ac = aU(908),
-       nc = aU(45147),
-       Mc = aU(45155),
-       Kc = aU(4275),
-       Vc = aU(1705);
+     var kw = zC(42600),
+       Gw = zC(44901),
+       vw = zC(1350),
+       pw = zC(11527),
+       nw = zC(951),
+       Mw = zC(44909),
+       Nw = zC(44915),
+       iw = zC(4283),
+       tw = zC(1694);
```

#### 328. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3186` → after: `L3186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3186) · [Before (L3186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3186)

```diff
-         }, this.controller = new Kc.i(((pU, aU) => UU.reconnect(pU, aU)), {
+         }, this.controller = new iw.h(((FC, zC) => CC.reconnect(FC, zC)), {
```

#### 329. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3226` → after: `L3226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3226) · [Before (L3226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3226)

```diff
-         const pU = (0, Kc.H)(UU);
+         const FC = (0, iw.N)(CC);
```

#### 330. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3229` → after: `L3229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3229) · [Before (L3229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3229)

```diff
-         aU && !this.frozen ? (0, Vc.A)(bc, {
+         zC && !this.frozen ? (0, tw.v)(Jw, {
```

#### 331. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3231` → after: `L3231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3231) · [Before (L3231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3231)

```diff
-         }) : !aU && this.frozen && (0, Vc.w)(bc), this.frozen = aU, this.setListening("connected" !== UU), sU.n.Ov(Kc.A, aU ? "frozen" : UU)
+         }) : !zC && this.frozen && (0, tw.t)(Jw), this.frozen = zC, this.setListening("connected" !== CC), kC.k.sp(iw.H, zC ? "frozen" : CC)
```

#### 332. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3237-L3242` → after: `L3237-L3242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3237-L3242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3237-L3242) · [Before (L3237-L3242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3237-L3242)

```diff
-     var rc = aU(8477),
-       Tc = aU(5061);
-     const fc = Tc.s.KeysDisabled | Tc.s.LookFrozen | Tc.s.ClicksSuppressed,
-       Wc = Kc.m,
-       qc = 2 * Kc.m;
-     var lc = (0, Mc.c)("resumingConn");
+     var Uw = zC(8506),
+       Sw = zC(5071);
+     const Pw = Sw.z.KeysDisabled | Sw.z.LookFrozen | Sw.z.ClicksSuppressed,
+       Ww = iw.k,
+       Vw = 2 * iw.k;
+     var aw = (0, Nw.b)("resumingConn");
```

#### 333. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3259` → after: `L3259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3259) · [Before (L3259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3259)

```diff
-             UU.vI(pU), (0, rc.i)(fc, pU ? fc : 0, "reconnectFreeze")
+             CC.yE(FC), (0, Uw.g)(Pw, FC ? Pw : 0, "reconnectFreeze")
```

#### 334. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3270` → after: `L3270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3270) · [Before (L3270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3270)

```diff
-         return (0, nc.b)(this, lc)[lc]
+         return (0, Mw.e)(this, aw)[aw]
```

#### 335. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3285` → after: `L3285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3285) · [Before (L3285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3285)

```diff
-         0 !== UU && (UU === (0, nc.b)(this, lc)[lc] ? ((0, nc.b)(this, lc)[lc] = 0, this.land()) : this.isResuming() && (this.completedEarlyConn = UU))
+         0 !== CC && (CC === (0, Mw.e)(this, aw)[aw] ? ((0, Mw.e)(this, aw)[aw] = 0, this.land()) : this.isResuming() && (this.completedEarlyConn = CC))
```

#### 336. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3291` → after: `L3291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3291) · [Before (L3291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3291)

```diff
-         this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, nc.b)(this, lc)[lc] = 0, this.session.onConnectionLost(UU)
+         this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, Mw.e)(this, aw)[aw] = 0, this.session.onConnectionLost(CC)
```

#### 337. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3297` → after: `L3297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3297) · [Before (L3297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3297)

```diff
-         this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, nc.b)(this, lc)[lc] = 0, this.session.end()
+         this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, Mw.e)(this, aw)[aw] = 0, this.session.end()
```

#### 338. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3310` → after: `L3310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3310) · [Before (L3310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3310)

```diff
-             XU.attachedAt = this.now(), XU.joinDeadlineMs = UU ? qc : Wc
+             cC.attachedAt = this.now(), cC.joinDeadlineMs = CC ? Vw : Ww
```

#### 339. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3343` → after: `L3343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3343) · [Before (L3343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3343)

```diff
-         this.abortAttempt(new ap.v), aU || this.shell.releaseSeat(UU)
+         this.abortAttempt(new zF.o), zC || this.shell.releaseSeat(CC)
```

#### 340. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3350` → after: `L3350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3350) · [Before (L3350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3350)

```diff
-           (0, nc.b)(this, lc)[lc] = UU.conn, this.session.onResuming()
+           (0, Mw.e)(this, aw)[aw] = CC.conn, this.session.onResuming()
```

#### 341. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3363` → after: `L3363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3363) · [Before (L3363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3363)

```diff
-           this.ranMs += Math.min(cU, 2e3), this.missed ||= !EU || !this.wasVisible || cU > 5e3, this.lastCheckAt = pU, !EU || aU && this.wasVisible || (this.resumedAt = pU), this.wasVisible = EU, EU && null !== (UU = wa.serverSilenceExcused) && void 0 !== UU && UU.call(wa) ? this … [truncated]
+           this.ranMs += Math.min(wC, 2e3), this.missed ||= !IC || !this.wasVisible || wC > 5e3, this.lastCheckAt = FC, !IC || zC && this.wasVisible || (this.resumedAt = FC), this.wasVisible = IC, IC && null !== (CC = rz.serverSilenceExcused) && void 0 !== CC && CC.call(rz) ? this … [truncated]
```

#### 342. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3380` → after: `L3380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3380) · [Before (L3380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3380)

```diff
-     var Pc = aU(45160);
+     var Ow = zC(44919);
```

#### 343. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3386` → after: `L3386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3386) · [Before (L3386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3386)

```diff
-       return "boolean" === typeof EU ? EU : null === EU ? pU : void 0
+       return "boolean" === typeof IC ? IC : null === IC ? FC : void 0
```

#### 344. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3388-L3394` → after: `L3388-L3394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3388-L3394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3388-L3394) · [Before (L3388-L3394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3388-L3394)

```diff
-     var Zc = aU(42790),
-       xc = aU(42784),
-       zc = aU(3255),
-       Bc = aU(2708),
-       uc = aU(7508),
-       Yc = aU(42826),
-       Nc = aU(8919);
+     var xw = zC(42540),
+       Zw = zC(42531),
+       Ew = zC(3244),
+       Qw = zC(2707),
+       Dw = zC(7516),
+       uw = zC(42568),
+       qw = zC(8961);
```

#### 345. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3399` → after: `L3399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3399) · [Before (L3399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3399)

```diff
-       const cU = (0, uc.j)(pU.error),
+       const wC = (0, Dw.k)(FC.error),
```

#### 346. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3401` → after: `L3401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3401) · [Before (L3401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3401)

```diff
-       sU.n.Ov(uc.d, {
+       kC.k.sp(Dw.e, {
```

#### 347. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3413` → after: `L3413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3413) · [Before (L3413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3413)

```diff
-       if (null !== aU && "" !== aU) return `game:${aU}`;
+       if (null !== zC && "" !== zC) return `game:${zC}`;
```

#### 348. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3419` → after: `L3419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3419) · [Before (L3419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3419)

```diff
-       if (EU !== zc.u.CUSTOM) return `${EU}@${cU}`;
+       if (IC !== Ew.l.CUSTOM) return `${IC}@${wC}`;
```

#### 349. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3422-L3423` → after: `L3422-L3423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3422-L3423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3422-L3423) · [Before (L3422-L3423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3422-L3423)

```diff
-         for (const [UU, pU] of Object.entries(null !== dU && void 0 !== dU ? dU : {})) XU.push(`${UU}:${pU.length}`);
-       return `${EU}:${(0,Bc.r)(XU.join())}`
+         for (const [CC, FC] of Object.entries(null !== gC && void 0 !== gC ? gC : {})) cC.push(`${CC}:${FC.length}`);
+       return `${IC}:${(0,Qw.i)(cC.join())}`
```

#### 350. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3425-L3428` → after: `L3425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3425) · [Before (L3425-L3428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3425-L3428)

```diff
-     var Sc = aU(7757),
-       ic = aU(7070),
-       jc = aU(45168),
-       ec = aU(1265),
+     var Tw = zC(7783),
```

#### 351. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3430-L3433` → after: `L3427-L3433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3427-L3433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3427-L3433) · [Before (L3430-L3433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3430-L3433)

```diff
-       tc = aU(106),
-       Jc = aU(6790),
-       yc = aU(1002),
-       kc = aU(6715),
+       Xw = zC(44926),
+       mw = zC(1310),
+       Lw = zC(7080),
+       lw = zC(119),
+       ew = zC(6787),
+       sw = zC(1037),
+       jw = zC(6720),
```

#### 352. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3435-L3439` → after: `L3435-L3439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3435-L3439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3435-L3439) · [Before (L3435-L3439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3435-L3439)

```diff
-       gc = aU(6732),
-       mc = aU(43220),
-       wc = aU(7789),
-       Oc = aU(45175);
-     const UX = Object.values(ME.o).reduce(((UU, pU) => UU | pU), 0),
+       Yw = zC(6738),
+       rw = zC(42955),
+       Aw = zC(7818),
+       ow = zC(44935);
+     const Cc = Object.values(MI.u).reduce(((CC, FC) => CC | FC), 0),
```

#### 353. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3441-L3446` → after: `L3441-L3446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3441-L3446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3441-L3446) · [Before (L3441-L3446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3441-L3446)

```diff
-         [ME.r.LabLow]: UX,
-         [ME.r.Default]: UX,
-         [ME.r.High]: UX,
-         [ME.r.LowPack]: ME.e.LowPack,
-         [ME.r.Phone]: ME.e.Phone,
-         [ME.r.PhoneLowPack]: ME.e.PhoneLowPack
+         [MI.w.LabLow]: Cc,
+         [MI.w.Default]: Cc,
+         [MI.w.High]: Cc,
+         [MI.w.LowPack]: MI.j.LowPack,
+         [MI.w.Phone]: MI.j.Phone,
+         [MI.w.PhoneLowPack]: MI.j.PhoneLowPack
```

#### 354. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3450` → after: `L3450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3450) · [Before (L3450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3450)

```diff
-       return UU ? "low" === pU ? ME.r.PhoneLowPack : ME.r.Phone : "low" === pU ? ME.r.LowPack : "high" === pU || "ultra" === pU ? ME.r.High : ME.r.Default
+       return CC ? "low" === FC ? MI.w.PhoneLowPack : MI.w.Phone : "low" === FC ? MI.w.LowPack : "high" === FC || "ultra" === FC ? MI.w.High : MI.w.Default
```

#### 355. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3464` → after: `L3464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3464) · [Before (L3464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3464)

```diff
-       if (!(null !== aU && void 0 !== aU ? aU : pU && !EU)) return 0;
+       if (!(null !== zC && void 0 !== zC ? zC : FC && !IC)) return 0;
```

#### 356. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3469` → after: `L3469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3469) · [Before (L3469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3469)

```diff
-         hU = ME.r.LabLow, DU = UX
+         GC = MI.w.LabLow, vC = Cc
```

#### 357. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3471-L3472` → after: `L3471-L3472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3471-L3472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3471-L3472) · [Before (L3471-L3472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3471-L3472)

```diff
-       const vU = (dU ? ME.d : 0) | (sU ? ME.c : 0);
-       return (DU | hU << ME.f | vU) >>> 0
+       const pC = (gC ? MI.f : 0) | (kC ? MI.e : 0);
+       return (vC | GC << MI.n | pC) >>> 0
```

#### 358. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3475-L3478` → after: `L3475-L3478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3475-L3478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3475-L3478) · [Before (L3475-L3478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3475-L3478)

```diff
-       low: ME.r.LabLow,
-       default: ME.r.Default,
-       high: ME.r.High,
-       phone: ME.r.Phone
+       low: MI.w.LabLow,
+       default: MI.w.Default,
+       high: MI.w.High,
+       phone: MI.w.Phone
```

#### 359. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3480-L3486` → after: `L3480-L3486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3480-L3486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3480-L3486) · [Before (L3480-L3486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3480-L3486)

```diff
-     var XX = aU(40249),
-       dX = aU(7515),
-       HX = aU(42919),
-       sX = aU(42912),
-       hX = aU(42922),
-       DX = aU(2540),
-       vX = aU(1790);
+     var cc = zC(39944),
+       gc = zC(7529),
+       yc = zC(42643),
+       kc = zC(42634),
+       Gc = zC(42647),
+       vc = zC(2525),
+       pc = zC(1765);
```

#### 360. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3489` → after: `L3489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3489) · [Before (L3489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3489)

```diff
-       const pU = KE.Eb.PlayerBound | KE.Gb.PlayerChunk;
+       const FC = NI.nb.PlayerBound | NI.ob.PlayerChunk;
```

#### 361. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3492-L3500` → after: `L3492-L3500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3492-L3500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3492-L3500) · [Before (L3492-L3500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3492-L3500)

```diff
-     const nX = KE.Gb.ChunkRequested | KE.Gb.ChunkStored | KE.Gb.MeshLanded | KE.Gb.PlayerChunk | KE.Gb.WorldgenQueued | KE.Gb.WorldgenGenerated | KE.Gb.PlaceWaitOut | KE.Gb.PlacedLateNear | KE.Gb.PlacedLateFar;
-     var MX = aU(7242),
-       KX = aU(43678),
-       VX = aU(5065),
-       bX = aU(2231),
-       CX = aU(2351),
-       rX = aU(1179),
-       TX = aU(5157),
-       fX = aU(823);
+     const Mc = NI.ob.ChunkRequested | NI.ob.ChunkStored | NI.ob.MeshLanded | NI.ob.PlayerChunk | NI.ob.WorldgenQueued | NI.ob.WorldgenGenerated | NI.ob.PlaceWaitOut | NI.ob.PlacedLateNear | NI.ob.PlacedLateFar;
+     var Nc = zC(7255),
+       ic = zC(43432),
+       tc = zC(5074),
+       Jc = zC(2229),
+       fc = zC(2325),
+       Uc = zC(1224),
+       Sc = zC(5159),
+       Pc = zC(862);
```

#### 362. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3510` → after: `L3510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3510) · [Before (L3510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3510)

```diff
-       return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && IX === UU && !(0, AU.e)()
+       return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && bc === CC && !(0, nC.d)()
```

#### 363. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3524` → after: `L3524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3524) · [Before (L3524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3524)

```diff
-     var BX = aU(1685);
+     var Qc = zC(1670);
```

#### 364. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3527` → after: `L3527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3527) · [Before (L3527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3527)

```diff
-       const pU = UU instanceof Element && UU !== document.body && UU !== document.documentElement && !(0, CX.q)(UU) && !UU.closest("#root");
+       const FC = CC instanceof Element && CC !== document.body && CC !== document.documentElement && !(0, fc.p)(CC) && !CC.closest("#root");
```

#### 365. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3529` → after: `L3529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3529) · [Before (L3529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3529)

```diff
-         editable: (0, BX.h)(UU),
+         editable: (0, Qc.i)(CC),
```

#### 366. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3533-L3534` → after: `L3533-L3534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3533-L3534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3533-L3534) · [Before (L3533-L3534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3533-L3534)

```diff
-     var YX = aU(1288),
-       NX = aU(6863);
+     var uc = zC(1321),
+       qc = zC(6860);
```

#### 367. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3537` → after: `L3537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3537) · [Before (L3537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3537)

```diff
-       return UU instanceof HTMLIFrameElement && null !== UU.closest(`[${NX.h}]`)
+       return CC instanceof HTMLIFrameElement && null !== CC.closest(`[${qc.f}]`)
```

#### 368. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3562` → after: `L3562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3562) · [Before (L3562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3562)

```diff
-           pU = (null === UU || void 0 === UU ? void 0 : UU.isActive) && performance.now() - EU > NX.k;
+           FC = (null === CC || void 0 === CC ? void 0 : CC.isActive) && performance.now() - IC > qc.g;
```

#### 369. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3574-L3577` → after: `L3574-L3577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3574-L3577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3574-L3577) · [Before (L3574-L3577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3574-L3577)

```diff
-     var SX = aU(5072),
-       iX = aU(8684),
-       jX = aU(7246);
-     const eX = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option" … [truncated]
+     var Tc = zC(5082),
+       Bc = zC(8724),
+       Xc = zC(7260);
+     const mc = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option" … [truncated]
```

#### 370. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3585-L3586` → after: `L3585-L3586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3585-L3586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3585-L3586) · [Before (L3585-L3586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3585-L3586)

```diff
-           (0, qa.w)() && "mouse" === UU.pointerType && ("pointercancel" === UU.type ? this.end(!1) : "pointerup" !== UU.type && 0 !== UU.buttons || this.end(!0))
-         }, this.releaseAsk = new jX.e(UU)
+           (0, Wz.C)() && "mouse" === CC.pointerType && ("pointercancel" === CC.type ? this.end(!1) : "pointerup" !== CC.type && 0 !== CC.buttons || this.end(!0))
+         }, this.releaseAsk = new Xc.d(CC)
```

#### 371. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3591` → after: `L3591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3591) · [Before (L3591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3591)

```diff
-         return pU && (0, qa.L)(!0), pU
+         return FC && (0, Wz.X)(!0), FC
```

#### 372. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3594` → after: `L3594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3594) · [Before (L3594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3594)

```diff
-         this.releaseAsk.cancel(), (0, qa.w)() && ((0, qa.L)(!1), UU && this.releaseAsk.start())
+         this.releaseAsk.cancel(), (0, Wz.C)() && ((0, Wz.X)(!1), CC && this.releaseAsk.start())
```

#### 373. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3597-L3600` → after: `L3597-L3600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3597-L3600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3597-L3600) · [Before (L3597-L3600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3597-L3600)

```diff
-     var JX = aU(2387),
-       yX = aU(45178),
-       kX = aU(6738),
-       oX = aU(7983);
+     var ec = zC(2370),
+       sc = zC(44937),
+       jc = zC(6742),
+       Kc = zC(7986);
```

#### 374. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3617` → after: `L3617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3617) · [Before (L3617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3617)

```diff
-         const XU = cU > oX.d,
+         const cC = wC > Kc.c,
```

#### 375. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3646` → after: `L3646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3646) · [Before (L3646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3646)

```diff
-       return null !== (pU = aU[aU.length >> 1]) && void 0 !== pU ? pU : Number.NaN
+       return null !== (FC = zC[zC.length >> 1]) && void 0 !== FC ? FC : Number.NaN
```

#### 376. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3658` → after: `L3658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3658) · [Before (L3658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3658)

```diff
-       }), (0, KU.R)({
+       }), (0, iC.T)({
```

#### 377. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3734-L3735` → after: `L3734-L3735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3734-L3735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3734-L3735) · [Before (L3734-L3735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3734-L3735)

```diff
-       } = (0, gc.i)();
-       "mid_frames" === pU && XU && console.info(`[mid frames] parts ${[...cU].join(",")||"none"}${cU.has("transfer")?"":": no transfer"}`);
+       } = (0, Yw.m)();
+       "mid_frames" === FC && cC && console.info(`[mid frames] parts ${[...wC].join(",")||"none"}${wC.has("transfer")?"":": no transfer"}`);
```

#### 378. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3737` → after: `L3737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3737) · [Before (L3737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3737)

```diff
-       return null !== dU ? (console.info(`[mid frames] none this session: ${dU}`), {
+       return null !== gC ? (console.info(`[mid frames] none this session: ${gC}`), {
```

#### 379. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3791` → after: `L3791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3791) · [Before (L3791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3791)

```diff
-         this.host = aU, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new bd, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, JX.m)("midframes") ? {
+         this.host = zC, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new tg, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, ec.o)("midframes") ? {
```

#### 380. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3794` → after: `L3794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3794) · [Before (L3794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3794)

```diff
-         } : null, this.lagRaf = new Cd(null === (EU = this.lagSamples) || void 0 === EU ? void 0 : EU.raf), this.lagMid = new Cd(null === (cU = this.lagSamples) || void 0 === cU ? void 0 : cU.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new mX, t … [truncated]
+         } : null, this.lagRaf = new Jg(null === (IC = this.lagSamples) || void 0 === IC ? void 0 : IC.raf), this.lagMid = new Jg(null === (wC = this.lagSamples) || void 0 === wC ? void 0 : wC.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new rc, t … [truncated]
```

#### 381. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3798` → after: `L3798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3798) · [Before (L3798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3798)

```diff
-         } = (0, gc.i)();
+         } = (0, Yw.m)();
```

#### 382. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3824` → after: `L3824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3824) · [Before (L3824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3824)

```diff
-         return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && UU && !(0, yX.f)(Dd, pU)
+         return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && CC && !(0, sc.e)(Gg, FC)
```

#### 383. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3850` → after: `L3850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3850) · [Before (L3850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3850)

```diff
-         return UU ? document.hidden ? "hidden" : (0, yX.f)(Dd, cU) ? "projected" : pU >= gX && pU <= 20 ? "paced" === aU ? "gpu_paced" : Math.max(EU, this.midCostMs) > pU / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
+         return CC ? document.hidden ? "hidden" : (0, sc.e)(Gg, wC) ? "projected" : FC >= Yc && FC <= 20 ? "paced" === zC ? "gpu_paced" : Math.max(IC, this.midCostMs) > FC / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
```

#### 384. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3854` → after: `L3854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3854) · [Before (L3854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3854)

```diff
-         if ((0, yX.f)(Dd, performance.now())) return void this.skip("projected");
+         if ((0, sc.e)(Gg, performance.now())) return void this.skip("projected");
```

#### 385. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3859` → after: `L3859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3859) · [Before (L3859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3859)

```diff
-           case ME.hc.Drawn:
+           case MI.ec.Drawn:
```

#### 386. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3862` → after: `L3862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3862) · [Before (L3862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3862)

```diff
-           case ME.hc.Paced:
+           case MI.ec.Paced:
```

#### 387. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3865` → after: `L3865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3865) · [Before (L3865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3865)

```diff
-           case ME.hc.NotDrawn:
+           case MI.ec.NotDrawn:
```

#### 388. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3868` → after: `L3868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3868) · [Before (L3868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3868)

```diff
-           case ME.hc.Refused:
+           case MI.ec.Refused:
```

#### 389. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3877` → after: `L3877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3877) · [Before (L3877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3877)

```diff
-         this.skips.set(UU, (null !== (pU = this.skips.get(UU)) && void 0 !== pU ? pU : 0) + 1);
+         this.skips.set(CC, (null !== (FC = this.skips.get(CC)) && void 0 !== FC ? FC : 0) + 1);
```

#### 390. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3879` → after: `L3879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3879) · [Before (L3879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3879)

```diff
-         null !== aU && dd(aU), null !== this.lagSamples && this.count(`skip_${UU}`)
+         null !== zC && cg(zC), null !== this.lagSamples && this.count(`skip_${CC}`)
```

#### 391. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3885` → after: `L3885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3885) · [Before (L3885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3885)

```diff
-         for (let aU = 0; aU < 32; aU++) pU & 1 << aU && this.count(`refused_bit_${aU}`)
+         for (let zC = 0; zC < 32; zC++) FC & 1 << zC && this.count(`refused_bit_${zC}`)
```

#### 392. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3889` → after: `L3889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3889) · [Before (L3889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3889)

```diff
-         null !== this.lagSamples && null !== Ad && (Ad[UU] = (null !== (pU = Ad[UU]) && void 0 !== pU ? pU : 0) + 1)
+         null !== this.lagSamples && null !== pg && (pg[CC] = (null !== (FC = pg[CC]) && void 0 !== FC ? FC : 0) + 1)
```

#### 393. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3913` → after: `L3913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3913) · [Before (L3913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3913)

```diff
-         for (const [dU, HU] of this.skips) XU[`skip_${dU}`] = HU;
+         for (const [gC, yC] of this.skips) cC[`skip_${gC}`] = yC;
```

#### 394. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3922` → after: `L3922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3922) · [Before (L3922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3922)

```diff
-           return 0 === pU.length ? null : null !== (aU = pU[Math.min(pU.length - 1, Math.ceil(UU * pU.length) - 1)]) && void 0 !== aU ? aU : null
+           return 0 === FC.length ? null : null !== (zC = FC[Math.min(FC.length - 1, Math.ceil(CC * FC.length) - 1)]) && void 0 !== zC ? zC : null
```

#### 395. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3941` → after: `L3941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3941) · [Before (L3941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3941)

```diff
-         page: (0, kX.h)()
+         page: (0, jc.i)()
```

#### 396. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3952` → after: `L3952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3952) · [Before (L3952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3952)

```diff
-         return (pU ? ME.kc.UntrustedEditable : 0) | (aU ? ME.kc.UntrustedOutsideView : 0)
+         return (FC ? MI.gc.UntrustedEditable : 0) | (zC ? MI.gc.UntrustedOutsideView : 0)
```

#### 397. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3959` → after: `L3959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3959) · [Before (L3959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3959)

```diff
-       return (UU.shiftKey ? ME.kc.Shift : 0) | (UU.ctrlKey ? ME.kc.Ctrl : 0) | (UU.altKey ? ME.kc.Alt : 0) | (UU.metaKey ? ME.kc.Meta : 0) | ("repeat" in UU && UU.repeat ? ME.kc.Repeat : 0) | (UU.isTrusted ? 0 : ME.kc.Untrusted | qd(UU))
+       return (CC.shiftKey ? MI.gc.Shift : 0) | (CC.ctrlKey ? MI.gc.Ctrl : 0) | (CC.altKey ? MI.gc.Alt : 0) | (CC.metaKey ? MI.gc.Meta : 0) | ("repeat" in CC && CC.repeat ? MI.gc.Repeat : 0) | (CC.isTrusted ? 0 : MI.gc.Untrusted | Wg(CC))
```

#### 398. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3963` → after: `L3963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3963) · [Before (L3963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3963)

```diff
-       return "touchOnly" !== (0, fX.c)() && "function" === typeof UU.requestPointerLock && !(0, rX.k)(navigator.userAgent)
+       return "touchOnly" !== (0, Pc.d)() && "function" === typeof CC.requestPointerLock && !(0, Uc.j)(navigator.userAgent)
```

#### 399. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3967` → after: `L3967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3967) · [Before (L3967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3967)

```diff
-       return 0 === UU.button ? UU.altKey ? iX.m["Alt+Left Click"] : iX.m.Mouse1 : 1 === UU.button ? iX.m.Mouse2 : iX.m.Mouse3
+       return 0 === CC.button ? CC.altKey ? Bc.k["Alt+Left Click"] : Bc.k.Mouse1 : 1 === CC.button ? Bc.k.Mouse2 : Bc.k.Mouse3
```

#### 400. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3997` → after: `L3997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L3997) · [Before (L3997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L3997)

```diff
-             (0, CX.v)(UU) || aU(UU)
+             (0, fc.u)(CC) || zC(CC)
```

#### 401. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4004-L4005` → after: `L4004-L4005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4004-L4005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L4004-L4005) · [Before (L4004-L4005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4004-L4005)

```diff
-           cU.push((0, YX.d)(UU, (UU => {
-             (0, CX.v)(UU) || pU(UU)
+           wC.push((0, uc.c)(CC, (CC => {
+             (0, fc.u)(CC) || FC(CC)
```

#### 402. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4012` → after: `L4012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L4012) · [Before (L4012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4012)

```diff
-         sU = (UU, aU, EU, cU, XU) => (!(0, SX.d)() || !Wd.has(UU)) && (pU(UU, aU, EU, cU, XU), !0),
+         kC = (CC, zC, IC, wC, cC) => (!(0, Tc.c)() || !Pg.has(CC)) && (FC(CC, zC, IC, wC, cC), !0),
```

#### 403. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4016` → after: `L4016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L4016) · [Before (L4016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4016)

```diff
-           const pU = (0, rc.e)(UU.target) || (0, TX.g)(UU) || aU.popupHasKeys() && (0, TX.l)(UU);
+           const FC = (0, Uw.e)(CC.target) || (0, Sc.g)(CC) || zC.popupHasKeys() && (0, Sc.o)(CC);
```

#### 404. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4020` → after: `L4020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L4020) · [Before (L4020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4020)

```diff
-           aU.inspect(UU, EU, !1), pU(ME.Mb.KeyUp, EU, 0, 0, (0, VX.r)(cU, UU.timeStamp)), aU.keyReleased(EU)
+           zC.inspect(CC, IC, !1), FC(MI.Mb.KeyUp, IC, 0, 0, (0, tc.q)(wC, CC.timeStamp)), zC.keyReleased(IC)
```

#### 405. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4030` → after: `L4030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L4030) · [Before (L4030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4030)

```diff
-             for (const [pU, aU] of KU) KU.delete(pU), MU(UU, pU, aU) || (nU.delete(pU), AU(UU, iX.m[pU], ld(UU)))
+             for (const [FC, zC] of iC) iC.delete(FC), NC(CC, FC, zC) || (MC.delete(FC), nC(CC, Bc.k[FC], Vg(CC)))
```

#### 406. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4040` → after: `L4040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L4040) · [Before (L4040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4040)

```diff
-         WU = fU && (0, rX.k)(navigator.userAgent);
+         WC = PC && (0, Uc.j)(navigator.userAgent);
```

#### 407. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4046` → after: `L4046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L4046) · [Before (L4046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4046)

```diff
-           sU(ME.Mb.MouseMove, ME.lc.Point, pU, aU, EU)
+           kC(MI.Mb.MouseMove, MI.kc.Point, FC, zC, IC)
```

#### 408. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4049` → after: `L4049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/wasmPlay.js#L4049) · [Before (L4049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/wasmPlay.js#L4049)

```diff
-           aU.viewShown() && (0, qa.V)()
+           zC.viewShown() && (0, Wz.jb)()
```
