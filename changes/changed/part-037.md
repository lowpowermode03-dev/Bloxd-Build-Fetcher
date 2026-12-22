# Changed — Bundle Modifications Report (Part 037 / 139)

- **Updated at**: `2026-12-23T05:01 JST`
- **Part**: `37 / 139` (**447** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 036](part-036.md) · [Part 038 →](part-038.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/213.js` (txy4so.c1788b14 → 72s1ex.6adffc56 · continued)

- **File**: `bundles/bloxd.io/chunks/js/213.js` (202 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723)

#### 41. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L292` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L292) · [Before (L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L292)

```diff
-           yF = `Invalid enum value. Expected ${uF.joinValues(FF.options)}, received '${FF.received}'`;
+           eI = `Invalid enum value. Expected ${fI.joinValues(II.options)}, received '${II.received}'`;
```

#### 42. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L304` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L304) · [Before (L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L304)

```diff
-           "object" === typeof FF.validation ? "includes" in FF.validation ? (yF = `Invalid input: must include "${FF.validation.includes}"`, "number" === typeof FF.validation.position && (yF = `${yF} at one or more positions greater than or equal to ${FF.validation.position}`)) : … [truncated]
+           "object" === typeof II.validation ? "includes" in II.validation ? (eI = `Invalid input: must include "${II.validation.includes}"`, "number" === typeof II.validation.position && (eI = `${eI} at one or more positions greater than or equal to ${II.validation.position}`)) : … [truncated]
```

#### 43. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L307` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L307) · [Before (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L307)

```diff
-           yF = "array" === FF.type ? `Array must contain ${FF.exact?"exactly":FF.inclusive?"at least":"more than"} ${FF.minimum} element(s)` : "string" === FF.type ? `String must contain ${FF.exact?"exactly":FF.inclusive?"at least":"over"} ${FF.minimum} character(s)` : "number" = … [truncated]
+           eI = "array" === II.type ? `Array must contain ${II.exact?"exactly":II.inclusive?"at least":"more than"} ${II.minimum} element(s)` : "string" === II.type ? `String must contain ${II.exact?"exactly":II.inclusive?"at least":"over"} ${II.minimum} character(s)` : "number" = … [truncated]
```

#### 44. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L310` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L310) · [Before (L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L310)

```diff
-           yF = "array" === FF.type ? `Array must contain ${FF.exact?"exactly":FF.inclusive?"at most":"less than"} ${FF.maximum} element(s)` : "string" === FF.type ? `String must contain ${FF.exact?"exactly":FF.inclusive?"at most":"under"} ${FF.maximum} character(s)` : "number" == … [truncated]
+           eI = "array" === II.type ? `Array must contain ${II.exact?"exactly":II.inclusive?"at most":"less than"} ${II.maximum} element(s)` : "string" === II.type ? `String must contain ${II.exact?"exactly":II.inclusive?"at most":"under"} ${II.maximum} character(s)` : "number" == … [truncated]
```

#### 45. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L319) · [Before (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L319)

```diff
-           yF = `Number must be a multiple of ${FF.multipleOf}`;
+           eI = `Number must be a multiple of ${II.multipleOf}`;
```

#### 46. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L379` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L379) · [Before (L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L379)

```diff
-         "valid" === this.value && (this.value = "FW")
+         "valid" === this.value && (this.value = "mD")
```

#### 47. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L388` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L388) · [Before (L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L388)

```diff
-           "FW" === EF.status && FF.FW(), yF.push(EF.value)
+           "mD" === AI.status && II.mD(), eI.push(AI.value)
```

#### 48. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L416` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L416) · [Before (L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L416)

```diff
-           "FW" === LF.status && FF.FW(), "FW" === VF.status && FF.FW(), "__proto__" === LF.value || "undefined" === typeof VF.value && !EF.alwaysSet || (yF[LF.value] = VF.value)
+           "mD" === LI.status && II.mD(), "mD" === XI.status && II.mD(), "__proto__" === LI.value || "undefined" === typeof XI.value && !AI.alwaysSet || (eI[LI.value] = XI.value)
```

#### 49. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L428` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L428) · [Before (L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L428)

```diff
-         status: "FW",
+         status: "mD",
```

#### 50. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L436` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L436) · [Before (L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L436)

```diff
-       fF = FF => "FW" === FF.status,
+       sI = II => "mD" === II.status,
```

#### 51. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L441` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L441) · [Before (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L441)

```diff
-       if ("function" === typeof LF ? FF !== LF || !EF : !LF.has(FF)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
+       if ("function" === typeof LI ? II !== LI || !AI : !LI.has(II)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
```

#### 52. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L446` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L446) · [Before (L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L446)

```diff
-       if ("function" === typeof LF ? FF !== LF || !VF : !LF.has(FF)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
+       if ("function" === typeof LI ? II !== LI || !XI : !LI.has(II)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
```

#### 53. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L454` → after: `L454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L454) · [Before (L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L454)

```diff
-         } : FF || {}, FF.toString = FF => "string" === typeof FF ? FF : null === FF || void 0 === FF ? void 0 : FF.message
+         } : II || {}, II.toString = II => "string" === typeof II ? II : null === II || void 0 === II ? void 0 : II.message
```

#### 54. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L500` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L500) · [Before (L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L500)

```diff
-             message: null !== pF && void 0 !== pF ? pF : VF.defaultError
+             message: null !== SI && void 0 !== SI ? SI : XI.defaultError
```

#### 55. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L502` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L502) · [Before (L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L502)

```diff
-             message: null !== (UF = null !== pF && void 0 !== pF ? pF : EF) && void 0 !== UF ? UF : VF.defaultError
+             message: null !== (aI = null !== SI && void 0 !== SI ? SI : AI) && void 0 !== aI ? aI : XI.defaultError
```

#### 56. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L506` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L506) · [Before (L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L506)

```diff
-             message: null !== (ZF = null !== pF && void 0 !== pF ? pF : yF) && void 0 !== ZF ? ZF : VF.defaultError
+             message: null !== (KI = null !== SI && void 0 !== SI ? SI : eI) && void 0 !== KI ? KI : XI.defaultError
```

#### 57. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L603) · [Before (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L603)

```diff
-           VF = await (XF(EF) ? EF : Promise.resolve(EF));
+           XI = await (FI(AI) ? AI : Promise.resolve(AI));
```

#### 58. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L668` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L668) · [Before (L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L668)

```diff
-         const LF = "function" === typeof FF ? FF : () => FF;
+         const LI = "function" === typeof II ? II : () => II;
```

#### 59. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L683` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L683) · [Before (L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L683)

```diff
-         const LF = "function" === typeof FF ? FF : () => FF;
+         const LI = "function" === typeof II ? II : () => II;
```

#### 60. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L722` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L722) · [Before (L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L722)

```diff
-       iF = new RegExp(`^${TF}$`);
+       kI = new RegExp(`^${bI}$`);
```

#### 61. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L726` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L726) · [Before (L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L726)

```diff
-       return FF.precision ? LF = `${LF}\\.\\d{${FF.precision}}` : null == FF.precision && (LF = `${LF}(\\.\\d+)?`), LF
+       return II.precision ? LI = `${LI}\\.\\d{${II.precision}}` : null == II.precision && (LI = `${LI}(\\.\\d+)?`), LI
```

#### 62. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L730` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L730) · [Before (L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L730)

```diff
-       let LF = `${TF}T${dF(FF)}`;
+       let LI = `${bI}T${oI(II)}`;
```

#### 63. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L732` → after: `L732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L732) · [Before (L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L732)

```diff
-       return yF.push(FF.local ? "Z?" : "Z"), FF.offset && yF.push("([+-]\\d{2}:?\\d{2})"), LF = `${LF}(${yF.join("|")})`, new RegExp(`^${LF}$`)
+       return eI.push(II.local ? "Z?" : "Z"), II.offset && eI.push("([+-]\\d{2}:?\\d{2})"), LI = `${LI}(${eI.join("|")})`, new RegExp(`^${LI}$`)
```

#### 64. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L759` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L759) · [Before (L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L759)

```diff
-           }), LF.FW());
+           }), LI.mD());
```

#### 65. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L767` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L767) · [Before (L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L767)

```diff
-         }), LF.FW());
+         }), LI.mD());
```

#### 66. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L785` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L785) · [Before (L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L785)

```diff
-           }), LF.FW())
+           }), LI.mD())
```

#### 67. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L790` → after: `L790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L790) · [Before (L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L790)

```diff
-         }), LF.FW());
+         }), LI.mD());
```

#### 68. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L795` → after: `L795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L795) · [Before (L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L795)

```diff
-         }), LF.FW());
+         }), LI.mD());
```

#### 69. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L800` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L800) · [Before (L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L800)

```diff
-         }), LF.FW());
+         }), LI.mD());
```

#### 70. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L805` → after: `L805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L805) · [Before (L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L805)

```diff
-         }), LF.FW());
+         }), LI.mD());
```

#### 71. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L810` → after: `L810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L810) · [Before (L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L810)

```diff
-         }), LF.FW());
+         }), LI.mD());
```

#### 72. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L815` → after: `L815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L815) · [Before (L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L815)

```diff
-         }), LF.FW());
+         }), LI.mD());
```

#### 73. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L820` → after: `L820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L820) · [Before (L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L820)

```diff
-         }), LF.FW());
+         }), LI.mD());
```

#### 74. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L828` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L828) · [Before (L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L828)

```diff
-           }), LF.FW()
+           }), LI.mD()
```

#### 75. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L835` → after: `L835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L835) · [Before (L835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L835)

```diff
-           }), LF.FW())
+           }), LI.mD())
```

#### 76. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L844` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L844) · [Before (L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L844)

```diff
-         }), LF.FW());
+         }), LI.mD());
```

#### 77. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L853` → after: `L853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L853) · [Before (L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L853)

```diff
-         }), LF.FW());
+         }), LI.mD());
```

#### 78. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L860` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L860) · [Before (L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L860)

```diff
-         }), LF.FW());
+         }), LI.mD());
```

#### 79. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L866` → after: `L866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L866) · [Before (L866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L866)

```diff
-           }), LF.FW())
+           }), LI.mD())
```

#### 80. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L872` → after: `L872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L872) · [Before (L872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L872)

```diff
-           }), LF.FW())
+           }), LI.mD())
```

#### 81. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L874` → after: `L874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L874) · [Before (L874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L874)

```diff
-           new RegExp(`^${dF(VF)}$`).test(FF.data) || (yF = this._getOrReturnCtx(FF, yF), MF(yF, {
+           new RegExp(`^${oI(XI)}$`).test(II.data) || (eI = this._getOrReturnCtx(II, eI), zI(eI, {
```

#### 82. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L878` → after: `L878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L878) · [Before (L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L878)

```diff
-           }), LF.FW())
+           }), LI.mD())
```

#### 83. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L883` → after: `L883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L883) · [Before (L883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L883)

```diff
-         }), LF.FW()) : "ip" === VF.kind ? LL(FF.data, VF.version) || (yF = this._getOrReturnCtx(FF, yF), MF(yF, {
+         }), LI.mD()) : "ip" === XI.kind ? LL(II.data, XI.version) || (eI = this._getOrReturnCtx(II, eI), zI(eI, {
```

#### 84. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L887` → after: `L887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L887) · [Before (L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L887)

```diff
-         }), LF.FW()) : "base64" === VF.kind ? xF.test(FF.data) || (yF = this._getOrReturnCtx(FF, yF), MF(yF, {
+         }), LI.mD()) : "base64" === XI.kind ? PI.test(II.data) || (eI = this._getOrReturnCtx(II, eI), zI(eI, {
```

#### 85. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L891` → after: `L891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L891) · [Before (L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L891)

```diff
-         }), LF.FW()) : uF.assertNever(VF);
+         }), LI.mD()) : fI.assertNever(XI);
```

#### 86. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1143` → after: `L1143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L1143) · [Before (L1143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L1143)

```diff
-         VF = yF > EF ? yF : EF;
+         XI = eI > AI ? eI : AI;
```

#### 87. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1177` → after: `L1177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L1177) · [Before (L1177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L1177)

```diff
-           }), yF.FW());
+           }), eI.mD());
```

#### 88. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1186` → after: `L1186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L1186) · [Before (L1186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L1186)

```diff
-           }), yF.FW())
+           }), eI.mD())
```

#### 89. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1195` → after: `L1195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L1195) · [Before (L1195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L1195)

```diff
-           }), yF.FW())
+           }), eI.mD())
```

#### 90. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1200` → after: `L1200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L1200) · [Before (L1200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L1200)

```diff
-         }), yF.FW()) : "finite" === EF.kind ? Number.isFinite(FF.data) || (LF = this._getOrReturnCtx(FF, LF), MF(LF, {
+         }), eI.mD()) : "finite" === AI.kind ? Number.isFinite(II.data) || (LI = this._getOrReturnCtx(II, LI), zI(LI, {
```

#### 91. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1203` → after: `L1203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L1203) · [Before (L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L1203)

```diff
-         }), yF.FW()) : uF.assertNever(EF);
+         }), eI.mD()) : fI.assertNever(AI);
```

#### 92. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1355` → after: `L1355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L1355) · [Before (L1355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L1355)

```diff
-             }), yF.FW())
+             }), eI.mD())
```

#### 93. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1363` → after: `L1363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L1363) · [Before (L1363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L1363)

```diff
-           }), yF.FW())
+           }), eI.mD())
```

#### 94. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1368` → after: `L1368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L1368) · [Before (L1368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L1368)

```diff
-         }), yF.FW()) : uF.assertNever(EF);
+         }), eI.mD()) : fI.assertNever(AI);
```

#### 95. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1506` → after: `L1506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L1506) · [Before (L1506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L1506)

```diff
-         }), LF.FW()) : "max" === EF.kind ? FF.data.getTime() > EF.value && (yF = this._getOrReturnCtx(FF, yF), MF(yF, {
+         }), LI.mD()) : "max" === AI.kind ? II.data.getTime() > AI.value && (eI = this._getOrReturnCtx(II, eI), zI(eI, {
```

#### 96. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1513` → after: `L1513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L1513) · [Before (L1513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L1513)

```diff
-         }), LF.FW()) : uF.assertNever(EF);
+         }), LI.mD()) : fI.assertNever(AI);
```

#### 97. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1684` → after: `L1684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L1684) · [Before (L1684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L1684)

```diff
-           }), yF.FW())
+           }), eI.mD())
```

#### 98. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1693` → after: `L1693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L1693) · [Before (L1693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L1693)

```diff
-           }), yF.FW()), null !== EF.maxLength && LF.data.length > EF.maxLength.value && (MF(LF, {
+           }), eI.mD()), null !== AI.maxLength && LI.data.length > AI.maxLength.value && (zI(LI, {
```

#### 99. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1700` → after: `L1700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L1700) · [Before (L1700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L1700)

```diff
-           }), yF.FW()), LF.common.async) return Promise.all([...LF.data].map(((FF, yF) => EF.type._parseAsync(new WF(LF, FF, LF.path, yF))))).then((FF => wF.mergeArray(yF, FF)));
+           }), eI.mD()), LI.common.async) return Promise.all([...LI.data].map(((II, eI) => AI.type._parseAsync(new NI(LI, II, LI.path, eI))))).then((II => dI.mergeArray(eI, II)));
```

#### 100. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1824` → after: `L1824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L1824) · [Before (L1824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L1824)

```diff
-           }), LF.FW());
+           }), LI.mD());
```

#### 101. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1864` → after: `L1864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L1864) · [Before (L1864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L1864)

```diff
-               const pF = null !== (UF = null === (VF = (EF = this._def).errorMap) || void 0 === VF ? void 0 : VF.call(EF, LF, yF).message) && void 0 !== UF ? UF : yF.defaultError;
+               const SI = null !== (aI = null === (XI = (AI = this._def).errorMap) || void 0 === XI ? void 0 : XI.call(AI, LI, eI).message) && void 0 !== aI ? aI : eI.defaultError;
```

#### 102. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1866` → after: `L1866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L1866) · [Before (L1866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L1866)

```diff
-                 message: null !== (ZF = nF.errToObj(FF).message) && void 0 !== ZF ? ZF : pF
+                 message: null !== (KI = DI.errToObj(II).message) && void 0 !== KI ? KI : SI
```

#### 103. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1942` → after: `L1942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L1942) · [Before (L1942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L1942)

```diff
-           FF && !FF[yF] ? LF[yF] = EF : LF[yF] = EF.optional()
+           II && !II[eI] ? LI[eI] = AI : LI[eI] = AI.optional()
```

#### 104. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L2011` → after: `L2011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L2011) · [Before (L2011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L2011)

```diff
-             if ("FW" === EF.result.status) return LF.common.issues.push(...EF.ctx.common.issues), EF.result;
+             if ("mD" === AI.result.status) return LI.common.issues.push(...AI.ctx.common.issues), AI.result;
```

#### 105. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L2036` → after: `L2036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L2036) · [Before (L2036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L2036)

```diff
-             "FW" !== VF.status || FF || (FF = {
+             "mD" !== XI.status || II || (II = {
```

#### 106. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L2099` → after: `L2099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L2099) · [Before (L2099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L2099)

```diff
-           if (!LF.length) throw new Error(`A discriminator value for key \`${FF}\` could not be extracted from all schema options`);
+           if (!LI.length) throw new Error(`A discriminator value for key \`${II}\` could not be extracted from all schema options`);
```

#### 107. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L2101` → after: `L2101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L2101) · [Before (L2101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L2101)

```diff
-             if (EF.has(yF)) throw new Error(`Discriminator property ${String(FF)} has duplicate value ${String(yF)}`);
+             if (AI.has(eI)) throw new Error(`Discriminator property ${String(II)} has duplicate value ${String(eI)}`);
```

#### 108. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L2173` → after: `L2173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L2173) · [Before (L2173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L2173)

```diff
-           return VF.valid ? ((fF(FF) || fF(EF)) && LF.FW(), {
+           return XI.valid ? ((sI(II) || sI(AI)) && LI.mD(), {
```

#### 109. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L2232` → after: `L2232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L2232) · [Before (L2232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L2232)

```diff
-         }), LF.FW());
+         }), LI.mD());
```

#### 110. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L2335` → after: `L2335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L2335) · [Before (L2335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L2335)

```diff
-               "FW" !== EF.status && "FW" !== VF.status || LF.FW(), FF.set(EF.value, VF.value)
+               "mD" !== AI.status && "mD" !== XI.status || LI.mD(), II.set(AI.value, XI.value)
```

#### 111. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L2348` → after: `L2348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L2348) · [Before (L2348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L2348)

```diff
-             "FW" !== EF.status && "FW" !== VF.status || LF.FW(), FF.set(EF.value, VF.value)
+             "mD" !== AI.status && "mD" !== XI.status || LI.mD(), II.set(AI.value, XI.value)
```

#### 112. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L2382` → after: `L2382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L2382) · [Before (L2382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L2382)

```diff
-         }), LF.FW()), null !== EF.maxSize && yF.data.size > EF.maxSize.value && (MF(yF, {
+         }), LI.mD()), null !== AI.maxSize && eI.data.size > AI.maxSize.value && (zI(eI, {
```

#### 113. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L2389` → after: `L2389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L2389) · [Before (L2389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L2389)

```diff
-         }), LF.FW());
+         }), LI.mD());
```

#### 114. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L2396` → after: `L2396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L2396) · [Before (L2396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L2396)

```diff
-             "FW" === EF.status && LF.FW(), yF.add(EF.value)
+             "mD" === AI.status && LI.mD(), eI.add(AI.value)
```

#### 115. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L2722` → after: `L2722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L2722) · [Before (L2722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L2722)

```diff
-             MF(yF, FF), FF.fatal ? LF.abort() : LF.FW()
+             zI(eI, II), II.fatal ? LI.abort() : LI.mD()
```

#### 116. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L2737` → after: `L2737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L2737) · [Before (L2737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L2737)

```diff
-             return "aborted" === EF.status ? aF : "FW" === EF.status || "FW" === LF.value ? RF(EF.value) : EF
+             return "aborted" === AI.status ? CI : "mD" === AI.status || "mD" === LI.value ? wI(AI.value) : AI
```

#### 117. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L2746` → after: `L2746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L2746) · [Before (L2746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L2746)

```diff
-             return "aborted" === EF.status ? aF : "FW" === EF.status || "FW" === LF.value ? RF(EF.value) : EF
+             return "aborted" === AI.status ? CI : "mD" === AI.status || "mD" === LI.value ? wI(AI.value) : AI
```

#### 118. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L2762` → after: `L2762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L2762) · [Before (L2762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L2762)

```diff
-             return "aborted" === EF.status ? aF : ("FW" === EF.status && LF.FW(), FF(EF.value), {
+             return "aborted" === AI.status ? CI : ("mD" === AI.status && LI.mD(), II(AI.value), {
```

#### 119. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L2771` → after: `L2771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L2771) · [Before (L2771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L2771)

```diff
-           }).then((yF => "aborted" === yF.status ? aF : ("FW" === yF.status && LF.FW(), FF(yF.value).then((() => ({
+           }).then((eI => "aborted" === eI.status ? CI : ("mD" === eI.status && LI.mD(), II(eI.value).then((() => ({
```

#### 120. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L2959` → after: `L2959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L2959) · [Before (L2959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L2959)

```diff
-             return "aborted" === FF.status ? aF : "FW" === FF.status ? (LF.FW(), RF(FF.value)) : this._def.out._parseAsync({
+             return "aborted" === II.status ? CI : "mD" === II.status ? (LI.mD(), wI(II.value)) : this._def.out._parseAsync({
```

#### 121. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L2971-L2972` → after: `L2971-L2972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2971-L2972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L2971-L2972) · [Before (L2971-L2972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L2971-L2972)

```diff
-           return "aborted" === FF.status ? aF : "FW" === FF.status ? (LF.FW(), {
-             status: "FW",
+           return "aborted" === II.status ? CI : "mD" === II.status ? (LI.mD(), {
+             status: "mD",
```

#### 122. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3009` → after: `L3009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L3009) · [Before (L3009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L3009)

```diff
-             pF = null === (ZF = null !== (UF = FF.fatal) && void 0 !== UF ? UF : yF) || void 0 === ZF || ZF,
+             SI = null === (KI = null !== (aI = II.fatal) && void 0 !== aI ? aI : eI) || void 0 === KI || KI,
```

#### 123. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3175` → after: `L3175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L3175) · [Before (L3175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L3175)

```diff
-             message: `Input not instance of ${FF.name}`
+             message: `Input not instance of ${II.name}`
```

#### 124. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3324` → after: `L3324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L3324) · [Before (L3324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L3324)

```diff
-             for (VF = 0; VF < ZF; VF++) UF = FF[VF] + NF, NF = Math.floor(UF / rF), UF %= rF, pF[VF] = UF < 0 ? UF + rF : UF;
+             for (XI = 0; XI < KI; XI++) aI = II[XI] + uI, uI = Math.floor(aI / yI), aI %= yI, SI[XI] = aI < 0 ? aI + yI : aI;
```

#### 125. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3403` → after: `L3403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L3403) · [Before (L3403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L3403)

```diff
-               if (-1 == bF) return [FF.QG(), pF[0]];
+               if (-1 == BI) return [II.CB(), SI[0]];
```

#### 126. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3465` → after: `L3465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L3465) · [Before (L3465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L3465)

```diff
-             FF: for (VF = 0; VF < yF.length; VF++)
+             II: for (XI = 0; XI < eI.length; XI++)
```

#### 127. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3477` → after: `L3477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L3477) · [Before (L3477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L3477)

```diff
-             if (this.sign !== LF.sign) return this.subtract(LF.QG());
+             if (this.sign !== LI.sign) return this.subtract(LI.CB());
```

#### 128. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3484` → after: `L3484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L3484) · [Before (L3484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L3484)

```diff
-             if (yF < 0 !== LF.sign) return this.subtract(LF.QG());
+             if (eI < 0 !== LI.sign) return this.subtract(LI.CB());
```

#### 129. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3495` → after: `L3495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L3495) · [Before (L3495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L3495)

```diff
-             if (this.sign !== LF.sign) return this.add(LF.QG());
+             if (this.sign !== LI.sign) return this.add(LI.CB());
```

#### 130. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3505` → after: `L3505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L3505) · [Before (L3505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L3505)

```diff
-             if (yF < 0 !== LF.sign) return this.add(LF.QG());
+             if (eI < 0 !== LI.sign) return this.add(LI.CB());
```

#### 131. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3510` → after: `L3510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L3510) · [Before (L3510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L3510)

```diff
-           }, NF.prototype.minus = NF.prototype.subtract, uF.prototype.QG = function() {
+           }, uI.prototype.minus = uI.prototype.subtract, fI.prototype.CB = function() {
```

#### 132. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3512` → after: `L3512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L3512) · [Before (L3512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L3512)

```diff
-           }, HF.prototype.QG = function() {
+           }, GI.prototype.CB = function() {
```

#### 133. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3516` → after: `L3516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L3516) · [Before (L3516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L3516)

```diff
-           }, NF.prototype.QG = function() {
+           }, uI.prototype.CB = function() {
```

#### 134. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3532` → after: `L3532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L3532) · [Before (L3532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L3532)

```diff
-               if (-1 === HF) return this.QG();
+               if (-1 === GI) return this.CB();
```

#### 135. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3540` → after: `L3540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L3540) · [Before (L3540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L3540)

```diff
-             return 0 === FF.value ? pF[0] : 1 === FF.value ? this : -1 === FF.value ? this.QG() : fF(Math.abs(FF.value), this.value, this.sign !== FF.sign)
+             return 0 === II.value ? SI[0] : 1 === II.value ? this : -1 === II.value ? this.CB() : sI(Math.abs(II.value), this.value, this.sign !== II.sign)
```

#### 136. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3616` → after: `L3616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L3616) · [Before (L3616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L3616)

```diff
-             return (LF = LF >= 0 ? LF : -LF) === (yF = yF >= 0 ? yF : -yF) ? 0 : LF > yF ? 1 : -1
+             return (LI = LI >= 0 ? LI : -LI) === (eI = eI >= 0 ? eI : -eI) ? 0 : LI > eI ? 1 : -1
```

#### 137. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3700` → after: `L3700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L3700) · [Before (L3700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L3700)

```diff
-             return -1 === UF.compare(0) && (UF = UF.add(FF)), this.isNegative() ? UF.QG() : UF
+             return -1 === aI.compare(0) && (aI = aI.add(II)), this.isNegative() ? aI.CB() : aI
```

#### 138. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3750` → after: `L3750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L3750) · [Before (L3750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L3750)

```diff
-             return this.QG().prev()
+             return this.CB().prev()
```

#### 139. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3768` → after: `L3768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L3768) · [Before (L3768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L3768)

```diff
-               EF = "number" === typeof LF ? LF | hF : "bigint" === typeof LF ? LF | BigInt(hF) : LF[0] + LF[1] * yF | 1073758208;
+               AI = "number" === typeof LI ? LI | iI : "bigint" === typeof LI ? LI | BigInt(iI) : LI[0] + LI[1] * eI | 1073758208;
```

#### 140. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3793` → after: `L3793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L3793) · [Before (L3793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L3793)

```diff
-             return FF = TF(FF), LF = TF(LF), FF.greater(LF) ? FF : LF
+             return II = bI(II), LI = bI(LI), II.greater(LI) ? II : LI
```

#### 141. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3797` → after: `L3797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L3797) · [Before (L3797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L3797)

```diff
-             return FF = TF(FF), LF = TF(LF), FF.lesser(LF) ? FF : LF
+             return II = bI(II), LI = bI(LI), II.lesser(LI) ? II : LI
```

#### 142. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3810` → after: `L3810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L3810) · [Before (L3810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L3810)

```diff
-             return VF.isUnit() ? FF : FF.multiply(VF)
+             return XI.isUnit() ? II : II.multiply(XI)
```

#### 143. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3814` → after: `L3814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L3814) · [Before (L3814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L3814)

```diff
-             return FF.compareTo(LF(0)) < 0 && (FF = FF.QG().subtract(LF(1))), 0 === FF.compareTo(LF(0)) ? LF(0) : LF(BF(FF, LF(2)).e).add(LF(1))
+             return II.compareTo(LI(0)) < 0 && (II = II.CB().subtract(LI(1))), 0 === II.compareTo(LI(0)) ? LI(0) : LI(EI(II, LI(2)).e).add(LI(1))
```

#### 144. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3848` → after: `L3848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L3848) · [Before (L3848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L3848)

```diff
-             return yF ? VF.QG() : VF
+             return eI ? XI.CB() : XI
```

#### 145. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3921` → after: `L3921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L3921) · [Before (L3921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L3921)

```diff
-             if (ZF) return new NF(BigInt(yF ? "-" + FF : FF));
+             if (KI) return new uI(BigInt(eI ? "-" + II : II));
```

#### 146. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3969` → after: `L3969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L3969) · [Before (L3969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L3969)

```diff
-               var AF = NF ? uF[rF] + (rF + 1 < uF.length ? uF[rF + 1] / yF : 0) : yF,
+               var TI = uI ? fI[yI] + (yI + 1 < fI.length ? fI[yI + 1] / eI : 0) : eI,
```

#### 147. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3973-L3974` → after: `L3973-L3974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3973-L3974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L3973-L3974) · [Before (L3973-L3974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L3973-L3974)

```diff
-             return UF.add(pF.rr(HF, yF, !1))
-           }, pF.rr = function(FF, LF, yF) {
+             return aI.add(SI.wy(GI, eI, !1))
+           }, SI.wy = function(II, LI, eI) {
```

#### 148. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L4012` → after: `L4012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R4012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L4012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L4012) · [Before (L4012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L4012)

```diff
-         for (let EF = 0; EF < 4; EF++) LF[3 - EF] = EF === yF ? 1 << FF - 16 * yF : 0;
+         for (let AI = 0; AI < 4; AI++) LI[3 - AI] = AI === eI ? 1 << II - 16 * eI : 0;
```

#### 149. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L4051` → after: `L4051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R4051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L4051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L4051) · [Before (L4051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L4051)

```diff
-         })), this.str = Ky.rr(FF, 16).toString()
+         })), this.str = Ze.wy(II, 16).toString()
```

#### 150. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L4071` → after: `L4071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R4071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L4071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L4071) · [Before (L4071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L4071)

```diff
-         return FF instanceof hy ? FF : ("number" === typeof FF && (FF = FF.toString()), null != By[FF] || (By[FF] = hy.fromString(FF)), By[FF])
+         return II instanceof ie ? II : ("number" === typeof II && (II = II.toString()), null != Ee[II] || (Ee[II] = ie.fromString(II)), Ee[II])
```

#### 151. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L4095` → after: `L4095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R4095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L4095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L4095) · [Before (L4095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L4095)

```diff
-         return null == FF || null == LF ? FF == LF : FF.equals(LF)
+         return null == II || null == LI ? II == LI : II.equals(LI)
```

#### 152. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L4104` → after: `L4104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R4104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L4104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L4104) · [Before (L4104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L4104)

```diff
-         return LF === sy ? FF : ly(FF, LF)
+         return LI === Ye ? II : Re(II, LI)
```

#### 153. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L4107` → after: `L4107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R4107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L4107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L4107) · [Before (L4107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L4107)

```diff
-         return LF === sy ? FF : Oy(FF, Sy(FF, LF))
+         return LI === Ye ? II : qe(II, re(II, LI))
```

#### 154. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L4199` → after: `L4199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R4199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L4199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L4199) · [Before (L4199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L4199)

```diff
-         }))) && void 0 !== yF ? yF : [];
+         }))) && void 0 !== eI ? eI : [];
```

#### 155. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L5243` → after: `L5243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R5243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L5243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L5243) · [Before (L5243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L5243)

```diff
-           }(0, new Error(`Unrecognized command ${LF}`))
+           }(0, new Error(`Unrecognized command ${LI}`))
```

#### 156. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L5270` → after: `L5270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R5270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L5270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L5270) · [Before (L5270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L5270)

```diff
-         if (!(LF in JV)) throw new Error(`Unrecognized event type ${FF.evt}`);
+         if (!(LI in vX)) throw new Error(`Unrecognized event type ${II.evt}`);
```

#### 157. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L5321` → after: `L5321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R5321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L5321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L5321) · [Before (L5321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L5321)

```diff
-     cE.EJ({
+     jA.Xv({
```

#### 158. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L5440` → after: `L5440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R5440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L5440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L5440) · [Before (L5440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L5440)

```diff
-             return null !== (LF = FF.transfer) && void 0 !== LF ? LF : void 0
+             return null !== (LI = II.transfer) && void 0 !== LI ? LI : void 0
```

#### 159. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L5505` → after: `L5505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R5505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L5505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L5505) · [Before (L5505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L5505)

```diff
-           }, this.isReady = !1, this.clientId = FF, this.configuration = null !== LF && void 0 !== LF ? LF : {
+           }, this.isReady = !1, this.clientId = II, this.configuration = null !== LI && void 0 !== LI ? LI : {
```

#### 160. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L5517` → after: `L5517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R5517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L5517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L5517) · [Before (L5517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L5517)

```diff
-         if (ZF !== iy.DESKTOP && ZF !== iy.MOBILE) throw new Error(`Invalid query param "platform" of "${ZF}". Valid values are "${iy.DESKTOP}" or "${iy.MOBILE}"`);
+         if (KI !== ke.DESKTOP && KI !== ke.MOBILE) throw new Error(`Invalid query param "platform" of "${KI}". Valid values are "${ke.DESKTOP}" or "${ke.MOBILE}"`);
```

#### 161. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L5520` → after: `L5520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R5520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L5520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L5520) · [Before (L5520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L5520)

```diff
-           return [null !== (FF = window.parent.opener) && void 0 !== FF ? FF : window.parent, document.referrer ? document.referrer : "*"]
+           return [null !== (II = window.parent.opener) && void 0 !== II ? II : window.parent, document.referrer ? document.referrer : "*"]
```

#### 162. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L5674` → after: `L5674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R5674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L5674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L5674) · [Before (L5674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L5674)

```diff
-       for (LF = 0, yF = (EF = UF.d.length) < (VF = FF.d.length) ? EF : VF; LF < yF; ++LF)
+       for (LI = 0, eI = (AI = aI.d.length) < (XI = II.d.length) ? AI : XI; LI < eI; ++LI)
```

#### 163. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L5744` → after: `L5744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R5744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L5744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L5744) · [Before (L5744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L5744)

```diff
-       return FF && LF > yF ? LF : yF
+       return II && LI > eI ? LI : eI
```

#### 164. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L5752` → after: `L5752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R5752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L5752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L5752) · [Before (L5752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L5752)

```diff
-       for (FF = FZ(pF), cU = !1, 0 == (VF = Math.sqrt(+pF)) || VF == 1 / 0 ? (((LF = TU(pF.d)).length + FF) % 2 == 0 && (LF += "0"), VF = Math.sqrt(LF), FF = BU((FF + 1) / 2) - (FF < 0 || FF % 2), EF = new uF(LF = VF == 1 / 0 ? "5e" + FF : (LF = VF.toExponential()).slice(0, LF.in … [truncated]
+       for (II = IK(SI), ja = !1, 0 == (XI = Math.sqrt(+SI)) || XI == 1 / 0 ? (((LI = ba(SI.d)).length + II) % 2 == 0 && (LI += "0"), XI = Math.sqrt(LI), II = Ea((II + 1) / 2) - (II < 0 || II % 2), AI = new fI(LI = XI == 1 / 0 ? "5e" + II : (LI = XI.toExponential()).slice(0, LI.in … [truncated]
```

#### 165. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L5774` → after: `L5774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R5774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L5774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L5774) · [Before (L5774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L5774)

```diff
-       return LF ? ++yF : UF.shift(), FF.d = UF, FF.e = yF, cU ? UZ(FF, rF.precision) : FF
+       return LI ? ++eI : aI.shift(), II.d = aI, II.e = eI, ja ? aK(II, yI.precision) : II
```

#### 166. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L5778` → after: `L5778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R5778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L5778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L5778) · [Before (L5778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L5778)

```diff
-       return yF = new EF(yF), void 0 === FF ? yF : (xU(FF, 0, KU), void 0 === LF ? LF = EF.rounding : xU(LF, 0, 8), UZ(yF, FF + FZ(yF) + 1, LF))
+       return eI = new AI(eI), void 0 === II ? eI : (Pa(II, 0, Za), void 0 === LI ? LI = AI.rounding : Pa(LI, 0, 8), aK(eI, II + IK(eI) + 1, LI))
```

#### 167. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L5786` → after: `L5786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R5786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L5786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L5786) · [Before (L5786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L5786)

```diff
-       return void 0 === FF ? pZ(VF) : (xU(FF, 0, KU), void 0 === LF ? LF = UF.rounding : xU(LF, 0, 8), yF = pZ((EF = UZ(new UF(VF), FF + FZ(VF) + 1, LF)).abs(), !1, FF + FZ(EF) + 1), VF.isneg() && !VF.isZero() ? "-" + yF : yF)
+       return void 0 === II ? SK(XI) : (Pa(II, 0, Za), void 0 === LI ? LI = aI.rounding : Pa(LI, 0, 8), eI = SK((AI = aK(new aI(XI), II + IK(XI) + 1, LI)).abs(), !1, II + IK(AI) + 1), XI.isneg() && !XI.isZero() ? "-" + eI : eI)
```

#### 168. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L5805` → after: `L5805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R5805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L5805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L5805) · [Before (L5805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L5805)

```diff
-         if ((yF = HF < 0 ? -HF : HF) <= lU) {
+         if ((eI = GI < 0 ? -GI : GI) <= Ra) {
```

#### 169. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L5863` → after: `L5863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R5863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L5863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L5863) · [Before (L5863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L5863)

```diff
-             NF = 0, (pF = LF(XF, GF, RF, eF)) < 0 ? (bF = GF[0], RF != eF && (bF = bF * SU + (GF[1] || 0)), (NF = bF / aF | 0) > 1 ? (NF >= SU && (NF = SU - 1), 1 == (pF = LF(rF = FF(XF, NF), GF, AF = rF.length, eF = GF.length)) && (NF--, yF(rF, RF < AF ? qF : XF, AF))) : (0 == N … [truncated]
+             uI = 0, (SI = LI(FI, cI, wI, JI)) < 0 ? (BI = cI[0], wI != JI && (BI = BI * ra + (cI[1] || 0)), (uI = BI / CI | 0) > 1 ? (uI >= ra && (uI = ra - 1), 1 == (SI = LI(yI = II(FI, uI), cI, TI = yI.length, JI = cI.length)) && (uI--, eI(yI, wI < TI ? mI : FI, TI))) : (0 == u … [truncated]
```

#### 170. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L5944` → after: `L5944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R5944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L5944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L5944) · [Before (L5944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L5944)

```diff
-       if (0 == EF ? (rF.length = NF, UF = 1, NF--) : (rF.length = NF + 1, UF = oU(10, 7 - EF), rF[NF] = VF > 0 ? (HF / oU(10, ZF - VF) % oU(10, VF) | 0) * UF : 0), uF)
+       if (0 == AI ? (yI.length = uI, aI = 1, uI--) : (yI.length = uI + 1, aI = xa(10, 7 - AI), yI[uI] = XI > 0 ? (GI / xa(10, KI - XI) % xa(10, XI) | 0) * aI : 0), fI)
```

#### 171. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L5989` → after: `L5989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R5989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L5989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L5989) · [Before (L5989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L5989)

```diff
-       return LF ? (yF && (EF = yF - ZF) > 0 ? UF = UF.charAt(0) + "." + UF.slice(1) + yZ(EF) : ZF > 1 && (UF = UF.charAt(0) + "." + UF.slice(1)), UF = UF + (VF < 0 ? "e" : "e+") + VF) : VF < 0 ? (UF = "0." + yZ(-VF - 1) + UF, yF && (EF = yF - ZF) > 0 && (UF += yZ(EF))) : VF >= ZF … [truncated]
+       return LI ? (eI && (AI = eI - KI) > 0 ? aI = aI.charAt(0) + "." + aI.slice(1) + eK(AI) : KI > 1 && (aI = aI.charAt(0) + "." + aI.slice(1)), aI = aI + (XI < 0 ? "e" : "e+") + XI) : XI < 0 ? (aI = "0." + eK(-XI - 1) + aI, eI && (AI = eI - KI) > 0 && (aI += eK(AI))) : XI >= KI … [truncated]
```

#### 172. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6240` → after: `L6240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6240) · [Before (L6240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6240)

```diff
-             if (null == yF) return console.warn(`Unexpected currency ${LF}`), FF;
+             if (null == eI) return console.warn(`Unexpected currency ${LI}`), II;
```

#### 173. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6336` → after: `L6336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6336) · [Before (L6336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6336)

```diff
-           return FF ? "Symbol(src)_1." + FF : ""
+           return II ? "Symbol(src)_1." + II : ""
```

#### 174. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6432` → after: `L6432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6432) · [Before (L6432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6432)

```diff
-         return this.__data__[FF] = CL && void 0 === LF ? yF : LF, this
+         return this.__data__[II] = HL && void 0 === LI ? eI : LI, this
```

#### 175. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6498` → after: `L6498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6498) · [Before (L6498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6498)

```diff
-         return yF && yF == EF ? FF : void 0
+         return eI && eI == AI ? II : void 0
```

#### 176. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6506` → after: `L6506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6506) · [Before (L6506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6506)

```diff
-         return FF === LF || (null == FF || null == LF || !Vy(FF) && !Uy(LF) ? FF !== FF && LF !== LF : function(FF, LF, yF, EF, VF, NF) {
+         return II === LI || (null == II || null == LI || !Xe(II) && !ae(LI) ? II !== II && LI !== LI : function(II, LI, eI, AI, XI, uI) {
```

#### 177. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6511` → after: `L6511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6511) · [Before (L6511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6511)

```diff
-           JF || (aF = (aF = oL(FF)) == UF ? CF : aF), QF || (RF = (RF = oL(LF)) == UF ? CF : RF);
+           vI || (CI = (CI = xL(II)) == aI ? HI : CI), pI || (wI = (wI = xL(LI)) == aI ? HI : wI);
```

#### 178. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6517` → after: `L6517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6517) · [Before (L6517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6517)

```diff
-               case wF:
+               case dI:
```

#### 179. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6520` → after: `L6520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6520) · [Before (L6520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6520)

```diff
-               case MF:
+               case zI:
```

#### 180. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6522-L6524` → after: `L6522-L6524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6522-L6524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6522-L6524) · [Before (L6522-L6524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6522-L6524)

```diff
-               case pF:
-               case uF:
-               case AF:
+               case SI:
+               case fI:
+               case TI:
```

#### 181. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6526` → after: `L6526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6526) · [Before (L6526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6526)

```diff
-               case HF:
+               case GI:
```

#### 182. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6528-L6529` → after: `L6528-L6529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6528-L6529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6528-L6529) · [Before (L6528-L6529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6528-L6529)

```diff
-               case GF:
-               case bF:
+               case cI:
+               case BI:
```

#### 183. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6531` → after: `L6531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6531) · [Before (L6531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6531)

```diff
-               case rF:
+               case yI:
```

#### 184. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6533` → after: `L6533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6533) · [Before (L6533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6533)

```diff
-               case eF:
+               case JI:
```

#### 185. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6541` → after: `L6541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6541) · [Before (L6541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6541)

```diff
-               case vF:
+               case hI:
```

#### 186. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6564` → after: `L6564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6564) · [Before (L6564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6564)

```diff
-               if (!(ZF ? AF in LF : iF.call(LF, AF))) return !1
+               if (!(KI ? TI in LI : kI.call(LI, TI))) return !1
```

#### 187. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6591` → after: `L6591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6591) · [Before (L6591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6591)

```diff
-         return !(!Vy(FF) || (LF = FF, xF && xF in LF)) && (yy(FF) || BF(FF) ? FL : tF).test(xL(FF));
+         return !(!Xe(II) || (LI = II, PI && PI in LI)) && (ee(II) || EI(II) ? IL : WI).test(PL(II));
```

#### 188. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6596` → after: `L6596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6596) · [Before (L6596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6596)

```diff
-         return "function" == typeof FF ? FF : null == FF ? Ny : "object" == typeof FF ? Fy(FF) ? (LF = FF[0], yF = FF[1], SL(LF) && lL(yF) ? OL(YL(LF), yF) : function(FF) {
+         return "function" == typeof II ? II : null == II ? ue : "object" == typeof II ? Ie(II) ? (LI = II[0], eI = II[1], rL(LI) && RL(eI) ? qL(gL(LI), eI) : function(II) {
```

#### 189. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6599` → after: `L6599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6599) · [Before (L6599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6599)

```diff
-             return void 0 === EF ? yF : EF
+             return void 0 === AI ? eI : AI
```

#### 190. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6666` → after: `L6666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6666) · [Before (L6666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6666)

```diff
-         return Fy(FF) ? FF : jL(FF)
+         return Ie(II) ? II : tL(II)
```

#### 191. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6678` → after: `L6678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6678) · [Before (L6678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6678)

```diff
-           AF = 1 & VF ? new gL : void 0;
+           TI = 1 & XI ? new UL : void 0;
```

#### 192. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6707` → after: `L6707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6707) · [Before (L6707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6707)

```diff
-           return "string" == LF || "number" == LF || "symbol" == LF || "boolean" == LF ? "__proto__" !== FF : null === FF
+           return "string" == LI || "number" == LI || "symbol" == LI || "boolean" == LI ? "__proto__" !== II : null === II
```

#### 193. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6715` → after: `L6715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6715) · [Before (L6715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6715)

```diff
-         return WL(yF) ? yF : void 0
+         return NL(eI) ? eI : void 0
```

#### 194. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6722` → after: `L6722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6722) · [Before (L6722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6722)

```diff
-         return !!(LF = null == LF ? EF : LF) && ("number" == typeof FF || XF.test(FF)) && FF > -1 && FF % 1 == 0 && FF < LF
+         return !!(LI = null == LI ? AI : LI) && ("number" == typeof II || FI.test(II)) && II > -1 && II % 1 == 0 && II < LI
```

#### 195. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6744` → after: `L6744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6744) · [Before (L6744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6744)

```diff
-           case JL:
+           case vL:
```

#### 196. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6746` → after: `L6746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6746) · [Before (L6746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6746)

```diff
-           case GL:
+           case cL:
```

#### 197. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6748` → after: `L6748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6748) · [Before (L6748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6748)

```diff
-           case eL:
+           case JL:
```

#### 198. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6750` → after: `L6750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6750) · [Before (L6750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6750)

```diff
-           case bL:
+           case BL:
```

#### 199. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6752` → after: `L6752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6752) · [Before (L6752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6752)

```diff
-           case vL:
+           case hL:
```

#### 200. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6857` → after: `L6857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6857) · [Before (L6857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6857)

```diff
-             yF = VF ? Fy(FF) ? new UF : [] : yy(UF) && Vy(EF = EL(FF)) ? VL(EF) : {}
+             eI = XI ? Ie(II) ? new aI : [] : ee(aI) && Xe(AI = AL(II)) ? XL(AI) : {}
```

#### 201. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6859` → after: `L6859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6859) · [Before (L6859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6859)

```diff
-         return (VF ? hF : PL)(FF, (function(FF, EF, VF) {
+         return (XI ? iI : nL)(II, (function(II, AI, XI) {
```

#### 202. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6866` → after: `L6866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/213.js#L6866) · [Before (L6866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/213.js#L6866)

```diff
-       g: bZ
+       n: BK
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/214.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/214.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352)

#### 1. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/214.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/214.js#L4)

```diff
-   10455: (FF, LF, yF) => {
+   10271: (II, LI, eI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/214.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/214.js#L9-L13)

```diff
-     var EF = yF(1758),
-       VF = yF(1437),
-       UF = yF(6452),
-       ZF = yF(698),
-       pF = yF(2357);
+     var AI = eI(1704),
+       XI = eI(1420),
+       aI = eI(6325),
+       KI = eI(725),
+       SI = eI(2271);
```

#### 3. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L19-L20` → after: `L19-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L19-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/214.js#L19-L20) · [Before (L19-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/214.js#L19-L20)

```diff
-         await (0, VF.c)(uF, {}, !1);
-         for (let FF = 0; FF < 50 && !window.$msstart; FF++) await (0, ZF.M)(100)
+         await (0, XI.b)(fI, {}, !1);
+         for (let II = 0; II < 50 && !window.$msstart; II++) await (0, KI.L)(100)
```

#### 4. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/214.js#L26) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/214.js#L26)

```diff
-         if (null !== (0, pF.c)()) return new rF;
+         if (null !== (0, SI.b)()) return new yI;
```

#### 5. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/214.js#L28) · [Before (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/214.js#L28)

```diff
-           await Promise.race([NF(), (0, ZF.M)(1e4).then((() => {
+           await Promise.race([uI(), (0, KI.L)(1e4).then((() => {
```

#### 6. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/214.js#L34) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/214.js#L34)

```diff
-         return window.$msstart ? new rF : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
+         return window.$msstart ? new yI : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
```

#### 7. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/214.js#L37) · [Before (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/214.js#L37)

```diff
-         const FF = (0, pF.c)();
+         const II = (0, SI.b)();
```

#### 8. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/214.js#L40) · [Before (L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/214.js#L40)

```diff
-           return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, ZF.M)(1e4).then((() => {
+           return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, KI.L)(1e4).then((() => {
```

#### 9. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/214.js#L49) · [Before (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/214.js#L49)

```diff
-         return null !== (FF = (0, pF.c)()) && void 0 !== FF ? FF : await window.$msstart.signInAsync()
+         return null !== (II = (0, SI.b)()) && void 0 !== II ? II : await window.$msstart.signInAsync()
```

#### 10. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/214.js#L110) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/214.js#L110)

```diff
-     class GF extends EF.b {
+     class cI extends AI.d {
```

#### 11. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/214.js#L129) · [Before (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/214.js#L129)

```diff
-         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,UF.b)(FF)}: msn placement is already showing so not requesting`);
+         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,aI.b)(II)}: msn placement is already showing so not requesting`);
```

#### 12. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/214.js#L131) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/214.js#L131)

```diff
-         if ((0, ZF.J)(LF)) return void console.warn(`AD ${(0,UF.b)(FF)}: no msn placement is configured for this bloxd placement so not showing any ad`);
+         if ((0, KI.G)(LI)) return void console.warn(`AD ${(0,aI.b)(II)}: no msn placement is configured for this bloxd placement so not showing any ad`);
```

#### 13. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L146-L147` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L146-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/214.js#L146-L147) · [Before (L146-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/214.js#L146-L147)

```diff
-           console.log(`AD ${(0,UF.b)(FF)}: Attempting to show msn units: `, yF);
-           const LF = yF.map((FF => `${FF.placement}:${FF.width}x${FF.height}`));
+           console.log(`AD ${(0,aI.b)(II)}: Attempting to show msn units: `, eI);
+           const LI = eI.map((II => `${II.placement}:${II.width}x${II.height}`));
```

#### 14. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/214.js#L151) · [Before (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/214.js#L151)

```diff
-               console.log(`AD ${(0,UF.b)(FF)}: Successfully request msn banner ad`)
+               console.log(`AD ${(0,aI.b)(II)}: Successfully request msn banner ad`)
```

#### 15. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/214.js#L153) · [Before (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/214.js#L153)

```diff
-               console.log(`AD ${(0,UF.b)(FF)}: Error while requesting msn banner ad`, LF)
+               console.log(`AD ${(0,aI.b)(II)}: Error while requesting msn banner ad`, LI)
```

#### 16. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L156` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/214.js#L156) · [Before (L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/214.js#L156)

```diff
-         } else console.warn(`AD ${(0,UF.b)(FF)}: couldn't find an msn unit that fit screen size`)
+         } else console.warn(`AD ${(0,aI.b)(II)}: couldn't find an msn unit that fit screen size`)
```

#### 17. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/214.js#L159) · [Before (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/214.js#L159)

```diff
-         null !== this.currentlyShowingBannerPlacement && (0, UF.b)(FF) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,UF.b)(FF)}: Attempting to clear msn banner ads for banner`, FF), await this.clearAllBannerAds())
+         null !== this.currentlyShowingBannerPlacement && (0, aI.b)(II) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,aI.b)(II)}: Attempting to clear msn banner ads for banner`, II), await this.clearAllBannerAds())
```

#### 18. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L173` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/214.js#L173) · [Before (L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/214.js#L173)

```diff
-           console.error(`AD: Error while playing MSN ${FF} ad: `, LF), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), yF()
+           console.error(`AD: Error while playing MSN ${II} ad: `, LI), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), eI()
```

#### 19. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/214.js#L176) · [Before (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/214.js#L176)

```diff
-           console.log(`AD: Attempting to play MSN ${FF} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
+           console.log(`AD: Attempting to play MSN ${II} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
```

#### 20. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L181` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/214.js#L181) · [Before (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/214.js#L181)

```diff
-               this.clearAllBannerAds(), await EF.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${FF} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), LF()
+               this.clearAllBannerAds(), await AI.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${II} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), LI()
```

#### 21. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L189` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/214.js#L189) · [Before (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/214.js#L189)

```diff
-         } else EF(`AD: Can't play MSN ${FF} ad because sdk is not loaded`)
+         } else AI(`AD: Can't play MSN ${II} ad because sdk is not loaded`)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/215.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/215.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17)

#### 1. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/215.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/215.js#L4)

```diff
-   10457: (FF, LF, yF) => {
+   10278: (II, LI, eI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/215.js#L8-L10) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/215.js#L8-L10)

```diff
-     var EF = yF(1758),
-       VF = yF(1437);
-     class UF extends EF.b {
+     var AI = eI(1704),
+       XI = eI(1420);
+     class aI extends AI.d {
```

#### 3. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/215.js#L49) · [Before (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/215.js#L49)

```diff
-         }, await (0, VF.c)("https://html5.api.gamedistribution.com/main.min.js", {
+         }, await (0, XI.b)("https://html5.api.gamedistribution.com/main.min.js", {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/216.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/216.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc)

#### 1. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/216.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/216.js#L4)

```diff
-   10465: (FF, LF, yF) => {
+   10287: (II, LI, eI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/216.js#L8-L10) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/216.js#L8-L10)

```diff
-     var EF = yF(1758),
-       VF = yF(1437);
-     class UF extends EF.b {
+     var AI = eI(1704),
+       XI = eI(1420);
+     class aI extends AI.d {
```

#### 3. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/216.js#L27) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/216.js#L27)

```diff
-         return await (0, VF.c)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, VF.c)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new UF
+         return await (0, XI.b)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, XI.b)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new aI
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/217.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/217.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0)

#### 1. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L4)

```diff
-   10468: (FF, LF, yF) => {
+   10292: (II, LI, eI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L8-L17` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L8-L17) · [Before (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L8-L17)

```diff
-     var EF = yF(1758),
-       VF = yF(15),
-       UF = yF(7180),
-       ZF = yF(2309),
-       pF = yF(2340),
-       uF = yF(865),
-       HF = yF(10470),
-       NF = yF(1968),
-       rF = yF(1980),
-       AF = yF(1973);
+     var AI = eI(1704),
+       XI = eI(26),
+       aI = eI(7041),
+       KI = eI(2225),
+       SI = eI(2260),
+       fI = eI(894),
+       GI = eI(10297),
+       uI = eI(1893),
+       yI = eI(1897),
+       TI = eI(1895);
```

#### 3. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L24) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L24)

```diff
-           durationMs: (0, AF.e)(LF, uF.jb),
+           durationMs: (0, TI.c)(LI, fI.hb),
```

#### 4. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L28) · [Before (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L28)

```diff
-           ...(0, NF.d)()
+           ...(0, uI.c)()
```

#### 5. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L64) · [Before (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L64)

```diff
-               return FF instanceof pF.b ? "timeout" === FF.code ? "timeout" : JF.has(FF.code) ? "refused" : "error" : "error"
+               return II instanceof SI.e ? "timeout" === II.code ? "timeout" : vI.has(II.code) ? "refused" : "error" : "error"
```

#### 6. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L75) · [Before (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L75)

```diff
-     }(0, HF.d)((function(FF) {
+     }(0, GI.e)((function(II) {
```

#### 7. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L78-L80` → after: `L78-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L78-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L78-L80) · [Before (L78-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L78-L80)

```diff
-     var MF = yF(784),
-       wF = yF(6452),
-       aF = yF(2360);
+     var zI = eI(813),
+       dI = eI(6325),
+       CI = eI(2277);
```

#### 8. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L84) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L84)

```diff
-       fF = new Set(uF.c);
+       sI = new Set(fI.b);
```

#### 9. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L91) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L91)

```diff
-         LF ? this.br(FF, "load", "superseded", null) : this.lastEventAtMs.set(FF, performance.now())
+         LI ? this.report(II, "load", "superseded", null) : this.lastEventAtMs.set(II, performance.now())
```

#### 10. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L94) · [Before (L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L94)

```diff
-         LF && this.br(FF, "load", "closed", null)
+         LI && this.report(II, "load", "closed", null)
```

#### 11. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L100` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L100) · [Before (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L100)

```diff
-           Ar: ZF
+           my: KI
```

#### 12. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L111` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L111) · [Before (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L111)

```diff
-           return void 0 !== VF && fF.has(VF) ? VF : "other"
+           return void 0 !== XI && sI.has(XI) ? XI : "other"
```

#### 13. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L113-L115` → after: `L113-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L113-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L113-L115) · [Before (L113-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L113-L115)

```diff
-         this.br(FF, pF, uF, EF), this.lastEventAtMs.set(FF, performance.now())
-       }
-       br(FF, LF, EF, VF) {
+         this.report(II, SI, fI, AI), this.lastEventAtMs.set(II, performance.now())
+       }
+       report(II, LI, AI, XI) {
```

#### 14. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L124-L127` → after: `L124-L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L124-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L124-L127) · [Before (L124-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L124-L127)

```diff
-             durationMs: (0, AF.e)(CF - (null !== (HF = this.lastEventAtMs.get(FF)) && void 0 !== HF ? HF : CF), uF.jb),
-             elementValue: `${UF}:${LF}:${EF}`,
-             ...(0, NF.d)()
-           }), null !== VF && "kept_dropped" !== EF && (ZF = `${UF}_${EF}`, pF = VF, Promise.resolve().then((() => yF(2426))).then((FF => {
+             durationMs: (0, TI.c)(HI - (null !== (GI = this.lastEventAtMs.get(II)) && void 0 !== GI ? GI : HI), fI.hb),
+             elementValue: `${aI}:${LI}:${AI}`,
+             ...(0, uI.c)()
+           }), null !== XI && "kept_dropped" !== AI && (KI = `${aI}_${AI}`, SI = XI, Promise.resolve().then((() => eI(2337))).then((II => {
```

#### 15. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L140-L142` → after: `L140-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L140-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L140-L142) · [Before (L140-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L140-L142)

```diff
-     var XF = yF(5743),
-       kF = yF(439),
-       PF = yF(6063);
+     var FI = eI(5609),
+       lI = eI(441),
+       nI = eI(5907);
```

#### 16. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L146-L147` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L146-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L146-L147) · [Before (L146-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L146-L147)

```diff
-         UF = yF >= EF ? (EF - yF) / 2 : kF.b.clamp(VF, 0, EF - yF);
-       return kF.b.clamp(UF, Math.min(FF, LF - yF), Math.max(FF, LF - yF))
+         aI = eI >= AI ? (AI - eI) / 2 : lI.d.clamp(XI, 0, AI - eI);
+       return lI.d.clamp(aI, Math.min(II, LI - eI), Math.max(II, LI - eI))
```

#### 17. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L175` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L175) · [Before (L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L175)

```diff
-     class DF extends EF.b {
+     class MI extends AI.d {
```

#### 18. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L192-L193` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L192-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L192-L193) · [Before (L192-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L192-L193)

```diff
-               Ar: this.isPlacementKept(LF)
-             }, yF, EF), !this.isPlacementUp(LF)) return VF && (0, aF.k)(yF), void console.debug(`AD ${LF}: AdMob banner report for a banner no longer up, ignored: shown=${yF} ${EF}`);
+               my: this.isPlacementKept(LI)
+             }, eI, AI), !this.isPlacementUp(LI)) return XI && (0, CI.n)(eI), void console.debug(`AD ${LI}: AdMob banner report for a banner no longer up, ignored: shown=${eI} ${AI}`);
```

#### 19. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L195` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L195) · [Before (L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L195)

```diff
-           this.bannerFirstResponseSeen.add(LF), yF ? this.filledPlacements.add(LF) : (this.filledPlacements.delete(LF), this.dropKeptAdsOf(LF, EF)), ZF ? ((0, aF.k)(yF), yF ? console.log(`AD ${LF}: AdMob banner loaded`) : console.warn(`AD ${LF}: AdMob banner failed to load: ${EF} … [truncated]
+           this.bannerFirstResponseSeen.add(LI), eI ? this.filledPlacements.add(LI) : (this.filledPlacements.delete(LI), this.dropKeptAdsOf(LI, AI)), KI ? ((0, CI.n)(eI), eI ? console.log(`AD ${LI}: AdMob banner loaded`) : console.warn(`AD ${LI}: AdMob banner failed to load: ${AI} … [truncated]
```

#### 20. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L200` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L200) · [Before (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L200)

```diff
-         return console.log(`AD: AdMobSDK initialised for ${FF}`), new DF(FF)
+         return console.log(`AD: AdMobSDK initialised for ${II}`), new MI(II)
```

#### 21. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L203` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L203) · [Before (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L203)

```diff
-         return this.fullScreenAdsInFlight++, VF.b.set({
+         return this.fullScreenAdsInFlight++, XI.e.set({
```

#### 22. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L206` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L206) · [Before (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L206)

```diff
-           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (VF.b.set({
+           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (XI.e.set({
```

#### 23. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L208` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L208) · [Before (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L208)

```diff
-           }), UF.e.recoverAudio())
+           }), aI.d.recoverAudio())
```

#### 24. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L222` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L222) · [Before (L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L222)

```diff
-           console.warn(`AD ${yF}: AdMob rewarded failed:`, FF), LF()
+           console.warn(`AD ${eI}: AdMob rewarded failed:`, II), LI()
```

#### 25. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L249` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L249) · [Before (L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L249)

```diff
-           console.warn(`AD ${EF}: AdMob interstitial failed:`, LF), FF()
+           console.warn(`AD ${AI}: AdMob interstitial failed:`, LI), II()
```

#### 26. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L270` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L270) · [Before (L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L270)

```diff
-           console.log(`AD ${LF}: AdMob interstitial skipped, ${yF?"stopped loading":"already showing or settled"}`)
+           console.log(`AD ${LI}: AdMob interstitial skipped, ${eI?"stopped loading":"already showing or settled"}`)
```

#### 27. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L272` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L272) · [Before (L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L272)

```diff
-           console.warn(`AD ${LF}: AdMob interstitial cancel failed:`, FF)
+           console.warn(`AD ${LI}: AdMob interstitial cancel failed:`, II)
```

#### 28. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L281) · [Before (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L281)

```diff
-         if (!VF) return console.warn(`AD ${yF}: AdMob renderBanner called but div ${FF.divId} is not in DOM`), void this.clearKeptBanner(FF);
+         if (!XI) return console.warn(`AD ${eI}: AdMob renderBanner called but div ${II.divId} is not in DOM`), void this.clearKeptBanner(II);
```

#### 29. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L285) · [Before (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L285)

```diff
-         if (0 === pF || 0 === uF) return console.warn(`AD ${yF}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(FF);
+         if (0 === SI || 0 === fI) return console.warn(`AD ${eI}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(II);
```

#### 30. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L288` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L288) · [Before (L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L288)

```diff
-           console.log(`AD ${yF}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${UF.width}x${UF.height} slot`);
+           console.log(`AD ${eI}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${aI.width}x${aI.height} slot`);
```

#### 31. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L295` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L295) · [Before (L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L295)

```diff
-           CF = null !== (LF = HF.find((FF => FF.width === (null === AF || void 0 === AF ? void 0 : AF.width) && FF.height === AF.height))) && void 0 !== LF ? LF : HF[0],
+           HI = null !== (LI = GI.find((II => II.width === (null === TI || void 0 === TI ? void 0 : TI.width) && II.height === TI.height))) && void 0 !== LI ? LI : GI[0],
```

#### 32. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L306-L310` → after: `L306-L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L306-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L306-L310) · [Before (L306-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L306-L310)

```diff
-             return ZF.left >= -1 && ZF.top >= -1 && ZF.right <= yF.width + 1 && ZF.bottom <= yF.height + 1 ? (0, PF.i)(ZF, LF.width * EF / 2, LF.height * EF / 2) : {
-               left: kF.b.clamp(FF.left, 0, yF.width),
-               top: kF.b.clamp(FF.top, 0, yF.height),
-               right: kF.b.clamp(FF.right, 0, yF.width),
-               bottom: kF.b.clamp(FF.bottom, 0, yF.height)
+             return KI.left >= -1 && KI.top >= -1 && KI.right <= eI.width + 1 && KI.bottom <= eI.height + 1 ? (0, nI.j)(KI, LI.width * AI / 2, LI.height * AI / 2) : {
+               left: lI.d.clamp(II.left, 0, eI.width),
+               top: lI.d.clamp(II.top, 0, eI.height),
+               right: lI.d.clamp(II.right, 0, eI.width),
+               bottom: lI.d.clamp(II.bottom, 0, eI.height)
```

#### 33. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L322) · [Before (L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L322)

```diff
-         this.keptBloxdIds.delete(yF), this.bannerPlacementByBloxdId.set(yF, EF), this.renderedDivByBloxdId.set(yF, FF.divId), this.loadedUnitByBloxdId.set(yF, CF), console.log(`AD ${yF}: AdMob renderBanner placementId=${EF}${rF?" (kept ad)":""} unit=${CF.width}x${CF.height} box=` … [truncated]
+         this.keptBloxdIds.delete(eI), this.bannerPlacementByBloxdId.set(eI, AI), this.renderedDivByBloxdId.set(eI, II.divId), this.loadedUnitByBloxdId.set(eI, HI), console.log(`AD ${eI}: AdMob renderBanner placementId=${AI}${yI?" (kept ad)":""} unit=${HI.width}x${HI.height} box=` … [truncated]
```

#### 34. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L333` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L333) · [Before (L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L333)

```diff
-         EF === FF.divId ? (console.log(`AD ${LF}: AdMob clearBanner placementId=${yF}`), this.dropBanner(LF, yF)) : console.log(`AD ${LF}: AdMob clearBanner for ${FF.divId} ignored: the slot's banner is ${EF}'s`)
+         AI === II.divId ? (console.log(`AD ${LI}: AdMob clearBanner placementId=${eI}`), this.dropBanner(LI, eI)) : console.log(`AD ${LI}: AdMob clearBanner for ${II.divId} ignored: the slot's banner is ${AI}'s`)
```

#### 35. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L346` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L346) · [Before (L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L346)

```diff
-         return !(void 0 === yF || !this.filledPlacements.has(yF) || !ZF.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(LF), console.log(`AD ${LF}: AdMob hides its banner, keeping the ad, placementId=${yF}`), ZF.appBridge.emit("ads.hideBanner", {
+         return !(void 0 === eI || !this.filledPlacements.has(eI) || !KI.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(LI), console.log(`AD ${LI}: AdMob hides its banner, keeping the ad, placementId=${eI}`), KI.appBridge.emit("ads.hideBanner", {
```

#### 36. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L354` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L354) · [Before (L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L354)

```diff
-         this.keptBloxdIds.has(LF) && void 0 !== yF && (console.log(`AD ${LF}: AdMob drops its kept ad, placementId=${yF}`), this.dropBanner(LF, yF))
+         this.keptBloxdIds.has(LI) && void 0 !== eI && (console.log(`AD ${LI}: AdMob drops its kept ad, placementId=${eI}`), this.dropBanner(LI, eI))
```

#### 37. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L367` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L367) · [Before (L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L367)

```diff
-         for (const yF of this.keptBloxdIds) this.bannerPlacementByBloxdId.get(yF) === FF && (console.log(`AD ${yF}: AdMob drops its kept ad (${LF}), placementId=${FF}`), this.dropBanner(yF, FF))
+         for (const eI of this.keptBloxdIds) this.bannerPlacementByBloxdId.get(eI) === II && (console.log(`AD ${eI}: AdMob drops its kept ad (${LI}), placementId=${II}`), this.dropBanner(eI, II))
```

#### 38. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L374` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L374) · [Before (L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L374)

```diff
-   10470: (FF, LF, yF) => {
+   10297: (II, LI, eI) => {
```

#### 39. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L377` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/217.js#L377) · [Before (L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/217.js#L377)

```diff
-       d: () => VF
+       e: () => XI
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/218.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/218.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b)

#### 1. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/218.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/218.js#L4)

```diff
-   10479: (FF, LF, yF) => {
+   10307: (II, LI, eI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/218.js#L8-L10) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/218.js#L8-L10)

```diff
-     var EF = yF(1758),
-       VF = yF(1437);
-     class UF extends EF.b {
+     var AI = eI(1704),
+       XI = eI(1420);
+     class aI extends AI.d {
```

#### 3. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/218.js#L23) · [Before (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/218.js#L23)

```diff
-         }), await (0, VF.c)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
+         }), await (0, XI.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/219.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/219.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217)

#### 1. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/219.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/219.js#L4)

```diff
-   10484: (FF, LF, yF) => {
+   10313: (II, LI, eI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/219.js#L8-L9) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/219.js#L8-L9)

```diff
-     var EF = yF(1758),
-       VF = yF(1437);
+     var AI = eI(1704),
+       XI = eI(1420);
```

#### 3. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/219.js#L14) · [Before (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/219.js#L14)

```diff
-     class ZF extends EF.b {
+     class KI extends AI.d {
```

#### 4. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/219.js#L21) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/219.js#L21)

```diff
-         }, await (0, VF.c)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new ZF
+         }, await (0, XI.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new KI
```

#### 5. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/219.js#L39) · [Before (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/219.js#L39)

```diff
-         return `pb-slot-bloxdio-${LF}-${yF}${FF>1?`-${FF}`:""}`
+         return `pb-slot-bloxdio-${LI}-${eI}${II>1?`-${II}`:""}`
```

#### 6. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/219.js#L48) · [Before (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/219.js#L48)

```diff
-             console.error(`AD: Error while playing Aditude video ad: ${FF}:`, LF), ZF(), yF()
+             console.error(`AD: Error while playing Aditude video ad: ${II}:`, LI), KI(), eI()
```

#### 7. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/219.js#L50) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/219.js#L50)

```diff
-         if (console.log(`AD: Requesting Aditude ${FF} ad`), void 0 === (null === (EF = window.tude) || void 0 === EF ? void 0 : EF.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${FF} ad playing`), void pF("Aditude ad lib not loaded", null);
+         if (console.log(`AD: Requesting Aditude ${II} ad`), void 0 === (null === (AI = window.tude) || void 0 === AI ? void 0 : AI.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${II} ad playing`), void SI("Aditude ad lib not loaded", null);
```

#### 8. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/219.js#L60) · [Before (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/219.js#L60)

```diff
-                 console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${FF} ad`), ZF(), LF()
+                 console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${II} ad`), KI(), LI()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/220.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/220.js` (637 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc)

#### 1. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L1) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L1)

```diff
- /*! For license information please see txy4so.220.89868ac5.chunk.js.LICENSE.txt */
+ /*! For license information please see 72s1ex.220.db40cdf2.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L5-L7` → after: `L5-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L5-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L5-L7) · [Before (L5-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L5-L7)

```diff
-   10505: (FF, LF, yF) => {
-     var EF = yF(10508);
-     LF.e = {
+   10352: (II, LI, eI) => {
+     var AI = eI(10356);
+     LI.c = {
```

#### 3. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L11) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L11)

```diff
-     }, LF.h = LF.e, EF.prefix, EF.iconName, EF.width, EF.height, EF.aliases, EF.unicode, EF.svgPathData, EF.aliases
+     }, LI.e = LI.c, AI.prefix, AI.iconName, AI.width, AI.height, AI.aliases, AI.unicode, AI.svgPathData, AI.aliases
```

#### 4. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L13) · [Before (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L13)

```diff
-   10514: (FF, LF) => {
+   10358: (II, LI) => {
```

#### 5. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L18` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L18) · [Before (L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L18)

```diff
-     LF.d = {
+     LI.c = {
```

#### 6. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L22) · [Before (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L22)

```diff
-     }, LF.e = LF.d
+     }, LI.g = LI.c
```

#### 7. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L24-L25)

```diff
-   10516: (FF, LF, yF) => {
-     var EF = yF(10520);
+   10367: (II, LI, eI) => {
+     var AI = eI(10371);
```

#### 8. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L30) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L30)

```diff
-     }, LF.f = LF.b, EF.prefix, EF.iconName, EF.width, EF.height, EF.aliases, EF.unicode, EF.svgPathData, EF.aliases
+     }, LI.e = LI.b, AI.prefix, AI.iconName, AI.width, AI.height, AI.aliases, AI.unicode, AI.svgPathData, AI.aliases
```

#### 9. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L32) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L32)

```diff
-   10522: (FF, LF) => {
+   10374: (II, LI) => {
```

#### 10. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L37) · [Before (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L37)

```diff
-     LF.e = {
+     LI.d = {
```

#### 11. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L41) · [Before (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L41)

```diff
-     }, LF.i = LF.e
+     }, LI.f = LI.d
```

#### 12. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L43) · [Before (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L43)

```diff
-   10525: (FF, LF) => {
+   10383: (II, LI) => {
```

#### 13. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L52) · [Before (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L52)

```diff
-     }, LF.h = LF.e
+     }, LI.i = LI.e
```

#### 14. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L54) · [Before (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L54)

```diff
-   10520: (FF, LF) => {
+   10371: (II, LI) => {
```

#### 15. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L68) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L68)

```diff
-   10529: (FF, LF) => {
+   10390: (II, LI) => {
```

#### 16. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L73) · [Before (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L73)

```diff
-     LF.e = {
+     LI.b = {
```

#### 17. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L77) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L77)

```diff
-     }, LF.i = LF.e
+     }, LI.d = LI.b
```

#### 18. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L79` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L79) · [Before (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L79)

```diff
-   10534: (FF, LF) => {
+   10393: (II, LI) => {
```

#### 19. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L84) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L84)

```diff
-     LF.e = {
+     LI.d = {
```

#### 20. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L88) · [Before (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L88)

```diff
-     }, LF.h = LF.e
+     }, LI.e = LI.d
```

#### 21. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L90) · [Before (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L90)

```diff
-   10539: (FF, LF) => {
+   10399: (II, LI) => {
```

#### 22. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L95) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L95)

```diff
-     LF.e = {
+     LI.d = {
```

#### 23. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L99` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L99) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L99)

```diff
-     }, LF.g = LF.e
+     }, LI.e = LI.d
```

#### 24. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L101) · [Before (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L101)

```diff
-   10544: (FF, LF) => {
+   10401: (II, LI) => {
```

#### 25. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L106) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L106)

```diff
-     LF.d = {
+     LI.e = {
```

#### 26. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L110) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L110)

```diff
-     }, LF.h = LF.d
+     }, LI.f = LI.e
```

#### 27. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L112) · [Before (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L112)

```diff
-   10549: (FF, LF) => {
+   10406: (II, LI) => {
```

#### 28. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L117` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L117) · [Before (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L117)

```diff
-     LF.b = {
+     LI.c = {
```

#### 29. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L121` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L121) · [Before (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L121)

```diff
-     }, LF.e = LF.b
+     }, LI.d = LI.c
```

#### 30. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L123) · [Before (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L123)

```diff
-   10555: (FF, LF) => {
+   10410: (II, LI) => {
```

#### 31. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L128) · [Before (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L128)

```diff
-     LF.c = {
+     LI.d = {
```

#### 32. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L132) · [Before (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L132)

```diff
-     }, LF.g = LF.c
+     }, LI.f = LI.d
```

#### 33. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L134) · [Before (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L134)

```diff
-   10560: (FF, LF) => {
+   10419: (II, LI) => {
```

#### 34. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L148-L150` → after: `L148-L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L148-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L148-L150) · [Before (L148-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L148-L150)

```diff
-   10567: (FF, LF, yF) => {
-     var EF = yF(10569);
-     LF.c = {
+   10427: (II, LI, eI) => {
+     var AI = eI(10433);
+     LI.d = {
```

#### 35. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L154` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L154) · [Before (L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L154)

```diff
-     }, LF.g = LF.c, EF.prefix, EF.iconName, EF.width, EF.height, EF.aliases, EF.unicode, EF.svgPathData, EF.aliases
+     }, LI.h = LI.d, AI.prefix, AI.iconName, AI.width, AI.height, AI.aliases, AI.unicode, AI.svgPathData, AI.aliases
```

#### 36. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L156-L157` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L156-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L156-L157) · [Before (L156-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L156-L157)

```diff
-   10571: (FF, LF, yF) => {
-     var EF = yF(10578);
+   10437: (II, LI, eI) => {
+     var AI = eI(10443);
```

#### 37. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L164) · [Before (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L164)

```diff
-   10578: (FF, LF) => {
+   10443: (II, LI) => {
```

#### 38. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L178` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L178) · [Before (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L178)

```diff
-   10586: (FF, LF) => {
+   10450: (II, LI) => {
```

#### 39. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L192` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L192) · [Before (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L192)

```diff
-   10569: (FF, LF) => {
+   10433: (II, LI) => {
```

#### 40. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L206` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L206) · [Before (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L206)

```diff
-   10591: (FF, LF) => {
+   10454: (II, LI) => {
```

#### 41. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L211` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L211) · [Before (L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L211)

```diff
-     LF.b = {
+     LI.d = {
```

#### 42. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L215` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L215) · [Before (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L215)

```diff
-     }, LF.c = LF.b
+     }, LI.h = LI.d
```

#### 43. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L217` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L217) · [Before (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L217)

```diff
-   10598: (FF, LF) => {
+   10462: (II, LI) => {
```

#### 44. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L222` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L222) · [Before (L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L222)

```diff
-     LF.b = {
+     LI.e = {
```

#### 45. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L226` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L226) · [Before (L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L226)

```diff
-     }, LF.e = LF.b
+     }, LI.g = LI.e
```

#### 46. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L228` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L228) · [Before (L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L228)

```diff
-   10603: (FF, LF) => {
+   10467: (II, LI) => {
```

#### 47. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L232) · [Before (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L232)

```diff
-     LF.e = {
+     LI.b = {
```

#### 48. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L236` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L236) · [Before (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L236)

```diff
-     }, LF.f = LF.e
+     }, LI.e = LI.b
```

#### 49. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L238` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L238) · [Before (L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L238)

```diff
-   10608: (FF, LF) => {
+   10476: (II, LI) => {
```

#### 50. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L252) · [Before (L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L252)

```diff
-   10615: (FF, LF) => {
+   10478: (II, LI) => {
```

#### 51. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L256) · [Before (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L256)

```diff
-     LF.c = {
+     LI.b = {
```

#### 52. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L260` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L260) · [Before (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L260)

```diff
-     }, LF.d = LF.c
+     }, LI.c = LI.b
```

#### 53. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L262` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L262) · [Before (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L262)

```diff
-   10617: (FF, LF) => {
+   10484: (II, LI) => {
```

#### 54. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L270` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L270) · [Before (L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L270)

```diff
-     }, LF.f = LF.e
+     }, LI.h = LI.e
```

#### 55. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L272` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L272) · [Before (L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L272)

```diff
-   10624: (FF, LF) => {
+   10488: (II, LI) => {
```

#### 56. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L277` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L277) · [Before (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L277)

```diff
-     LF.d = {
+     LI.e = {
```

#### 57. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L281) · [Before (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L281)

```diff
-     }, LF.h = LF.d
+     }, LI.h = LI.e
```

#### 58. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L283` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L283) · [Before (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L283)

```diff
-   10632: (FF, LF) => {
+   10491: (II, LI) => {
```

#### 59. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L288` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L288) · [Before (L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L288)

```diff
-     LF.b = {
+     LI.d = {
```

#### 60. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L292` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L292) · [Before (L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L292)

```diff
-     }, LF.c = LF.b
+     }, LI.h = LI.d
```

#### 61. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L294` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L294) · [Before (L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L294)

```diff
-   10638: (FF, LF) => {
+   10493: (II, LI) => {
```

#### 62. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L299` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L299) · [Before (L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L299)

```diff
-     LF.c = {
+     LI.b = {
```

#### 63. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L303` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L303) · [Before (L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L303)

```diff
-     }, LF.g = LF.c
+     }, LI.e = LI.b
```

#### 64. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L305` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L305) · [Before (L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L305)

```diff
-   10646: (FF, LF) => {
+   10498: (II, LI) => {
```

#### 65. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L310` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L310) · [Before (L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L310)

```diff
-     LF.c = {
+     LI.e = {
```

#### 66. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L314` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L314) · [Before (L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L314)

```diff
-     }, LF.d = LF.c
+     }, LI.f = LI.e
```

#### 67. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L316` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L316) · [Before (L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L316)

```diff
-   10650: (FF, LF) => {
+   10503: (II, LI) => {
```

#### 68. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L330` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L330) · [Before (L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L330)

```diff
-   10656: (FF, LF) => {
+   10508: (II, LI) => {
```

#### 69. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L335` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L335) · [Before (L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L335)

```diff
-     LF.c = {
+     LI.e = {
```

#### 70. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L339` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L339) · [Before (L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L339)

```diff
-     }, LF.e = LF.c
+     }, LI.h = LI.e
```

#### 71. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L341` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L341) · [Before (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L341)

```diff
-   10659: (FF, LF) => {
+   10515: (II, LI) => {
```

#### 72. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L346` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L346) · [Before (L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L346)

```diff
-     LF.c = {
+     LI.d = {
```

#### 73. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L350` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L350) · [Before (L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L350)

```diff
-     }, LF.e = LF.c
+     }, LI.h = LI.d
```

#### 74. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L352` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L352) · [Before (L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L352)

```diff
-   10663: (FF, LF) => {
+   10523: (II, LI) => {
```

#### 75. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L356` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L356) · [Before (L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L356)

```diff
-     LF.d = {
+     LI.c = {
```

#### 76. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L360` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L360) · [Before (L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L360)

```diff
-     }, LF.e = LF.d
+     }, LI.f = LI.c
```

#### 77. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L362) · [Before (L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L362)

```diff
-   10667: (FF, LF) => {
+   10525: (II, LI) => {
```

#### 78. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L367` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L367) · [Before (L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L367)

```diff
-     LF.b = {
+     LI.d = {
```

#### 79. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L371` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L371) · [Before (L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L371)

```diff
-     }, LF.d = LF.b
+     }, LI.e = LI.d
```

#### 80. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L373` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L373) · [Before (L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L373)

```diff
-   10675: (FF, LF) => {
+   10534: (II, LI) => {
```

#### 81. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L387-L389` → after: `L387-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L387-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L387-L389) · [Before (L387-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L387-L389)

```diff
-   10670: (FF, LF, yF) => {
-     var EF = yF(10675);
-     LF.c = {
+   10529: (II, LI, eI) => {
+     var AI = eI(10534);
+     LI.b = {
```

#### 82. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L393` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L393) · [Before (L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L393)

```diff
-     }, LF.f = LF.c, EF.prefix, EF.iconName, EF.width, EF.height, EF.aliases, EF.unicode, EF.svgPathData, EF.aliases
+     }, LI.f = LI.b, AI.prefix, AI.iconName, AI.width, AI.height, AI.aliases, AI.unicode, AI.svgPathData, AI.aliases
```

#### 83. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L395` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L395) · [Before (L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L395)

```diff
-   10682: (FF, LF) => {
+   10538: (II, LI) => {
```

#### 84. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L400` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L400) · [Before (L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L400)

```diff
-     LF.e = {
+     LI.d = {
```

#### 85. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L404` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L404) · [Before (L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L404)

```diff
-     }, LF.i = LF.e
+     }, LI.f = LI.d
```

#### 86. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L406` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L406) · [Before (L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L406)

```diff
-   10688: (FF, LF) => {
+   10540: (II, LI) => {
```

#### 87. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L417` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L417) · [Before (L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L417)

```diff
-   10695: (FF, LF) => {
+   10545: (II, LI) => {
```

#### 88. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L422` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L422) · [Before (L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L422)

```diff
-     LF.e = {
+     LI.c = {
```

#### 89. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L426` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L426) · [Before (L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L426)

```diff
-     }, LF.f = LF.e
+     }, LI.f = LI.c
```

#### 90. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L428` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L428) · [Before (L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L428)

```diff
-   10700: (FF, LF) => {
+   10552: (II, LI) => {
```

#### 91. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L433` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L433) · [Before (L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L433)

```diff
-     LF.d = {
+     LI.b = {
```

#### 92. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L437` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L437) · [Before (L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L437)

```diff
-     }, LF.g = LF.d
+     }, LI.f = LI.b
```

#### 93. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L439` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L439) · [Before (L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L439)

```diff
-   10703: (FF, LF) => {
+   10560: (II, LI) => {
```

#### 94. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L444) · [Before (L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L444)

```diff
-     LF.b = {
+     LI.c = {
```

#### 95. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L448` → after: `L448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L448) · [Before (L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L448)

```diff
-     }, LF.e = LF.b
+     }, LI.d = LI.c
```

#### 96. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L450` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L450) · [Before (L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L450)

```diff
-   10711: (FF, LF) => {
+   10566: (II, LI) => {
```

#### 97. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L464` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L464) · [Before (L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L464)

```diff
-   10718: (FF, LF) => {
+   10573: (II, LI) => {
```

#### 98. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L469` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L469) · [Before (L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L469)

```diff
-     LF.c = {
+     LI.b = {
```

#### 99. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L473` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L473) · [Before (L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L473)

```diff
-     }, LF.e = LF.c
+     }, LI.f = LI.b
```

#### 100. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L475` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L475) · [Before (L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L475)

```diff
-   10721: (FF, LF) => {
+   10577: (II, LI) => {
```

#### 101. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L480` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L480) · [Before (L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L480)

```diff
-     LF.d = {
+     LI.c = {
```

#### 102. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L484` → after: `L484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L484) · [Before (L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L484)

```diff
-     }, LF.g = LF.d
+     }, LI.d = LI.c
```

#### 103. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L486` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L486) · [Before (L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L486)

```diff
-   10723: (FF, LF) => {
+   10585: (II, LI) => {
```

#### 104. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L491` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L491) · [Before (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L491)

```diff
-     LF.e = {
+     LI.c = {
```

#### 105. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L495` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L495) · [Before (L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L495)

```diff
-     }, LF.h = LF.e
+     }, LI.e = LI.c
```

#### 106. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L497) · [Before (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L497)

```diff
-   10727: (FF, LF) => {
+   10594: (II, LI) => {
```

#### 107. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L502` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L502) · [Before (L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L502)

```diff
-     LF.e = {
+     LI.b = {
```

#### 108. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L506` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L506) · [Before (L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L506)

```diff
-     }, LF.g = LF.e
+     }, LI.e = LI.b
```

#### 109. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L508` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L508) · [Before (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L508)

```diff
-   10730: (FF, LF) => {
+   10599: (II, LI) => {
```

#### 110. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L513` → after: `L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L513) · [Before (L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L513)

```diff
-     LF.b = {
+     LI.d = {
```

#### 111. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L517` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L517) · [Before (L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L517)

```diff
-     }, LF.d = LF.b
+     }, LI.f = LI.d
```

#### 112. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L519` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L519) · [Before (L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L519)

```diff
-   10739: (FF, LF) => {
+   10603: (II, LI) => {
```

#### 113. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L524` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L524) · [Before (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L524)

```diff
-     LF.d = {
+     LI.c = {
```

#### 114. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L528` → after: `L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L528) · [Before (L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L528)

```diff
-     }, LF.h = LF.d
+     }, LI.e = LI.c
```

#### 115. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L530` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L530) · [Before (L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L530)

```diff
-   10748: (FF, LF) => {
+   10607: (II, LI) => {
```

#### 116. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L544` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L544) · [Before (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L544)

```diff
-   10751: (FF, LF) => {
+   10614: (II, LI) => {
```

#### 117. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L558` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L558) · [Before (L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L558)

```diff
-   10757: (FF, LF) => {
+   10619: (II, LI) => {
```

#### 118. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L563` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L563) · [Before (L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L563)

```diff
-     LF.c = {
+     LI.b = {
```

#### 119. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L567` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L567) · [Before (L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L567)

```diff
-     }, LF.g = LF.c
+     }, LI.f = LI.b
```

#### 120. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L569` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L569) · [Before (L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L569)

```diff
-   10760: (FF, LF) => {
+   10623: (II, LI) => {
```

#### 121. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L583` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L583) · [Before (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L583)

```diff
-   10772: (FF, LF) => {
+   10631: (II, LI) => {
```

#### 122. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L588` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L588) · [Before (L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L588)

```diff
-     LF.d = {
+     LI.e = {
```

#### 123. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L592` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L592) · [Before (L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L592)

```diff
-     }, LF.e = LF.d
+     }, LI.h = LI.e
```

#### 124. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L594` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L594) · [Before (L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L594)

```diff
-   10774: (FF, LF) => {
+   10640: (II, LI) => {
```

#### 125. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L603) · [Before (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L603)

```diff
-     }, LF.h = LF.d
+     }, LI.g = LI.d
```

#### 126. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L605` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L605) · [Before (L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L605)

```diff
-   10780: (FF, LF) => {
+   10649: (II, LI) => {
```

#### 127. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L610` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L610) · [Before (L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L610)

```diff
-     LF.b = {
+     LI.e = {
```

#### 128. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L614` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L614) · [Before (L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L614)

```diff
-     }, LF.c = LF.b
+     }, LI.i = LI.e
```

#### 129. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L616` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L616) · [Before (L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L616)

```diff
-   10789: (FF, LF) => {
+   10654: (II, LI) => {
```

#### 130. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L621` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L621) · [Before (L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L621)

```diff
-     LF.e = {
+     LI.d = {
```

#### 131. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L625` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L625) · [Before (L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L625)

```diff
-     }, LF.f = LF.e
+     }, LI.f = LI.d
```

#### 132. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L627` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L627) · [Before (L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L627)

```diff
-   10767: (FF, LF) => {
+   10626: (II, LI) => {
```

#### 133. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L632` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L632) · [Before (L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L632)

```diff
-     LF.d = {
+     LI.e = {
```

#### 134. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L636` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L636) · [Before (L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L636)

```diff
-     }, LF.g = LF.d
+     }, LI.i = LI.e
```

#### 135. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L638` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L638) · [Before (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L638)

```diff
-   10794: (FF, LF) => {
+   10657: (II, LI) => {
```

#### 136. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L643` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L643) · [Before (L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L643)

```diff
-     LF.d = {
+     LI.b = {
```

#### 137. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L647` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L647) · [Before (L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L647)

```diff
-     }, LF.e = LF.d
+     }, LI.c = LI.b
```

#### 138. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L649-L651` → after: `L649-L651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L649-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L649-L651) · [Before (L649-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L649-L651)

```diff
-   10797: (FF, LF, yF) => {
-     var EF = yF(10801);
-     LF.b = {
+   10659: (II, LI, eI) => {
+     var AI = eI(10664);
+     LI.c = {
```

#### 139. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L655` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L655) · [Before (L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L655)

```diff
-     }, LF.d = LF.b, EF.prefix, EF.iconName, EF.width, EF.height, EF.aliases, EF.unicode, EF.svgPathData, EF.aliases
+     }, LI.f = LI.c, AI.prefix, AI.iconName, AI.width, AI.height, AI.aliases, AI.unicode, AI.svgPathData, AI.aliases
```

#### 140. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L657` → after: `L657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L657) · [Before (L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L657)

```diff
-   10810: (FF, LF) => {
+   10671: (II, LI) => {
```

#### 141. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L662` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L662) · [Before (L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L662)

```diff
-     LF.b = {
+     LI.d = {
```

#### 142. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L666` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L666) · [Before (L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L666)

```diff
-     }, LF.f = LF.b
+     }, LI.f = LI.d
```

#### 143. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L668` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L668) · [Before (L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L668)

```diff
-   10817: (FF, LF) => {
+   10680: (II, LI) => {
```

#### 144. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L682` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L682) · [Before (L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L682)

```diff
-   10826: (FF, LF) => {
+   10685: (II, LI) => {
```

#### 145. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L687) · [Before (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L687)

```diff
-     LF.e = {
+     LI.d = {
```

#### 146. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L691` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L691) · [Before (L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L691)

```diff
-     }, LF.h = LF.e
+     }, LI.e = LI.d
```

#### 147. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L693-L695` → after: `L693-L695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L693-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L693-L695) · [Before (L693-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L693-L695)

```diff
-   10830: (FF, LF, yF) => {
-     var EF = yF(10817);
-     LF.e = {
+   10693: (II, LI, eI) => {
+     var AI = eI(10680);
+     LI.d = {
```

#### 148. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L699` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L699) · [Before (L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L699)

```diff
-     }, LF.i = LF.e, EF.prefix, EF.iconName, EF.width, EF.height, EF.aliases, EF.unicode, EF.svgPathData, EF.aliases
+     }, LI.h = LI.d, AI.prefix, AI.iconName, AI.width, AI.height, AI.aliases, AI.unicode, AI.svgPathData, AI.aliases
```

#### 149. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L701` → after: `L701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L701) · [Before (L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L701)

```diff
-   10839: (FF, LF) => {
+   10699: (II, LI) => {
```

#### 150. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L706` → after: `L706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L706) · [Before (L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L706)

```diff
-     LF.c = {
+     LI.e = {
```

#### 151. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L710) · [Before (L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L710)

```diff
-     }, LF.e = LF.c
+     }, LI.i = LI.e
```

#### 152. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L712) · [Before (L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L712)

```diff
-   10844: (FF, LF) => {
+   10706: (II, LI) => {
```

#### 153. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L726` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L726) · [Before (L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L726)

```diff
-   10847: (FF, LF) => {
+   10715: (II, LI) => {
```

#### 154. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L731` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L731) · [Before (L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L731)

```diff
-     LF.c = {
+     LI.d = {
```

#### 155. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L735` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L735) · [Before (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L735)

```diff
-     }, LF.e = LF.c
+     }, LI.f = LI.d
```

#### 156. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L737` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L737) · [Before (L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L737)

```diff
-   10849: (FF, LF) => {
+   10717: (II, LI) => {
```

#### 157. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L748` → after: `L748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L748) · [Before (L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L748)

```diff
-   10852: (FF, LF) => {
+   10723: (II, LI) => {
```

#### 158. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L753` → after: `L753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L753) · [Before (L753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L753)

```diff
-     LF.c = {
+     LI.b = {
```

#### 159. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L757` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L757) · [Before (L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L757)

```diff
-     }, LF.g = LF.c
+     }, LI.f = LI.b
```

#### 160. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L759` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L759) · [Before (L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L759)

```diff
-   10861: (FF, LF) => {
+   10725: (II, LI) => {
```

#### 161. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L764` → after: `L764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L764) · [Before (L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L764)

```diff
-     LF.b = {
+     LI.c = {
```

#### 162. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L768` → after: `L768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L768) · [Before (L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L768)

```diff
-     }, LF.f = LF.b
+     }, LI.g = LI.c
```

#### 163. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L770` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L770) · [Before (L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L770)

```diff
-   10866: (FF, LF) => {
+   10734: (II, LI) => {
```

#### 164. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L775` → after: `L775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L775) · [Before (L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L775)

```diff
-     LF.e = {
+     LI.d = {
```

#### 165. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L779` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L779) · [Before (L779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L779)

```diff
-     }, LF.i = LF.e
+     }, LI.e = LI.d
```

#### 166. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L781` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L781) · [Before (L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L781)

```diff
-   10872: (FF, LF) => {
+   10740: (II, LI) => {
```

#### 167. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L792-L794` → after: `L792-L794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L792-L794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L792-L794) · [Before (L792-L794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L792-L794)

```diff
-   10876: (FF, LF, yF) => {
-     var EF = yF(10885);
-     LF.e = {
+   10746: (II, LI, eI) => {
+     var AI = eI(10751);
+     LI.c = {
```

#### 168. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L798` → after: `L798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L798) · [Before (L798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L798)

```diff
-     }, LF.f = LF.e, EF.prefix, EF.iconName, EF.width, EF.height, EF.aliases, EF.unicode, EF.svgPathData, EF.aliases
+     }, LI.f = LI.c, AI.prefix, AI.iconName, AI.width, AI.height, AI.aliases, AI.unicode, AI.svgPathData, AI.aliases
```

#### 169. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L800` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L800) · [Before (L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L800)

```diff
-   10890: (FF, LF) => {
+   10753: (II, LI) => {
```

#### 170. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L805` → after: `L805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L805) · [Before (L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L805)

```diff
-     LF.d = {
+     LI.e = {
```

#### 171. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L809` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L809) · [Before (L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L809)

```diff
-     }, LF.h = LF.d
+     }, LI.i = LI.e
```

#### 172. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L811` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L811) · [Before (L811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L811)

```diff
-   10893: (FF, LF) => {
+   10760: (II, LI) => {
```

#### 173. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L816` → after: `L816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L816) · [Before (L816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L816)

```diff
-     LF.e = {
+     LI.b = {
```

#### 174. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L820` → after: `L820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L820) · [Before (L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L820)

```diff
-     }, LF.h = LF.e
+     }, LI.d = LI.b
```

#### 175. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L822-L824` → after: `L822-L824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L822-L824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L822-L824) · [Before (L822-L824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L822-L824)

```diff
-   10896: (FF, LF, yF) => {
-     var EF = yF(10902);
-     LF.b = {
+   10763: (II, LI, eI) => {
+     var AI = eI(10771);
+     LI.c = {
```

#### 176. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L828` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L828) · [Before (L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L828)

```diff
-     }, LF.f = LF.b, EF.prefix, EF.iconName, EF.width, EF.height, EF.aliases, EF.unicode, EF.svgPathData, EF.aliases
+     }, LI.f = LI.c, AI.prefix, AI.iconName, AI.width, AI.height, AI.aliases, AI.unicode, AI.svgPathData, AI.aliases
```

#### 177. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L830` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L830) · [Before (L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L830)

```diff
-   10905: (FF, LF) => {
+   10780: (II, LI) => {
```

#### 178. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L841` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L841) · [Before (L841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L841)

```diff
-   10911: (FF, LF) => {
+   10783: (II, LI) => {
```

#### 179. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L846` → after: `L846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L846) · [Before (L846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L846)

```diff
-     LF.e = {
+     LI.d = {
```

#### 180. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L850` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L850) · [Before (L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L850)

```diff
-     }, LF.f = LF.e
+     }, LI.f = LI.d
```

#### 181. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L852` → after: `L852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L852) · [Before (L852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L852)

```diff
-   10920: (FF, LF) => {
+   10787: (II, LI) => {
```

#### 182. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L861` → after: `L861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L861) · [Before (L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L861)

```diff
-     }, LF.g = LF.c
+     }, LI.f = LI.c
```

#### 183. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L863-L865` → after: `L863-L865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L863-L865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L863-L865) · [Before (L863-L865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L863-L865)

```diff
-   10927: (FF, LF, yF) => {
-     var EF = yF(10934);
-     LF.b = {
+   10792: (II, LI, eI) => {
+     var AI = eI(10795);
+     LI.d = {
```

#### 184. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L869` → after: `L869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L869) · [Before (L869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L869)

```diff
-     }, LF.c = LF.b, EF.prefix, EF.iconName, EF.width, EF.height, EF.aliases, EF.unicode, EF.svgPathData, EF.aliases
+     }, LI.f = LI.d, AI.prefix, AI.iconName, AI.width, AI.height, AI.aliases, AI.unicode, AI.svgPathData, AI.aliases
```

#### 185. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L871` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L871) · [Before (L871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L871)

```diff
-   10939: (FF, LF) => {
+   10798: (II, LI) => {
```

#### 186. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L885-L887` → after: `L885-L887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L885-L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L885-L887) · [Before (L885-L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L885-L887)

```diff
-   10945: (FF, LF, yF) => {
-     var EF = yF(10939);
-     LF.e = {
+   10803: (II, LI, eI) => {
+     var AI = eI(10798);
+     LI.c = {
```

#### 187. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L891` → after: `L891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L891) · [Before (L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L891)

```diff
-     }, LF.h = LF.e, EF.prefix, EF.iconName, EF.width, EF.height, EF.aliases, EF.unicode, EF.svgPathData, EF.aliases
+     }, LI.d = LI.c, AI.prefix, AI.iconName, AI.width, AI.height, AI.aliases, AI.unicode, AI.svgPathData, AI.aliases
```

#### 188. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L893` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L893) · [Before (L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L893)

```diff
-   10948: (FF, LF) => {
+   10808: (II, LI) => {
```

#### 189. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L903-L905` → after: `L903-L905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L903-L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L903-L905) · [Before (L903-L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L903-L905)

```diff
-   10952: (FF, LF, yF) => {
-     var EF = yF(10961);
-     LF.b = {
+   10812: (II, LI, eI) => {
+     var AI = eI(10819);
+     LI.c = {
```

#### 190. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L909` → after: `L909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L909) · [Before (L909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L909)

```diff
-     }, LF.e = LF.b, EF.prefix, EF.iconName, EF.width, EF.height, EF.aliases, EF.unicode, EF.svgPathData, EF.aliases
+     }, LI.g = LI.c, AI.prefix, AI.iconName, AI.width, AI.height, AI.aliases, AI.unicode, AI.svgPathData, AI.aliases
```

#### 191. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L911` → after: `L911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L911) · [Before (L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L911)

```diff
-   10966: (FF, LF) => {
+   10821: (II, LI) => {
```

#### 192. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L916` → after: `L916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L916) · [Before (L916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L916)

```diff
-     LF.c = {
+     LI.b = {
```

#### 193. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L920` → after: `L920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L920) · [Before (L920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L920)

```diff
-     }, LF.e = LF.c
+     }, LI.c = LI.b
```

#### 194. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L922-L924` → after: `L922-L924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L922-L924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L922-L924) · [Before (L922-L924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L922-L924)

```diff
-   10975: (FF, LF, yF) => {
-     var EF = yF(10560);
-     LF.d = {
+   10823: (II, LI, eI) => {
+     var AI = eI(10419);
+     LI.c = {
```

#### 195. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L928` → after: `L928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L928) · [Before (L928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L928)

```diff
-     }, LF.e = LF.d, EF.prefix, EF.iconName, EF.width, EF.height, EF.aliases, EF.unicode, EF.svgPathData, EF.aliases
+     }, LI.g = LI.c, AI.prefix, AI.iconName, AI.width, AI.height, AI.aliases, AI.unicode, AI.svgPathData, AI.aliases
```

#### 196. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L930` → after: `L930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L930) · [Before (L930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L930)

```diff
-   10977: (FF, LF) => {
+   10831: (II, LI) => {
```

#### 197. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L934` → after: `L934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L934) · [Before (L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L934)

```diff
-     LF.e = {
+     LI.b = {
```

#### 198. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L938` → after: `L938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L938) · [Before (L938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L938)

```diff
-     }, LF.h = LF.e
+     }, LI.f = LI.b
```

#### 199. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L940` → after: `L940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L940) · [Before (L940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L940)

```diff
-   10982: (FF, LF) => {
+   10843: (II, LI) => {
```

#### 200. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L945` → after: `L945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L945) · [Before (L945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L945)

```diff
-     LF.c = {
+     LI.b = {
```

#### 201. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L949` → after: `L949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L949) · [Before (L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L949)

```diff
-     }, LF.e = LF.c
+     }, LI.e = LI.b
```

#### 202. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L951` → after: `L951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L951) · [Before (L951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L951)

```diff
-   10980: (FF, LF) => {
+   10839: (II, LI) => {
```

#### 203. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L960` → after: `L960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L960) · [Before (L960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L960)

```diff
-     }, LF.f = LF.d
+     }, LI.g = LI.d
```

#### 204. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L962` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L962) · [Before (L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L962)

```diff
-   10990: (FF, LF) => {
+   10848: (II, LI) => {
```

#### 205. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L967` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L967) · [Before (L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L967)

```diff
-     LF.c = {
+     LI.d = {
```

#### 206. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L971` → after: `L971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L971) · [Before (L971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L971)

```diff
-     }, LF.d = LF.c
+     }, LI.f = LI.d
```

#### 207. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L973` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L973) · [Before (L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L973)

```diff
-   10902: (FF, LF) => {
+   10771: (II, LI) => {
```

#### 208. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L987` → after: `L987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/220.js#L987) · [Before (L987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/220.js#L987)

```diff
-   10993: (FF, LF) => {
+   10850: (II, LI) => {
```
