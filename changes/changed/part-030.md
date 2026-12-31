# Changed — Bundle Modifications Report (Part 030 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `30 / 210` (**342** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 029](part-029.md) · [Part 031 →](part-031.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/192.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/192.js` (64 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4)

#### 53. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L560-L561` → after: `L566-L591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L566-L591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/192.js#L566-L591) · [Before (L560-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/192.js#L560-L561)

```diff
-       } = ED, kD = null !== mD && cD.d.test(mD) ? `~${mD}` : "";
-       return "start" === aD ? "" === kD ? DD : `${DD}${ID}${kD}` : `${DD}${sD}${kD}`
+       } = pU, XU = null !== cU && EU.c.test(cU) ? `~${cU}` : "";
+       return "start" === aU ? "" === XU ? UU : `${UU}${DU}${XU}` : `${UU}${hU}${XU}`
+     }
+ 
+     function AU(UU) {
+       const pU = UU.includes(DU),
+         aU = pU ? DU : hU,
+         cU = UU.indexOf(aU),
+         XU = cU < 0 ? UU : UU.slice(0, cU);
+       if (!(0, EU.o)(XU)) return null;
+       if (cU < 0) return {
+         key: XU,
+         start: {
+           from: "start",
+           followEntityId: null
+         }
+ ... (10 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L566-L587` → after: `L596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/192.js#L596) · [Before (L566-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/192.js#L566-L587)

```diff
-       return null === DD ? null : (TD.currentUrl.removeSearchParam(TD.MATCH_REPLAY_PARAM), function(DD) {
-         const ED = DD.includes(ID),
-           aD = ED ? ID : sD,
-           mD = DD.indexOf(aD),
-           kD = mD < 0 ? DD : DD.slice(0, mD);
-         if (!(0, cD.o)(kD)) return null;
-         if (mD < 0) return {
-           key: kD,
-           start: {
-             from: "start",
-             followEntityId: null
-           }
-         };
-         const TD = DD.slice(mD + aD.length);
-         return "" === TD || TD.startsWith("~") ? {
-           key: kD,
- ... (6 more removed lines; see GitHub link above)
+       return null === UU ? null : (dU.currentUrl.removeSearchParam(dU.MATCH_REPLAY_PARAM), AU(UU))
```

#### 55. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L601` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/192.js#L610) · [Before (L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/192.js#L601)

```diff
-       (0, nD.i)(nD.b.matchDownloading);
+       (0, sU.g)(sU.b.matchDownloading);
```

#### 56. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L604` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/192.js#L613) · [Before (L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/192.js#L604)

```diff
-           bytes: await kD.b.getMatchReplay(await vD.userContextManager.getCurrentUserContext(), DD),
+           bytes: await XU.e.getMatchReplay(await HU.userContextManager.getCurrentUserContext(), UU),
```

#### 57. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L611` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/192.js#L620) · [Before (L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/192.js#L611)

```diff
-         const DD = ED instanceof mD.e && 435 === ED.httpCode && (0, cD.k)(ED.responseBody) ? nD.b.matchNotKept : nD.b.matchDownloadFailed;
+         const UU = pU instanceof cU.c && 435 === pU.httpCode && (0, EU.k)(pU.responseBody) ? sU.b.matchNotKept : sU.b.matchDownloadFailed;
```

#### 58. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L616` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/192.js#L625) · [Before (L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/192.js#L616)

```diff
-         (0, nD.f)(nD.b.matchDownloading)
+         (0, sU.e)(sU.b.matchDownloading)
```

#### 59. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L620-L656` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/192.js#L629) · [Before (L620-L656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/192.js#L620-L656)

```diff
-   10919: (DD, ED, aD) => {
-     aD.d(ED, {
-       b: () => nD,
-       f: () => vD
-     });
-     var cD = aD(10905);
-     const mD = (new TextEncoder).encode("BLXFOLLO"),
-       kD = "w",
-       TD = "m";
- 
-     function vD(DD, ED) {
-       if (null === ED || !cD.d.test(ED.ND)) return DD;
-       const aD = (new TextEncoder).encode(`${ED.whole?kD:TD}${ED.ND}`),
-         vD = new Uint8Array(DD.length + aD.length + 1 + mD.length);
-       return vD.set(DD), vD.set(aD, DD.length), vD[DD.length + aD.length] = aD.length, vD.set(mD, DD.length + aD.length + 1), vD
-     }
- ... (21 more removed lines; see GitHub link above)
+   11066: (UU, pU, aU) => {
```

#### 60. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L659` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/192.js#L632) · [Before (L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/192.js#L659)

```diff
-       f: () => kD,
+       g: () => XU,
```

#### 61. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L680` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/192.js#L653) · [Before (L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/192.js#L680)

```diff
-           }] = await Promise.all([Promise.resolve().then((() => aD(2478))), Promise.resolve().then((() => aD(1870)))]);
+           }] = await Promise.all([Promise.resolve().then((() => aU(2485))), Promise.resolve().then((() => aU(1897)))]);
```

#### 62. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L696` → after: `L669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/192.js#L669) · [Before (L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/192.js#L696)

```diff
-   10937: (DD, ED, aD) => {
+   11064: (UU, pU, aU) => {
```

#### 63. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L698-L699` → after: `L671-L672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L671-L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/192.js#L671-L672) · [Before (L698-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/192.js#L698-L699)

```diff
-       c: () => kD,
-       e: () => TD
+       b: () => XU,
+       d: () => dU
```

#### 64. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L701-L702` → after: `L674-L675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L674-L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/192.js#L674-L675) · [Before (L701-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/192.js#L701-L702)

```diff
-     var cD = aD(2772),
-       mD = aD(1870);
+     var EU = aU(2760),
+       cU = aU(1897);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/193.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/193.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2)

#### 1. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L2)

```diff
- export const ids = [193, 194];
+ export const ids = [193];
```

#### 2. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L4)

```diff
-   10999: (DD, ED, aD) => {
+   55269: (UU, pU, aU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L6)

```diff
-       c: () => mD
+       e: () => XU,
+       h: () => cU
```

#### 4. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L8` → after: `L9-L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L9-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L9-L151) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L8)

```diff
-     var cD = aD(1435);
+     const EU = 4;
+ 
+     function cU(UU, pU, aU) {
+       const cU = UU.length + aU.length;
+       let XU;
+       try {
+         XU = new Uint8Array(cU + EU + pU.length)
+       } catch (dU) {
+         return console.warn("No memory for a replay file's section, saved without it", dU), UU
+       }
+       return XU.set(UU), XU.set(aU, UU.length), new DataView(XU.buffer).setUint32(cU, aU.length, !0), XU.set(pU, cU + EU), XU
+     }
+ 
+     function XU(UU, pU) {
+       const aU = UU.length - pU.length - EU;
+       if (!(aU >= 0 && pU.every(((pU, cU) => UU[aU + EU + cU] === pU)))) return null;
+ ... (127 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L11-L23` → after: `L154-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L154-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L154-L167) · [Before (L11-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L11-L23)

```diff
-       let {
-         href: ED,
-         children: aD
-       } = DD;
-       return (0, cD.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: ED,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [aD, " ", (0, cD.jsx)("span", {
-           "aria-hidden": "true",
-           children: "\u2197"
-         })]
+       return UU instanceof Error && HU.has(UU.message) ? UU.message : void 0
+     }
+ 
+     function hU(UU) {
+       EU.n.Ov("hideBottomMessage", UU.text)
+     }
+ 
+     function DU(UU) {
+       var pU;
+       const aU = null !== (pU = UU.timeoutMs) && void 0 !== pU ? pU : "Error" === UU.type ? cU : XU;
+       EU.n.Ov("showBottomMessage", {
+         message: UU.text,
+         timeoutLength: aU,
+         type: UU.type
```

#### 6. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L27` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L171) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L27)

```diff
-   10996: (DD, ED, aD) => {
+   55260: (UU, pU, aU) => {
```

#### 7. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L34-L36` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L176) · [Before (L34-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L34-L36)

```diff
-       i: () => sD,
-       l: () => nD,
-       o: () => vD
+       j: () => fU
```

#### 8. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L38-L45` → after: `L178-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L178-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L178-L193) · [Before (L38-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L38-L45)

```diff
-     var cD = aD(1522),
-       mD = aD(10999),
-       kD = aD(1435);
-     const TD = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       vD = "https://openai.com/policies/terms-of-use/",
-       nD = "https://openai.com/policies/privacy-policy/",
-       sD = "https://openai.com/enterprise-privacy/",
-       ID = "https://legal.mistral.ai/terms/privacy-policy";
+     var EU = aU(467),
+       cU = aU(428),
+       XU = aU(469),
+       dU = aU(28),
+       HU = aU(2728),
+       sU = aU(1609),
+       hU = aU(1628),
+       DU = aU(1639),
+       vU = aU(55269),
+       AU = aU(55274);
+     const nU = (new TextEncoder).encode("BLXCHATS"),
+       MU = 1e4,
+       KU = 100,
+       VU = 1e3,
+       bU = 8388608,
+       CU = /^[\w \-']{1,60}$/;
```

#### 9. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L47-L59` → after: `L195-L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L195-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L195-L256) · [Before (L47-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L47-L59)

```diff
-     function uD() {
-       const {
-         t: DD
-       } = (0, cD.H)();
-       return (0, kD.jsxs)(kD.Fragment, {
-         children: [DD("aiHelperSafetyCheck:notice"), " ", (0, kD.jsx)(mD.c, {
-           href: sD,
-           children: DD("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, kD.jsx)(mD.c, {
-           href: ID,
-           children: DD("aiHelperSafetyCheck:privacyPolicy")
-         })]
-       })
+     function rU(UU, pU) {
+       if ("object" !== typeof UU || null === UU) return "string" === typeof UU ? [{
+         str: UU
+       }] : [];
+       const aU = "style" in UU ? (0, EU.zc)(UU.style) : void 0,
+         XU = void 0 === aU ? {} : {
+           style: {
+             color: aU
+           }
+         };
+       if ("icon" in UU) return [{
+         icon: UU.icon,
+         ...XU
+       }];
+       if ((0, EU.Wb)(UU)) {
+         const aU = dU.e.get("isTouchScreen"),
+ ... (46 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L62-L71` → after: `L259-L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L259-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L259-L263) · [Before (L62-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L62-L71)

```diff
-     function yD() {
-       const {
-         t: DD
-       } = (0, cD.H)();
-       return (0, kD.jsxs)(kD.Fragment, {
-         children: [DD("superBotXd:deepSeekNotice"), " ", (0, kD.jsx)(mD.c, {
-           href: TD,
-           children: DD("superBotXd:deepSeekPrivacyPolicy")
-         })]
-       })
+     function TU(UU, pU) {
+       return UU.flatMap((UU => rU(UU, pU))).flatMap((UU => "icon" in UU ? [UU] : "" === UU.str ? [] : [{
+         ...UU,
+         str: UU.str.slice(0, VU)
+       }])).slice(-KU)
```

#### 11. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L74` → after: `L266-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L266-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L266-L280) · [Before (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L74)

```diff
-     function SD() {
+     function fU(UU, pU, aU) {
+       const EU = pU.slice(-MU);
+       if (0 === EU.length) return UU;
+       const cU = (new TextEncoder).encode(JSON.stringify(EU.map((UU => {
+         let {
+           rA: pU,
+           segments: EU,
+           fromPlayer: cU
+         } = UU;
+         return cU ? [aU - pU, EU] : [aU - pU, EU, 0]
+       }))));
+       return cU.length > bU ? fU(UU, EU.slice(Math.ceil(EU.length / 2)), aU) : (0, vU.h)(UU, nU, cU)
+     }
+ 
+     function WU(UU) {
```

#### 12. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L76-L86` → after: `L282-L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L282-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L282-L326) · [Before (L76-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L76-L86)

```diff
-         t: DD
-       } = (0, cD.H)();
-       return (0, kD.jsxs)(kD.Fragment, {
-         children: [DD("aiHelperChatGpt:notice"), " ", (0, kD.jsx)(mD.c, {
-           href: vD,
-           children: DD("aiHelperChatGpt:terms")
-         }), " ", (0, kD.jsx)(mD.c, {
-           href: nD,
-           children: DD("aiHelperChatGpt:privacyPolicy")
-         })]
-       })
+         str: pU,
+         icon: aU,
+         style: EU
+       } = null !== UU && void 0 !== UU ? UU : {}, cU = null === EU || void 0 === EU ? void 0 : EU.color, dU = (0, XU.b)(cU) ? {
+         style: {
+           color: cU
+         }
+       } : {};
+       return "string" === typeof pU ? "" === pU ? null : {
+         str: pU.slice(0, VU),
+         ...dU
+       } : "string" === typeof aU && CU.test(aU) ? {
+         icon: aU,
+         ...dU
+       } : null
+     }
+ ... (29 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L89-L91` → after: `L329-L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L329-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L329-L333) · [Before (L89-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L89-L91)

```diff
-   10993: (DD, ED, aD) => {
-     aD.r(ED), aD.d(ED, {
-       default: () => JD
+   11048: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => vU,
+       g: () => HU,
+       i: () => hU
```

#### 14. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L93-L105` → after: `L335-L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L335-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L335-L345) · [Before (L93-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L93-L105)

```diff
-     const cD = 36;
-     var mD = aD(70),
-       kD = aD(1522),
-       TD = aD(806),
-       vD = aD(887),
-       nD = aD(2012),
-       sD = aD(1803),
-       ID = aD(25),
-       uD = aD(2388),
-       yD = aD(6359),
-       SD = aD(6365),
-       CD = aD(6752),
-       FD = aD(1435);
+     var EU = aU(11034);
+     const cU = (new TextEncoder).encode("BLXFOLLO"),
+       XU = "w",
+       dU = "m";
+ 
+     function HU(UU, pU) {
+       if (null === pU || !EU.c.test(pU.Uc)) return UU;
+       const aU = (new TextEncoder).encode(`${pU.whole?XU:dU}${pU.Uc}`),
+         HU = new Uint8Array(UU.length + aU.length + 1 + cU.length);
+       return HU.set(UU), HU.set(aU, UU.length), HU[UU.length + aU.length] = aU.length, HU.set(cU, UU.length + aU.length + 1), HU
+     }
```

#### 15. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L108-L223` → after: `L348-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L348-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L348-L350) · [Before (L108-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L108-L223)

```diff
-       let {
-         allowsPersonalizedAds: ED
-       } = DD;
-       return (0, FD.jsxs)(FD.Fragment, {
-         children: [(0, FD.jsx)("h2", {
-           children: "4. Cookies and Tracking Technologies"
-         }), (0, FD.jsx)("h3", {
-           children: "4.1 What Are Cookies?"
-         }), (0, FD.jsx)("p", {
-           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
-         }), (0, FD.jsx)("h3", {
-           children: "4.2 Types of Cookies We Use"
-         }), (0, FD.jsx)("p", {
-           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
-         }), (0, FD.jsxs)("table", {
-           children: [(0, FD.jsxs)("tr", {
- ... (100 more removed lines; see GitHub link above)
+       const pU = UU.length - cU.length - 1,
+         aU = cU.every(((aU, EU) => UU[pU + 1 + EU] === aU));
+       return pU < 0 || !aU || UU[pU] > pU ? -1 : pU
```

#### 16. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L227-L585` → after: `L354-L355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L354-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L354-L355) · [Before (L227-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L227-L585)

```diff
-       let {
-         allowsPersonalizedAds: ED
-       } = DD;
-       return (0, FD.jsxs)(FD.Fragment, {
-         children: [(0, FD.jsx)("h2", {
-           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
-         }), (0, FD.jsx)("h3", {
-           children: "2.1 Visitors"
-         }), (0, FD.jsx)("h4", {
-           children: "2.1.1 Data Collection and Usage"
-         }), (0, FD.jsxs)("p", {
-           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
-         }), (0, FD.jsxs)("table", {
-           children: [(0, FD.jsxs)("tr", {
-             children: [(0, FD.jsx)("td", {
-               children: (0, FD.jsx)("p", {
- ... (343 more removed lines; see GitHub link above)
+       const pU = sU(UU);
+       return pU < 0 ? UU : UU.subarray(0, pU - UU[pU])
```

#### 17. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L590-L1091` → after: `L359-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L359-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L359-L366) · [Before (L590-L1091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L590-L1091)

```diff
-       let {
-         allowsPersonalizedAds: ED
-       } = DD;
-       const aD = ED ? ", personalized with your consent" : "";
-       return (0, FD.jsxs)(FD.Fragment, {
-         children: [(0, FD.jsx)("h3", {
-           children: "3.3 Service Providers"
-         }), (0, FD.jsx)("p", {
-           children: "We work with trusted third-party service providers to help operate the website and apps and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security  … [truncated]
-         }), (0, FD.jsx)("h4", {
-           children: "Hosting and Data Storage"
-         }), (0, FD.jsxs)("table", {
-           children: [(0, FD.jsxs)("tr", {
-             children: [(0, FD.jsx)("td", {
-               children: (0, FD.jsx)("p", {
-                 children: "Service Provider"
- ... (486 more removed lines; see GitHub link above)
+       const pU = sU(UU);
+       if (pU < 0) return null;
+       const aU = (new TextDecoder).decode(UU.subarray(pU - UU[pU], pU)),
+         cU = aU.slice(1);
+       return (aU[0] === XU || aU[0] === dU) && EU.c.test(cU) ? {
+         Uc: cU,
+         whole: aU[0] === XU
+       } : null
```

#### 18. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L1532` → after: `L370-L375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L370-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L370-L375) · [Before (L1532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L1532)

```diff
-       return DD.replace(/^the /, "").localeCompare(ED.replace(/^the /, ""))
+       var aU;
+       const EU = null !== (aU = pU.followEntityId) && void 0 !== aU ? aU : null;
+       return null !== EU ? {
+         Uc: EU,
+         whole: !0 === pU.fromStart
+       } : void 0 === pU.matchKey ? DU(UU) : null
```

#### 19. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L1534-L1535` → after: `L377-L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L377-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L377-L383) · [Before (L1534-L1535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L1534-L1535)

```diff
-     const AD = new Intl.ListFormat("en-GB", {
-       type: "conjunction"
+   },
+   55274: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => HU,
+       f: () => rU,
+       j: () => bU,
+       l: () => CU
```

#### 20. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L1538` → after: `L397-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L397-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L397-L407) · [Before (L1538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L1538)

```diff
-     function PD() {
+     function MU(UU) {
+       return Math.round(2.54 * Math.min(100, Math.max(0, UU)))
+     }
+ 
+     function KU(UU) {
+       if ("hit" === UU.type) {
+         const {
+           screenPos: pU
+         } = UU;
+         return [UU.dU ? hU : sU, null === pU ? AU : MU(pU.x) | MU(pU.y) << 8]
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L1540-L1566` → after: `L409-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L409-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L409-L442) · [Before (L1540-L1566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L1540-L1566)

```diff
-         countries: DD,
-         subdivisions: ED
-       } = function(DD) {
-         const ED = [],
-           aD = [];
-         for (const [cD, mD] of Object.entries(WD))
-           if ("bySubdivision" === mD.status) {
-             const ED = Object.entries(wD).filter((ED => {
-               let [aD, mD] = ED;
-               return aD.startsWith(`${cD}-`) && DD(mD)
-             })).map((DD => {
-               let [, ED] = DD;
-               return ED.name
-             }));
-             ED.length > 0 && aD.push({
-               country: mD.name,
- ... (11 more removed lines; see GitHub link above)
+         direction: pU
+       } = UU;
+       return null !== pU && Number.isFinite(pU) ? [DU, Math.round((pU % nU + nU) % nU * (65535 / nU))] : [vU, 0]
+     }
+ 
+     function VU(UU, pU) {
+       switch (UU) {
+         case sU:
+         case hU:
+           return {
+             type: "hit", dU: UU === hU, screenPos: pU === AU ? null : {
+               x: (255 & pU) / 2.54,
+               y: (pU >> 8) / 2.54
+             }
+           };
+         case DU:
+ ... (18 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L1568` → after: `L444-L445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L444-L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L444-L445) · [Before (L1568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L1568)

```diff
-           status: ED
+           rA: EU,
+           mark: cU
```

#### 23. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L1570-L1584` → after: `L447-L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L447-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L447-L449) · [Before (L1570-L1584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L1570-L1584)

```diff
-         return "off" === ED
-       }));
-       return (0, FD.jsxs)("ul", {
-         children: [(0, FD.jsxs)("li", {
-           children: ["Countries and territories: ", AD.format(DD), "."]
-         }), ED.map((DD => {
-           let {
-             country: ED,
-             names: aD
-           } = DD;
-           return (0, FD.jsxs)("li", {
-             children: ["In ", ED, ": ", AD.format(aD), "."]
-           }, ED)
-         }))]
-       })
+         const [XU, HU] = KU(cU);
+         hU.setUint32(pU * dU, aU - EU, !0), hU.setUint8(pU * dU + 4, XU), hU.setUint16(pU * dU + 6, HU, !0)
+       })), (0, EU.h)(UU, XU, sU)
```

#### 24. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L1587-L1621` → after: `L452-L455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L452-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L452-L455) · [Before (L1587-L1621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L1587-L1621)

```diff
-     function ND() {
-       return (0, FD.jsxs)(FD.Fragment, {
-         children: [(0, FD.jsx)("h3", {
-           id: "session-recordings",
-           children: "2.5 Session Recordings"
-         }), (0, FD.jsx)("p", {
-           children: "To fix problems in the game, we pick some players at random when they join Bloxd, players of any age and guests too, and record every visit they make for the next 90 days, once they have agreed to Bloxd\u2019s privacy popup. We record on bloxd.io in a web bro … [truncated]
-         }), (0, FD.jsx)("p", {
-           children: "What we record: your screen in the game and on Bloxd\u2019s pages as you see them, including chat, usernames, other players\u2019 characters and builds; where you move, click, tap and scroll, and which keys and buttons you press; which pages, games and menus  … [truncated]
-         }), (0, FD.jsx)("p", {
-           children: "Each recording is linked to your player ID: your account\u2019s when you are logged in, else your guest ID, so our staff can watch a picked player\u2019s recordings together. It also keeps scrambled codes made from your internet (IP) address, never the addres … [truncated]
-         }), (0, FD.jsx)("p", {
-           children: "Why: to fix problems in the game, which is in our legitimate interest. Recording the same player for 90 days shows us bugs that only appear over time, such as lost progress, and whether our fixes work. Only Bloxd staff can watch recordings, sometimes with the … [truncated]
-         }), (0, FD.jsx)("p", {
-           children: "AI tools: our staff may use AI tools to view and analyse recordings, only to find and fix problems in the game, never to make decisions about individual players or to show adverts. A tool reads what it needs for the task staff give it, such as pictures or sho … [truncated]
-         }), (0, FD.jsx)("p", {
- ... (19 more removed lines; see GitHub link above)
+     function CU(UU) {
+       var pU, aU;
+       const dU = (0, cU.i)(UU);
+       return null !== (pU = null === (aU = (0, EU.e)(dU, XU)) || void 0 === aU ? void 0 : aU.before) && void 0 !== pU ? pU : dU
```

#### 25. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L1624-L1633` → after: `L458-L472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L458-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L458-L472) · [Before (L1624-L1633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L1624-L1633)

```diff
-     function GD() {
-       return (0, FD.jsxs)(FD.Fragment, {
-         children: [(0, FD.jsx)("h3", {
-           children: "2.6 Our Staff Analytics Tool"
-         }), (0, FD.jsx)("p", {
-           children: "Bloxd staff use a tool we run ourselves, PostHog, on servers at Hetzner in Finland, to watch session recordings (section 2.5), which Amazon Web Services stores in the United States, and to search our analytics data. Through it, staff can see how players use B … [truncated]
-         }), (0, FD.jsx)("p", {
-           children: "Only Bloxd staff can use it; section 2.5 says when they use AI tools to look at recordings. We use each kind of data only for the reasons this policy gives for collecting it: for example, shared AI Helper conversations only to improve the AI Helper. Besides p … [truncated]
-         })]
-       })
+     function rU(UU, pU) {
+       var aU;
+       const sU = null === (aU = (0, EU.e)((0, cU.i)(UU), XU)) || void 0 === aU ? void 0 : aU.payload;
+       if (void 0 === sU || sU.length % dU !== 0 || sU.length > HU * dU) return [];
+       const hU = new DataView(sU.buffer, sU.byteOffset, sU.length),
+         DU = [];
+       for (let EU = 0; EU < sU.length; EU += dU) {
+         const UU = pU - hU.getUint32(EU, !0),
+           aU = VU(hU.getUint8(EU + 4), hU.getUint16(EU + 6, !0));
+         UU >= 0 && null !== aU && DU.push({
+           rA: UU,
+           mark: aU
+         })
+       }
+       return DU.sort(((UU, pU) => UU.rA - pU.rA))
```

#### 26. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L1635-L1636` → after: `L474-L480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L474-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L474-L480) · [Before (L1635-L1636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L1635-L1636)

```diff
-     const tD = "Manage Privacy Choices",
-       KD = "the privacy settings button (a shield icon) in the bottom-right corner of our website";
+   },
+   55255: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => EU,
+       g: () => cU
+     });
+     const EU = ["recording", "freecam", "keyframe"];
```

#### 27. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L1639-L1718` → after: `L483-L484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L483-L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L483-L484) · [Before (L1639-L1718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L1639-L1718)

```diff
-       return (0, FD.jsxs)(FD.Fragment, {
-         children: [(0, FD.jsx)("h2", {
-           children: "8. Your Rights"
-         }), (0, FD.jsx)("h3", {
-           children: "8.1 Your Choices and Control"
-         }), (0, FD.jsx)("p", {
-           children: "As a user of Bloxd.io, you have the right to:"
-         }), (0, FD.jsxs)("ul", {
-           children: [(0, FD.jsx)("li", {
-             children: "Access Your Data: Request a copy of the personal information we hold about you."
-           }), (0, FD.jsx)("li", {
-             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
-           }), (0, FD.jsx)("li", {
-             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
-           }), (0, FD.jsx)("li", {
-             children: "Limit Data Collection: Request that we limit the collection or use of your data."
- ... (64 more removed lines; see GitHub link above)
+       const UU = crypto.getRandomValues(new Uint32Array(2));
+       return BigInt(UU[1]) << 32n | BigInt(UU[0])
```

#### 28. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L1721-L1761` → after: `L497-L516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L497-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L497-L516) · [Before (L1721-L1761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L1721-L1761)

```diff
-     function QD(DD) {
-       let {
-         section: ED
-       } = DD;
-       return (0, FD.jsxs)(FD.Fragment, {
-         children: [(0, FD.jsxs)("h3", {
-           children: [ED, " The AI Helper in the Code Editor"]
-         }), (0, FD.jsx)("p", {
-           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
-         }), (0, FD.jsxs)("ul", {
-           children: [(0, FD.jsxs)("li", {
-             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
-               href: eD.i,
-               children: "business privacy terms"
-             }), " say."]
-           }), (0, FD.jsx)("li", {
- ... (25 more removed lines; see GitHub link above)
+     function dU(UU, pU, aU) {
+       if ("webgpu" === UU) return aU ? ((0, EU.seedGpuVendor)(aU), {
+         vendor: aU,
+         renderer: ""
+       }) : null;
+       try {
+         const aU = vU(UU, pU);
+         "webgl" === UU && aU && (0, cU.B)(aU);
+         const dU = null === aU || void 0 === aU ? void 0 : aU.getExtension("WEBGL_debug_renderer_info");
+         if (aU && dU) {
+           const UU = String(aU.getParameter(dU.UNMASKED_VENDOR_WEBGL)),
+             pU = String(aU.getParameter(dU.UNMASKED_RENDERER_WEBGL));
+           return (0, EU.seedGpuVendor)(UU), (0, cU.G)(UU, pU), (0, XU.s)(pU), {
+             vendor: UU,
+             renderer: pU
+           }
+ ... (4 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L1765-L1853` → after: `L522-L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L522-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L522-L532) · [Before (L1765-L1853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L1765-L1853)

```diff
-       let {
-         section: ED
-       } = DD;
-       return (0, FD.jsxs)(FD.Fragment, {
-         children: [(0, FD.jsx)("h4", {
-           children: "AI Helper"
-         }), (0, FD.jsxs)("table", {
-           children: [(0, FD.jsxs)("tr", {
-             children: [(0, FD.jsx)("td", {
-               children: (0, FD.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, FD.jsx)("td", {
-               children: (0, FD.jsx)("p", {
-                 children: "What They Collect"
-               })
- ... (73 more removed lines; see GitHub link above)
+       const pU = [];
+       try {
+         const aU = vU("webgl", UU);
+         if (aU) {
+           const UU = aU.getExtension("WEBGL_debug_renderer_info"),
+             EU = [aU.VENDOR, aU.RENDERER, ...UU ? [UU.UNMASKED_VENDOR_WEBGL, UU.UNMASKED_RENDERER_WEBGL] : []];
+           pU.push(...EU.map((UU => String(aU.getParameter(UU)))))
+         }
+       } catch {}
+       const aU = pU.join(" ");
+       sU = HU && /PowerVR|Imagination/.test(aU) && aU.includes("ANGLE"), sU && console.info("[rendererGpu] a PowerVR GPU through ANGLE: images come with their mip levels")
```

#### 30. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L1857-L2025` → after: `L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L536) · [Before (L1857-L2025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L1857-L2025)

```diff
-       const {
-         t: DD
-       } = (0, kD.H)(), ED = !(0, vD.shouldUseUkPrivacyPolicy)(), aD = SD.b ? "2.7" : "2.5";
-       return (0, FD.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, FD.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: DD("homePage:privacyPolicy")
-         }), (0, FD.jsx)("p", {
-           children: (0, FD.jsxs)("em", {
-             children: ["Last updated: ", yD.h.toLocaleDateString()]
-           })
-         }), (0, FD.jsx)("p", {
-           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
-         }), (0, FD.jsx)("h2", {
-           children: "1. Who We Are"
- ... (153 more removed lines; see GitHub link above)
+       return sU
```

#### 31. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L2028-L2045` → after: `L539-L555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L539-L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L539-L555) · [Before (L2028-L2045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L2028-L2045)

```diff
-     function BD() {
-       const {
-         adMobPrivacyOptionsRequired: DD
-       } = (0, ID.n)(["adMobPrivacyOptionsRequired"]);
-       if (!DD) return null;
-       return (0, FD.jsx)(nD.h, {
-         className: "PrivacyChoicesButton",
-         onClick: () => {
-           (async () => {
-             try {
-               await uD.appBridge.request("ads.showPrivacyOptions", {})
-             } catch (DD) {
-               console.error("Failed to open AdMob privacy options:", DD)
-             }
-           })()
-         },
- ... (2 more removed lines; see GitHub link above)
+     function vU(UU, pU) {
+       return "transferControlToOffscreen" in pU ? "webgl" === UU ? pU.getContext("webgl2") : pU.getContext("webgl") : pU.getContext("webgl2")
+     }
+   },
+   11034: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => DU,
+       g: () => dU,
+       k: () => cU,
+       o: () => nU
+     });
+     const EU = {
+       reason: "matchNotKept"
+     };
+ 
+     function cU(UU) {
+ ... (1 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L2048-L2065` → after: `L562-L574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L562-L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/193.js#L562-L574) · [Before (L2048-L2065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/193.js#L2048-L2065)

```diff
-     function JD() {
-       return (0, mD.useEffect)((() => {
-         const DD = window.location.hash.slice(1);
-         var ED;
-         "" !== DD && (null === (ED = document.getElementById(DD)) || void 0 === ED || ED.scrollIntoView())
-       }), []), (0, FD.jsxs)(FD.Fragment, {
-         children: [(0, TD.isDiscordClient)() && (0, FD.jsx)(FD.Fragment, {
-           children: (0, FD.jsx)(nD.h, {
-             className: "PrivacyChoicesButton",
-             onClick: () => {
-               (0, sD.q)()
-             },
-             children: "Adjust Discord Privacy Choices"
-           })
-         }), (0, FD.jsx)(BD, {}), (0, FD.jsx)(CD.b, {
-           className: "PrivacyPolicyLinks"
- ... (2 more removed lines; see GitHub link above)
+     function hU(UU) {
+       return "string" === typeof UU && sU.test(UU)
+     }
+     const DU = /^[0-9A-Za-z_-]{1,24}$/;
+     const vU = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
+     new RegExp(`(${sU.source})|(${vU.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");
+ 
+     function AU(UU) {
+       return "string" === typeof UU && vU.test(UU)
+     }
+ 
+     function nU(UU) {
+       return hU(UU) || AU(UU)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/194.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/194.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27)

#### 1. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/194.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/194.js#L2)

```diff
- export const ids = [194];
+ export const ids = [194, 195];
```

#### 2. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4` → after: `L4-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L4-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/194.js#L4-L27) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/194.js#L4)

```diff
-   10996: (DD, ED, aD) => {
+   11128: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => cU
+     });
+     var EU = aU(1455);
+ 
+     function cU(UU) {
+       let {
+         href: pU,
+         children: aU
+       } = UU;
+       return (0, EU.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: pU,
+         target: "_blank",
+         rel: "noreferrer noopener",
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L9-L11` → after: `L32-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L32-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/194.js#L32-L34) · [Before (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/194.js#L9-L11)

```diff
-       c: () => TD,
-       f: () => ID,
-       i: () => sD,
+       d: () => dU,
+       g: () => DU,
+       j: () => hU,
```

#### 4. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L13` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/194.js#L36) · [Before (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/194.js#L13)

```diff
-       o: () => vD
+       p: () => HU
```

#### 5. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L15-L17` → after: `L38-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L38-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/194.js#L38-L40) · [Before (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/194.js#L15-L17)

```diff
-     var cD = aD(1522),
-       mD = aD(10999),
-       kD = aD(1435);
+     var EU = aU(1609),
+       cU = aU(11128),
+       XU = aU(1455);
```

#### 6. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L27` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/194.js#L50) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/194.js#L27)

```diff
-       } = (0, cD.H)();
+       } = (0, EU.J)();
```

#### 7. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L29` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/194.js#L52) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/194.js#L29)

```diff
-         children: [DD("aiHelperSafetyCheck:notice"), " ", (0, kD.jsx)(mD.c, {
+         children: [UU("aiHelperSafetyCheck:notice"), " ", (0, XU.jsx)(cU.e, {
```

#### 8. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L32` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/194.js#L55) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/194.js#L32)

```diff
-         }), " ", (0, kD.jsx)(mD.c, {
+         }), " ", (0, XU.jsx)(cU.e, {
```

#### 9. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L42` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/194.js#L65) · [Before (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/194.js#L42)

```diff
-       } = (0, cD.H)();
+       } = (0, EU.J)();
```

#### 10. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L44` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/194.js#L67) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/194.js#L44)

```diff
-         children: [DD("superBotXd:deepSeekNotice"), " ", (0, kD.jsx)(mD.c, {
+         children: [UU("superBotXd:deepSeekNotice"), " ", (0, XU.jsx)(cU.e, {
```

#### 11. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L54` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/194.js#L77) · [Before (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/194.js#L54)

```diff
-       } = (0, cD.H)();
+       } = (0, EU.J)();
```

#### 12. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L56` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/194.js#L79) · [Before (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/194.js#L56)

```diff
-         children: [DD("aiHelperChatGpt:notice"), " ", (0, kD.jsx)(mD.c, {
+         children: [UU("aiHelperChatGpt:notice"), " ", (0, XU.jsx)(cU.e, {
```

#### 13. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L59` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/194.js#L82) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/194.js#L59)

```diff
-         }), " ", (0, kD.jsx)(mD.c, {
+         }), " ", (0, XU.jsx)(cU.e, {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/195.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/195.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985)

#### 1. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/195.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/195.js#L2)

```diff
- export const ids = [194, 195, 714];
+ export const ids = [195];
```

#### 2. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4-L27` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/195.js#L4) · [Before (L4-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/195.js#L4-L27)

```diff
-   10999: (DD, ED, aD) => {
-     aD.d(ED, {
-       c: () => mD
-     });
-     var cD = aD(1435);
- 
-     function mD(DD) {
-       let {
-         href: ED,
-         children: aD
-       } = DD;
-       return (0, cD.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: ED,
-         target: "_blank",
-         rel: "noreferrer noopener",
- ... (8 more removed lines; see GitHub link above)
+   11125: (UU, pU, aU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L32-L34` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/195.js#L9-L11) · [Before (L32-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/195.js#L32-L34)

```diff
-       c: () => TD,
-       f: () => ID,
-       i: () => sD,
+       d: () => dU,
+       g: () => DU,
+       j: () => hU,
```

#### 4. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L36` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/195.js#L13) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/195.js#L36)

```diff
-       o: () => vD
+       p: () => HU
```

#### 5. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L38-L40` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/195.js#L15-L17) · [Before (L38-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/195.js#L38-L40)

```diff
-     var cD = aD(1522),
-       mD = aD(10999),
-       kD = aD(1435);
+     var EU = aU(1609),
+       cU = aU(11128),
+       XU = aU(1455);
```

#### 6. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L50` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/195.js#L27) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/195.js#L50)

```diff
-       } = (0, cD.H)();
+       } = (0, EU.J)();
```

#### 7. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L52` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/195.js#L29) · [Before (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/195.js#L52)

```diff
-         children: [DD("aiHelperSafetyCheck:notice"), " ", (0, kD.jsx)(mD.c, {
+         children: [UU("aiHelperSafetyCheck:notice"), " ", (0, XU.jsx)(cU.e, {
```

#### 8. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L55` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/195.js#L32) · [Before (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/195.js#L55)

```diff
-         }), " ", (0, kD.jsx)(mD.c, {
+         }), " ", (0, XU.jsx)(cU.e, {
```

#### 9. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L65` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/195.js#L42) · [Before (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/195.js#L65)

```diff
-       } = (0, cD.H)();
+       } = (0, EU.J)();
```

#### 10. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L67` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/195.js#L44) · [Before (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/195.js#L67)

```diff
-         children: [DD("superBotXd:deepSeekNotice"), " ", (0, kD.jsx)(mD.c, {
+         children: [UU("superBotXd:deepSeekNotice"), " ", (0, XU.jsx)(cU.e, {
```

#### 11. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L77` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/195.js#L54) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/195.js#L77)

```diff
-       } = (0, cD.H)();
+       } = (0, EU.J)();
```

#### 12. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L79` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/195.js#L56) · [Before (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/195.js#L79)

```diff
-         children: [DD("aiHelperChatGpt:notice"), " ", (0, kD.jsx)(mD.c, {
+         children: [UU("aiHelperChatGpt:notice"), " ", (0, XU.jsx)(cU.e, {
```

#### 13. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L82` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/195.js#L59) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/195.js#L82)

```diff
-         }), " ", (0, kD.jsx)(mD.c, {
+         }), " ", (0, XU.jsx)(cU.e, {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/196.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/196.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38)

#### 1. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/196.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/196.js#L2)

```diff
- export const ids = [196];
+ export const ids = [195, 196, 716];
```

#### 2. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/196.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/196.js#L4-L6)

```diff
-   11003: (DD, ED, aD) => {
-     aD.r(ED), aD.d(ED, {
-       default: () => kD
+   11128: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => cU
```

#### 3. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L8-L9` → after: `L8-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L8-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/196.js#L8-L45) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/196.js#L8-L9)

```diff
-     var cD = aD(1522),
-       mD = aD(1435);
+     var EU = aU(1455);
+ 
+     function cU(UU) {
+       let {
+         href: pU,
+         children: aU
+       } = UU;
+       return (0, EU.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: pU,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [aU, " ", (0, EU.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
+         })]
+ ... (22 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L14-L244` → after: `L50-L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L50-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/196.js#L50-L84) · [Before (L14-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/196.js#L14-L244)

```diff
-       } = (0, cD.H)();
-       return (0, mD.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, mD.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: DD("homePage:termsOfService")
-         }), (0, mD.jsx)("p", {
-           children: (0, mD.jsx)("em", {
-             children: "Last updated: December 22, 2026"
-           })
-         }), (0, mD.jsx)("p", {
-           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
-         }), (0, mD.jsx)("h3", {
-           children: "1. General Information"
-         }), (0, mD.jsx)("p", {
-           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
- ... (215 more removed lines; see GitHub link above)
+       } = (0, EU.J)();
+       return (0, XU.jsxs)(XU.Fragment, {
+         children: [UU("aiHelperSafetyCheck:notice"), " ", (0, XU.jsx)(cU.e, {
+           href: hU,
+           children: UU("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, XU.jsx)(cU.e, {
+           href: DU,
+           children: UU("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
+     }
+ 
+     function AU() {
+       const {
+         t: UU
+       } = (0, EU.J)();
+ ... (19 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/197.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/197.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b)

#### 1. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/197.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/197.js#L4)

```diff
-   11007: (DD, ED, aD) => {
+   11130: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L8-L13` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/197.js#L8-L9) · [Before (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/197.js#L8-L13)

```diff
-     var cD = aD(2025),
-       mD = aD(70),
-       kD = aD(117),
-       TD = aD(2092),
-       vD = aD(2626),
-       nD = aD(1435);
+     var EU = aU(1609),
+       cU = aU(1455);
```

#### 3. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L16-L36` → after: `L12-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L12-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/197.js#L12-L245) · [Before (L16-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/197.js#L16-L36)

```diff
-       const DD = (0, TD.z)();
-       return (0, mD.useEffect)((() => {
-         const ED = kD.currentUrl.getSearchParam("code");
-         kD.currentUrl.removeSearchParam("code"), null === ED && (console.error("No authorization code found in the URL"), window.close());
-         const aD = {
-           type: `oauth_authentication_${DD.providerName}`,
-           code: ED
-         };
-         for (const DD of (0, vD.g)(window.location.origin)) {
-           var cD;
-           null === (cD = window.opener) || void 0 === cD || cD.postMessage(aD, DD)
-         }
-         setTimeout((() => {
-           window.close()
-         }), 1e3)
-       }), [DD.providerName]), (0, nD.jsx)("div", {
- ... (5 more removed lines; see GitHub link above)
+       const {
+         t: UU
+       } = (0, EU.J)();
+       return (0, cU.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, cU.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: UU("homePage:termsOfService")
+         }), (0, cU.jsx)("p", {
+           children: (0, cU.jsx)("em", {
+             children: "Last updated: December 22, 2026"
+           })
+         }), (0, cU.jsx)("p", {
+           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
+         }), (0, cU.jsx)("h3", {
+           children: "1. General Information"
+ ... (218 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/198.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/198.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31)

#### 1. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/198.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/198.js#L4)

```diff
-   11011: (DD, ED, aD) => {
+   11134: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L8-L173` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/198.js#L8-L13) · [Before (L8-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/198.js#L8-L173)

```diff
-     var cD = aD(7929),
-       mD = aD(70),
-       kD = aD(2092),
-       TD = aD(1399),
-       vD = aD.n(TD),
-       nD = aD(11027),
-       sD = aD(1911),
-       ID = aD(2079),
-       uD = aD(7748),
-       yD = aD(2012),
-       SD = aD(6082),
-       CD = aD(7755),
-       FD = aD(2361),
-       jD = aD(7739),
-       VD = aD(1454),
-       eD = aD(2062),
- ... (150 more removed lines; see GitHub link above)
+     var EU = aU(2027),
+       cU = aU(76),
+       XU = aU(116),
+       dU = aU(2082),
+       HU = aU(2613),
+       sU = aU(1455);
```

#### 3. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L176-L210` → after: `L16-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L16-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/198.js#L16-L35) · [Before (L176-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/198.js#L176-L210)

```diff
-       var DD, ED, aD, TD;
-       const {
-         t: MD
-       } = (0, wD.H)(), AD = (0, ID.useNavigatePreserveSearch)(), ND = (0, kD.o)(), {
-         userContext: GD,
-         isUserContextUpdating: KD
-       } = (0, VD.d)(), [rD, XD] = (0, HD.c)(), [oD, LD] = (0, HD.b)(), xD = (0, mD.useRef)(!1), [iD, zD] = (0, uD.m)(), fD = (0, PD.B)(iD), [lD, hD] = (0, mD.useState)(null !== (DD = fD.searchQuery) && void 0 !== DD ? DD : ""), YD = (0, mD.useRef)(null), {
-         searchQuery: UD
-       } = fD;
-       (0, mD.useEffect)((() => {
-         hD(null !== UD && void 0 !== UD ? UD : ""), YD.current && (YD.current.value = null !== UD && void 0 !== UD ? UD : "")
-       }), [UD]);
-       const [pD, gD] = (0, mD.useState)(null), [ZD, OD] = (0, mD.useState)(!1), [dD, DE] = (0, mD.useState)(!1), [EE, aE] = (0, mD.useState)(0), cE = (0, mD.useRef)(0), mE = JSON.stringify(fD), {
-         label: kE,
-         goBack: TE
-       } = (0, qD.n)();
- ... (19 more removed lines; see GitHub link above)
+       const UU = (0, dU.B)();
+       return (0, cU.useEffect)((() => {
+         const pU = XU.currentUrl.getSearchParam("code");
+         XU.currentUrl.removeSearchParam("code"), null === pU && (console.error("No authorization code found in the URL"), window.close());
+         const aU = {
+           type: `oauth_authentication_${UU.providerName}`,
+           code: pU
+         };
+         for (const UU of (0, HU.e)(window.location.origin)) {
+           var EU;
+           null === (EU = window.opener) || void 0 === EU || EU.postMessage(aU, UU)
+         }
+         setTimeout((() => {
+           window.close()
+         }), 1e3)
+       }), [UU.providerName]), (0, sU.jsx)("div", {
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/199.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/199.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93)

#### 1. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/199.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/199.js#L4-L6)

```diff
-   11031: (DD, ED, aD) => {
-     aD.d(ED, {
-       c: () => vD
+   11140: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       default: () => LU
```

#### 2. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L8` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/199.js#L8-L11) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/199.js#L8)

```diff
-     var cD = aD(1399),
+     var EU = aU(8060),
+       cU = aU(76),
+       XU = aU(2082),
+       dU = aU(1423),
```

#### 3. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L10-L11` → after: `L13-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L13-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/199.js#L13-L32) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/199.js#L10-L11)

```diff
-       kD = aD(1522),
-       TD = aD(1435);
+       sU = aU(11153),
+       hU = aU(1932),
+       DU = aU(2071),
+       vU = aU(7848),
+       AU = aU(2018),
+       nU = aU(6170),
+       MU = aU(7854),
+       KU = aU(2370),
+       VU = aU(7844),
+       bU = aU(1482),
+       CU = aU(2056),
+       rU = aU(1577),
+       TU = aU(106),
+       fU = aU(1609),
+       WU = aU(2027),
+       qU = aU(768),
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L15-L16` → after: `L36-L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L36-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/199.js#L36-L113) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/199.js#L15-L16)

```diff
-         item: ED,
-         className: aD
+         pack: pU,
+         view: aU,
+         favourite: EU,
+         notice: cU
+       } = UU;
+       const {
+         width: XU,
+         height: dU
+       } = sU.A.thumb, {
+         live: vU
+       } = pU;
+       return (0, PU.jsx)("div", {
+         className: "ShaderPackCard",
+         children: (0, PU.jsx)(FU.e, {
+           level: 3,
+           size: "medium",
+ ... (62 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L20-L26` → after: `L117-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L117-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/199.js#L117-L161) · [Before (L20-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/199.js#L20-L26)

```diff
-       } = (0, kD.H)();
-       return null === ED.renderId || ED.previewsOutdated ? (0, TD.jsx)("div", {
-         className: mD()("ShaderPackPreviewsNotice", aD),
-         children: (0, TD.jsx)("span", {
-           children: cD(null === ED.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
-         })
-       }) : null
+       } = (0, fU.J)(), hU = (0, ZU.m)(), DU = Date.now(), vU = null === pU ? 0 : "owned" === pU.kind ? pU.packs.length : pU.page.results.length;
+       return (0, PU.jsxs)("div", {
+         className: HU()("ShaderPackBrowseResults", {
+           Loading: aU && null !== pU
+         }),
+         children: [aU && null === pU && (0, PU.jsx)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: (0, PU.jsx)(WU.c, {})
+         }), EU && (0, PU.jsxs)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: [sU("shaderPackListing:loadFailed"), (0, PU.jsx)(AU.c, {
+             onClick: cU,
+             children: sU("general:tryAgain")
+           })]
+         }), "listing" === (null === pU || void 0 === pU ? void 0 : pU.kind) && vU > 0 && (0, PU.jsx)("div", {
+           className: "ShaderPackBrowseGrid",
+ ... (29 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L41-L45` → after: `L165-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L165-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/199.js#L165-L176) · [Before (L41-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/199.js#L41-L45)

```diff
-       let {
-         selected: ED,
-         onSelect: aD,
-         imageUrl: cD
-       } = DD;
+       return "mine" === UU.section ? "shaderPackListing:noOwnPacks" : (0, lU.x)(UU) ? "general:noResults" : "favourites" === UU.section ? "shaderPackListing:noFavourites" : "general:noResults"
+     }
+     var BU = aU(8115),
+       uU = aU(11175);
+     const YU = 24,
+       NU = {
+         favourites: "general:favourites",
+         mine: "shaderPackListing:mine"
+       };
+ 
+     function LU() {
+       var UU, pU, aU, dU;
```

#### 7. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L48-L101` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/199.js#L179) · [Before (L48-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/199.js#L48-L101)

```diff
-       } = (0, TD.H)();
-       return (0, nD.jsx)("div", {
-         className: "ShaderPackViewPicker",
-         children: kD.D.map((DD => {
-           const kD = cD(DD);
-           return (0, nD.jsxs)("button", {
-             type: "button",
-             "aria-pressed": DD === ED,
-             className: mD()("ShaderPackViewOption", {
-               Selected: DD === ED
-             }),
-             onClick: () => {
-               aD(DD)
-             },
-             children: [null !== kD && (0, nD.jsx)("img", {
-               src: kD,
- ... (38 more removed lines; see GitHub link above)
+       } = (0, fU.J)(), qU = (0, DU.useNavigatePreserveSearch)(), RU = (0, XU.u)(), {
```

#### 8. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L104-L106` → after: `L182-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L182-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/199.js#L182-L193) · [Before (L104-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/199.js#L104-L106)

```diff
-       } = (0, vD.d)(), [aD, mD] = (0, cD.useState)(null), TD = (0, cD.useRef)(new Set);
- 
-       function nD(DD, ED) {
+       } = (0, bU.d)(), [zU, LU] = (0, ZU.i)(), [GU, SU] = (0, ZU.e)(), iU = (0, cU.useRef)(!1), [jU, eU] = (0, vU.l)(), QU = (0, lU.B)(jU), [tU, JU] = (0, cU.useState)(null !== (UU = QU.searchQuery) && void 0 !== UU ? UU : ""), yU = (0, cU.useRef)(null), {
+         searchQuery: kU
+       } = QU;
+       (0, cU.useEffect)((() => {
+         JU(null !== kU && void 0 !== kU ? kU : ""), yU.current && (yU.current.value = null !== kU && void 0 !== kU ? kU : "")
+       }), [kU]);
+       const [oU, gU] = (0, cU.useState)(null), [mU, wU] = (0, cU.useState)(!1), [OU, Up] = (0, cU.useState)(!1), [pp, ap] = (0, cU.useState)(0), Ep = (0, cU.useRef)(0), cp = JSON.stringify(QU), {
+         label: Xp,
+         goBack: dp
+       } = (0, BU.l)();
+ 
+       function Hp(UU) {
```

#### 9. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L108-L109` → after: `L195-L199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L195-L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/199.js#L195-L199) · [Before (L108-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/199.js#L108-L109)

```diff
-           const cD = new Set(aD);
-           return ED ? cD.add(DD) : cD.delete(DD), cD
+           (0, lU.cb)(pU, {
+             ...QU,
+             pageNumber: 1,
+             ...UU
+           })
```

#### 10. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L112` → after: `L202-L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L202-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/199.js#L202-L212) · [Before (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/199.js#L112)

```diff
-       return (0, cD.useEffect)((() => {
+ 
+       function sp() {
+         const UU = tU.trim() || null;
+         Hp({
+           searchQuery: UU,
+           ...null !== UU && !iU.current && (0, lU.r)(QU) && {
+             withFeatures: [],
+             withoutFeatures: []
+           }
+         })
+       }(0, VU.c)(dp), (0, cU.useEffect)((() => {
```

#### 11. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L114-L116` → after: `L214-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L214-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/199.js#L214-L238) · [Before (L114-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/199.js#L114-L116)

```diff
-         let aD = !1;
-         return kD.b.getFavouriteShaderPacks(DD).then((DD => {
-           aD || mD(new Set(DD))
+         const UU = ++Ep.current,
+           pU = JSON.parse(cp);
+         wU(!0), Up(!1), async function(UU) {
+           if ("mine" === UU.section) return {
+             kind: "owned",
+             packs: await CU.e.getOwnedShaderPacks(FU)
+           };
+           const pU = "favourites" === UU.section,
+             aU = pU && (0, lU.r)(UU),
+             EU = await CU.e.getShaderPacks(FU, {
+               sort: pU ? lU.l : UU.sort,
+               features: aU ? [] : UU.withFeatures,
+               withoutFeatures: aU ? [] : UU.withoutFeatures,
+               searchQuery: UU.searchQuery,
+               pageNumber: UU.pageNumber,
+               pageSize: YU,
+ ... (9 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L118-L131` → after: `L240-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L240-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/199.js#L240-L253) · [Before (L118-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/199.js#L118-L131)

```diff
-           console.error("Failed to get favourite shader packs", DD), aD || mD(new Set)
-         })), () => {
-           aD = !0
-         }
-       }), [DD, ED]), {
-         isFavourite: DD => null === aD ? null : aD.has(DD),
-         toggle: function(ED) {
-           if (null === aD || TD.current.has(ED)) return;
-           TD.current.add(ED);
-           const cD = !aD.has(ED);
-           nD(ED, cD), (cD ? kD.b.favouriteShaderPack(DD, ED) : kD.b.unfavouriteShaderPack(DD, ED)).catch((DD => {
-             console.error("Failed to change a favourite shader pack", DD), nD(ED, !cD)
-           })).finally((() => {
-             TD.current.delete(ED)
+           Ep.current === UU && (console.error("Failed to get shader packs", pU), gU(null), Up(!0))
+         })).finally((() => {
+           Ep.current === UU && wU(!1)
+         }))
+       }), [cp, FU, IU, pp]);
+       const [hp, Dp] = (0, cU.useState)(null), vp = null !== (aU = null === (dU = ("listing" === (null === oU || void 0 === oU ? void 0 : oU.kind) ? oU.page.results : (null !== (pU = null === oU || void 0 === oU ? void 0 : oU.packs) && void 0 !== pU ? pU : []).flatMap((UU => UU.l … [truncated]
+       (0, cU.useEffect)((() => {
+         null !== vp && Dp(vp)
+       }), [vp]);
+       const Ap = "mine" === QU.section,
+         np = (0, lU.t)(FU),
+         Mp = UU => {
+           "explore" !== QU.section && (UU.stopPropagation(), UU.preventDefault(), Hp({
+             section: "explore"
```

#### 13. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L133-L428` → after: `L255-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L255-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/199.js#L255-L432) · [Before (L133-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/199.js#L133-L428)

```diff
-         }
-       }
-     }
-   },
-   11018: (DD, ED, aD) => {
-     aD.d(ED, {
-       B: () => PD,
-       F: () => GD,
-       H: () => yD,
-       K: () => JD,
-       L: () => qD,
-       P: () => BD,
-       Q: () => sD,
-       R: () => vD,
-       S: () => QD,
-       V: () => rD,
- ... (280 more removed lines; see GitHub link above)
+         };
+       return (0, PU.jsxs)("div", {
+         className: HU()("ShaderPackBrowse AnimFadeIn", (0, EU.k)()),
+         children: [(0, PU.jsx)(AU.b, {
+           padBack: !0,
+           onClick: dp,
+           children: Xp
+         }), (0, PU.jsxs)("div", {
+           className: "ShaderPackBrowseHeader",
+           children: [(0, PU.jsxs)("div", {
+             className: "ShaderPackBrowseHeaderRow",
+             children: [(0, PU.jsx)("h1", {
+               className: "VisuallyHidden",
+               children: WU("shaderPackListing:title")
+             }), (0, PU.jsxs)("div", {
+               className: "ShaderPackBrowseTabs",
+ ... (162 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/200.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/200.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f)

#### 1. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L2)

```diff
- export const ids = [200, 207];
+ export const ids = [200];
```

#### 2. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4-L558` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L4) · [Before (L4-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L4-L558)

```diff
-   45407: (DD, ED, aD) => {
-     aD.r(ED), aD.d(ED, {
-       ShaderPackCategory: () => uE
-     });
-     var cD = aD(70),
-       mD = aD(2012),
-       kD = aD(25),
-       TD = aD(1522),
-       vD = aD(104),
-       nD = aD(11084),
-       sD = aD(979),
-       ID = aD(6490),
-       uD = aD(11122),
-       yD = aD(11109),
-       SD = aD(11129),
-       CD = aD(11115),
- ... (539 more removed lines; see GitHub link above)
+   11156: (UU, pU, aU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L563-L573` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L8-L11) · [Before (L563-L573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L563-L573)

```diff
-     var cD = aD(1911),
-       mD = aD(8808),
-       kD = aD(1435);
-     const TD = {
-       strict: "shaderPack:variantStrict",
-       nonStrict: "shaderPack:variantNonStrict",
-       terrain: "shaderPack:variantTerrain",
-       liquid: "shaderPack:variantLiquid",
-       model: "shaderPack:variantModel",
-       sky: "shaderPack:variantSky"
-     };
+     var EU = aU(1423),
+       cU = aU.n(EU),
+       XU = aU(1609),
+       dU = aU(1455);
```

#### 4. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L577-L579` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L15-L16) · [Before (L577-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L577-L579)

```diff
-         diagnostics: ED,
-         more: aD = 0,
-         t: cD
+         item: pU,
+         className: aU
```

#### 5. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L581-L613` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L18) · [Before (L581-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L581-L613)

```diff
-       return (0, kD.jsxs)("ul", {
-         className: "ShaderPackDiagnostics",
-         children: [ED.map(((DD, ED) => {
-           const aD = (0, mD.f)(DD),
-             vD = function(DD, ED) {
-               const aD = (0, mD.e)(null !== DD && void 0 !== DD ? DD : []);
-               if (0 === aD.length) return null;
-               return aD.map((DD => DD.map((DD => ED(TD[DD]))).join(", "))).join("; ")
-             }(DD.variants, cD);
-           return (0, kD.jsxs)("li", {
-             children: [aD && (0, kD.jsx)("span", {
-               className: "ShaderPackDiagnosticLocation",
-               children: aD
-             }), DD.message, vD && (0, kD.jsx)("span", {
-               className: "ShaderPackDiagnosticVariants",
-               children: cD("shaderPack:onlyIn", {
- ... (17 more removed lines; see GitHub link above)
+       const {
```

#### 6. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L615-L626` → after: `L20-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L20-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L20-L26) · [Before (L615-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L615-L626)

```diff
-       } = DD;
-       return 0 === mD.length ? null : (0, kD.jsxs)(kD.Fragment, {
-         children: [(0, kD.jsxs)("div", {
-           className: ED,
-           children: [(0, kD.jsx)(cD.e, {
-             name: "triangle-exclamation"
-           }), " ", TD(aD)]
-         }), (0, kD.jsx)(vD, {
-           diagnostics: mD,
-           t: TD
-         })]
-       })
+       } = (0, XU.J)();
+       return null === pU.renderId || pU.previewsOutdated ? (0, dU.jsx)("div", {
+         className: cU()("ShaderPackPreviewsNotice", aU),
+         children: (0, dU.jsx)("span", {
+           children: EU(null === pU.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
+         })
+       }) : null
```

#### 7. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L629` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L29) · [Before (L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L629)

```diff
-   11077: (DD, ED, aD) => {
+   11175: (UU, pU, aU) => {
```

#### 8. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L631-L632` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L31) · [Before (L631-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L631-L632)

```diff
-       d: () => FD,
-       f: () => jD
+       b: () => hU
```

#### 9. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L634-L635` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L33) · [Before (L634-L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L634-L635)

```diff
-     var cD = aD(70),
-       mD = aD(1399),
+     var EU = aU(1423),
```

#### 10. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L637-L645` → after: `L35-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L35-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L35-L38) · [Before (L637-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L637-L645)

```diff
-       TD = aD(8762),
-       vD = aD(2025),
-       nD = aD(1911),
-       sD = aD(1522),
-       ID = aD(11080),
-       uD = aD(6827),
-       yD = aD(8808),
-       SD = aD(8825),
-       CD = aD(1435);
+       XU = aU(11153),
+       dU = aU(1609),
+       HU = aU(11149),
+       sU = aU(1455);
```

#### 11. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L649-L652` → after: `L42-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L42-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L42-L44) · [Before (L649-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L649-L652)

```diff
-         busy: ED,
-         disabled: aD,
-         onFiles: cD,
-         footer: mD
+         selected: pU,
+         onSelect: aU,
+         imageUrl: EU
```

#### 12. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L656-L693` → after: `L48-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L48-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L48-L69) · [Before (L656-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L656-L693)

```diff
-       } = (0, sD.H)(), {
-         getRootProps: uD,
-         getInputProps: yD,
-         isDragActive: FD,
-         open: jD
-       } = (0, TD.b)({
-         onDrop: cD,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: aD
-       });
-       return (0, CD.jsxs)("div", {
-         ...uD({
-           className: kD()("ShaderPackDropZone", {
-             ActiveDrag: FD,
- ... (22 more removed lines; see GitHub link above)
+       } = (0, dU.J)();
+       return (0, sU.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: XU.K.map((UU => {
+           const XU = EU(UU);
+           return (0, sU.jsxs)("button", {
+             type: "button",
+             "aria-pressed": UU === pU,
+             className: cU()("ShaderPackViewOption", {
+               Selected: UU === pU
+             }),
+             onClick: () => {
+               aU(UU)
+             },
+             children: [null !== XU && (0, sU.jsx)("img", {
+               src: XU,
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L695-L702` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L71-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L71-L72) · [Before (L695-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L695-L702)

```diff
-           })]
-         }), mD && (0, CD.jsx)("div", {
-           className: "ShaderPackDropZoneFooter",
-           onDrop: DD => {
-             DD.preventDefault()
-           },
-           children: mD
-         })]
+           }, UU)
+         }))
```

#### 14. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L729` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L76) · [Before (L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L729)

```diff
-   11135: (DD, ED, aD) => {
+   11164: (UU, pU, aU) => {
```

#### 15. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L731` → after: `L78-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L78-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L78-L80) · [Before (L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L731)

```diff
-       c: () => yD
+       e: () => vU,
+       i: () => DU,
+       m: () => AU
```

#### 16. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L733-L740` → after: `L82-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L82-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L82-L88) · [Before (L733-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L733-L740)

```diff
-     var cD = aD(70),
-       mD = aD(11027),
-       kD = aD(1522),
-       TD = aD(11018),
-       vD = aD(1435);
-     const nD = "\ue000",
-       sD = "\ue001",
-       ID = new RegExp(`([${nD}${sD}])`);
+     var EU = aU(76),
+       cU = aU(11153),
+       XU = aU(2056),
+       dU = aU(11168),
+       HU = aU(1482);
+     const sU = "shaderPackListingView",
+       hU = "shaderPackListingFilterOpen";
```

#### 17. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L742-L753` → after: `L90-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L90-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L90-L93) · [Before (L742-L753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L742-L753)

```diff
-     function uD(DD) {
-       let {
-         href: ED,
-         text: aD
-       } = DD;
-       return (0, vD.jsx)("a", {
-         className: "ShaderPackHelpLink",
-         href: ED,
-         target: "_blank",
-         rel: "noopener noreferrer",
-         children: aD
-       })
+     function DU() {
+       var UU;
+       const [pU, aU] = (0, dU.c)(sU, cU.K[0]);
+       return [null !== (UU = cU.K.find((UU => UU === pU))) && void 0 !== UU ? UU : cU.K[0], aU]
```

#### 18. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L756-L759` → after: `L96-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L96-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L96-L100) · [Before (L756-L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L756-L759)

```diff
-     function yD(DD) {
-       let {
-         className: ED
-       } = DD;
+     function vU() {
+       return (0, dU.c)(hU, !1)
+     }
+ 
+     function AU() {
```

#### 19. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L761-L777` → after: `L102-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L102-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L102-L134) · [Before (L761-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L761-L777)

```diff
-         t: aD
-       } = (0, kD.H)(), yD = aD("shaderPackListing:bloxdhubHelp", {
-         site: nD,
-         docs: sD
-       }).split(ID);
-       return (0, vD.jsx)("p", {
-         className: ED,
-         children: yD.map(((DD, ED) => DD === nD ? (0, vD.jsx)(uD, {
-           href: mD.f,
-           text: mD.c
-         }, ED) : DD === sD ? (0, vD.jsx)(uD, {
-           href: TD.d,
-           text: aD("shaderPackListing:docsLinkText")
-         }, ED) : (0, vD.jsx)(cD.Fragment, {
-           children: DD
-         }, ED)))
- ... (1 more removed lines; see GitHub link above)
+         userContext: UU,
+         isUserContextUpdating: pU
+       } = (0, HU.d)(), [aU, cU] = (0, EU.useState)(null), dU = (0, EU.useRef)(new Set);
+ 
+       function sU(UU, pU) {
+         cU((aU => {
+           const EU = new Set(aU);
+           return pU ? EU.add(UU) : EU.delete(UU), EU
+         }))
+       }
+       return (0, EU.useEffect)((() => {
+         if (pU) return;
+         let aU = !1;
+         return XU.e.getFavouriteShaderPacks(UU).then((UU => {
+           aU || cU(new Set(UU))
+         })).catch((UU => {
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L780` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L137) · [Before (L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L780)

```diff
-   11018: (DD, ED, aD) => {
+   11149: (UU, pU, aU) => {
```

#### 21. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L784-L785` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L144) · [Before (L784-L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L784-L785)

```diff
-       H: () => yD,
-       K: () => JD,
+       I: () => YU,
```

#### 22. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L788-L790` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L147) · [Before (L788-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L788-L790)

```diff
-       Q: () => sD,
-       R: () => vD,
-       S: () => QD,
+       T: () => hU,
```

#### 23. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L793-L799` → after: `L151-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L151-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L151-L155) · [Before (L793-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L793-L799)

```diff
-       _: () => ND,
-       d: () => nD,
-       f: () => FD,
-       g: () => MD,
-       k: () => SD,
-       n: () => tD,
-       q: () => ID,
+       cb: () => RU,
+       e: () => sU,
+       i: () => KU,
+       l: () => WU,
+       o: () => nU,
```

#### 24. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L801-L803` → after: `L157-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L157-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L157-L160) · [Before (L801-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L801-L803)

```diff
-       v: () => RD,
-       w: () => uD,
-       y: () => CD
+       t: () => DU,
+       x: () => IU,
+       y: () => NU,
+       z: () => vU
```

#### 25. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L805-L809` → after: `L162-L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L162-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L162-L166) · [Before (L805-L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L805-L809)

```diff
-     var cD = aD(11027),
-       mD = aD(412),
-       kD = aD(7748),
-       TD = aD(7976);
-     const vD = `${TD.f}/publish`,
+     var EU = aU(11153),
+       cU = aU(434),
+       XU = aU(7848),
+       dU = aU(8115);
+     const HU = `${dU.e}/publish`,
```

#### 26. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L813` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L170) · [Before (L813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L813)

```diff
-       return `${TD.f}/${encodeURIComponent(DD)}`
+       return `${dU.e}/${encodeURIComponent(UU)}`
```

#### 27. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L860` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L217) · [Before (L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L860)

```diff
-         vD = (null !== (ED = DD.get(bD)) && void 0 !== ED ? ED : AD).split(","),
+         HU = (null !== (pU = UU.get(rU)) && void 0 !== pU ? pU : qU).split(","),
```

#### 28. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L863-L868` → after: `L220-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L220-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L220-L225) · [Before (L863-L868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L863-L868)

```diff
-         section: "favourites" === TD || "mine" === TD ? TD : "explore",
-         sort: null !== (aD = cD.v.find((ED => ED === DD.get(eD)))) && void 0 !== aD ? aD : MD,
-         withFeatures: uD.filter((DD => vD.includes(DD) && !vD.includes(`-${DD}`))),
-         withoutFeatures: uD.filter((DD => vD.includes(`-${DD}`))),
-         searchQuery: (null === (mD = DD.get(WD)) || void 0 === mD ? void 0 : mD.slice(0, cD.J)) || null,
-         pageNumber: (0, kD.h)(DD.get(kD.e)),
+         section: "favourites" === dU || "mine" === dU ? dU : "explore",
+         sort: null !== (aU = EU.E.find((pU => pU === UU.get(CU)))) && void 0 !== aU ? aU : WU,
+         withFeatures: vU.filter((UU => HU.includes(UU) && !HU.includes(`-${UU}`))),
+         withoutFeatures: vU.filter((UU => HU.includes(`-${UU}`))),
+         searchQuery: (null === (cU = UU.get(TU)) || void 0 === cU ? void 0 : cU.slice(0, EU.P)) || null,
+         pageNumber: (0, XU.f)(UU.get(XU.e)),
```

#### 29. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L876` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L233) · [Before (L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L876)

```diff
-       (0, kD.i)(DD, VD, "explore" === ED.section ? null : ED.section), (0, kD.i)(DD, eD, ED.sort === MD ? null : ED.sort), (0, kD.i)(DD, bD, cD === AD ? null : cD), (0, kD.i)(DD, WD, ED.searchQuery), (0, kD.i)(DD, wD, null !== (aD = FD(ED.banned)) && void 0 !== aD ? aD : null), ( … [truncated]
+       (0, XU.h)(UU, bU, "explore" === pU.section ? null : pU.section), (0, XU.h)(UU, CU, pU.sort === WU ? null : pU.sort), (0, XU.h)(UU, rU, EU === qU ? null : EU), (0, XU.h)(UU, TU, pU.searchQuery), (0, XU.h)(UU, fU, null !== (aU = KU(pU.banned)) && void 0 !== aU ? aU : null), ( … [truncated]
```

#### 30. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L889` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L246) · [Before (L889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L889)

```diff
-       }), `${TD.f}?${ED.toString()}`
+       }), `${dU.e}?${pU.toString()}`
```

#### 31. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L903` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L260) · [Before (L903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L903)

```diff
-         return "with" === aD ? [ED] : "without" === aD ? [`-${ED}`] : []
+         return "with" === aU ? [pU] : "without" === aU ? [`-${pU}`] : []
```

#### 32. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L940` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L297) · [Before (L940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L940)

```diff
-         detail: (0, cD.i)(TD.error) ? null : TD.error
+         detail: (0, EU.p)(dU.error) ? null : dU.error
```

#### 33. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L966` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L323) · [Before (L966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L966)

```diff
-       return DD instanceof mD.e && DD.errorMessageForUser ? DD.errorMessageForUser : ED(aD)
+       return UU instanceof cU.c && UU.errorMessageForUser ? UU.errorMessageForUser : pU(aU)
```

#### 34. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L969` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L326) · [Before (L969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L969)

```diff
-   11104: (DD, ED, aD) => {
+   11168: (UU, pU, aU) => {
```

#### 35. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L971-L998` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L328) · [Before (L971-L998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L971-L998)

```diff
-       b: () => TD,
-       shaderPackTextures: () => vD
-     });
-     var cD = aD(8818);
-     let mD = null,
-       kD = null;
- 
-     function TD() {
-       return kD ??= Promise.all([aD.e(103), aD.e(102), aD.e(179)]).then((() => aD(44672))).then((DD => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: ED,
-           textureNameToIndex: aD,
-           textureAnimationData: kD
-         } = DD;
-         return mD ??= (0, cD.n)(aD, kD, ED), mD
-       })), kD
- ... (12 more removed lines; see GitHub link above)
+       c: () => XU
```

#### 36. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1000-L1006` → after: `L330-L331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L330-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L330-L331) · [Before (L1000-L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L1000-L1006)

```diff
-     var cD = aD(6507),
-       mD = aD(11115),
-       kD = aD(11122),
-       TD = aD(11104),
-       vD = aD(765);
-     const nD = 100,
-       sD = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+     var EU = aU(76),
+       cU = aU(43);
```

#### 37. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1008` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L333) · [Before (L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L1008)

```diff
-     function ID(DD) {
+     function XU(UU, pU) {
```

#### 38. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1010-L1099` → after: `L335-L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L335-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L335-L338) · [Before (L1010-L1099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L1010-L1099)

```diff
-       const aD = null !== (ED = DD.warnings) && void 0 !== ED ? ED : [],
-         cD = DD.errors.length > 0 && 0 === DD.moreErrors && DD.errors.every((DD => null !== DD.file && sD.some((ED => DD.message.includes(ED))) && aD.some((ED => ED.file === DD.file && ED.line === DD.line))));
-       return cD ? {
-         forWarnings: cD,
-         errors: aD,
-         warnings: []
-       } : {
-         forWarnings: cD,
-         errors: DD.errors,
-         warnings: aD
-       }
-     }
- 
-     function uD(DD, ED, aD) {
-       let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, vD.t)();
-       return yD(DD, DD.gR(ED, (0, TD.shaderPackTextures)()), aD, cD)
- ... (74 more removed lines; see GitHub link above)
+       const [XU, dU] = (0, EU.useState)(null !== (aU = cU.g.getItem(UU)) && void 0 !== aU ? aU : pU);
+       return [XU, pU => {
+         cU.g.setItem(UU, pU), dU(pU)
+       }]
```

#### 39. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1102` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L341) · [Before (L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L1102)

```diff
-   11027: (DD, ED, aD) => {
+   11153: (UU, pU, aU) => {
```

#### 40. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1105-L1106` → after: `L344-L346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L344-L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L344-L346) · [Before (L1105-L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L1105-L1106)

```diff
-       D: () => cD,
-       F: () => yD,
+       C: () => lU,
+       E: () => XU,
+       H: () => HU,
```

#### 41. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1109` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L349) · [Before (L1109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L1109)

```diff
-       L: () => uD,
+       O: () => AU,
```

#### 42. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1111-L1113` → after: `L351-L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L351-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L351-L354) · [Before (L1111-L1113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L1111-L1113)

```diff
-       c: () => FD,
-       d: () => VD,
-       f: () => jD,
+       Q: () => fU,
+       U: () => vU,
+       W: () => hU,
+       e: () => KU,
```

#### 43. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1115-L1117` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L356-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L356-L357) · [Before (L1115-L1117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L1115-L1117)

```diff
-       i: () => WD,
-       m: () => CD,
-       o: () => AD,
+       l: () => VU,
+       n: () => nU,
```

#### 44. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1119` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L359) · [Before (L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L1119)

```diff
-       r: () => mD,
+       t: () => MU,
```

#### 45. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1121-L1122` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L361) · [Before (L1121-L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L1121-L1122)

```diff
-       v: () => kD,
-       w: () => vD
+       y: () => sU
```

#### 46. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1170` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L409) · [Before (L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L1170)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(DD)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(UU)}`
```

#### 47. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1181` → after: `L420-L428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L420-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L420-L428) · [Before (L1181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L1181)

```diff
-       return `shaderPacks/${DD}/${ED}.json`
+       return `shaderPacks/${UU}/${pU}.json`
+     }
+ 
+     function WU(UU, pU, aU, EU) {
+       return `shaderPacks/${UU}/${pU}/${aU}-${EU}.webp`
+     }
+ 
+     function qU(UU, pU, aU) {
+       return `shaderPacks/baseline/${UU}/${pU}-${aU}.webp`
```

#### 48. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1185` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L432) · [Before (L1185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L1185)

```diff
-       return null === ED.renderId ? AD(DD, ED.baselineVersion, aD, cD) : `${DD}/${function(DD,ED,aD,cD){return`shaderPacks/${DD}/${ED}/${aD}-${cD}.webp`}(ED.packId,ED.renderId,aD,cD)}`
+       return null === pU.renderId ? RU(UU, pU.baselineVersion, aU, EU) : `${UU}/${WU(pU.packId,pU.renderId,aU,EU)}`
```

#### 49. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1189` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/200.js#L436) · [Before (L1189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/200.js#L1189)

```diff
-       return `${DD}/${function(DD,ED,aD){return`shaderPacks/baseline/${DD}/${ED}-${aD}.webp`}(ED,aD,cD)}`
+       return `${UU}/${qU(pU,aU,EU)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/201.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/201.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9)

#### 1. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L2)

```diff
- export const ids = [201];
+ export const ids = [201, 208];
```

#### 2. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L4-L7)

```diff
-   44683: (DD, ED, aD) => {
-     aD.d(ED, {
-       d: () => SD,
-       installListedShaderPack: () => yD
+   45584: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       ShaderPackCategory: () => Vp
```

#### 3. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L9-L27` → after: `L8-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L8-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L8-L85) · [Before (L9-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L9-L27)

```diff
-     var cD = aD(11027),
-       mD = aD(8818),
-       kD = aD(1530),
-       TD = aD(11084),
-       vD = aD(8816),
-       nD = aD(6490),
-       sD = aD(6503),
-       ID = aD(11122),
-       uD = aD(11109);
-     async function yD(DD) {
-       const ED = await (0, TD.loadPageShaderPackCompiler)();
-       if (null === ED) return {
-         kind: "failed",
-         reason: "compiler"
-       };
-       const aD = await SD(DD, ED);
- ... (3 more removed lines; see GitHub link above)
+     var EU = aU(76),
+       cU = aU(2018),
+       XU = aU(28),
+       dU = aU(1609),
+       HU = aU(106),
+       sU = aU(11217),
+       hU = aU(1041),
+       DU = aU(6604),
+       vU = aU(11263),
+       AU = aU(11252),
+       nU = aU(11270),
+       MU = aU(11259),
+       KU = aU(6586),
+       VU = aU(6617),
+       bU = aU(8115),
+       CU = aU(11273),
+ ... (62 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L30-L31` → after: `L126-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L126-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L126-L148) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L30-L31)

```diff
-     async function SD(DD, ED) {
-       const aD = await async function(DD) {
+     var LU = aU(11204),
+       GU = aU(2082),
+       SU = aU(2071),
+       iU = aU(2760),
+       jU = aU(2231),
+       eU = aU(1428),
+       QU = aU(1436),
+       tU = aU(116),
+       JU = aU(11064);
+ 
+     function yU() {
+       const {
+         gameState: UU
+       } = (0, XU.o)(["gameState"]);
+       return "landingPage" === UU || "studio" === UU ? "inPlace" : HU.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
+     }
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L33-L35` → after: `L150-L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L150-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L150-L413) · [Before (L33-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L33-L35)

```diff
-           packId: ED,
-           sourceHash: aD
-         } = DD;
+           returnPath: aU = `${UU}${pU}`,
+           leavesGame: EU = !1
+         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         (0, bU.d)(aU, !EU && (0, QU.q)(eU.d.stack())), (0, jU.l)()
+       }
+     }
+     async function oU() {
+       const UU = "shaderPackListing:leaveGameToBrowse";
+       return iU.gameBridge.latest("connectedGame").replay ? (0, JU.b)(UU) : (0, JU.d)(UU)
+     }
+ 
+     function gU(UU) {
+       const pU = kU(),
+         aU = (0, SU.useNavigatePreserveSearch)(),
+         cU = (0, EU.useRef)(!1);
+       return EU => {
+ ... (248 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L37-L44` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L415) · [Before (L37-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L37-L44)

```diff
-           const DD = await fetch(`${kD.clientSideServerUrls.s3Url}/${(0,cD.K)(ED,aD)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!DD.ok) return console.error(`Failed to download shader pack ${ED} (${DD.status})`), null;
-           const mD = await DD.json();
-           return "object" !== typeof mD || null === mD ? (console.error(`Shader pack ${ED}'s source isn't an object`), null) : mD
+           await pU()
```

#### 7. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L46` → after: `L417-L419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L417-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L417-L419) · [Before (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L46)

```diff
-           return console.error(`Failed to download shader pack ${ED}`, mD), null
+           console.error("Failed to change the shader pack", aU), Ep(TU("shaderPack:unexpectedError"))
+         } finally {
+           JU(!1), Up(null)
```

#### 8. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L48-L55` → after: `L421-L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L421-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L421-L588) · [Before (L48-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L48-L55)

```diff
-       }(DD);
-       if (null === aD) return {
-         kind: "failed",
-         reason: "download"
-       };
-       const {
-         apiVersion: TD,
-         keepCircleShadows: nD
+       }
+ 
+       function Vp(UU) {
+         return "low" === UU && PU ? Dp("low", (async () => {
+           if (!await (0, vU.switchShaderPack)(null, YU)) return void Ep(TU("shaderPack:saveFailed"));
+           (0, VU.noteShaderPackPresetV2BackToArm)();
+           const UU = Kp(WU);
+           null !== UU && BU(UU), qU(null), (0, DU.d)(), aU(rU.h)
+         })) : Dp(UU, (async () => {
+           let pU = YU,
+             aU = null;
+           if ("none" !== UU) {
+             if (pU = await (0, sU.loadPageShaderPackCompiler)(), !pU) return void Ep(TU("shaderPack:compilerUnavailable"));
+             GU(pU);
+             const EU = await (0, MU.loadShaderPackPreset)(UU);
+             aU = (0, MU.toStoredPreset)(EU, await (0, AU.g)(pU, EU.files, UU), UU)
+ ... (152 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L57-L74` → after: `L590-L683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L590-L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L590-L683) · [Before (L57-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L57-L74)

```diff
-       if (!(0, vD.i)(TD)) return {
-         kind: "failed",
-         reason: "apiVersion"
-       };
-       const sD = (0, mD.y)(aD.files);
-       if ("string" === typeof sD) return console.error(`A listed shader pack breaks the pack rules: ${sD}`), {
-         kind: "failed",
-         reason: "invalid"
-       };
-       const yD = await (0, uD.g)(ED, sD);
-       if (!1 === (null === yD || void 0 === yD ? void 0 : yD.ok)) return {
-         kind: "failed",
-         reason: "errors"
-       };
-       const SD = {
-         manifest: (0, cD.m)(DD, {
- ... (2 more removed lines; see GitHub link above)
+       return (0, XU.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+         children: [pU.map(((UU, pU) => {
+           const aU = (0, cU.h)(UU),
+             dU = hU(UU.variants, EU);
+           return (0, XU.jsxs)("li", {
+             children: [aU && (0, XU.jsx)("span", {
+               className: "ShaderPackDiagnosticLocation",
+               children: aU
+             }), UU.message, dU && (0, XU.jsx)("span", {
+               className: "ShaderPackDiagnosticVariants",
+               children: EU("shaderPack:onlyIn", {
+                 variants: dU
+               })
+             })]
+           }, pU)
+ ... (78 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L76` → after: `L685-L836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L685-L836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L685-L836) · [Before (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L76)

```diff
-         files: sD
+         children: [(0, MU.jsx)("input", {
+           ...AU({
+             webkitdirectory: "true"
+           })
+         }), (0, MU.jsxs)("div", {
+           className: "ShaderPackDropZoneBody",
+           children: [pU && (0, MU.jsx)(HU.c, {}), !pU && (0, MU.jsxs)(MU.Fragment, {
+             children: [(0, MU.jsx)("div", {
+               className: "ShaderPackDropZoneIcon",
+               children: (0, MU.jsx)(sU.d, {
+                 name: "up-from-bracket"
+               })
+             }), (0, MU.jsx)("div", {
+               className: "ShaderPackDropZoneInstructions",
+               children: DU((0, nU.f)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
+             }), (0, MU.jsx)(nU.e, {
+ ... (136 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L79-L82` → after: `L873-L961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L873-L961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L873-L961) · [Before (L79-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L79-L82)

```diff
-         kind: "loaded",
-         stored: (0, ID.toStoredShaderPack)(SD, yD, {
-           packId: DD.packId,
-           sourceHash: DD.sourceHash
+         section: "favourites" === dU || "mine" === dU ? dU : "explore",
+         sort: null !== (aU = EU.E.find((pU => pU === UU.get(CU)))) && void 0 !== aU ? aU : WU,
+         withFeatures: vU.filter((UU => HU.includes(UU) && !HU.includes(`-${UU}`))),
+         withoutFeatures: vU.filter((UU => HU.includes(`-${UU}`))),
+         searchQuery: (null === (cU = UU.get(TU)) || void 0 === cU ? void 0 : cU.slice(0, EU.P)) || null,
+         pageNumber: (0, XU.f)(UU.get(XU.e)),
+         banned: "only" === sU ? "with" : "include" === sU ? null : "without"
+       }
+     }
+ 
+     function RU(UU, pU) {
+       var aU;
+       const EU = ZU(pU);
+       (0, XU.h)(UU, bU, "explore" === pU.section ? null : pU.section), (0, XU.h)(UU, CU, pU.sort === WU ? null : pU.sort), (0, XU.h)(UU, rU, EU === qU ? null : EU), (0, XU.h)(UU, TU, pU.searchQuery), (0, XU.h)(UU, fU, null !== (aU = KU(pU.banned)) && void 0 !== aU ? aU : null), ( … [truncated]
+     }
+ 
+ ... (73 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L87` → after: `L979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L979) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L87)

```diff
-   55468: (DD, ED, aD) => {
+   11237: (UU, pU, aU) => {
```

#### 13. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L89` → after: `L981-L982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L981-L982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L981-L982) · [Before (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L89)

```diff
-       followListingUpdates: () => CD
+       e: () => dU,
+       shaderPackTextures: () => HU
```

#### 14. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L91-L182` → after: `L984-L1001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L984-L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L984-L1001) · [Before (L91-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L91-L182)

```diff
-     var cD = aD(140),
-       mD = aD(25),
-       kD = aD(2062),
-       TD = aD(1456),
-       vD = aD(11084),
-       nD = aD(8816),
-       sD = aD(6490),
-       ID = aD(44683),
-       uD = aD(11122),
-       yD = aD(11129);
-     const SD = ["apiVersion", "invalid", "errors"];
-     async function CD(DD, ED) {
-       const aD = await TD.userContextManager.getCurrentUserContext(),
-         CD = await kD.b.getShaderPackVersions(aD, [ED.packId]),
-         FD = function(DD, ED, aD) {
-           var cD;
- ... (76 more removed lines; see GitHub link above)
+     var EU = aU(8907);
+     let cU = null,
+       XU = null;
+ 
+     function dU() {
+       return XU ??= Promise.all([aU.e(103), aU.e(102), aU.e(179)]).then((() => aU(44849))).then((UU => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: pU,
+           textureNameToIndex: aU,
+           textureAnimationData: XU
+         } = UU;
+         return cU ??= (0, EU.k)(aU, XU, pU), cU
+       })), XU
+     }
+ 
+     function HU() {
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L185` → after: `L1004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R1004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L1004) · [Before (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L185)

```diff
-   11109: (DD, ED, aD) => {
+   11252: (UU, pU, aU) => {
```

#### 16. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L187` → after: `L1006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R1006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L1006) · [Before (L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L187)

```diff
-       c: () => ID,
+       b: () => DU,
```

#### 17. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L191-L195` → after: `L1010-L1014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R1010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L1010-L1014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L1010-L1014) · [Before (L191-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L191-L195)

```diff
-     var cD = aD(6507),
-       mD = aD(11115),
-       kD = aD(11122),
-       TD = aD(11104),
-       vD = aD(765);
+     var EU = aU(6620),
+       cU = aU(11259),
+       XU = aU(11263),
+       dU = aU(11237),
+       HU = aU(829);
```

#### 18. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L201` → after: `L1020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R1020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L1020) · [Before (L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L201)

```diff
-       const aD = null !== (ED = DD.warnings) && void 0 !== ED ? ED : [],
+       const aU = null !== (pU = UU.warnings) && void 0 !== pU ? pU : [],
```

#### 19. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L215-L216` → after: `L1034-L1035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R1034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L1034-L1035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L1034-L1035) · [Before (L215-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L215-L216)

```diff
-       let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, vD.t)();
-       return yD(DD, DD.gR(ED, (0, TD.shaderPackTextures)()), aD, cD)
+       let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, HU.E)();
+       return AU(UU, UU.yN(pU, (0, dU.shaderPackTextures)()), aU, EU)
```

#### 20. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L220-L223` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R1039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L1039) · [Before (L220-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L220-L223)

```diff
-       const kD = await
-       function(DD) {
-         return (0, vD.e)(DD, "validate the shader pack")
-       }(mD);
+       const XU = await KU(cU);
```

#### 21. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L225-L232` → after: `L1041-L1042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R1041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L1041-L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L1041-L1042) · [Before (L225-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L225-L232)

```diff
-       if (void 0 !== aD && (0, cD.x)(aD)) return CD(DD, [], ED);
-       const TD = await async function(DD) {
-         try {
-           return await DD.requestDevice()
-         } catch (ED) {
-           return console.error("Couldn't get a WebGPU device to validate the shader pack.", ED), null
-         }
-       }(kD);
+       if (void 0 !== aU && (0, EU.s)(aU)) return MU(UU, [], pU);
+       const dU = await VU(XU);
```

#### 22. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L239-L258` → after: `L1049-L1050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R1049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L1049-L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L1049-L1050) · [Before (L239-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L239-L258)

```diff
-         const aD = await Promise.all(ED.validationModules.map((ED => async function(DD, ED, aD) {
-           ED.pushErrorScope("validation");
-           const cD = ED.createShaderModule({
-               code: aD.code
-             }),
-             mD = ED.popErrorScope(),
-             {
-               messages: kD
-             } = await cD.getCompilationInfo(),
-             TD = kD.filter((DD => "error" === DD.type)).map((ED => DD.mapValidationMessage(aD, ED))),
-             vD = await mD;
-           vD && 0 === TD.length && TD.push({
-             file: null,
-             line: 0,
-             message: vD.message,
-             variants: [aD.key]
- ... (4 more removed lines; see GitHub link above)
+         const aU = await Promise.all(pU.validationModules.map((pU => bU(UU, dU, pU))));
+         return HU ? null : MU(UU, UU.kN(aU.flat()), pU)
```

#### 23. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L267` → after: `L1059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R1059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L1059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L1059) · [Before (L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L267)

```diff
-       let nD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => ED.gR((0, kD.storedShaderPackFiles)(DD), (0, TD.shaderPackTextures)());
+       let sU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => pU.yN((0, XU.storedShaderPackFiles)(UU), (0, dU.shaderPackTextures)());
```

#### 24. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L269` → after: `L1061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R1061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L1061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L1061) · [Before (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L269)

```diff
-       const sD = await yD(ED, nD(), (0, mD.shippedPresetOf)(DD), (0, vD.t)());
+       const hU = await AU(pU, sU(), (0, cU.shippedPresetOf)(UU), (0, HU.E)());
```

#### 25. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L274` → after: `L1066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R1066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L1066) · [Before (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L274)

```diff
-           validation: ID ? sD : {
+           validation: DU ? hU : {
```

#### 26. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L293` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R1114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L1114) · [Before (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L293)

```diff
-   11027: (DD, ED, aD) => {
+   11153: (UU, pU, aU) => {
```

#### 27. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L296-L297` → after: `L1117-L1119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R1117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L1117-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L1117-L1119) · [Before (L296-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L296-L297)

```diff
-       D: () => cD,
-       F: () => yD,
+       C: () => lU,
+       E: () => XU,
+       H: () => HU,
```

#### 28. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L300` → after: `L1122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R1122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L1122) · [Before (L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L300)

```diff
-       L: () => uD,
+       O: () => AU,
```

#### 29. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L302-L304` → after: `L1124-L1127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R1124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L1124-L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L1124-L1127) · [Before (L302-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L302-L304)

```diff
-       c: () => FD,
-       d: () => VD,
-       f: () => jD,
+       Q: () => fU,
+       U: () => vU,
+       W: () => hU,
+       e: () => KU,
```

#### 30. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L306-L308` → after: `L1129-L1130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R1129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L1129-L1130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L1129-L1130) · [Before (L306-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L306-L308)

```diff
-       i: () => WD,
-       m: () => CD,
-       o: () => AD,
+       l: () => VU,
+       n: () => nU,
```

#### 31. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L310` → after: `L1132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R1132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L1132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L1132) · [Before (L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L310)

```diff
-       r: () => mD,
+       t: () => MU,
```

#### 32. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L312-L313` → after: `L1134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R1134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L1134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L1134) · [Before (L312-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L312-L313)

```diff
-       v: () => kD,
-       w: () => vD
+       y: () => sU
```

#### 33. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L361` → after: `L1182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R1182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L1182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L1182) · [Before (L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L361)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(DD)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(UU)}`
```

#### 34. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L372` → after: `L1193-L1201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R1193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L1193-L1201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L1193-L1201) · [Before (L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L372)

```diff
-       return `shaderPacks/${DD}/${ED}.json`
+       return `shaderPacks/${UU}/${pU}.json`
+     }
+ 
+     function WU(UU, pU, aU, EU) {
+       return `shaderPacks/${UU}/${pU}/${aU}-${EU}.webp`
+     }
+ 
+     function qU(UU, pU, aU) {
+       return `shaderPacks/baseline/${UU}/${pU}-${aU}.webp`
```

#### 35. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L376` → after: `L1205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R1205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L1205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L1205) · [Before (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L376)

```diff
-       return null === ED.renderId ? AD(DD, ED.baselineVersion, aD, cD) : `${DD}/${function(DD,ED,aD,cD){return`shaderPacks/${DD}/${ED}/${aD}-${cD}.webp`}(ED.packId,ED.renderId,aD,cD)}`
+       return null === pU.renderId ? RU(UU, pU.baselineVersion, aU, EU) : `${UU}/${WU(pU.packId,pU.renderId,aU,EU)}`
```

#### 36. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L380` → after: `L1209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R1209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L1209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/201.js#L1209) · [Before (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/201.js#L380)

```diff
-       return `${DD}/${function(DD,ED,aD){return`shaderPacks/baseline/${DD}/${ED}-${aD}.webp`}(ED,aD,cD)}`
+       return `${UU}/${qU(pU,aU,EU)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/202.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/202.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9)

#### 1. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/202.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/202.js#L4)

```diff
-   55460: (DD, ED, aD) => {
+   44857: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/202.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/202.js#L6)

```diff
-       startHarnessShaderPack: () => uD
+       e: () => nU,
+       installListedShaderPack: () => AU
```

#### 3. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L8-L15` → after: `L9-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L9-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/202.js#L9-L29) · [Before (L8-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/202.js#L8-L15)

```diff
-     var cD = aD(11027),
-       mD = aD(8818),
-       kD = aD(6521),
-       TD = aD(11084),
-       vD = aD(8816),
-       nD = aD(42967),
-       sD = aD(11104),
-       ID = aD(11109);
+     var EU = aU(11153),
+       cU = aU(8907),
+       XU = aU(1577),
+       dU = aU(11217),
+       HU = aU(8898),
+       sU = aU(6604),
+       hU = aU(6617),
+       DU = aU(11263),
+       vU = aU(11252);
+     async function AU(UU) {
+       const pU = await (0, dU.loadPageShaderPackCompiler)();
+       if (null === pU) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const aU = await nU(UU, pU);
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L18-L31` → after: `L37-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L37-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/202.js#L37-L156) · [Before (L18-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/202.js#L18-L31)

```diff
-         stored: aD,
-         info: uD
-       } = await async function(DD, ED) {
-         const aD = await async function(DD) {
-           const ED = await fetch(DD);
-           if (!ED.ok) throw new Error(`Couldn't fetch the shader pack at ${DD}: HTTP ${ED.status}`);
-           const aD = await ED.json();
-           if (!(0, cD.h)(aD)) throw new Error(`The shader pack at ${DD} isn't a shader pack listing source`);
-           return aD
-         }(DD);
-         if (!(0, vD.i)(aD.apiVersion)) throw new Error(`The pack is for shader pack API version ${aD.apiVersion}; this build runs version ${vD.c}`);
-         const nD = {
-             manifest: {
-               apiVersion: aD.apiVersion,
+         apiVersion: XU,
+         keepCircleShadows: dU
+       } = aU;
+       if (!(0, HU.j)(XU)) return {
+         kind: "failed",
+         reason: "apiVersion"
+       };
+       const sU = (0, cU.u)(aU.files);
+       if ("string" === typeof sU) return console.error(`A listed shader pack breaks the pack rules: ${sU}`), {
+         kind: "failed",
+         reason: "invalid"
+       };
+       const hU = await (0, vU.g)(pU, sU);
+       if (!1 === (null === hU || void 0 === hU ? void 0 : hU.ok)) return {
+         kind: "failed",
+         reason: "errors"
+ ... (104 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L33-L63` → after: `L158-L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L158-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/202.js#L158-L184) · [Before (L33-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/202.js#L33-L63)

```diff
-               author: aD.author,
-               description: null,
-               keepCircleShadows: !0 === aD.keepCircleShadows
-             },
-             files: aD.files,
-             validation: null
-           },
-           uD = {
-             url: DD,
-             name: aD.name,
-             features: [],
-             errors: [],
-             runsInMode: !1,
-             programsInMode: []
-           },
-           yD = (0, mD.y)(aD.files);
- ... (15 more removed lines; see GitHub link above)
+               author: aU.ownerName,
+               description: aU.description || null
+             }
+           };
+         case "update": {
+           if (null === EU) return;
+           const {
+             sourceHash: cU,
+             name: XU,
+             ownerName: dU,
+             description: HU
+           } = aU, sU = await (0, DU.e)({
+             packId: pU.packId,
+             sourceHash: cU,
+             name: XU,
+             ownerName: dU,
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L90` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/202.js#L189) · [Before (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/202.js#L90)

```diff
-   11109: (DD, ED, aD) => {
+   11252: (UU, pU, aU) => {
```

#### 7. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L92` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/202.js#L191) · [Before (L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/202.js#L92)

```diff
-       c: () => ID,
+       b: () => DU,
```

#### 8. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L96-L100` → after: `L195-L199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L195-L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/202.js#L195-L199) · [Before (L96-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/202.js#L96-L100)

```diff
-     var cD = aD(6507),
-       mD = aD(11115),
-       kD = aD(11122),
-       TD = aD(11104),
-       vD = aD(765);
+     var EU = aU(6620),
+       cU = aU(11259),
+       XU = aU(11263),
+       dU = aU(11237),
+       HU = aU(829);
```

#### 9. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L106` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/202.js#L205) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/202.js#L106)

```diff
-       const aD = null !== (ED = DD.warnings) && void 0 !== ED ? ED : [],
+       const aU = null !== (pU = UU.warnings) && void 0 !== pU ? pU : [],
```

#### 10. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L120-L121` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L219-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/202.js#L219-L220) · [Before (L120-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/202.js#L120-L121)

```diff
-       let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, vD.t)();
-       return yD(DD, DD.gR(ED, (0, TD.shaderPackTextures)()), aD, cD)
+       let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, HU.E)();
+       return AU(UU, UU.yN(pU, (0, dU.shaderPackTextures)()), aU, EU)
```

#### 11. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L125-L128` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/202.js#L224) · [Before (L125-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/202.js#L125-L128)

```diff
-       const kD = await
-       function(DD) {
-         return (0, vD.e)(DD, "validate the shader pack")
-       }(mD);
+       const XU = await KU(cU);
```

#### 12. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L130-L137` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L226-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/202.js#L226-L227) · [Before (L130-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/202.js#L130-L137)

```diff
-       if (void 0 !== aD && (0, cD.x)(aD)) return CD(DD, [], ED);
-       const TD = await async function(DD) {
-         try {
-           return await DD.requestDevice()
-         } catch (ED) {
-           return console.error("Couldn't get a WebGPU device to validate the shader pack.", ED), null
-         }
-       }(kD);
+       if (void 0 !== aU && (0, EU.s)(aU)) return MU(UU, [], pU);
+       const dU = await VU(XU);
```

#### 13. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L144-L163` → after: `L234-L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L234-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/202.js#L234-L235) · [Before (L144-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/202.js#L144-L163)

```diff
-         const aD = await Promise.all(ED.validationModules.map((ED => async function(DD, ED, aD) {
-           ED.pushErrorScope("validation");
-           const cD = ED.createShaderModule({
-               code: aD.code
-             }),
-             mD = ED.popErrorScope(),
-             {
-               messages: kD
-             } = await cD.getCompilationInfo(),
-             TD = kD.filter((DD => "error" === DD.type)).map((ED => DD.mapValidationMessage(aD, ED))),
-             vD = await mD;
-           vD && 0 === TD.length && TD.push({
-             file: null,
-             line: 0,
-             message: vD.message,
-             variants: [aD.key]
- ... (4 more removed lines; see GitHub link above)
+         const aU = await Promise.all(pU.validationModules.map((pU => bU(UU, dU, pU))));
+         return HU ? null : MU(UU, UU.kN(aU.flat()), pU)
```

#### 14. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L172` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/202.js#L244) · [Before (L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/202.js#L172)

```diff
-       let nD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => ED.gR((0, kD.storedShaderPackFiles)(DD), (0, TD.shaderPackTextures)());
+       let sU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => pU.yN((0, XU.storedShaderPackFiles)(UU), (0, dU.shaderPackTextures)());
```

#### 15. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L174` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/202.js#L246) · [Before (L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/202.js#L174)

```diff
-       const sD = await yD(ED, nD(), (0, mD.shippedPresetOf)(DD), (0, vD.t)());
+       const hU = await AU(pU, sU(), (0, cU.shippedPresetOf)(UU), (0, HU.E)());
```

#### 16. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L179` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/202.js#L251) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/202.js#L179)

```diff
-           validation: ID ? sD : {
+           validation: DU ? hU : {
```

#### 17. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L198` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/202.js#L299) · [Before (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/202.js#L198)

```diff
-   11027: (DD, ED, aD) => {
+   11153: (UU, pU, aU) => {
```

#### 18. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L201-L202` → after: `L302-L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L302-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/202.js#L302-L304) · [Before (L201-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/202.js#L201-L202)

```diff
-       D: () => cD,
-       F: () => yD,
+       C: () => lU,
+       E: () => XU,
+       H: () => HU,
```

#### 19. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L205` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/202.js#L307) · [Before (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/202.js#L205)

```diff
-       L: () => uD,
+       O: () => AU,
```

#### 20. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L207-L209` → after: `L309-L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L309-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/202.js#L309-L312) · [Before (L207-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/202.js#L207-L209)

```diff
-       c: () => FD,
-       d: () => VD,
-       f: () => jD,
+       Q: () => fU,
+       U: () => vU,
+       W: () => hU,
+       e: () => KU,
```

#### 21. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L211-L213` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L314-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/202.js#L314-L315) · [Before (L211-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/202.js#L211-L213)

```diff
-       i: () => WD,
-       m: () => CD,
-       o: () => AD,
+       l: () => VU,
+       n: () => nU,
```

#### 22. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L215` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/202.js#L317) · [Before (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/202.js#L215)

```diff
-       r: () => mD,
+       t: () => MU,
```

#### 23. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L217-L218` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/202.js#L319) · [Before (L217-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/202.js#L217-L218)

```diff
-       v: () => kD,
-       w: () => vD
+       y: () => sU
```

#### 24. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L266` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/202.js#L367) · [Before (L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/202.js#L266)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(DD)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(UU)}`
```

#### 25. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L277` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/202.js#L378) · [Before (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/202.js#L277)

```diff
-       return `shaderPacks/${DD}/${ED}.json`
+       return `shaderPacks/${UU}/${pU}.json`
```

#### 26. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L281` → after: `L382-L386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L382-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/202.js#L382-L386) · [Before (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/202.js#L281)

```diff
-       return null === ED.renderId ? AD(DD, ED.baselineVersion, aD, cD) : `${DD}/${function(DD,ED,aD,cD){return`shaderPacks/${DD}/${ED}/${aD}-${cD}.webp`}(ED.packId,ED.renderId,aD,cD)}`
+       return `shaderPacks/${UU}/${pU}/${aU}-${EU}.webp`
+     }
+ 
+     function qU(UU, pU, aU) {
+       return `shaderPacks/baseline/${UU}/${pU}-${aU}.webp`
```

#### 27. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L285` → after: `L390-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L390-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/202.js#L390-L394) · [Before (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/202.js#L285)

```diff
-       return `${DD}/${function(DD,ED,aD){return`shaderPacks/baseline/${DD}/${ED}-${aD}.webp`}(ED,aD,cD)}`
+       return null === pU.renderId ? RU(UU, pU.baselineVersion, aU, EU) : `${UU}/${WU(pU.packId,pU.renderId,aU,EU)}`
+     }
+ 
+     function RU(UU, pU, aU, EU) {
+       return `${UU}/${qU(pU,aU,EU)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/203.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/203.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd)

#### 1. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/203.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/203.js#L2)

```diff
- export const ids = [203, 211];
+ export const ids = [203];
```

#### 2. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/203.js#L4-L6) · [Before (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/203.js#L4-L12)

```diff
-   11115: (DD, ED, aD) => {
-     aD.r(ED), aD.d(ED, {
-       SHADER_PACK_PRESETS: () => nD,
-       isShaderPackPreset: () => sD,
-       loadShaderPackPreset: () => uD,
-       shippedPresetOf: () => ID,
-       toStoredPreset: () => yD,
-       turnOffFailedPreset: () => CD,
-       withCurrentPreset: () => SD
+   55644: (UU, pU, aU) => {
+     aU.d(pU, {
+       startHarnessShaderPack: () => vU
```

#### 3. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L14-L26` → after: `L8-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L8-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/203.js#L8-L82) · [Before (L14-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/203.js#L14-L26)

```diff
-     var cD = aD(11080),
-       mD = aD(11122),
-       kD = aD(11129),
-       TD = aD(1276),
-       vD = aD(6507);
-     const nD = ["low", "high", "ultra"];
- 
-     function sD(DD) {
-       return nD.includes(DD)
-     }
- 
-     function ID(DD) {
-       return sD(DD.preset) ? DD.preset : void 0
+     var EU = aU(11153),
+       cU = aU(8907),
+       XU = aU(6637),
+       dU = aU(11217),
+       HU = aU(8898),
+       sU = aU(43220),
+       hU = aU(11237),
+       DU = aU(11252);
+     async function vU(UU, pU) {
+       const {
+         stored: aU,
+         info: EU
+       } = await AU(UU, pU), [cU] = EU.errors;
+       if (cU) {
+         const UU = null === cU.file ? "" : `${cU.file}:${cU.line}: `,
+           pU = EU.errors.length > 1 ? ` (${EU.errors.length-1} more)` : "";
+ ... (59 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L29-L32` → after: `L85-L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L85-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/203.js#L85-L159) · [Before (L29-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/203.js#L29-L32)

```diff
-       const {
-         PRESET_SOURCES: ED
-       } = await aD.e(343).then((() => aD(44678)));
-       return (0, cD.e)(ED[DD])
+       const pU = await fetch(UU);
+       if (!pU.ok) throw new Error(`Couldn't fetch the shader pack at ${UU}: HTTP ${pU.status}`);
+       const aU = await pU.json();
+       if (!(0, EU.n)(aU)) throw new Error(`The shader pack at ${UU} isn't a shader pack listing source`);
+       return aU
+     }
+   },
+   11252: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => DU,
+       e: () => nU,
+       g: () => vU
+     });
+     var EU = aU(6620),
+       cU = aU(11259),
+       XU = aU(11263),
+ ... (59 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L37-L65` → after: `L164-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L164-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/203.js#L164-L174) · [Before (L37-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/203.js#L37-L65)

```diff
-         ...(0, mD.toStoredShaderPack)(DD, ED),
-         preset: aD
-       }
-     }
-     async function SD(DD, ED) {
-       if (!sD(DD.preset)) return DD;
-       const aD = await FD(DD.preset);
-       return null === aD || jD(DD, aD) && !(0, vD.u)(DD.validation) ? DD : await (0, mD.replaceShaderPack)(DD, aD, ED) ? aD : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), DD)
-     }
-     async function CD(DD) {
-       var ED, aD;
-       if (!sD(DD.preset)) return;
-       const cD = null !== (0, vD.o)(DD),
-         nD = cD ? await FD(DD.preset) : null,
-         ID = await (0, kD.g)(!0);
-       if ((null === ID || void 0 === ID ? void 0 : ID.preset) !== DD.preset) return;
- ... (13 more removed lines; see GitHub link above)
+         headerVersion: (0, XU.pageShaderPackValidationVersion)(UU),
+         ok: 0 === pU.length,
+         errors: pU.slice(0, sU),
+         moreErrors: Math.max(0, pU.length - sU),
+         offInStrict: aU.offInStrict,
+         warnings: aU.warnings
+       }
+     }
+ 
+     function KU(UU) {
+       return (0, HU.d)(UU, "validate the shader pack")
```

#### 6. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L69` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/203.js#L178) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/203.js#L69)

```diff
-         return yD(await uD(DD), null, DD)
+         return await UU.requestDevice()
```

#### 7. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L71-L73` → after: `L180-L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L180-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/203.js#L180-L242) · [Before (L71-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/203.js#L71-L73)

```diff
-         return console.error(`Failed to load shader pack preset ${DD}`, ED), null
-       }
-     }
+         return console.error("Couldn't get a WebGPU device to validate the shader pack.", pU), null
+       }
+     }
+     async function bU(UU, pU, aU) {
+       pU.pushErrorScope("validation");
+       const EU = pU.createShaderModule({
+           code: aU.code
+         }),
+         cU = pU.popErrorScope(),
+         {
+           messages: XU
+         } = await EU.getCompilationInfo(),
+         dU = XU.filter((UU => "error" === UU.type)).map((pU => UU.mapValidationMessage(aU, pU))),
+         HU = await cU;
+       return HU && 0 === dU.length && dU.push({
+         file: null,
+ ... (47 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L76-L197` → after: `L245-L257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L245-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/203.js#L245-L257) · [Before (L76-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/203.js#L76-L197)

```diff
-       const aD = Object.keys(DD.files);
-       return JSON.stringify(DD.manifest) === JSON.stringify(ED.manifest) && aD.length === Object.keys(ED.files).length && aD.every((aD => Object.hasOwn(ED.files, aD) && DD.files[aD] === ED.files[aD]))
-     }
-   },
-   11080: (DD, ED, aD) => {
-     aD.d(ED, {
-       d: () => sD,
-       e: () => ID
-     });
-     var cD = aD(8818),
-       mD = aD(8816),
-       kD = aD(6827);
-     const TD = 33554432,
-       vD = 1024,
-       nD = 65536;
-     async function sD(DD) {
- ... (106 more removed lines; see GitHub link above)
+       return UU.slice(0, pU).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const DU = 64,
+       vU = 512,
+       AU = 18e5;
+ 
+     function nU(UU) {
+       const pU = UU,
+         aU = null === pU || void 0 === pU ? void 0 : pU.files;
+       return "number" === typeof(null === pU || void 0 === pU ? void 0 : pU.apiVersion) && "string" === typeof pU.name && (null === pU.author || "string" === typeof pU.author) && (void 0 === pU.keepCircleShadows || "boolean" === typeof pU.keepCircleShadows) && "object" === typeof … [truncated]
+     }
+ 
+     function MU(UU, pU) {
```

#### 9. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L199-L201` → after: `L259-L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L259-L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/203.js#L259-L277) · [Before (L199-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/203.js#L199-L201)

```diff
-         manifest: sD,
-         files: SD
-       }
+         apiVersion: pU.apiVersion,
+         name: UU.name,
+         author: UU.ownerName,
+         description: UU.description || null,
+         keepCircleShadows: !0 === pU.keepCircleShadows
+       }
+     }
+     const KU = "Bloxdhub",
+       VU = "https://bloxdhub.com/shaders";
+ 
+     function bU(UU) {
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(UU)}`
+     }
+     const CU = "Screenshot generation failed.",
+       rU = "Its screenshots couldn't be generated:";
+ 
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L205-L247` → after: `L281-L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L281-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/203.js#L281-L286) · [Before (L205-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/203.js#L205-L247)

```diff
-       try {
-         return new TextDecoder("utf-8", {
-           fatal: !0
-         }).decode(DD)
-       } catch (aD) {
-         throw new kD.d("shaderPack:loadNotUtf8", {
-           path: ED
-         }, {
-           cause: aD
-         })
-       }
-     }
-   },
-   11122: (DD, ED, aD) => {
-     aD.r(ED), aD.d(ED, {
-       forgetOwnShaderPack: () => wD,
- ... (27 more removed lines; see GitHub link above)
+       return `shaderPacks/${UU}/${pU}.json`
+     }
+ 
+     function WU(UU, pU, aU, EU) {
+       return `shaderPacks/${UU}/${pU}/${aU}-${EU}.webp`
+     }
```

#### 11. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L250-L391` → after: `L289-L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L289-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/203.js#L289-L297) · [Before (L250-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/203.js#L250-L391)

```diff
-       return {
-         manifest: DD.manifest,
-         files: (0, cD.B)(DD.files),
-         validation: ED,
-         ...aD && {
-           listing: aD
-         }
-       }
-     }
- 
-     function CD(DD) {
-       return Object.keys(DD.files).map((ED => ({
-         path: ED,
-         source: DD.files[ED]
-       })))
-     }
- ... (126 more removed lines; see GitHub link above)
+       return `shaderPacks/baseline/${UU}/${pU}-${aU}.webp`
+     }
+ 
+     function lU(UU, pU, aU, EU) {
+       return null === pU.renderId ? RU(UU, pU.baselineVersion, aU, EU) : `${UU}/${WU(pU.packId,pU.renderId,aU,EU)}`
+     }
+ 
+     function RU(UU, pU, aU, EU) {
+       return `${UU}/${qU(pU,aU,EU)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/204.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/204.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1)

#### 1. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/204.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/204.js#L2)

```diff
- export const ids = [204];
+ export const ids = [204, 212];
```

#### 2. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/204.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/204.js#L4)

```diff
-   11084: (DD, ED, aD) => {
+   11259: (UU, pU, aU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/204.js#L6-L12) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/204.js#L6)

```diff
-       loadPageShaderPackCompiler: () => CE
+       SHADER_PACK_PRESETS: () => sU,
+       isShaderPackPreset: () => hU,
+       loadShaderPackPreset: () => vU,
+       shippedPresetOf: () => DU,
+       toStoredPreset: () => AU,
+       turnOffFailedPreset: () => MU,
+       withCurrentPreset: () => nU
```

#### 4. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L8-L44` → after: `L14-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L14-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/204.js#L14-L63) · [Before (L8-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/204.js#L8-L44)

```diff
-     var cD = {};
-     aD.r(cD), aD.d(cD, {
-       mDD: () => mD,
-       gR: () => kD,
-       default: () => hD,
-       XED: () => TD,
-       oED: () => vD,
-       initSync: () => lD,
-       HD: () => nD,
-       BX: () => sD,
-       LED: () => ID,
-       xED: () => uD,
-       pH: () => yD,
-       iED: () => SD,
-       Aq: () => CD,
-       zED: () => FD
- ... (21 more removed lines; see GitHub link above)
+     var EU = aU(11212),
+       cU = aU(11263),
+       XU = aU(11270),
+       dU = aU(1297),
+       HU = aU(6620);
+     const sU = ["low", "high", "ultra"];
+ 
+     function hU(UU) {
+       return sU.includes(UU)
+     }
+ 
+     function DU(UU) {
+       return hU(UU.preset) ? UU.preset : void 0
+     }
+     async function vU(UU) {
+       const {
+ ... (34 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L46-L151` → after: `L65-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L65-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/204.js#L65-L67) · [Before (L46-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/204.js#L46-L151)

```diff
-       }
-       get features() {
-         const DD = iD.keGp(this.__wbg_ptr);
-         var ED = bD(DD[0], DD[1]);
-         return iD.S7gW(DD[0], 4 * DD[1], 4), ED
-       }
-       get hooks() {
-         const DD = iD.IZev(this.__wbg_ptr);
-         var ED = WD(DD[0], DD[1]).slice();
-         return iD.S7gW(DD[0], 1 * DD[1], 1), ED
-       }
-       mapValidationMessage(DD, ED, aD, cD, mD) {
-         let kD, TD;
-         try {
-           const sD = iD.je97(this.__wbg_ptr, DD, ED, aD, eD(cD), eD(mD));
-           var vD = sD[0],
- ... (90 more removed lines; see GitHub link above)
+       }, null)
+     }
+     async function KU(UU) {
```

#### 6. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L153-L510` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/204.js#L69) · [Before (L153-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/204.js#L153-L510)

```diff
-         const sD = qD(DD, iD.FYMe),
-           ID = zD,
-           uD = rD(ED, iD.FYMe),
-           yD = zD,
-           SD = qD(aD, iD.FYMe),
-           CD = zD,
-           FD = rD(cD, iD.FYMe),
-           jD = zD,
-           VD = function(DD, ED) {
-             const aD = ED(1 * DD.length, 1) >>> 0;
-             return tD().set(DD, aD / 1), zD = DD.length, aD
-           }(mD, iD.FYMe),
-           eD = zD,
-           bD = iD.UkOT(sD, ID, uD, yD, SD, CD, FD, jD, VD, eD);
-         var vD = bD[0],
-           nD = bD[1];
- ... (342 more removed lines; see GitHub link above)
+         return AU(await vU(UU), null, UU)
```

#### 7. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L512-L606` → after: `L71-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L71-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/204.js#L71-L77) · [Before (L512-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/204.js#L512-L606)

```diff
-         throw aD instanceof WebAssembly.RuntimeError && TE.add(DD), aD
-       }
-     }
- 
-     function nE(DD) {
-       let ED = kE.get(DD);
-       if (!ED) {
-         let aD, cD;
-         ED = {
-           gR: (ED, aD) => vE(DD, (() => function(DD, ED, aD) {
-             const cD = DD.gR(ED.map((DD => DD.path)), ED.map((DD => DD.source)), ...cE(aD), aD.aliases.map((DD => DD.name)), aD.aliases.map((DD => DD.texture)), aD.aliases.map((DD => DD.kind)));
-             let mD = !1;
-             try {
-               const DD = cD.validationModuleCodes,
-                 ED = Array.from(cD.validationModuleKeys, ((ED, aD) => ({
-                   key: (0, dD.k)(ED),
- ... (79 more removed lines; see GitHub link above)
+         return console.error(`Failed to load shader pack preset ${UU}`, pU), null
+       }
+     }
+ 
+     function VU(UU, pU) {
+       const aU = Object.keys(UU.files);
+       return JSON.stringify(UU.manifest) === JSON.stringify(pU.manifest) && aU.length === Object.keys(pU.files).length && aU.every((aU => Object.hasOwn(pU.files, aU) && UU.files[aU] === pU.files[aU]))
```

#### 8. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L609-L647` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/204.js#L80) · [Before (L609-L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/204.js#L609-L647)

```diff
-   11099: (DD, ED, aD) => {
-     DD.exports = aD.p + "static/media/bloxd_wasm_shader_pack_bg.0d1dcf61d588dc731eea.wasm"
-   },
-   11092: (DD, ED, aD) => {
-     aD.d(ED, {
-       b: () => TD
-     });
-     var cD = aD(4148);
-     const mD = {
-       bloxd_wasm: () => "4adc6065524a0f9df2e30f3527c378babb19cd1a55bb2a16c74d01fc36467b93",
-       bloxd_wasm_client: () => "fc9ba608b47dc766dcd569af78dea02115fea001a561ce9ecc370f28482c7670",
-       bloxd_wasm_workers: () => "78a1a921fbf02f1f055c1b9ffad64f03ff57dd5503cb92b2030b5a5b71c7fc39",
-       bloxd_wasm_models: () => "f02f6efefe166b105b14703bc7b7121c17e2a0e3551a75baccedfbde36821347",
-       bloxd_wasm_webgpu: () => "6f5a16d000d186a166ebd6d9055ef9c9a044e81fdf498c454b247c1ad6547bd6",
-       bloxd_wasm_webgl: () => "562bbed69e78db26a6e11349dcb7d655ac377f432065dcf4ad75e3102ed36136",
-       bloxd_wasm_webgl1: () => "36160bac5cb3b628d835195cbadb8136c32c40f23b5becd3ed6d0f3cec97e9ba",
- ... (23 more removed lines; see GitHub link above)
+   11212: (UU, pU, aU) => {
```

#### 9. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L650-L652` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/204.js#L83) · [Before (L650-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/204.js#L650-L652)

```diff
-       g: () => HD,
-       h: () => ND,
-       k: () => PD
+       g: () => vU
```

#### 10. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L654-L666` → after: `L85-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L85-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/204.js#L85-L88) · [Before (L654-L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/204.js#L654-L666)

```diff
-     var cD = aD(6521);
-     const mD = 8,
-       kD = 3,
-       TD = 1,
-       vD = 2,
-       nD = 4,
-       sD = 8,
-       ID = 16,
-       uD = 32,
-       yD = 64,
-       SD = 128,
-       CD = 256,
-       FD = 512,
+     var EU = aU(8907),
+       cU = aU(8898),
+       XU = aU(6957);
+     const dU = 33554432,
```

#### 11. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L668-L689` → after: `L90-L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L90-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/204.js#L90-L150) · [Before (L668-L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/204.js#L668-L689)

```diff
-       VD = 2048,
-       eD = 4096,
-       bD = 16384,
-       WD = 32768,
-       wD = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", cD.n, cD.j];
- 
-     function MD(DD) {
-       if (!DD) return 0;
-       const ED = wD.indexOf(DD);
-       if (ED <= 0) throw new Error(`"${DD}" is not a shader pack hook function`);
-       return ED
-     }
- 
-     function AD(DD) {
-       if (0 === DD) return null;
-       const ED = wD[DD];
- ... (6 more removed lines; see GitHub link above)
+       sU = 65536;
+     async function hU(UU) {
+       const pU = (0, XU.p)(UU);
+       if (pU) {
+         if (pU.size > dU) throw new XU.e("shaderPack:loadZipTooBig", {
+           megabytes: String(dU / 1048576)
+         });
+         return DU(new Uint8Array(await pU.arrayBuffer()))
+       }
+       return AU(UU.map((UU => ({
+         path: (0, XU.l)(UU),
+         read: pU => MU(UU, pU)
+       }))))
+     }
+     async function DU(UU) {
+       return AU((0, XU.h)(UU, HU).map((pU => ({
+ ... (45 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L691-L716` → after: `L152-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L152-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/204.js#L152-L340) · [Before (L691-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/204.js#L691-L716)

```diff
-         strict: DD >= ED,
-         program: cD.e[DD % ED]
-       }
-     }
- 
-     function ND(DD) {
-       return Number(DD.strict) * cD.e.length + cD.e.indexOf(DD.program)
-     }
- 
-     function GD(DD) {
-       return "" === DD ? [] : DD.split(" ")
-     }
- 
-     function tD(DD) {
-       if (null === DD) return 0;
-       if (DD === cD.n) return CD;
- ... (10 more removed lines; see GitHub link above)
+         manifest: HU,
+         files: vU
+       }
+     }
+ 
+     function nU(UU) {
+       const pU = UU.length > 0 ? UU[0].path.indexOf("/") : -1;
+       if (-1 === pU) return UU;
+       const aU = UU[0].path.slice(0, pU + 1);
+       return UU.every((UU => UU.path.startsWith(aU))) ? UU.map((UU => ({
+         ...UU,
+         path: UU.path.slice(aU.length)
+       }))) : UU
+     }
+     async function MU(UU, pU) {
+       return UU.size > pU ? null : new Uint8Array(await UU.arrayBuffer())
+ ... (173 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L718-L768` → after: `L342-L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L342-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/204.js#L342-L396) · [Before (L718-L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/204.js#L718-L768)

```diff
-       for (const aD of DD) {
-         const DD = ND(aD.key),
-           cD = (DD, ED) => null === aD.hooks.surface || aD.reads.fragment.includes(DD) ? 0 : ED;
-         ED.variantFlags[DD] = (aD.sceneDepth ? TD : 0) | (aD.movesVertices ? vD : 0) | (aD.sunShadow ? nD : 0) | (aD.airShadow ? sD : 0) | (aD.discards ? ID : 0) | cD("localPosition", uD) | cD("enchantSpeed", yD) | cD("enchantTier", SD) | tD(aD.sky) | (aD.noise ? jD : 0) | (aD.st … [truncated]
-       }
-       if (DD.some((DD => void 0 !== DD.retryModuleCode))) {
-         const aD = Array(mD).fill("");
-         for (const ED of DD) aD[ND(ED.key)] = ED.retryModuleCode ?? "";
-         ED.moduleCodes.push(...aD)
-       }
-       return ED
-     }
- 
-     function HD(DD) {
-       const {
-         hooks: ED,
- ... (35 more removed lines; see GitHub link above)
+       if ((0, dU.k)(UU)) return {
+         kind: "active"
+       };
+       if (ZU(UU)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (aU = UU.validation) || void 0 === aU ? void 0 : aU.ok) && (UU.validation.failedInGame || !UU.validation.fromRecheck)) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+       };
+       if (null === pU) return {
+         kind: "none",
+         reason: "noCompiler"
+       };
+       const EU = zU(UU, pU);
+ ... (39 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/205.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/205.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7)

#### 1. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L2)

```diff
- export const ids = [205, 306];
+ export const ids = [205];
```

#### 2. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L4)

```diff
-   42304: (DD, ED, aD) => {
+   11217: (UU, pU, aU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L6) · [Before (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L6-L10)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => kD,
-       reportCappedWasmFailure: () => nD,
-       reportUncappedWasmFailure: () => vD,
-       reportWasmCrash: () => mD,
-       reportWasmFailure: () => TD
+       loadPageShaderPackCompiler: () => Rp
```

#### 4. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L12` → after: `L8-L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L8-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L8-L112) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L12)

```diff
-     var cD = aD(2536);
+     var EU = {};
+     aU.r(EU), aU.d(EU, {
+       S_: () => cU,
+       yN: () => XU,
+       default: () => OU,
+       cpU: () => dU,
+       XpU: () => HU,
+       initSync: () => wU,
+       HE: () => sU,
+       kN: () => hU,
+       HpU: () => DU,
+       spU: () => vU,
+       mI: () => AU,
+       hpU: () => nU,
+       vx: () => MU,
+       DpU: () => KU
+ ... (89 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L14-L15` → after: `L114-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L114-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L114-L131) · [Before (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L14-L15)

```diff
-     function mD(DD) {
-       (0, cD.reportClientError)("wasm_load", DD.message, DD.code)
+     function XU(UU, pU, aU, EU, XU, dU, HU) {
+       const sU = LU(UU, kU.Ugc9),
+         hU = oU,
+         DU = LU(pU, kU.Ugc9),
+         vU = oU,
+         AU = LU(aU, kU.Ugc9),
+         nU = oU,
+         MU = YU(EU, kU.Ugc9),
+         KU = oU,
+         VU = LU(XU, kU.Ugc9),
+         bU = oU,
+         CU = LU(dU, kU.Ugc9),
+         rU = oU,
+         TU = LU(HU, kU.Ugc9),
+         fU = oU,
+         WU = kU.l8BS(sU, hU, DU, vU, AU, nU, MU, KU, VU, bU, CU, rU, TU, fU);
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L19-L22` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L134-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L134-L137) · [Before (L19-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L19-L22)

```diff
-     function TD(DD, ED, aD, mD) {
-       (0, cD.reportClientError)(DD, ED, aD, !1, cD.MAX_ERRORS_PER_VISIT, {
-         context: mD
-       })
+     function dU() {
+       const UU = kU.B374();
+       var pU = TU(UU[0], UU[1]);
+       return kU.vr17(UU[0], 4 * UU[1], 4), pU
```

#### 7. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L25-L28` → after: `L140-L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L140-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L140-L143) · [Before (L25-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L25-L28)

```diff
-     function vD(DD, ED, aD, mD) {
-       (0, cD.reportClientError)(DD, ED, aD, !1, 1 / 0, {
-         context: mD
-       })
+     function HU() {
+       const UU = kU.yfWg();
+       var pU = TU(UU[0], UU[1]);
+       return kU.vr17(UU[0], 4 * UU[1], 4), pU
```

#### 8. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L31-L34` → after: `L146-L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L146-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L146-L170) · [Before (L31-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L31-L34)

```diff
-     function nD(DD, ED, aD, mD) {
-       (0, cD.reportClientError)(DD, ED, aD, !1, kD, {
-         context: mD
-       })
+     function sU() {
+       kU.AOcb()
+     }
+ 
+     function hU(UU, pU, aU, EU, cU) {
+       let XU, dU;
+       try {
+         const hU = LU(UU, kU.Ugc9),
+           DU = oU,
+           vU = YU(pU, kU.Ugc9),
+           AU = oU,
+           nU = LU(aU, kU.Ugc9),
+           MU = oU,
+           KU = YU(EU, kU.Ugc9),
+           VU = oU,
+           bU = NU(cU, kU.Ugc9),
+ ... (9 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L47` → after: `L174-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L174-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L174-L193) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L47)

```diff
-       return TD()('(()=>{var DD={d:(ED,aD)=>{for(var cD in aD)DD.o(aD,cD)&&!DD.o(ED,cD)&&Object.defineProperty(ED,cD,{enumerable:!0,get:aD[cD]})},o:(DD,ED)=>Object.prototype.hasOwnProperty.call(DD,ED),r:DD=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(D … [truncated]
+       let UU, pU;
+       try {
+         const aU = kU.KhWj();
+         return UU = aU[0], pU = aU[1], RU(aU[0], aU[1])
+       } finally {
+         kU.vr17(UU, pU, 1)
+       }
+     }
+ 
+     function vU(UU) {
+       let pU, aU;
+       try {
+         const XU = kU.RRIa(UU);
+         var EU = XU[0],
+           cU = XU[1];
+         if (XU[3]) throw EU = 0, cU = 0, SU(XU[2]);
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L55-L61` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L197) · [Before (L55-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L55-L61)

```diff
-       return uD ??= (async () => (0, sD.c)((() => (0, nD.B)(new URL(new URL(new aD.U(aD(42319)).href, globalThis.location?.href).href), (0, ID.b)("bloxd_wasm_textures", "optional")))))().catch((DD => {
-         throw function(DD, ED) {
-           return new Error(`${DD}: ${ED instanceof Error?`${ED.name}: ${ED.message}`:String(ED)}`, {
-             cause: ED
-           })
-         }((0, nD.G)(DD), DD)
-       })), uD
+       return kU.cQxt() >>> 0
```

#### 11. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L69` → after: `L201-L224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L201-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L201-L224) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L69)

```diff
-       return "undefined" === typeof WebAssembly
+       let UU, pU;
+       try {
+         const aU = kU.H5i4();
+         return UU = aU[0], pU = aU[1], RU(aU[0], aU[1])
+       } finally {
+         kU.vr17(UU, pU, 1)
+       }
+     }
+ 
+     function MU(UU, pU) {
+       let aU, EU;
+       try {
+         const dU = LU(UU, kU.Ugc9),
+           HU = oU,
+           sU = YU(pU, kU.Ugc9),
+           hU = oU,
+ ... (8 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L76` → after: `L228-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L228-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L228-L280) · [Before (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L76)

```diff
-       return "" === DD ? [] : DD.split("\0")
+       let pU, aU;
+       try {
+         const XU = kU.AfyU(CU(UU));
+         var EU = XU[0],
+           cU = XU[1];
+         if (XU[3]) throw EU = 0, cU = 0, SU(XU[2]);
+         return pU = EU, aU = cU, RU(EU, cU)
+       } finally {
+         kU.vr17(pU, aU, 1)
+       }
+     }
+ 
+     function VU() {
+       return {
+         __proto__: null,
+         xpNj: {
+ ... (37 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L80-L81` → after: `L289-L295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L289-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L289-L295) · [Before (L80-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L80-L81)

```diff
-       if ("" !== DD)
-         for (const ED of DD.split("\n")) console.error(ED)
+       uU === BU.length && BU.push(BU.length + 1);
+       const pU = uU;
+       return uU = BU[pU], BU[pU] = UU, pU
+     }
+ 
+     function rU(UU) {
+       UU < 1028 || (BU[UU] = uU, uU = UU)
```

#### 14. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L85-L129` → after: `L299-L316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L299-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L299-L316) · [Before (L85-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L85-L129)

```diff
-       return async function(DD, ED) {
-         const aD = Object.keys(DD),
-           cD = [],
-           mD = new Map,
-           kD = new Uint32Array(aD.length);
-         for (const [TD, vD] of aD.entries()) {
-           const {
-             url: ED
-           } = DD[vD];
-           mD.has(ED) || (mD.set(ED, cD.length), cD.push(ED)), kD[TD] = mD.get(ED)
-         }
-         return {
-           sources: await ED(cD),
-           names: aD.join("\0"),
-           sourceOfName: kD
-         }
- ... (29 more removed lines; see GitHub link above)
+       UU >>>= 0;
+       const aU = lU(),
+         EU = [];
+       for (let cU = UU; cU < UU + 4 * pU; cU += 4) EU.push(SU(aU.getUint32(cU, !0)));
+       return EU
+     }
+ 
+     function fU(UU, pU) {
+       return UU >>>= 0, PU().subarray(UU / 2, UU / 2 + pU)
+     }
+ 
+     function WU(UU, pU) {
+       return UU >>>= 0, xU().subarray(UU / 1, UU / 1 + pU)
+     }
+     let qU = null;
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L133-L134` → after: `L320-L331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L320-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L320-L331) · [Before (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L133-L134)

```diff
-       const aD = jD.k.from(DD, ED ? jD.j.Optional : jD.j.Error);
-       return aD.code !== jD.j.Fetch && aD.code !== jD.j.Error && (0, CD.e)(aD.message), aD
+       return QU(UU >>> 0, pU)
+     }
+     let FU = null;
+ 
+     function PU() {
+       return null !== FU && 0 !== FU.byteLength || (FU = new Uint16Array(kU.memory.buffer)), FU
+     }
+     let IU = null;
+     let ZU = null;
+ 
+     function xU() {
+       return null !== ZU && 0 !== ZU.byteLength || (ZU = new Uint8Array(kU.memory.buffer)), ZU
```

#### 16. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L138` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L335) · [Before (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L138)

```diff
-       return DD.message ? new Error(`the texture worker failed: ${DD.message}`) : new jD.k(jD.j.Load, "the texture worker failed to start")
+       return BU[UU]
```

#### 17. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L140-L260` → after: `L337-L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L337-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L337-L362) · [Before (L140-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L140-L260)

```diff
-     class PD {
-       constructor(DD) {
-         this.worker = DD, this.failure = void 0, this.abandonStep = null, DD.addEventListener("error", (DD => {
-           DD.preventDefault(), this.failure ??= AD(DD)
-         }))
-       }
-       static async generateRequired(DD, ED, aD, kD) {
-         let TD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : jD.d,
-           nD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-         const sD = function() {
-           if (FD()) return "this browser has no WebAssembly";
-           const DD = (0, SD.o)();
-           return "compile" === DD || "instantiate" === DD ? `the core wasm didn't load here (${(0,SD.e)()})` : null
-         }();
-         if (null !== sD) throw MD(new jD.k(jD.j.Load, sD), !1);
-         let ID;
- ... (105 more removed lines; see GitHub link above)
+     let BU = new Array(1024).fill(void 0);
+     BU.push(void 0, null, !0, !1);
+     let uU = BU.length;
+ 
+     function YU(UU, pU) {
+       const aU = pU(4 * UU.length, 4) >>> 0;
+       return (null !== IU && 0 !== IU.byteLength || (IU = new Uint32Array(kU.memory.buffer)), IU).set(UU, aU / 4), oU = UU.length, aU
+     }
+ 
+     function NU(UU, pU) {
+       const aU = pU(1 * UU.length, 1) >>> 0;
+       return xU().set(UU, aU / 1), oU = UU.length, aU
+     }
+ 
+     function LU(UU, pU) {
+       const aU = pU(4 * UU.length, 4) >>> 0,
+ ... (10 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L262-L335` → after: `L364-L371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L364-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L364-L371) · [Before (L262-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L262-L335)

```diff
-       async generateOptional() {
-         let DD;
-         try {
-           DD = await this.request({
-             type: "optional"
-           }, [])
-         } catch (ED) {
-           throw MD(ED, !0)
-         } finally {
-           this.terminate()
-         }
-         return WD(DD.warnings),
-           function(DD) {
-             let {
-               blocks: ED,
-               counts: aD,
- ... (58 more removed lines; see GitHub link above)
+       let EU = UU.length,
+         cU = pU(EU, 1) >>> 0;
+       const XU = xU();
+       let dU = 0;
+       for (; dU < EU; dU++) {
+         const pU = UU.charCodeAt(dU);
+         if (pU > 127) break;
+         XU[cU + dU] = pU
```

#### 19. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L339-L340` → after: `L381-L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L381-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L381-L383) · [Before (L339-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L339-L340)

```diff
-     function ND(DD, ED) {
-       return ED > 0 ? `${DD}, its module's memory ${Math.round(ED/2**20)} MiB` : DD
+     function SU(UU) {
+       const pU = zU(UU);
+       return rU(UU), pU
```

#### 20. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L342-L347` → after: `L385-L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L385-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L385-L387) · [Before (L342-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L342-L347)

```diff
-   },
-   42308: (DD, ED, aD) => {
-     aD.d(ED, {
-       b: () => cD,
-       e: () => mD,
-       g: () => kD
+     let iU = new TextDecoder("utf-8", {
+       ignoreBOM: !0,
+       fatal: !0
```

#### 21. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L349-L350` → after: `L389-L391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L389-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L389-L391) · [Before (L349-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L349-L350)

```diff
-     const cD = 1024,
-       mD = 1024 * cD;
+     iU.decode();
+     const jU = 2146435072;
+     let eU = 0;
```

#### 22. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L352-L353` → after: `L393-L397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L393-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L393-L397) · [Before (L352-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L352-L353)

```diff
-     function kD(DD) {
-       return (DD / mD).toFixed(1)
+     function QU(UU, pU) {
+       return eU += pU, eU >= jU && (iU = new TextDecoder("utf-8", {
+         ignoreBOM: !0,
+         fatal: !0
+       }), iU.decode(), eU = pU), iU.decode(xU().subarray(UU, UU + pU))
```

#### 23. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L355-L360` → after: `L399-L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L399-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L399-L405) · [Before (L355-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L355-L360)

```diff
-   },
-   42313: (DD, ED, aD) => {
-     aD.d(ED, {
-       d: () => vD,
-       e: () => kD,
-       g: () => sD
+     const tU = new TextEncoder;
+     "encodeInto" in tU || (tU.encodeInto = function(UU, pU) {
+       const aU = tU.encode(UU);
+       return pU.set(aU), {
+         read: UU.length,
+         written: aU.length
+       }
```

#### 24. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L362-L363` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L407) · [Before (L362-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L362-L363)

```diff
-     var cD = aD(10);
-     const mD = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
+     let JU, yU, kU, oU = 0;
```

#### 25. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L365-L368` → after: `L409-L437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L409-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L409-L437) · [Before (L365-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L365-L368)

```diff
-     function kD(DD) {
-       if (DD instanceof WebAssembly.RuntimeError) return !0;
-       const ED = DD instanceof Error ? DD.stack : void 0;
-       return "string" === typeof ED && mD.test(ED)
+     function gU(UU, pU) {
+       return yU = UU, kU = UU.exports, JU = pU, qU = null, FU = null, IU = null, ZU = null, kU.DC1k(), kU
+     }
+     async function mU(UU, pU) {
+       if ("function" === typeof Response && UU instanceof Response) {
+         if (!UU.ok) throw new Error(`failed to fetch Wasm: ${UU.status} ${UU.statusText} fetching '${UU.url}'`);
+         if ("function" === typeof WebAssembly.instantiateStreaming) try {
+           return await WebAssembly.instantiateStreaming(UU, pU)
+         } catch (aU) {
+           if (! function(UU) {
+               switch (UU) {
+                 case "basic":
+                 case "cors":
+                 case "default":
+                   return !0
+               }
+ ... (13 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L373-L380` → after: `L441-L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L441-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L441-L469) · [Before (L373-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L373-L380)

```diff
-       var ED;
-       let aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
-       if (!(DD instanceof Error) || !TD.test(DD.message)) return {};
-       if (!("detached" in aD)) return {
-         arrayBufferDetached: "absent"
-       };
-       return {
-         arrayBufferDetached: (0, cD.Z)(null === (ED = (0, cD.P)(aD, "detached")) || void 0 === ED ? void 0 : ED.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       if (void 0 !== kU) return kU;
+       void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
+         module: UU
+       } = UU) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
+       const pU = VU();
+       UU instanceof WebAssembly.Module || (UU = new WebAssembly.Module(UU));
+       return gU(new WebAssembly.Instance(UU, pU), UU)
+     }
+     async function OU(UU) {
+       if (void 0 !== kU) return kU;
+       void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
+         module_or_path: UU
+       } = UU) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
+       const pU = VU();
+       ("string" === typeof UU || "function" === typeof Request && UU instanceof Request || "function" === typeof URL && UU instanceof URL) && (UU = fetch(UU));
+       const {
+ ... (13 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L383` → after: `L472-L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L472-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L472-L473) · [Before (L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L383)

```diff
-     const nD = 500;
+     let Ep = null,
+       cp = null;
```

#### 28. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L385-L390` → after: `L475-L481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L475-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L475-L481) · [Before (L385-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L385-L390)

```diff
-     function sD(DD) {
-       let ED = "[object Object]";
-       try {
-         ED = String(DD)
-       } catch {}
-       if ("[object Object]" !== ED) return ED;
+     function Xp() {
+       return Ep ? Promise.resolve(Ep) : (cp || (cp = dp(), cp.then(void 0, (() => {
+         cp = null
+       }))), cp)
+     }
+     async function dp() {
+       let UU;
```

#### 29. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L392-L395` → after: `L483-L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L483-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L483-L485) · [Before (L392-L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L392-L395)

```diff
-         var aD, cD;
-         return null !== (aD = null === (cD = JSON.stringify(DD)) || void 0 === cD ? void 0 : cD.slice(0, nD)) && void 0 !== aD ? aD : ED
-       } catch {
-         return ED
+         UU = await (0, Up.H)(new aU.U(aU(11231)), (0, pp.c)("bloxd_wasm_shader_pack", "optional"))
+       } catch (pU) {
+         throw new ap((0, Up.M)(pU), pU)
```

#### 30. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L403-L416` → after: `L488-L490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L488-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L488-L490) · [Before (L403-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L403-L416)

```diff
-         try {
-           var kD;
-           try {
-             kD = new mD.Blob([DD])
-           } catch (sD) {
-             (kD = new(mD.BlobBuilder || mD.WebKitBlobBuilder || mD.MozBlobBuilder || mD.MSBlobBuilder)).append(DD), kD = kD.getBlob()
-           }
-           var TD = mD.URL || mD.webkitURL,
-             vD = TD.createObjectURL(kD),
-             nD = new mD[ED](vD, aD);
-           return TD.revokeObjectURL(vD), nD
-         } catch (sD) {
-           return new mD[ED]("data:application/javascript,".concat(encodeURIComponent(DD)), aD)
-         }
+         await OU({
+           module_or_path: UU
+         })
```

#### 31. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L418-L419` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L492) · [Before (L418-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L418-L419)

```diff
-         if (!cD) throw Error("Inline worker is not supported");
-         return new mD[ED](cD, aD)
+         throw new ap("instantiate", pU)
```

#### 32. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L422-L434` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L496) · [Before (L422-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L422-L434)

```diff
-   },
-   42319: (DD, ED, aD) => {
-     DD.exports = aD.p + "static/media/bloxd_wasm_textures_bg.af5dea797fb6aebbe064.wasm"
-   },
-   42315: (DD, ED, aD) => {
-     aD.d(ED, {
-       c: () => nD,
-       d: () => sD,
-       h: () => ID,
-       j: () => kD
-     });
-     var cD = aD(4159);
-     let mD = null;
+     var Hp = aU(11246);
```

#### 33. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L436-L445` → after: `L498-L505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L498-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L498-L505) · [Before (L436-L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L436-L445)

```diff
-     function kD() {
-       if (null === mD) {
-         const DD = (0, cD.k)((DD => {
-           DD()
-         }));
-         mD = {
-           core: DD,
-           optional: DD
-         }
-       }
+     function sp(UU) {
+       let [pU, aU, EU, cU] = UU;
+       const XU = {
+         file: pU,
+         line: aU,
+         message: EU
+       };
+       return cU && (XU.variants = cU.map(Hp.h)), XU
```

#### 34. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L449-L454` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L509) · [Before (L449-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L449-L454)

```diff
-       return (0, cD.k)((ED => {
-         const aD = () => {
-           ED()
-         };
-         (0, cD.x)(DD, aD, aD)
-       }))
+       return JSON.parse(UU).map(sp)
```

#### 35. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L458-L468` → after: `L513-L514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L513-L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L513-L514) · [Before (L458-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L458-L468)

```diff
-       return (0, cD.k)(((aD, mD) => {
-         const kD = () => {
-           let DD;
-           try {
-             DD = ED()
-           } catch (kD) {
-             return void mD(kD)
-           }(0, cD.x)(DD, aD, mD)
-         };
-         (0, cD.x)(DD, kD, kD)
-       }))
+       if (!Number.isInteger(UU) || UU < 0 || UU > 4294967295) throw new Error(`${pU} ${UU} is not a whole number from 0 to 4294967295`);
+       return UU
```

#### 36. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L472-L474` → after: `L518-L568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L518-L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L518-L568) · [Before (L472-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L472-L474)

```diff
-       if (null === mD) return DD();
-       const ED = vD(mD.core, DD);
-       return mD.core = TD(ED), ED
+       return [UU.named.map((UU => UU.name)), Uint32Array.from(UU.named, (UU => Dp(UU.id, "Texture ID")))]
+     }
+     const Ap = new WeakMap;
+ 
+     function np(UU, pU, aU) {
+       const EU = UU.yN(pU.map((UU => UU.path)), pU.map((UU => UU.source)), ...vp(aU), aU.aliases.map((UU => UU.name)), aU.aliases.map((UU => UU.texture)), aU.aliases.map((UU => UU.kind)));
+       let cU = !1;
+       try {
+         const UU = EU.validationModuleCodes,
+           pU = Array.from(EU.validationModuleKeys, ((pU, aU) => ({
+             key: (0, Hp.h)(pU),
+             code: UU[aU]
+           }))),
+           aU = {
+             errors: hp(EU.vpU),
+             offInStrict: hp(EU.ApU),
+ ... (35 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L478-L499` → after: `L572-L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L572-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L572-L601) · [Before (L478-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L478-L499)

```diff
-       if (null === mD) return DD();
-       const ED = mD.optional,
-         aD = vD((0, cD.k)((DD => {
-           const aD = () => {
-               DD()
-             },
-             kD = () => {
-               (0, cD.x)((0, cD.k)((DD => {
-                 const ED = () => {
-                   const aD = mD?.core;
-                   if (void 0 === aD) return void DD();
-                   const kD = () => {
-                     mD?.core === aD ? DD() : ED()
-                   };
-                   (0, cD.x)(aD, kD, kD)
-                 };
- ... (6 more removed lines; see GitHub link above)
+       let pU = Kp.get(UU);
+       if (!pU) {
+         let aU, EU;
+         pU = {
+           yN: (pU, aU) => bp(UU, (() => np(UU, pU, aU))),
+           mapValidationMessage: (pU, aU) => {
+             const EU = Ap.get(pU);
+             if (!EU) throw new Error("mapValidationMessage takes a validation module this compiler made");
+             return sp(JSON.parse(bp(UU, (() => EU.pack.mapValidationMessage(EU.index, aU.lineNum, aU.linePos, aU.message, aU.type)))))
+           },
+           kN: pU => bp(UU, (() => Mp(UU, pU))),
+           vx: pU => bp(UU, (() => UU.vx(...vp(pU)))),
+           get SHADER_PACK_HEADER_VERSION() {
+             return aU ??= bp(UU, (() => UU.hpU())), aU
+           },
+           get DEFAULT_SHADER_PACK_FILES() {
+ ... (14 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L503` → after: `L614-L630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L614-L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L614-L630) · [Before (L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L503)

```diff
-       return null !== mD
+       return lp ??= Fp(), lp
+     }
+     async function Fp() {
+       if ("undefined" === typeof WebAssembly) return Pp("unsupported", "This browser has no WebAssembly"), null;
+       const UU = (0, Wp.e)().then((() => !0), (UU => (console.error("Could not load the shader pack textures, so shader packs can't run", UU), !1)));
+       try {
+         await (0, fp.k)();
+         const pU = await rp();
+         return await UU ? pU : null
+       } catch (pU) {
+         const UU = pU instanceof Error ? pU.message : String(pU);
+         return Pp(Tp.b[pU instanceof ap ? pU.stage : "instantiate"], UU), null
+       }
+     }
+ 
+     function Pp(UU, pU) {
+ ... (1 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L506` → after: `L633-L636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L633-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L633-L636) · [Before (L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L506)

```diff
-   11092: (DD, ED, aD) => {
+   11231: (UU, pU, aU) => {
+     UU.exports = aU.p + "static/media/bloxd_wasm_shader_pack_bg.1078d230a217abd25fe5.wasm"
+   },
+   11225: (UU, pU, aU) => {
```

#### 40. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L508` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L638) · [Before (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L508)

```diff
-       b: () => TD
+       c: () => dU
```

#### 41. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L510` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L640) · [Before (L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L510)

```diff
-     var cD = aD(4148);
+     var EU = aU(4233);
```

#### 42. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L512-L523` → after: `L642-L653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L642-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L642-L653) · [Before (L512-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L512-L523)

```diff
-       bloxd_wasm: () => "4adc6065524a0f9df2e30f3527c378babb19cd1a55bb2a16c74d01fc36467b93",
-       bloxd_wasm_client: () => "fc9ba608b47dc766dcd569af78dea02115fea001a561ce9ecc370f28482c7670",
-       bloxd_wasm_workers: () => "78a1a921fbf02f1f055c1b9ffad64f03ff57dd5503cb92b2030b5a5b71c7fc39",
-       bloxd_wasm_models: () => "f02f6efefe166b105b14703bc7b7121c17e2a0e3551a75baccedfbde36821347",
-       bloxd_wasm_webgpu: () => "6f5a16d000d186a166ebd6d9055ef9c9a044e81fdf498c454b247c1ad6547bd6",
-       bloxd_wasm_webgl: () => "562bbed69e78db26a6e11349dcb7d655ac377f432065dcf4ad75e3102ed36136",
-       bloxd_wasm_webgl1: () => "36160bac5cb3b628d835195cbadb8136c32c40f23b5becd3ed6d0f3cec97e9ba",
-       bloxd_wasm_replay: () => "a2b1f67a47e2d1146eb05ca44923cb8fbeb26b11472f786f45967e92786f5120",
-       bloxd_wasm_recorder: () => "046ccdd3271a25b186df344e1976c24478a9ef764dda1ab30916da3019f83c1f",
-       bloxd_wasm_anim: () => "8c71bf769aae552c30a42bbab819ce38da539fa97e11dd9535d2ad133dbd28b7",
-       bloxd_wasm_textures: () => "f894455c37ed3aac8f9cfc24d48b3d8adf68986133173e80e4e94f457ceea79c",
-       bloxd_wasm_shader_pack: () => "347d37600f35091f39375138d14b5bcbd4ec1f3cc6a6c26637a0010fc06197d2"
+       bloxd_wasm: () => "5f76b2db68b0e72fddf12ef3c4d5a4a117ee810addc6b4c9d2537eab4cfc5d4c",
+       bloxd_wasm_client: () => "6d313bafed14dc0bd535c30ebbb1d1fcb16226691c5d5728a6bc7faba09780ae",
+       bloxd_wasm_workers: () => "62202d5dc7ee6322c43c7f32c545fa0ed27cedcffcc10524c37ccf27f6bd0188",
+       bloxd_wasm_models: () => "0e8840d7e3aa628289515d8a53958a906c6f0f82911b609a3bd65d808a342f54",
+       bloxd_wasm_webgpu: () => "795774dcf08118ecf9b97bb1ed939f13101b4a8896cc9e7360912a8bb40643f0",
+       bloxd_wasm_webgl: () => "5db9a26c4257ceb470f7c1cf30d4224daaf7a89cb2658ce1cc60fafce0dc48d9",
+       bloxd_wasm_webgl1: () => "856fef8d833212bddcb0abea30b1c24712a9b4e24cae679674e464ecf7c47ef7",
+       bloxd_wasm_replay: () => "8a445ea55730d5993c40aaa1114aeb9cac546dfc4ae6b75ebdb8b981158da4f5",
+       bloxd_wasm_recorder: () => "380d065ea0885306e58cf5a2f3f234e0737384a85e911eb5b122d9f6d2f7eeba",
+       bloxd_wasm_anim: () => "d5ad2c2f7e4a11b67615214d8afc9414c0a82d183b1e64f498f8ce878df24661",
+       bloxd_wasm_textures: () => "dce67f5c75b80da815604eaeca2b197184f9826f1f37a56f86f08c4cc3437e8a",
+       bloxd_wasm_shader_pack: () => "a4eb1972ac021f4cd37cd87ea08540a112ec14bdb6253e25d177bb99ffb4866e"
```

#### 43. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L525` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L655) · [Before (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L525)

```diff
-     var kD = aD(8279);
+     var XU = aU(8427);
```

#### 44. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L532` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L662) · [Before (L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L532)

```diff
-           (0, kD.o)(DD, ED)
+           (0, XU.r)(UU, pU)
```

#### 45. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L535` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L665) · [Before (L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L535)

```diff
-           (0, kD.o)(DD, "reload")
+           (0, XU.r)(UU, "reload")
```

#### 46. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L538` → after: `L668-L792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L668-L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/205.js#L668-L792) · [Before (L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/205.js#L538)

```diff
-       throw new cD.g(`${DD} has no release digest, so this build refuses it`)
+       throw new EU.m(`${UU} has no release digest, so this build refuses it`)
+     }
+   },
+   11246: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => IU,
+       d: () => ZU,
+       g: () => RU,
+       h: () => lU
+     });
+     var EU = aU(6637);
+     const cU = 8,
+       XU = 3,
+       dU = 1,
+       HU = 2,
+       sU = 4,
+ ... (109 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/206.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/206.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643)

#### 1. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L2)

```diff
- export const ids = [206];
+ export const ids = [206, 307];
```

#### 2. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4-L7` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L4-L10) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L4-L7)

```diff
-   44887: (DD, ED, aD) => {
-     aD.d(ED, {
-       b: () => vD,
-       f: () => nD
+   42512: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       CAPPED_COUNTS_VISIT_CAP: () => XU,
+       reportCappedWasmFailure: () => sU,
+       reportUncappedWasmFailure: () => HU,
+       reportWasmCrash: () => cU,
+       reportWasmFailure: () => dU
```

#### 3. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L9-L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L12) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L9-L12)

```diff
-     var cD = aD(42315),
-       mD = aD(44896),
-       kD = aD(6600),
-       TD = aD(3301);
+     var EU = aU(2526);
```

#### 4. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L14-L15` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L14-L15) · [Before (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L14-L15)

```diff
-     function vD() {
-       (0, TD.j)() && (0, cD.j)()
+     function cU(UU) {
+       (0, EU.reportClientError)("wasm_load", UU.message, UU.code)
```

#### 5. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L18-L19` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L19-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L19-L22) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L18-L19)

```diff
-     function nD() {
-       (0, kD.l)() && (0, mD.l)()
+     function dU(UU, pU, aU, cU) {
+       (0, EU.reportClientError)(UU, pU, aU, !1, EU.MAX_ERRORS_PER_VISIT, {
+         context: cU
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L21-L36` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L24-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L24-L27) · [Before (L21-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L21-L36)

```diff
-   },
-   44913: (DD, ED, aD) => {
-     aD.d(ED, {
-       c: () => sD,
-       g: () => ID
-     });
-     var cD = aD(44916),
-       mD = aD(44867),
-       kD = aD(7599),
-       TD = aD(967),
-       vD = aD(42564),
-       nD = aD(44887);
-     async function sD(DD, ED) {
-       return await Promise.all([(0, kD.j)(), (0, TD.j)()]), (0, nD.b)(), (0, nD.f)(), (0, cD.n)(DD, mD.e, {
-         ...ED,
-         memoryMaximumBytes: (0, vD.k)()
+ 
+     function HU(UU, pU, aU, cU) {
+       (0, EU.reportClientError)(UU, pU, aU, !1, 1 / 0, {
+         context: cU
```

#### 7. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L39-L40` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L30-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L30-L34) · [Before (L39-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L39-L40)

```diff
-     async function ID() {
-       return await (0, kD.j)(), (0, cD.s)((0, vD.k)())
+ 
+     function sU(UU, pU, aU, cU) {
+       (0, EU.reportClientError)(UU, pU, aU, !1, XU, {
+         context: cU
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L43-L58` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L37-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L37-L39) · [Before (L43-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L43-L58)

```diff
-   44881: (DD, ED, aD) => {
-     DD.exports = aD.p + "static/media/bloxd_wasm_models_bg.b0a45b745b14db0d7d9e.wasm"
-   },
-   44875: (DD, ED, aD) => {
-     DD.exports = aD.p + "static/media/bloxd_wasm_workers_bg.b2467fa90518a8fc317a.wasm"
-   },
-   44916: (DD, ED, aD) => {
-     aD.d(ED, {
-       e: () => VD,
-       i: () => wD,
-       j: () => ND,
-       k: () => FD,
-       l: () => AD,
-       n: () => jD,
-       p: () => eD,
-       s: () => WD
+   42506: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       WasmTextureWorker: () => BU
```

#### 9. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L60-L70` → after: `L41-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L41-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L41-L44) · [Before (L60-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L60-L70)

```diff
-     var cD = aD(4146),
-       mD = aD(4159),
-       kD = aD(42315),
-       TD = aD(11092),
-       vD = aD(8279),
-       nD = aD(44896);
-     let sD = null,
-       ID = !1;
-     const uD = new Map,
-       yD = new Map;
-     let SD = null;
+     var EU = aU(438),
+       cU = aU(6992),
+       XU = aU(42508),
+       dU = aU.n(XU);
```

#### 10. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L72-L75` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L46-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L46-L47) · [Before (L72-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L72-L75)

```diff
-     function CD(DD) {
-       const ED = ED => DD.filter((DD => uD.get(DD)?.state === ED)).length,
-         aD = ED("compiled");
-       return aD > 0 && aD === DD.length ? "compiled" : aD + ED("compiling") > 0 ? "compiling" : "none"
+     function HU() {
+       return dU()('(()=>{var UU={d:(pU,aU)=>{for(var EU in aU)UU.o(aU,EU)&&!UU.o(pU,EU)&&Object.defineProperty(pU,EU,{enumerable:!0,get:aU[EU]})},o:(UU,pU)=>Object.prototype.hasOwnProperty.call(UU,pU),r:UU=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(U … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L78-L79` → after: `L53-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L53-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L53-L56) · [Before (L78-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L78-L79)

```diff
-     function FD() {
-       return SD ?? CD([...uD.keys()])
+     function vU(UU, pU) {
+       return new Error(`${UU}: ${pU instanceof Error?`${pU.name}: ${pU.message}`:String(pU)}`, {
+         cause: pU
+       })
```

#### 12. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L82-L87` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L64-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L64-L65) · [Before (L82-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L82-L87)

```diff
-     function jD(DD, ED, aD) {
-       if (null === sD) sD = MD(DD, ED, aD?.memoryMaximumBytes);
-       else if (function(DD, ED, aD) {
-           ED !== DD.build ? console.warn(`Bloxd wasm: ${ED.name} was asked for after ${DD.build.name} started loading, which this thread keeps`) : aD.name !== DD.workers.name && console.warn(`Bloxd wasm: ${aD.name} was asked for workers after ${DD.workers.name}, which this thread … [truncated]
-         }(sD, DD, ED), sD.recycled && null !== sD.Dy.compiled) return sD = bD(sD.build, sD.workers, sD.Dy.compiled, aD?.memoryMaximumBytes ?? sD.memoryMaximumBytes), sD.loaded;
-       return aD?.reloadFailedDownload && !ID && (0, cD.V)() && (ID = !0, sD = MD(sD.build, sD.workers, sD.memoryMaximumBytes)), sD.loaded
+     function KU() {
+       return "undefined" === typeof WebAssembly
```

#### 13. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L91` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L69-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L69-L71) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L91)

```diff
-       return null !== sD && !sD.recycled && null !== sD.Dy.compiled && "ready" === (0, cD.x)() && (0, cD.i)() === sD.build && "function" === typeof sD.build.bindings.Oy
+       return AU ??= (async () => (0, hU.b)((() => (0, sU.H)(new URL(new URL(new aU.U(aU(42532)).href, globalThis.location?.href).href), (0, DU.c)("bloxd_wasm_textures", "optional")))))().catch((UU => {
+         throw vU((0, sU.M)(UU), UU)
+       })), AU
```

#### 14. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L95-L101` → after: `L75-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L75-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L75-L77) · [Before (L95-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L95-L101)

```diff
-       return !(null === sD || !VD()) && (sD.build.bindings.Oy(), (0, cD.Z)(), yD.clear(), sD = {
-         ...sD,
-         loaded: (0, mD.k)((DD => {
-           DD(!1)
-         })),
-         recycled: !0
-       }, !0)
+       if (KU()) return "this browser has no WebAssembly";
+       const UU = (0, nU.l)();
+       return "compile" === UU || "instantiate" === UU ? `the core wasm didn't load here (${(0,nU.f)()})` : null
```

#### 15. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L104-L118` → after: `L83-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L83-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L83-L88) · [Before (L104-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L104-L118)

```diff
-     function bD(DD, ED, aD, mD) {
-       const kD = (0, cD.D)((() => ((0, vD.p)(), yD.clear(), yD.set(DD.name, {
-         path: "Dy",
-         ms: 0
-       }), yD.set(ED.name, {
-         path: "Dy",
-         ms: 0
-       }), Promise.resolve(aD))), DD, mD);
-       return {
-         build: DD,
-         workers: ED,
-         memoryMaximumBytes: mD,
-         loaded: kD,
-         Dy: {
-           compiled: aD
+     function fU(UU, pU, aU) {
+       const EU = [],
+         cU = new Map,
+         XU = UU => {
+           let pU = cU.get(UU);
+           return void 0 === pU && (pU = EU.length, EU.push(UU), cU.set(UU, pU)), pU
```

#### 16. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L120` → after: `L90-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L90-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L90-L126) · [Before (L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L120)

```diff
-         recycled: !1
+         dU = [],
+         HU = [],
+         sU = new Map,
+         hU = (UU, pU) => {
+           const aU = "object" === typeof UU && null !== UU && "animTextures" in UU ? UU.animTextures : void 0;
+           if (!Array.isArray(aU) || !aU.every((UU => "string" === typeof UU))) throw new Error(`Block ${pU} has textureInfo the encoding doesn't cover`);
+           dU.push(aU.length, ...aU.map(XU))
+         };
+       let DU = 0;
+       for (const nU in UU) {
+         const pU = UU[nU];
+         dU.push(XU(nU));
+         const aU = (pU.transTex ? 1 : 0) | (pU.YA ? 2 : 0) | (pU.particlesIgnoreBlack ? 4 : 0),
+           EU = "string" === typeof pU.itemTexture ? XU(pU.itemTexture) : 4294967295,
+           cU = `${aU},${EU}`,
+           vU = pU.textureInfo,
+ ... (21 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L125-L128` → after: `L131-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L131-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L131-L138) · [Before (L125-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L125-L128)

```diff
-       if (null === sD) return (0, mD.k)((DD => {
-         DD(!1)
-       }));
-       if (!sD.recycled && (0, cD.T)()) {
+       return `the texture module didn't load (${(0,rU.e)(UU)})`
+     }
+     async function qU(UU, pU) {
+       const aU = Object.keys(UU),
+         EU = [],
+         cU = new Map,
+         XU = new Uint32Array(aU.length);
+       for (const [dU, HU] of aU.entries()) {
```

#### 18. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L130-L134` → after: `L140-L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L140-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L140-L147) · [Before (L130-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L130-L134)

```diff
-           build: ED,
-           workers: aD,
-           Dy: cD
-         } = sD, mD = DD ?? sD.memoryMaximumBytes;
-         sD = null === cD.compiled ? MD(ED, aD, mD) : bD(ED, aD, cD.compiled, mD)
+           url: pU
+         } = UU[HU];
+         cU.has(pU) || (cU.set(pU, EU.length), EU.push(pU)), XU[dU] = cU.get(pU)
+       }
+       return {
+         sources: await pU(EU),
+         names: aU.join("\0"),
+         sourceOfName: XU
```

#### 19. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L139-L171` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L151-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L151-L152) · [Before (L139-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L139-L171)

```diff
-     function wD(DD, ED, aD) {
-       if (null !== sD) return (0, mD.h)([]);
-       const cD = DD.filter((DD => !uD.has(DD.name))).map((DD => {
-         const cD = new AbortController,
-           vD = () => {
-             ID.downloaded = !1, null !== sD && cD.abort()
-           },
-           ID = {
-             compiled: (0, kD.c)((() => (0, nD.e)(DD, (0, TD.b)(DD.name, "ahead"), {
-               priority: ED,
-               ka: cD.signal,
-               onProgress: aD,
-               onDownloaded: () => {
-                 ID.downloaded = !0
-               },
-               onRefetch: vD,
- ... (17 more removed lines; see GitHub link above)
+     function lU(UU) {
+       return "" === UU ? [] : UU.split("\0")
```

#### 20. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L174-L201` → after: `L155-L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L155-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L155-L166) · [Before (L174-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L174-L201)

```diff
-     function MD(DD, ED, aD) {
-       SD ??= CD(ED.name === DD.name ? [DD.name] : [DD.name, ED.name]);
-       const kD = {
-           compiled: null
-         },
-         TD = (0, cD.D)((async () => {
-           (0, vD.p)(), yD.clear();
-           const aD = PD(DD),
-             cD = ED.name === DD.name ? aD : PD(ED);
-           for (const {
-               cancel: DD
-             }
-             of uD.values()) DD.abort();
-           uD.clear(), await (0, mD.h)([aD, cD]);
-           const TD = await aD,
-             nD = await cD;
- ... (12 more removed lines; see GitHub link above)
+     function RU(UU) {
+       let {
+         blocks: pU,
+         counts: aU,
+         values: EU
+       } = UU;
+       const cU = {};
+       let XU = 0;
+       for (const [dU, HU] of lU(pU).entries()) {
+         const UU = [];
+         for (let pU = 0; pU < aU[dU]; pU++, XU += 3) UU.push([EU[XU], EU[XU + 1], EU[XU + 2]]);
+         cU[HU] = UU
```

#### 21. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L206` → after: `L172-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L172-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L172-L219) · [Before (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L206)

```diff
-       return yD.get(DD)
+       if ("" !== UU)
+         for (const pU of UU.split("\n")) console.error(pU)
+     }
+     async function PU(UU, pU) {
+       const aU = new AbortController,
+         EU = () => {
+           aU.abort()
+         };
+       pU.addEventListener("abort", EU);
+       try {
+         const pU = await Promise.all(UU.map((async UU => {
+           try {
+             const pU = await fetch(UU, {
+               signal: aU.signal
+             });
+             if (!pU.ok) throw new Error(`HTTP ${pU.status}`);
+ ... (32 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L210-L230` → after: `L223-L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L223-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L223-L304) · [Before (L210-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L210-L230)

```diff
-       let ED = performance.now();
-       const aD = uD.get(DD.name);
-       uD.delete(DD.name);
-       const cD = !0 === aD?.downloaded ? aD : void 0;
-       return void 0 !== aD && void 0 === cD && aD.cancel.abort(), (0, mD.k)(((aD, TD) => {
-         const vD = (cD, mD) => {
-             yD.set(DD.name, {
-               path: mD,
-               ms: performance.now() - ED
-             }), aD(cD)
-           },
-           nD = () => {
-             (0, mD.x)(GD(DD, "load", {}, (() => {
-               (0, kD.h)() && (ED = performance.now())
-             })), (DD => {
-               let {
- ... (5 more removed lines; see GitHub link above)
+       return UU.message ? new Error(`the texture worker failed: ${UU.message}`) : new CU.o(CU.l.Load, "the texture worker failed to start")
+     }
+     class BU {
+       constructor(UU) {
+         this.worker = UU, this.failure = void 0, this.abandonStep = null, UU.addEventListener("error", (UU => {
+           UU.preventDefault(), this.failure ??= zU(UU)
+         }))
+       }
+       static async generateRequired(UU, pU, aU, XU) {
+         let dU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : CU.c,
+           HU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
+         const sU = bU();
+         if (null !== sU) throw ZU(new CU.o(CU.l.Load, sU), !1);
+         let hU;
+         const DU = new AbortController;
+         try {
+ ... (66 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L232-L235` → after: `L306-L330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L306-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L306-L330) · [Before (L232-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L232-L235)

```diff
-         void 0 === cD ? nD() : (0, mD.x)(cD.compiled, (DD => {
-           vD(DD, "ahead")
-         }), nD)
-       }))
+           this.abandonStep = () => {
+             sU(), cU(new Error("the texture worker was terminated"))
+           }, this.worker.onmessage = pU => {
+             let {
+               data: hU
+             } = pU;
+             var DU;
+             if ("progress" === hU.type) return XU = hU.stage, dU = hU.wasmBytes, void(null === (DU = HU) || void 0 === DU || DU.restart(XU === CU.r.Generating ? CU.f : CU.i));
+             "sheet" === hU.type && aU ? aU(hU.sheet, hU.pixels) : (sU(), "failed" === hU.type ? cU(hU.moduleLoad ? new CU.o(CU.l.Load, hU.reason) : YU(hU, dU)) : hU.type !== UU.type ? cU(new Error(`the texture worker answered ${hU.type} to ${UU.type}`)) : EU(hU))
+           }, this.worker.onerror = UU => {
+             sU(), cU(zU(UU))
+           }, this.worker.onmessageerror = () => {
+             sU(), cU(new Error("the texture worker's answer couldn't be read"))
+           };
+           try {
+             this.worker.postMessage(UU, pU), HU = (0, CU.t)((() => {
+ ... (9 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L237-L242` → after: `L332-L352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L332-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L332-L352) · [Before (L237-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L237-L242)

```diff
-     async function ND(DD, ED) {
-       const {
-         module: aD
-       } = await GD(DD, "optional", {
-         retries: ED
-       });
+ 
+     function uU(UU, pU) {
+       return pU > 0 ? `${UU}, its module's memory ${Math.round(pU/2**20)} MiB` : UU
+     }
+ 
+     function YU(UU, pU) {
+       let {
+         reason: aU,
+         stack: EU
+       } = UU;
+       const cU = new Error(uU(aU, pU));
+       return void 0 !== EU && (cU.stack = EU), cU
+     }
+ 
+     function NU(UU, pU) {
+       const aU = [];
+ ... (5 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L245-L249` → after: `L355-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L355-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L355-L366) · [Before (L245-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L245-L249)

```diff
-     async function GD(DD, ED) {
-       let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         cD = arguments.length > 3 ? arguments[3] : void 0;
-       const mD = () => (cD?.(), (0, nD.h)(DD, (0, TD.b)(DD.name, ED), aD));
-       return await ("optional" === ED ? (0, kD.d)(mD) : (0, kD.c)(mD))
+   },
+   42514: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => EU,
+       e: () => cU,
+       i: () => XU
+     });
+     const EU = 1024,
+       cU = 1024 * EU;
+ 
+     function XU(UU) {
+       return (UU / cU).toFixed(1)
```

#### 26. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L252` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L369) · [Before (L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L252)

```diff
-   44867: (DD, ED, aD) => {
+   42517: (UU, pU, aU) => {
```

#### 27. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L254-L255` → after: `L371-L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L371-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L371-L373) · [Before (L254-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L254-L255)

```diff
-       c: () => mD,
-       e: () => cD
+       b: () => HU,
+       f: () => XU,
+       h: () => hU
```

#### 28. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L257-L260` → after: `L375-L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L375-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L375-L393) · [Before (L257-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L257-L260)

```diff
-     const cD = {
-       name: "bloxd_wasm_workers",
-       url: function() {
-         return new aD.U(aD(44875))
+     var EU = aU(14);
+     const cU = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
+ 
+     function XU(UU) {
+       if (UU instanceof WebAssembly.RuntimeError) return !0;
+       const pU = UU instanceof Error ? UU.stack : void 0;
+       return "string" === typeof pU && cU.test(pU)
+     }
+     const dU = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
+ 
+     function HU(UU) {
+       var pU;
+       let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(UU instanceof Error) || !dU.test(UU.message)) return {};
+       if (!("detached" in aU)) return {
+         arrayBufferDetached: "absent"
+ ... (3 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L262-L266` → after: `L395-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L395-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L395-L432) · [Before (L262-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L262-L266)

```diff
-     };
-     const mD = {
-       name: "bloxd_wasm_models",
-       url: function() {
-         return new aD.U(aD(44881))
+     }
+     const sU = 500;
+ 
+     function hU(UU) {
+       let pU = "[object Object]";
+       try {
+         pU = String(UU)
+       } catch {}
+       if ("[object Object]" !== pU) return pU;
+       try {
+         var aU, EU;
+         return null !== (aU = null === (EU = JSON.stringify(UU)) || void 0 === EU ? void 0 : EU.slice(0, sU)) && void 0 !== aU ? aU : pU
+       } catch {
+         return pU
+       }
+     }
+ ... (22 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L270` → after: `L436-L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L436-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L436-L439) · [Before (L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L270)

```diff
-   42315: (DD, ED, aD) => {
+   42532: (UU, pU, aU) => {
+     UU.exports = aU.p + "static/media/bloxd_wasm_textures_bg.b1460bc3d7e5b108b964.wasm"
+   },
+   42525: (UU, pU, aU) => {
```

#### 31. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L272` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L441) · [Before (L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L272)

```diff
-       c: () => nD,
+       b: () => sU,
```

#### 32. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L274-L275` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L443-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L443-L444) · [Before (L274-L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L274-L275)

```diff
-       h: () => ID,
-       j: () => kD
+       e: () => DU,
+       g: () => XU
```

#### 33. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L277` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L446) · [Before (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L277)

```diff
-     var cD = aD(4159);
+     var EU = aU(4245);
```

#### 34. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L282` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L451) · [Before (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L282)

```diff
-         const DD = (0, cD.k)((DD => {
+         const UU = (0, EU.h)((UU => {
```

#### 35. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L293` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L462) · [Before (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L293)

```diff
-       return (0, cD.k)((ED => {
+       return (0, EU.h)((pU => {
```

#### 36. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L297` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L466) · [Before (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L297)

```diff
-         (0, cD.x)(DD, aD, aD)
+         (0, EU.q)(UU, aU, aU)
```

#### 37. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L302` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L471) · [Before (L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L302)

```diff
-       return (0, cD.k)(((aD, mD) => {
+       return (0, EU.h)(((aU, cU) => {
```

#### 38. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L309` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L478) · [Before (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L309)

```diff
-           }(0, cD.x)(DD, aD, mD)
+           }(0, EU.q)(UU, aU, cU)
```

#### 39. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L311` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L480) · [Before (L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L311)

```diff
-         (0, cD.x)(DD, kD, kD)
+         (0, EU.q)(UU, XU, XU)
```

#### 40. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L324` → after: `L493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L493) · [Before (L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L324)

```diff
-         aD = vD((0, cD.k)((DD => {
+         aU = HU((0, EU.h)((UU => {
```

#### 41. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L329` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L498) · [Before (L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L329)

```diff
-               (0, cD.x)((0, cD.k)((DD => {
+               (0, EU.q)((0, EU.h)((UU => {
```

#### 42. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L336` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L505) · [Before (L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L336)

```diff
-                   (0, cD.x)(aD, kD, kD)
+                   (0, EU.q)(aU, XU, XU)
```

#### 43. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L341` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L510) · [Before (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L341)

```diff
-           (0, cD.x)(ED, kD, kD)
+           (0, EU.q)(pU, XU, XU)
```

#### 44. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L350` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L519) · [Before (L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L350)

```diff
-   11092: (DD, ED, aD) => {
+   11225: (UU, pU, aU) => {
```

#### 45. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L352` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L521) · [Before (L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L352)

```diff
-       b: () => TD
+       c: () => dU
```

#### 46. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L354` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L523) · [Before (L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L354)

```diff
-     var cD = aD(4148);
+     var EU = aU(4233);
```

#### 47. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L356-L367` → after: `L525-L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L525-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L525-L536) · [Before (L356-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L356-L367)

```diff
-       bloxd_wasm: () => "4adc6065524a0f9df2e30f3527c378babb19cd1a55bb2a16c74d01fc36467b93",
-       bloxd_wasm_client: () => "fc9ba608b47dc766dcd569af78dea02115fea001a561ce9ecc370f28482c7670",
-       bloxd_wasm_workers: () => "78a1a921fbf02f1f055c1b9ffad64f03ff57dd5503cb92b2030b5a5b71c7fc39",
-       bloxd_wasm_models: () => "f02f6efefe166b105b14703bc7b7121c17e2a0e3551a75baccedfbde36821347",
-       bloxd_wasm_webgpu: () => "6f5a16d000d186a166ebd6d9055ef9c9a044e81fdf498c454b247c1ad6547bd6",
-       bloxd_wasm_webgl: () => "562bbed69e78db26a6e11349dcb7d655ac377f432065dcf4ad75e3102ed36136",
-       bloxd_wasm_webgl1: () => "36160bac5cb3b628d835195cbadb8136c32c40f23b5becd3ed6d0f3cec97e9ba",
-       bloxd_wasm_replay: () => "a2b1f67a47e2d1146eb05ca44923cb8fbeb26b11472f786f45967e92786f5120",
-       bloxd_wasm_recorder: () => "046ccdd3271a25b186df344e1976c24478a9ef764dda1ab30916da3019f83c1f",
-       bloxd_wasm_anim: () => "8c71bf769aae552c30a42bbab819ce38da539fa97e11dd9535d2ad133dbd28b7",
-       bloxd_wasm_textures: () => "f894455c37ed3aac8f9cfc24d48b3d8adf68986133173e80e4e94f457ceea79c",
-       bloxd_wasm_shader_pack: () => "347d37600f35091f39375138d14b5bcbd4ec1f3cc6a6c26637a0010fc06197d2"
+       bloxd_wasm: () => "5f76b2db68b0e72fddf12ef3c4d5a4a117ee810addc6b4c9d2537eab4cfc5d4c",
+       bloxd_wasm_client: () => "6d313bafed14dc0bd535c30ebbb1d1fcb16226691c5d5728a6bc7faba09780ae",
+       bloxd_wasm_workers: () => "62202d5dc7ee6322c43c7f32c545fa0ed27cedcffcc10524c37ccf27f6bd0188",
+       bloxd_wasm_models: () => "0e8840d7e3aa628289515d8a53958a906c6f0f82911b609a3bd65d808a342f54",
+       bloxd_wasm_webgpu: () => "795774dcf08118ecf9b97bb1ed939f13101b4a8896cc9e7360912a8bb40643f0",
+       bloxd_wasm_webgl: () => "5db9a26c4257ceb470f7c1cf30d4224daaf7a89cb2658ce1cc60fafce0dc48d9",
+       bloxd_wasm_webgl1: () => "856fef8d833212bddcb0abea30b1c24712a9b4e24cae679674e464ecf7c47ef7",
+       bloxd_wasm_replay: () => "8a445ea55730d5993c40aaa1114aeb9cac546dfc4ae6b75ebdb8b981158da4f5",
+       bloxd_wasm_recorder: () => "380d065ea0885306e58cf5a2f3f234e0737384a85e911eb5b122d9f6d2f7eeba",
+       bloxd_wasm_anim: () => "d5ad2c2f7e4a11b67615214d8afc9414c0a82d183b1e64f498f8ce878df24661",
+       bloxd_wasm_textures: () => "dce67f5c75b80da815604eaeca2b197184f9826f1f37a56f86f08c4cc3437e8a",
+       bloxd_wasm_shader_pack: () => "a4eb1972ac021f4cd37cd87ea08540a112ec14bdb6253e25d177bb99ffb4866e"
```

#### 48. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L369` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L538) · [Before (L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L369)

```diff
-     var kD = aD(8279);
+     var XU = aU(8427);
```

#### 49. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L376` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L545) · [Before (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L376)

```diff
-           (0, kD.o)(DD, ED)
+           (0, XU.r)(UU, pU)
```

#### 50. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L379` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L548) · [Before (L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L379)

```diff
-           (0, kD.o)(DD, "reload")
+           (0, XU.r)(UU, "reload")
```

#### 51. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L382-L922` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/206.js#L551) · [Before (L382-L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/206.js#L382-L922)

```diff
-       throw new cD.g(`${DD} has no release digest, so this build refuses it`)
-     }
-   },
-   44905: (DD, ED, aD) => {
-     aD.d(ED, {
-       b: () => ID,
-       e: () => uD,
-       g: () => sD,
-       i: () => nD
-     });
-     var cD = aD(4155),
-       mD = aD(4148),
-       kD = aD(44910);
-     const TD = new Map;
-     let vD = null;
- 
- ... (525 more removed lines; see GitHub link above)
+       throw new EU.m(`${UU} has no release digest, so this build refuses it`)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/207.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/207.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376)

#### 1. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/207.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/207.js#L4)

```diff
-   11104: (DD, ED, aD) => {
+   45028: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/207.js#L7) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/207.js#L7)

```diff
-       shaderPackTextures: () => vD
+       c: () => sU
```

#### 3. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L9` → after: `L9-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L9-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/207.js#L9-L140) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/207.js#L9)

```diff
-     var cD = aD(8818);
+     var EU = aU(42525),
+       cU = aU(45033),
+       XU = aU(6723),
+       dU = aU(3351);
+ 
+     function HU() {
+       (0, dU.j)() && (0, EU.g)()
+     }
+ 
+     function sU() {
+       (0, XU.i)() && (0, cU.l)()
+     }
+   },
+   45055: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => hU,
+ ... (116 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L11-L18` → after: `L142-L875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L142-L875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/207.js#L142-L875) · [Before (L11-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/207.js#L11-L18)

```diff
-       kD = null;
- 
-     function TD() {
-       return kD ??= Promise.all([aD.e(103), aD.e(102), aD.e(179)]).then((() => aD(44672))).then((DD => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: ED,
-           textureNameToIndex: aD,
-           textureAnimationData: kD
+       TU = !1;
+     const fU = new Map,
+       WU = new Map;
+     let qU = null;
+ 
+     function lU(UU) {
+       const pU = pU => UU.filter((UU => fU.get(UU)?.state === pU)).length,
+         aU = pU("compiled");
+       return aU > 0 && aU === UU.length ? "compiled" : aU + pU("compiling") > 0 ? "compiling" : "none"
+     }
+ 
+     function RU() {
+       return qU ?? lU([...fU.keys()])
+     }
+ 
+     function FU(UU, pU, aU) {
+ ... (718 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L20-L25` → after: `L877-L937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L877-L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/207.js#L877-L937) · [Before (L20-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/207.js#L20-L25)

```diff
-         return mD ??= (0, cD.n)(aD, kD, ED), mD
-       })), kD
-     }
- 
-     function vD() {
-       if (null === mD) throw new Error("Shader pack textures read before loadShaderPackTextures");
+         return {
+           ok: UU,
+           status: aU,
+           body: WU(cU.db, pU, [])
+         }
+       } catch {
+         throw new Error(`${UU} came in a response a page script made`)
+       }
+     }
+ 
+     function xU(UU) {
+       try {
+         let UU;
+         const pU = new RU({
+             __proto__: null,
+             start(pU) {
+ ... (45 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/208.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/208.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1)

#### 1. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/208.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/208.js#L2)

```diff
- export const ids = [207, 208, 211];
+ export const ids = [208];
```

#### 2. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L4-L180` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/208.js#L4) · [Before (L4-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/208.js#L4-L180)

```diff
-   11122: (DD, ED, aD) => {
-     aD.r(ED), aD.d(ED, {
-       forgetOwnShaderPack: () => wD,
-       forgetShaderPackActiveHint: () => BD,
-       isOtherApiVersion: () => HD,
-       isShaderPackActive: () => tD,
-       loadOwnShaderPack: () => WD,
-       pageShaderPackValidationVersion: () => QD,
-       reconcileStoredShaderPackHint: () => qD,
-       removeShaderPack: () => ND,
-       removeShaderPackIf: () => GD,
-       replaceShaderPack: () => MD,
-       restoreOwnShaderPack: () => bD,
-       saveShaderPack: () => VD,
-       shaderPackNeedsCheck: () => rD,
-       storedPackOutcome: () => KD,
- ... (161 more removed lines; see GitHub link above)
+   11237: (UU, pU, aU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L182` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/208.js#L6) · [Before (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/208.js#L182)

```diff
-       b: () => TD,
+       e: () => dU,
```

#### 4. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L185` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/208.js#L9) · [Before (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/208.js#L185)

```diff
-     var cD = aD(8818);
+     var EU = aU(8907);
```

#### 5. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L190` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/208.js#L14) · [Before (L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/208.js#L190)

```diff
-       return kD ??= Promise.all([aD.e(103), aD.e(102), aD.e(179)]).then((() => aD(44672))).then((DD => {
+       return XU ??= Promise.all([aU.e(103), aU.e(102), aU.e(179)]).then((() => aU(44849))).then((UU => {
```

#### 6. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L196` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/208.js#L20) · [Before (L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/208.js#L196)

```diff
-         return mD ??= (0, cD.n)(aD, kD, ED), mD
+         return cU ??= (0, EU.k)(aU, XU, pU), cU
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/209.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/209.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9)

#### 1. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/209.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/209.js#L2)

```diff
- export const ids = [209];
+ export const ids = [208, 209, 212];
```

#### 2. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L4` → after: `L4-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L4-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/209.js#L4-L180) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/209.js#L4)

```diff
-   11106: (DD, ED, aD) => {
+   11263: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       forgetOwnShaderPack: () => fU,
+       forgetShaderPackActiveHint: () => uU,
+       isOtherApiVersion: () => ZU,
+       isShaderPackActive: () => PU,
+       loadOwnShaderPack: () => TU,
+       pageShaderPackValidationVersion: () => xU,
+       reconcileStoredShaderPackHint: () => BU,
+       removeShaderPack: () => RU,
+       removeShaderPackIf: () => FU,
+       replaceShaderPack: () => WU,
+       restoreOwnShaderPack: () => rU,
+       saveShaderPack: () => bU,
+       shaderPackNeedsCheck: () => zU,
+       storedPackOutcome: () => IU,
+ ... (161 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L6-L9` → after: `L182-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L182-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/209.js#L182-L183) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/209.js#L6-L9)

```diff
-       d: () => KD,
-       g: () => HD,
-       h: () => ND,
-       k: () => PD
+       e: () => dU,
+       shaderPackTextures: () => HU
```

#### 4. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L11-L34` → after: `L185-L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L185-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/209.js#L185-L201) · [Before (L11-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/209.js#L11-L34)

```diff
-     var cD = aD(6521);
-     const mD = 8,
-       kD = 3,
-       TD = 1,
-       vD = 2,
-       nD = 4,
-       sD = 8,
-       ID = 16,
-       uD = 32,
-       yD = 64,
-       SD = 128,
-       CD = 256,
-       FD = 512,
-       jD = 1024,
-       VD = 2048,
-       eD = 4096,
- ... (8 more removed lines; see GitHub link above)
+     var EU = aU(8907);
+     let cU = null,
+       XU = null;
+ 
+     function dU() {
+       return XU ??= Promise.all([aU.e(103), aU.e(102), aU.e(179)]).then((() => aU(44849))).then((UU => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: pU,
+           textureNameToIndex: aU,
+           textureAnimationData: XU
+         } = UU;
+         return cU ??= (0, EU.k)(aU, XU, pU), cU
+       })), XU
+     }
+ 
+     function HU() {
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/210.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/210.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2)

#### 1. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L4` → after: `L4-L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L4-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/210.js#L4-L247) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/210.js#L4)

```diff
-   55448: (DD, ED, aD) => {
+   11246: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => IU,
+       d: () => ZU,
+       g: () => RU,
+       h: () => lU
+     });
+     var EU = aU(6637);
+     const cU = 8,
+       XU = 3,
+       dU = 1,
+       HU = 2,
+       sU = 4,
+       hU = 8,
+       DU = 16,
+       vU = 32,
+ ... (228 more added lines; see GitHub link above)
```
