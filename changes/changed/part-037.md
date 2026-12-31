# Changed — Bundle Modifications Report (Part 037 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `37 / 210` (**282** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 036](part-036.md) · [Part 038 →](part-038.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/338.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/338.js` (75 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07)

#### 5. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L144-L159` → after: `L22-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L22-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L22-L29) · [Before (L144-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L144-L159)

```diff
-       var ED;
-       const aD = [];
-       return null !== (ED = JSON.stringify(DD, (function(DD, ED) {
-         if ("bigint" == typeof ED) return ED.toString();
-         if ("function" != typeof ED && "symbol" != typeof ED) {
-           if (ED instanceof Error) return {
-             name: ED.name,
-             message: ED.message,
-             stack: ED.stack
-           };
-           if (ED && "object" == typeof ED) {
-             for (; aD.length > 0 && aD[aD.length - 1] !== this;) aD.pop();
-             if (aD.includes(ED)) return "[Circular]";
-             aD.push(ED)
-           }
-           return ED
+       return new Promise(((pU, aU) => {
+         UU.oncomplete = () => {
+           pU()
+         }, UU.onerror = () => {
+           aU(UU.error)
+         }, UU.onabort = () => {
+           var pU;
+           aU(null !== (pU = UU.error) && void 0 !== pU ? pU : new Error("IndexedDB transaction aborted"))
```

#### 6. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L161` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L31) · [Before (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L161)

```diff
-       }))) && void 0 !== ED ? ED : "null"
+       }))
```

#### 7. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L191` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L35) · [Before (L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L191)

```diff
-       return null === DD || "object" != typeof DD
+       return IDBKeyRange.bound([UU], [UU, []])
```

#### 8. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L195` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L39) · [Before (L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L195)

```diff
-       return {}.toString.call(DD) === `[object ${ED}]`
+       return IDBKeyRange.bound([UU, pU], [UU, pU, []])
```

#### 9. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L197-L207` → after: `L41-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L41-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L41-L43) · [Before (L197-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L197-L207)

```diff
- 
-     function Ra(DD) {
-       switch ({}.toString.call(DD)) {
-         case "[object Error]":
-         case "[object Exception]":
-         case "[object DOMException]":
-         case "[object DOMError]":
-         case "[object WebAssembly.Exception]":
-           return !0;
-         default:
-           return oa(DD, Error)
+     class hU {
+       constructor() {
+         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
```

#### 10. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L209-L219` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L45-L46) · [Before (L209-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L209-L219)

```diff
-     }
- 
-     function Xa(DD) {
-       return "u" > typeof Event && oa(DD, Event)
-     }
- 
-     function oa(DD, ED) {
-       try {
-         return DD instanceof ED
-       } catch (DD) {
-         return !1
+       get working() {
+         return !this.failed
```

#### 11. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L221-L231` → after: `L48-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L48-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L48-L53) · [Before (L221-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L221-L231)

```diff
-     }
-     const La = [!0, "true", 1, "1", "yes"],
-       xa = DD => ya(La, DD),
-       ia = [!1, "false", 0, "0", "no"];
- 
-     function za(DD, ED, aD, cD, mD, kD, TD) {
-       try {
-         var vD = DD[kD](TD),
-           nD = vD.value
-       } catch (DD) {
-         return void aD(DD)
+       static get supported() {
+         try {
+           return "undefined" !== typeof indexedDB
+         } catch {
+           return !1
+         }
```

#### 12. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L233-L248` → after: `L55-L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L55-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L55-L83) · [Before (L233-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L233-L248)

```diff
-       vD.done ? ED(nD) : Promise.resolve(nD).then(cD, mD)
-     }
- 
-     function fa(DD) {
-       return function() {
-         var ED = this,
-           aD = arguments;
-         return new Promise((function(cD, mD) {
-           var kD = DD.apply(ED, aD);
- 
-           function TD(DD) {
-             za(kD, cD, mD, TD, vD, "next", DD)
-           }
- 
-           function vD(DD) {
-             za(kD, cD, mD, TD, vD, "throw", DD)
+       putRecording(UU) {
+         this.write(["recordings"], (pU => {
+           pU.objectStore("recordings").put(UU)
+         }))
+       }
+       putVideoSequence(UU, pU, aU) {
+         this.write(["recordings", "videoSequences"], (EU => {
+           EU.objectStore("recordings").put(UU), EU.objectStore("videoSequences").put({
+             recordingId: UU.recordingId,
+             segmentId: pU,
+             sequence: aU
+           })
+         }))
+       }
+       appendVideo(UU, pU) {
+         this.write(["videoHeaders", "videoChunks"], (aU => {
+ ... (13 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L253-L279` → after: `L87-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L87-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L87-L90) · [Before (L253-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L253-L279)

```diff
-     }
-     const la = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
-       ha = new Map,
-       Ya = function(DD) {
-         let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-         if (!DD) return !1;
-         const aD = function(DD, ED) {
-             let aD = "";
-             for (let cD = 0; ED.length > cD; cD++) {
-               const DD = ED[cD];
-               aD += DD.length + ":" + DD
-             }
-             return DD.length + ":" + DD + "|" + ED.length + ":" + aD
-           }(DD, ED),
-           cD = ha.get(aD);
-         if (void 0 !== cD) return cD;
- ... (11 more removed lines; see GitHub link above)
+       removeVideoChunks(UU, pU) {
+         this.write(["videoChunks"], (aU => {
+           aU.objectStore("videoChunks").delete(sU(UU, pU))
+         }))
```

#### 14. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L281-L283` → after: `L92-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L92-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L92-L95) · [Before (L281-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L281-L283)

```diff
-       _applyRefill(DD, ED) {
-         const aD = Math.floor((ED - DD.lastAccess) / this._refillInterval);
-         aD > 0 && (DD.tokens = Math.min(DD.tokens + aD * this._refillRate, this._bucketSize), DD.lastAccess = DD.lastAccess + aD * this._refillInterval)
+       removeVideo(UU, pU) {
+         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (aU => {
+           aU.objectStore("videoHeaders").delete([UU, pU]), aU.objectStore("videoChunks").delete(sU(UU, pU)), aU.objectStore("videoSequences").delete([UU, pU]), aU.objectStore("videoProgress").delete([UU, pU])
+         }))
```

#### 15. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L285-L293` → after: `L97-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L97-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L97-L145) · [Before (L285-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L285-L293)

```diff
-       consumeRateLimit(DD) {
-         var ED;
-         const aD = Date.now(),
-           cD = String(DD);
-         let mD = this._buckets[cD];
-         return mD ? this._applyRefill(mD, aD) : (mD = {
-           tokens: this._bucketSize,
-           lastAccess: aD
-         }, this._buckets[cD] = mD), 0 === mD.tokens || (mD.tokens--, 0 === mD.tokens && (null === (ED = this._onBucketRateLimited) || void 0 === ED || ED.call(this, DD)), 0 === mD.tokens)
+       putTelemetry(UU) {
+         this.write(["telemetry"], (pU => {
+           pU.objectStore("telemetry").put(UU)
+         }))
+       }
+       removeTelemetry(UU, pU) {
+         this.write(["telemetry"], (aU => {
+           aU.objectStore("telemetry").delete([UU, pU])
+         }))
+       }
+       putDom(UU) {
+         this.write(["dom"], (pU => {
+           pU.objectStore("dom").put(UU)
+         }))
+       }
+       queueDom(UU, pU, aU) {
+ ... (33 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L295-L296` → after: `L147-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L147-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L147-L149) · [Before (L295-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L295-L296)

```diff
-       stop() {
-         this._buckets = {}
+       async listRecordings() {
+         const UU = await this.open();
+         return await XU(UU.transaction("recordings", "readonly").objectStore("recordings").getAll())
```

#### 17. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L298-L404` → after: `L151-L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L151-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L151-L170) · [Before (L298-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L298-L404)

```diff
-     };
-     const ga = "Mobile",
-       Za = "Android",
-       Oa = "Tablet",
-       da = "Android Tablet",
-       Dc = "iPad",
-       Ec = "Apple Watch",
-       ac = "Safari",
-       cc = "BlackBerry",
-       mc = "Samsung Internet",
-       kc = "Chrome",
-       Tc = "Chrome iOS",
-       vc = "Internet Explorer",
-       nc = "Internet Explorer Mobile",
-       sc = "Opera",
-       Ic = "Microsoft Edge",
- ... (91 more removed lines; see GitHub link above)
+       async read(UU) {
+         const pU = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
+           aU = HU(UU.recordingId),
+           EU = UU => XU(pU.objectStore(UU).getAll(aU)),
+           [cU, dU, sU, hU, DU, vU, AU, nU] = await Promise.all([EU("videoHeaders"), EU("videoChunks"), EU("videoSequences"), EU("videoProgress"), EU("telemetry"), EU("dom"), EU("domTail"), EU("timeline")]);
+         return {
+           recording: UU,
+           telemetry: DU,
+           dom: vU,
+           domTails: AU,
+           timeline: nU,
+           video: cU.map((UU => {
+             var pU, aU, EU;
+             return {
+               header: UU,
+               sequence: null !== (pU = null === (aU = sU.find((pU => pU.segmentId === UU.segmentId))) || void 0 === aU ? void 0 : aU.sequence) && void 0 !== pU ? pU : null,
+ ... (4 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L406-L419` → after: `L172-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L172-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L172-L203) · [Before (L406-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L406-L419)

```diff
-         return null
-       },
-       pc = [
-         [new RegExp("Xbox; Xbox (.*?)[);]", "i"), DD => [Fc, DD && DD[1] || ""]],
-         [new RegExp(Sc, "i"), [Sc, ""]],
-         [new RegExp(Cc, "i"), [Cc, ""]],
-         [fc, [cc, ""]],
-         [new RegExp(ec, "i"), (DD, ED) => {
-           if (/Phone/.test(ED) || /WPDesktop/.test(ED)) return [bc, ""];
-           if (new RegExp(ga).test(ED) && !/IEMobile\b/.test(ED)) return ["Windows Mobile", ""];
-           const aD = /Windows NT ([0-9.]+)/i.exec(ED);
-           if (aD && aD[1]) {
-             let DD = lc[aD[1]] || "";
-             return /arm/i.test(ED) && (DD = "RT"), [ec, DD]
+       }
+       async deleteRecording(UU) {
+         const pU = (await this.open()).transaction([...cU], "readwrite");
+         pU.objectStore("recordings").delete(UU);
+         for (const aU of cU.slice(1)) pU.objectStore(aU).delete(HU(UU));
+         await dU(pU)
+       }
+       async forgetSent(UU, pU) {
+         const aU = (await this.open()).transaction([...cU], "readwrite"),
+           {
+             recordingId: EU
+           } = UU;
+         aU.objectStore("recordings").put(UU);
+         for (const cU of pU.videoSegmentIds) aU.objectStore("videoHeaders").delete([EU, cU]), aU.objectStore("videoChunks").delete(sU(EU, cU)), aU.objectStore("videoSequences").delete([EU, cU]), aU.objectStore("videoProgress").delete([EU, cU]);
+         for (const cU of pU.telemetrySequences) aU.objectStore("telemetry").delete([EU, cU]);
+         for (const cU of pU.domSequences) aU.objectStore("dom").delete([EU, cU]);
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L421-L483` → after: `L205-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L205-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L205-L223) · [Before (L421-L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L421-L483)

```diff
-           return [ec, ""]
-         }],
-         [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, DD => DD && DD[3] ? ["iOS", [DD[3], DD[4], DD[5] || "0"].join(".")] : ["iOS", ""]],
-         [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, DD => {
-           let ED = "";
-           return DD && DD.length >= 3 && (ED = Aa(DD[2]) ? DD[3] : DD[2]), ["watchOS", ED]
-         }],
-         [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), DD => DD && DD[2] ? [Za, [DD[2], DD[3], DD[4] || "0"].join(".")] : [Za, ""]],
-         [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, DD => {
-           const ED = ["Mac OS X", ""];
-           return DD && DD[1] && (ED[1] = [DD[1], DD[2], DD[3] || "0"].join(".")), ED
-         }],
-         [/Mac/i, ["Mac OS X", ""]],
-         [/CrOS/, ["Chrome OS", ""]],
-         [/Linux|debian/i, ["Linux", ""]]
-       ],
- ... (47 more removed lines; see GitHub link above)
+         };
+         null === this.db ? this.open().then(EU, (UU => {
+           this.fail(UU)
+         })) : EU(this.db)
+       }
+       fail(UU) {
+         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", UU), this.dropTails())
+       }
+       dropTails() {
+         if (null === this.db || 0 === this.tailRecordings.size) return;
+         const UU = UU => {
+           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", UU)
+         };
+         try {
+           const pU = this.db.transaction(["domTail"], "readwrite");
+           for (const UU of this.tailRecordings) pU.objectStore("domTail").delete(HU(UU));
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L486` → after: `L226-L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L226-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L226-L263) · [Before (L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L486)

```diff
-       return ED
+       open() {
+         return this.opening ??= new Promise(((UU, pU) => {
+           const aU = indexedDB.open(EU.j, 5);
+           aU.onupgradeneeded = UU => {
+             const pU = aU.result;
+             UU.oldVersion < 1 && (pU.createObjectStore("recordings", {
+               keyPath: "recordingId"
+             }), pU.createObjectStore("videoHeaders", {
+               keyPath: ["recordingId", "segmentId"]
+             }), pU.createObjectStore("videoChunks", {
+               keyPath: ["recordingId", "segmentId", "index"]
+             }), pU.createObjectStore("videoSequences", {
+               keyPath: ["recordingId", "segmentId"]
+             }), pU.createObjectStore("telemetry", {
+               keyPath: ["recordingId", "sequence"]
+             })), UU.oldVersion < 2 && pU.createObjectStore("videoProgress", {
+ ... (22 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L490-L495` → after: `L276-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L276-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L276-L283) · [Before (L490-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L490-L495)

```diff
-       if (!ED) return DD;
-       let aD = [];
-       try {
-         aD = Object.keys(ED)
-       } catch (DD) {
-         aD = []
+       return new Blob([cU.encode(`${JSON.stringify(UU)}\n`), pU], {
+         type: "text/plain"
+       })
+     }
+     class dU {
+       constructor(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
+         this.token = UU, this.relay = pU, this.nowMs = aU, this.refused = !1, this.skipUntilMs = 0
```

#### 22. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L497` → after: `L285-L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L285-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L285-L299) · [Before (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L497)

```diff
-       for (const cD of aD) {
+       async send(UU, pU, aU, cU, dU) {
+         if (this.goesDirect(pU, aU)) return null;
+         const HU = XU({
+             token: this.token,
+             contentType: aU,
+             target: UU
+           }, pU),
+           sU = {
+             method: "POST",
+             headers: {
+               "Content-Type": "text/plain"
+             },
+             body: HU,
+             signal: cU
+           };
```

#### 23. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L500` → after: `L302-L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L302-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L302-L304) · [Before (L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L500)

```diff
-           aD = ED[cD]
+           const UU = pU.byteLength <= EU.d ? await EU.e.fetch(this.relay.url, sU, HU.size, aU) : await fetch(this.relay.url, sU);
+           if (!UU.ok) throw new Error(`HTTP ${UU.status}`);
+           if (hU = await UU.json(), "refused" !== hU.outcome && ("forwarded" !== hU.outcome || !Number.isInteger(hU.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(hU)}`)
```

#### 24. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L502` → after: `L306-L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L306-L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L306-L307) · [Before (L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L502)

```diff
-           aD = am
+           if (!0 === (null === dU || void 0 === dU ? void 0 : dU.aborted)) throw DU;
+           return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", DU), this.skipUntilMs = this.nowMs() + 12e4, null
```

#### 25. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L504-L524` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L309) · [Before (L504-L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L504-L524)

```diff
-         Object.defineProperty(DD, cD, {
-           value: aD,
-           enumerable: !0,
-           writable: !0,
-           configurable: !0
-         })
-       }
-       return DD
-     }
-     Date, Date;
-     const km = 3e5;
-     var Tm = class {
-       record(DD) {
-         if ("too-large" === DD.kind) return;
-         if ("retry-later" !== DD.kind) return void this.reset();
-         if (!DD.retryAfterMs) return;
- ... (5 more removed lines; see GitHub link above)
+         return "refused" === hU.outcome ? (console.info(`Session replay's part joiner refused to relay (${hU.reason}); uploading straight to storage.`), this.refused = !0, null) : hU.status
```

#### 26. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L526-L536` → after: `L311-L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L311-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L311-L318) · [Before (L526-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L526-L536)

```diff
-       remainingMs() {
-         const DD = Date.now();
-         if (this._installedAt - 5e3 > DD) return this.reset(), 0;
-         const ED = Math.min(km, Math.max(0, this._until - DD));
-         return 0 === ED && this.reset(), ED
-       }
-       isOpen() {
-         return this.remainingMs() > 0
-       }
-       reset() {
-         this._until = 0, this._installedAt = 0
+       beacon(UU, pU, aU, EU) {
+         if (this.goesDirect(pU, aU)) return null;
+         const cU = XU({
+           token: this.token,
+           contentType: aU,
+           target: UU
+         }, pU);
+         return EU.sendUploadBeacon(this.relay.url, cU, cU.size)
```

#### 27. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L538-L539` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L320-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L320-L321) · [Before (L538-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L538-L539)

```diff
-       constructor() {
-         this._until = 0, this._installedAt = 0
+       goesDirect(UU, pU) {
+         return this.refused || this.nowMs() < this.skipUntilMs || UU.byteLength > this.relay.maxBytes || "video/mp4" === pU
```

#### 28. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L563` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L326) · [Before (L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L563)

```diff
-       return DD ? DD.split("#")[0] : DD
+       return void 0 === (null === UU || void 0 === UU ? void 0 : UU.relay) ? null : new dU(UU.token, UU.relay)
```

#### 29. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L565-L570` → after: `L328-L334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L328-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L328-L334) · [Before (L565-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L565-L570)

```diff
- 
-     function ym(DD) {
-       try {
-         return DD()
-       } catch (DD) {
-         return
+     class sU {
+       constructor() {
+         this.relays = new Map
+       }
+       for (UU) {
+         let pU = this.relays.get(UU.recordingId);
+         return void 0 === pU && (pU = HU(UU.partJoiner), this.relays.set(UU.recordingId, pU)), pU
```

#### 30. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L573-L600` → after: `L337-L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L337-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L337-L347) · [Before (L573-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L573-L600)

```diff
- 
-     function Sm(DD, ED) {
-       const aD = setTimeout(DD, ED);
-       return null != aD && aD.unref && (null == aD || aD.unref()), aD
-     }
- 
-     function Cm(DD, ED, aD) {
-       return Fm.apply(this, arguments)
-     }
- 
-     function Fm() {
-       return (Fm = fa((function*(DD, ED, aD) {
-         let cD;
-         try {
-           return yield Promise.race([DD, new Promise(((DD, mD) => {
-             cD = Sm((() => {
- ... (12 more removed lines; see GitHub link above)
+   },
+   43789: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => MU,
+       g: () => nU,
+       k: () => sU
+     });
+     var EU = aU(43774),
+       cU = aU(1572),
+       XU = aU(43787);
+     const dU = 1024;
```

#### 31. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L603-L607` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L350) · [Before (L603-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L603-L607)

```diff
-       return jm = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
-         return typeof DD
-       } : function(DD) {
-         return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
-       }, jm(DD)
+       return 6e4 + Math.ceil(UU / 16384 * 1e3)
```

#### 32. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L611-L637` → after: `L354-L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L354-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L354-L361) · [Before (L611-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L611-L637)

```diff
-       return (ED = function(DD) {
-         var ED = function(DD) {
-           if ("object" != jm(DD) || !DD) return DD;
-           var ED = DD[Symbol.toPrimitive];
-           if (void 0 !== ED) {
-             var aD = ED.call(DD, "string");
-             if ("object" != jm(aD)) return aD;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return String(DD)
-         }(DD);
-         return "symbol" == jm(ED) ? ED : ED + ""
-       }(ED)) in DD ? Object.defineProperty(DD, ED, {
-         value: aD,
-         enumerable: !0,
-         configurable: !0,
- ... (11 more removed lines; see GitHub link above)
+       const cU = new FormData;
+       let XU = pU.byteLength + dU;
+       for (const [dU, HU] of Object.entries(UU.fields)) cU.append(dU, HU), XU += (0, EU.h)(dU) + (0, EU.h)(HU);
+       return cU.append("file", new Blob([pU], {
+         type: aU
+       })), {
+         form: cU,
+         byteLength: XU
```

#### 33. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L642-L651` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L365-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L365-L366) · [Before (L642-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L642-L651)

```diff
-     function bm(DD) {
-       for (var ED = 1; arguments.length > ED; ED++) {
-         var aD = null != arguments[ED] ? arguments[ED] : {};
-         ED % 2 ? em(Object(aD), !0).forEach((function(ED) {
-           Vm(DD, ED, aD[ED])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : em(Object(aD)).forEach((function(ED) {
-           Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
-         }))
-       }
-       return DD
+     function hU(UU, pU, aU) {
+       return new XU.d(`Segment ${UU} failed with ${pU}${null===aU?"":` (${aU})`}`, pU, aU)
```

#### 34. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L656-L684` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L370) · [Before (L656-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L656-L684)

```diff
-       var ED;
-       const aD = globalThis._posthogChunkIds,
-         cD = globalThis._debugIds;
-       if (!aD && !cD) return;
-       const mD = aD ? Object.keys(aD) : [],
-         kD = cD ? Object.keys(cD) : [];
-       if (Am && Nm(aD, mD, wm) && Nm(cD, kD, Mm)) return Am;
-       wm = aD ? bm({}, aD) : void 0, Mm = cD ? bm({}, cD) : void 0, Am = {}, null !== (ED = Wm) && void 0 !== ED || (Wm = {});
-       const TD = (ED, aD) => {
-         for (const mD of ED) {
-           const ED = aD[mD];
-           if (!ED) continue;
-           const kD = null == Wm ? void 0 : Wm[mD];
-           if (kD) {
-             Am[kD] = ED;
-             continue
- ... (13 more removed lines; see GitHub link above)
+       if (UU < 200 || UU > 299) throw hU("POST", UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
```

#### 35. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L687-L688` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L373-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L373-L374) · [Before (L687-L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L687-L688)

```diff
-     function Nm(DD, ED, aD) {
-       return DD && aD ? ED.length === Object.keys(aD).length && ED.every((ED => DD[ED] === aD[ED])) : DD === aD
+     function vU(UU, pU) {
+       if ((UU < 200 || UU > 299) && (!pU || 412 !== UU)) throw hU("PUT", UU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
```

#### 36. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L690-L693` → after: `L376-L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L376-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L376-L383) · [Before (L690-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L690-L693)

```diff
-     var Gm = class {
-       constructor(DD, ED) {
-         let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-         this.coercers = DD, this.stackParser = ED, this.modifiers = aD
+     async function AU(UU) {
+       var pU, aU;
+       if (UU.ok) return null;
+       let EU;
+       try {
+         EU = await UU.text()
+       } catch (cU) {
+         return console.warn("Session replay couldn't read storage's error answer", cU), null
```

#### 37. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L695` → after: `L385-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L385-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L385-L389) · [Before (L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L695)

```diff
-       buildFromUnknown(DD) {
+       return null !== (pU = null === (aU = /<Code>([^<]+)<\/Code>/.exec(EU)) || void 0 === aU ? void 0 : aU[1]) && void 0 !== pU ? pU : null
+     }
+     class nU {
+       constructor(UU) {
+         var pU;
```

#### 38. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L697-L707` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L391) · [Before (L697-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L697-L707)

```diff
-         const aD = ED && ED.mechanism || {
-             handled: !0,
-             type: "generic"
-           },
-           cD = this.buildCoercingContext(aD, ED, 0).apply(DD),
-           mD = this.buildParsingContext(ED),
-           kD = this.parseStacktrace(cD, mD);
-         return {
-           $exception_list: this.convertToExceptionList(kD, aD),
-           $exception_level: "error"
-         }
+         this.segmentUploadUrl = UU, this.deadline = void 0, this.relay = void 0, this.deadline = aU.deadline, this.relay = null !== (pU = aU.relay) && void 0 !== pU ? pU : null
```

#### 39. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L709-L714` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L393-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L393-L394) · [Before (L709-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L709-L714)

```diff
-       modifyFrames(DD) {
-         var ED = this;
-         return fa((function*() {
-           for (const aD of DD) aD.stacktrace && aD.stacktrace.frames && ba(aD.stacktrace.frames) && (aD.stacktrace.frames = yield ED.applyModifiers(aD.stacktrace.frames));
-           return DD
-         }))()
+       requestPutUrl(UU) {
+         return this.presign(UU)
```

#### 40. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L716-L723` → after: `L396-L397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L396-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L396-L397) · [Before (L716-L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L716-L723)

```diff
-       coerceFallback(DD) {
-         var ED;
-         return {
-           type: "Error",
-           value: "Unknown error",
-           stack: null === (ED = DD.syntheticException) || void 0 === ED ? void 0 : ED.stack,
-           synthetic: !0
-         }
+       requestPostTargets(UU) {
+         return this.presign(UU)
```

#### 41. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L725-L735` → after: `L399-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L399-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L399-L430) · [Before (L725-L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L725-L735)

```diff
-       parseStacktrace(DD, ED) {
-         var aD;
-         let cD, mD;
-         if (null != DD.cause && (cD = this.parseStacktrace(DD.cause, ED)), "" != DD.stack && null != DD.stack) try {
-           mD = this.applyChunkIds(this.stackParser(DD.stack, DD.synthetic ? ED.skipFirstLines : 0), ED.chunkIdMap)
-         } catch (DD) {}
-         return bm(bm({}, DD), {}, {
-           cause: cD,
-           stack: mD,
-           errors: null === (aD = DD.errors) || void 0 === aD ? void 0 : aD.map((DD => this.parseStacktrace(DD, ED)))
-         })
+       async presign(UU) {
+         const pU = await fetch(this.segmentUploadUrl, {
+           method: "POST",
+           headers: {
+             "Content-Type": "application/json"
+           },
+           body: JSON.stringify(UU),
+           signal: this.signal(6e4)
+         });
+         if (!pU.ok) throw new XU.d(`Segment presign failed with ${pU.status}`, pU.status);
+         return await pU.json()
+       }
+       async put(UU, pU, aU, cU) {
+         const XU = await this.sendThroughRelay({
+           method: "PUT",
+           url: UU,
+ ... (16 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L737-L738` → after: `L432-L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L432-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L432-L447) · [Before (L737-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L737-L738)

```diff
-       applyChunkIds(DD, ED) {
-         return DD.map((DD => (DD.filename && ED && (DD.chunk_id = ED[DD.filename]), DD)))
+       async post(UU, pU, aU) {
+         const cU = await this.sendThroughRelay({
+           method: "POST",
+           url: UU.url,
+           fields: UU.fields
+         }, pU, aU);
+         if (null !== cU) return void DU(cU);
+         const {
+           form: XU,
+           byteLength: dU
+         } = sU(UU, pU, aU), hU = {
+           method: "POST",
+           body: XU,
+           signal: this.signal(HU(dU))
+         }, vU = dU <= EU.d ? await EU.e.fetch(UU.url, hU, dU, aU) : await fetch(UU.url, hU);
+         DU(vU.status, await AU(vU))
```

#### 43. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L740-L743` → after: `L449-L450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L449-L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L449-L450) · [Before (L740-L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L740-L743)

```diff
-       applyCoercers(DD, ED) {
-         for (const aD of this.coercers)
-           if (aD.match(DD)) return aD.coerce(DD, ED);
-         return this.coerceFallback(ED)
+       async sendThroughRelay(UU, pU, aU) {
+         return null === this.relay ? null : await this.relay.send(UU, pU, aU, this.signal(HU(pU.byteLength)), this.deadline)
```

#### 44. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L745-L751` → after: `L452-L454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L452-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L452-L454) · [Before (L745-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L745-L751)

```diff
-       applyModifiers(DD) {
-         var ED = this;
-         return fa((function*() {
-           let aD = DD;
-           for (const DD of ED.modifiers) aD = yield DD(aD);
-           return aD
-         }))()
+       signal(UU) {
+         const pU = (0, cU.A)(UU);
+         return void 0 === this.deadline ? pU : (0, cU.l)([this.deadline, pU])
```

#### 45. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L753-L785` → after: `L456-L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L456-L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L456-L462) · [Before (L753-L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L753-L785)

```diff
-       convertToExceptionList(DD, ED) {
-         const aD = [],
-           cD = (DD, mD, kD) => {
-             var TD;
-             const vD = aD.length,
-               nD = void 0 === mD ? bm(bm({
-                 type: "string" == typeof ED.type && ED.type.length > 0 ? ED.type : "generic"
-               }, "boolean" == typeof ED.handled ? {
-                 handled: ED.handled
-               } : void 0 === ED.handled ? {
-                 handled: !0
-               } : {}), {}, {
-                 synthetic: "boolean" == typeof ED.synthetic ? ED.synthetic : DD.synthetic,
-                 exception_id: vD
-               }) : {
-                 type: "chained",
- ... (17 more removed lines; see GitHub link above)
+     }
+     class MU {
+       async requestPutUrl(UU) {
+         return {
+           uploadUrl: "",
+           ifNoneMatch: !1
+         }
```

#### 46. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L787-L788` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L464) · [Before (L787-L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L787-L788)

```diff
-       buildParsingContext(DD) {
-         var ED;
+       async requestPostTargets(UU) {
```

#### 47. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L790-L791` → after: `L466-L472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L466-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L466-L472) · [Before (L790-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L790-L791)

```diff
-           chunkIdMap: Pm(this.stackParser),
-           skipFirstLines: null !== (ED = DD.skipFirstLines) && void 0 !== ED ? ED : 1
+           targets: Array.from({
+             length: UU.parts.count
+           }, (() => ({
+             url: "",
+             fields: {}
+           }))),
+           expiresInSecs: 900
```

#### 48. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L794-L808` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L475-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L475-L476) · [Before (L794-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L794-L808)

```diff
-       getAggregateErrors(DD) {
-         try {
-           if (Ra(DD)) {
-             let aD = Object.getPrototypeOf(DD);
-             for (let cD = 0; aD && 100 > cD; cD++) {
-               var ED;
-               const cD = null === (ED = Object.getOwnPropertyDescriptor(aD, "constructor")) || void 0 === ED ? void 0 : ED.value;
-               if ("function" == typeof cD && "AggregateError" === cD.name) {
-                 const ED = DD.errors;
-                 return ba(ED) ? ED : void 0
-               }
-               aD = Object.getPrototypeOf(aD)
-             }
-           }
-         } catch (DD) {}
+       put() {
+         return Promise.resolve()
```

#### 49. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L810-L885` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L478-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L478-L479) · [Before (L810-L885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L810-L885)

```diff
-       buildCoercingContext(DD, ED) {
-         var aD = this;
-         let cD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           mD = 0,
-           kD = 0,
-           TD = !1;
-         const vD = new Set,
-           nD = [],
-           sD = {},
-           ID = function(DD, ED) {
-             let cD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const ID = uD(ED, cD),
-               yD = ID.apply;
-             if (ID.apply = ED => {
-                 nD.push(DD);
-                 try {
- ... (60 more removed lines; see GitHub link above)
+       post() {
+         return Promise.resolve()
```

#### 50. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L897-L904` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L490-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L490-L491) · [Before (L897-L904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L897-L904)

```diff
-     function Qm(DD, ED, aD, cD, mD) {
-       const kD = {
-         platform: DD,
-         filename: ED,
-         function: "<anonymous>" === aD ? "?" : aD,
-         in_app: Hm(ED)
-       };
-       return Aa(cD) || (kD.lineno = cD), Aa(mD) || (kD.colno = mD), kD
+     function XU() {
+       return cU()('(()=>{var UU={12:(UU,pU,aU)=>{function EU(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function cU(UU){return UU instanceof Uint8Array&&(!EU()||!Buffer.isBuffer(UU))}function XU(UU){return UU  … [truncated]
```

#### 51. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L906-L927` → after: `L493-L526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L493-L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L493-L526) · [Before (L906-L927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L906-L927)

```diff
-     const rm = (DD, ED) => {
-         const aD = -1 !== DD.indexOf("safari-extension"),
-           cD = -1 !== DD.indexOf("safari-web-extension");
-         return aD || cD ? [-1 !== DD.indexOf("@") ? DD.split("@")[0] : "?", aD ? `safari-extension:${ED}` : `safari-web-extension:${ED}`] : [DD, ED]
-       },
-       qm = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
-       Bm = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
-       Jm = /\((\S*)(?::(\d+))(?::(\d+))\)/,
-       Rm = (DD, ED) => {
-         const aD = qm.exec(DD);
-         if (aD) {
-           const [, DD, cD, mD] = aD;
-           return Qm(ED, DD, "?", +cD, +mD)
-         }
-         const cD = Bm.exec(DD);
-         if (cD) {
- ... (6 more removed lines; see GitHub link above)
+     class dU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
+         this.quietMs = UU, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+       }
+       pack(UU) {
+         return new Promise(((pU, aU) => {
+           var EU;
+           const cU = null !== (EU = this.worker) && void 0 !== EU ? EU : this.start();
+           if (null === cU) return void aU(this.failure);
+           const XU = this.nextId++;
+           this.waiting.set(XU, {
+             resolve: pU,
+             reject: aU
+           });
+           const dU = {
+ ... (18 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L929-L937` → after: `L528-L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L528-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L528-L561) · [Before (L929-L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L929-L937)

```diff
-       },
-       Xm = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
-       om = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
-       Lm = (DD, ED) => {
-         const aD = Xm.exec(DD);
-         if (aD) {
-           if (aD[3] && aD[3].indexOf(" > eval") > -1) {
-             const DD = om.exec(aD[3]);
-             DD && (aD[1] = aD[1] || "eval", aD[3] = DD[1], aD[4] = DD[2], aD[5] = "")
+         return this.worker.onmessage = UU => {
+           const {
+             id: pU,
+             bytes: aU,
+             inflatedBytes: EU
+           } = UU.data, cU = this.waiting.get(pU);
+           this.waiting.delete(pU), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === cU || void 0 === cU || cU.resolve({
+             bytes: aU,
+             inflatedBytes: EU
+           })
+         }, this.worker.onerror = UU => {
+           this.broke(UU.message || "it didn't load")
+         }, this.worker.onmessageerror = () => {
+           this.broke("a reply couldn't be read")
+         }, this.worker
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L939-L947` → after: `L563-L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L563-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L563-L565) · [Before (L939-L947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L939-L947)

```diff
-           let DD = aD[3],
-             cD = aD[1] || "?";
-           return [cD, DD] = rm(cD, DD), Qm(ED, DD, cD, aD[4] ? +aD[4] : void 0, aD[5] ? +aD[5] : void 0)
-         }
-       },
-       xm = /\(error: (.*)\)/;
- 
-     function im(DD, ED) {
-       return DD.filename === ED.filename && DD.function === ED.function && DD.module === ED.module && DD.lineno === ED.lineno && DD.colno === ED.colno
+           of this.waiting.values()) aU(UU);
+         this.waiting.clear()
+       }
```

#### 54. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L951-L965` → after: `L575-L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L575-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L575-L578) · [Before (L951-L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L951-L965)

```diff
-       for (let ED = 1; 10 >= ED; ED++) {
-         const aD = DD.length - 2 * ED;
-         if (0 > aD) break;
-         let cD = !0;
-         for (let mD = 0; ED > mD; mD++)
-           if (!im(DD[aD + mD], DD[aD + ED + mD])) {
-             cD = !1;
-             break
-           } if (cD) {
-           for (let cD = 0; ED > cD; cD++) DD[aD + cD] = DD[aD + ED + cD];
-           return DD.length = aD + ED, {
-             start: aD,
-             length: ED
-           }
-         }
+       const pU = (new TextEncoder).encode(UU);
+       return {
+         bytes: (0, EU.b)(pU),
+         inflatedBytes: pU.byteLength
```

#### 55. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L969-L992` → after: `L589-L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L589-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L589-L592) · [Before (L969-L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L969-L992)

```diff
-     function fm(DD, ED) {
-       const aD = ED.start + ED.length,
-         cD = hm(DD, ED);
-       cD && DD.splice(aD + cD === DD.length ? aD : ED.start, cD)
-     }
- 
-     function lm(DD, ED) {
-       let aD = ED.start;
-       for (; aD > 0 && im(DD[aD - 1], DD[aD - 1 + ED.length]);) aD--;
-       return ED.start - aD
-     }
- 
-     function hm(DD, ED) {
-       const aD = ED.start + ED.length;
-       let cD = aD;
-       for (; DD.length > cD && im(DD[cD], DD[cD - ED.length]);) cD++;
- ... (8 more removed lines; see GitHub link above)
+     function XU() {
+       const UU = performance.now(),
+         pU = Date.now();
+       return Math.abs(pU - (UU + cU)) > EU && (cU = pU - UU), UU + cU
```

#### 56. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L995-L1102` → after: `L603-L610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L603-L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L603-L610) · [Before (L995-L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L995-L1102)

```diff
-     function Um(DD, ED, aD) {
-       for (let cD = 0; DD.length > cD; cD++) {
-         const mD = DD[(ED + cD) % DD.length],
-           kD = DD[(aD + cD) % DD.length];
-         if (mD !== kD) return kD > mD
-       }
-       return !1
-     }
-     var pm = class {
-         match(DD) {
-           return this.isDOMException(DD) || this.isDOMError(DD)
-         }
-         coerce(DD, ED) {
-           const aD = Pa(DD.stack);
-           return {
-             type: this.getType(DD),
- ... (92 more removed lines; see GitHub link above)
+     function dU() {
+       return {
+         segmentUploadUrl: `${XU.clientSideServerUrls.indexUrl}${EU.m}`,
+         manifestUrl: `${XU.clientSideServerUrls.indexUrl}${EU.h}`,
+         timeline: {
+           url: `${XU.clientSideServerUrls.indexUrl}${cU.o}`,
+           maxEvents: cU.g,
+           maxBodyBytes: cU.e
```

#### 57. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1124-L1245` → after: `L614-L622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L614-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L614-L622) · [Before (L1124-L1245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L1124-L1245)

```diff
-     var ak = class {
-         match(DD) {
-           return "object" == typeof DD && null !== DD
-         }
-         coerce(DD, ED) {
-           var aD, cD;
-           const mD = this.getErrorPropertyFromObject(DD);
-           return mD ? ED.apply(mD) : {
-             type: this.getType(DD),
-             value: this.getValue(DD),
-             stack: null !== (aD = this.getStack(DD)) && void 0 !== aD ? aD : null === (cD = ED.syntheticException) || void 0 === cD ? void 0 : cD.stack,
-             level: this.isSeverityLevel(DD.level) ? DD.level : "error",
-             synthetic: !0
-           }
-         }
-         getType(DD) {
- ... (106 more removed lines; see GitHub link above)
+   },
+   43774: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => cU,
+       e: () => dU,
+       h: () => XU
+     });
+     var EU = aU(2331);
+     const cU = 32768;
```

#### 58. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1248-L1252` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L625) · [Before (L1248-L1252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L1248-L1252)

```diff
-       var ED;
-       return DD ? {
-         enabled: null !== (ED = DD.enabled) && void 0 !== ED ? ED : sk.enabled,
-         max_bytes: yk(DD.max_bytes, sk.max_bytes)
-       } : bm({}, sk)
+       return (new TextEncoder).encode(UU).byteLength
```

#### 59. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1254-L1256` → after: `L627-L629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L627-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L627-L629) · [Before (L1254-L1256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L1254-L1256)

```diff
-     var uk = class {
-       constructor(DD) {
-         this._entries = [], this._totalBytes = 0, this._config = Ik(DD)
+     const dU = new class {
+       constructor() {
+         this.inFlightBytes = 0, this.inFlightLabels = new Map
```

#### 60. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1258-L1259` → after: `L631-L648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L631-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L631-L648) · [Before (L1258-L1259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L1258-L1259)

```diff
-       setConfig(DD) {
-         this._config = Ik(DD), this._trimToMaxBytes()
+       async fetch(UU, pU, aU, cU, XU) {
+         if (this.inFlightBytes + aU > 49152) return await fetch(UU, pU);
+         this.inFlightBytes += aU, this.countLabel(cU, 1), null === XU || void 0 === XU || XU(!0);
+         const dU = () => {
+           this.inFlightBytes -= aU, this.countLabel(cU, -1)
+         };
+         let HU;
+         try {
+           HU = await fetch(UU, {
+             ...pU,
+             keepalive: !0
+           })
+         } catch (hU) {
+           var sU;
+           if (dU(), null !== (sU = pU.signal) && void 0 !== sU && sU.aborted || (0, EU.c)()) throw hU;
+           return console.info("Session replay keepalive request failed; retrying without keepalive.", hU), null === XU || void 0 === XU || XU(!1), await fetch(UU, pU)
+ ... (2 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1261-L1296` → after: `L650-L652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L650-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L650-L652) · [Before (L1261-L1296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L1261-L1296)

```diff
-       add(DD) {
-         const ED = function(DD) {
-           let ED;
-           try {
-             ED = Fa(DD)
-           } catch (DD) {
-             return
-           }
-           try {
-             const DD = JSON.parse(ED);
-             if (!wa(DD)) return;
-             const aD = DD,
-               cD = aD[Tk],
-               mD = aD[vk];
-             if (!Pa(cD) || 0 === cD.trim().length) return;
-             if (!Pa(mD) && !Ka(mD)) return;
- ... (20 more removed lines; see GitHub link above)
+       isInFlight(UU) {
+         var pU;
+         return (null !== (pU = this.inFlightLabels.get(UU)) && void 0 !== pU ? pU : 0) > 0
```

#### 62. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1298-L1299` → after: `L654-L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L654-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L654-L658) · [Before (L1298-L1299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L1298-L1299)

```diff
-       getAttachable() {
-         return this._entries.map((DD => DD.step))
+       sendBeacon(UU, pU) {
+         const aU = XU(pU);
+         return !(this.inFlightBytes + aU > 57344) && this.beaconSent(navigator.sendBeacon(UU, new Blob([pU], {
+           type: "text/plain"
+         })), aU)
```

#### 63. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1301-L1302` → after: `L660-L661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L660-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L660-L661) · [Before (L1301-L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L1301-L1302)

```diff
-       clear() {
-         this._entries = [], this._totalBytes = 0
+       sendUploadBeacon(UU, pU, aU) {
+         return !(this.inFlightBytes + aU > 40960) && this.beaconSent(navigator.sendBeacon(UU, pU), aU)
```

#### 64. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1304-L1305` → after: `L663-L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L663-L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L663-L665) · [Before (L1304-L1305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L1304-L1305)

```diff
-       size() {
-         return this._entries.length
+       countLabel(UU, pU) {
+         var aU;
+         void 0 !== UU && this.inFlightLabels.set(UU, (null !== (aU = this.inFlightLabels.get(UU)) && void 0 !== aU ? aU : 0) + pU)
```

#### 65. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1307-L1311` → after: `L667-L670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L667-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L667-L670) · [Before (L1307-L1311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L1307-L1311)

```diff
-       _trimToMaxBytes() {
-         for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
-           const DD = this._entries.shift();
-           DD && (this._totalBytes -= DD.bytes)
-         }
+       beaconSent(UU, pU) {
+         return UU && (this.inFlightBytes += pU, setTimeout((() => {
+           this.inFlightBytes -= pU
+         }), 1e4)), UU
```

#### 66. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1320-L1321` → after: `L673-L687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L673-L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L673-L687) · [Before (L1320-L1321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L1320-L1321)

```diff
-     const Sk = DD => {
-       if ("string" != typeof DD) return DD;
+   },
+   43776: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => HU
+     });
+     var EU = aU(43774),
+       cU = aU(1572);
+     const XU = 6e4;
+     async function dU(UU) {
+       if (!UU.ok) return 413 === UU.status ? "refused" : "retryLater";
+       const pU = await UU.json();
+       return "rejected" in pU ? (console.warn(`Session replay manifest refused: ${pU.reason}`), pU.retryable ? "retryLater" : "refused") : "uploaded"
+     }
+     async function HU(UU, pU) {
+       const aU = JSON.stringify(pU);
```

#### 67. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1323` → after: `L689-L697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L689-L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L689-L697) · [Before (L1323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L1323)

```diff
-         return JSON.parse(DD)
+         const pU = await EU.e.fetch(UU, {
+           method: "POST",
+           headers: {
+             "Content-Type": "text/plain"
+           },
+           body: aU,
+           signal: (0, cU.A)(XU)
+         }, (0, EU.h)(aU));
+         return await dU(pU)
```

#### 68. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1325` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L699) · [Before (L1325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L1325)

```diff
-         return DD
+         return console.warn("Session replay manifest upload failed.", HU), "retryLater"
```

#### 69. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1400-L1412` → after: `L714-L744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L714-L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L714-L744) · [Before (L1400-L1412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L1400-L1412)

```diff
-       if (null == DD) return {};
-       var aD, cD, mD = function(DD, ED) {
-         if (null == DD) return {};
-         var aD = {};
-         for (var cD in DD)
-           if ({}.hasOwnProperty.call(DD, cD)) {
-             if (ED.includes(cD)) continue;
-             aD[cD] = DD[cD]
-           } return aD
-       }(DD, ED);
-       if (Object.getOwnPropertySymbols) {
-         var kD = Object.getOwnPropertySymbols(DD);
-         for (cD = 0; kD.length > cD; cD++) ED.includes(aD = kD[cD]) || {}.propertyIsEnumerable.call(DD, aD) && (mD[aD] = DD[aD])
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cU;
+       const {
+         domSegments: HU,
+         ...sU
+       } = UU.manifest, hU = () => ({
+         ...UU,
+         manifest: {
+           ...sU,
+           videoSegments: [],
+           telemetrySegments: [],
+           games: []
+         },
+         creatorGrants: []
+       }), DU = (0, EU.h)(JSON.stringify(hU())), vU = [];
+       let AU = {
+           request: hU(),
+ ... (15 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1414-L1445` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L746) · [Before (L1414-L1445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L1414-L1445)

```diff
-       return mD
-     }
-     const tk = "[redacted]",
-       Kk = /^[A-Za-z0-9+/\n\r]+=*$/,
-       Hk = /^[A-Za-z0-9_-]+={0,2}$/,
-       Qk = /[-_]/,
-       rk = /^data:[^,\s]*;base64,/i,
-       qk = /^[A-Za-z0-9+/_-]+={0,2}$/,
-       Bk = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
-       Jk = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
-       Rk = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
-       Xk = /[\s<>"]/,
-       Lk = new RegExp(Rk.source, "i"),
-       xk = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
-       ik = new RegExp(`^${xk.source}`, "i"),
-       zk = new RegExp(xk.source, "gi"),
- ... (16 more removed lines; see GitHub link above)
+       return vU.push(AU), vU
```

#### 71. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1549-L1585` → after: `L751-L766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L751-L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L751-L766) · [Before (L1549-L1585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L1549-L1585)

```diff
-       const CD = null === yD ? uD.value : `${uD.value}?${yD.value}`;
-       CD !== kD.hash.slice(1) && (kD.hash = CD, sD = !0);
-       const FD = vD ? null != yD ? yD : uD : ID;
-       return (sD ? IT(kD.toString()) : cD) + (FD.lastFieldSensitive ? "" : mD)
-     }
- 
-     function sT(DD, ED) {
-       return DD.replace(Rk, (aD => function(DD, ED) {
-         const aD = function(DD) {
-           if (!DD.includes("://")) return [];
-           const ED = [...DD.matchAll(zk)].map((DD => DD.index)),
-             aD = [],
-             cD = {
-               query: !1,
-               fragment: !1,
-               fragmentQuery: !1
- ... (21 more removed lines; see GitHub link above)
+       return [...UU.creatorGrants.map((UU => ({
+         list: "creatorGrants",
+         value: UU
+       }))), ...UU.manifest.games.map((UU => ({
+         list: "games",
+         value: UU
+       }))), ...UU.manifest.videoSegments.map((UU => ({
+         list: "videoSegments",
+         value: UU
+       }))), ...UU.manifest.telemetrySegments.map((UU => ({
+         list: "telemetrySegments",
+         value: UU
+       }))), ...(null !== (pU = UU.manifest.domSegments) && void 0 !== pU ? pU : []).map((UU => ({
+         list: "domSegments",
+         value: UU
+       })))]
```

#### 72. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1589` → after: `L770-L776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L770-L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L770-L776) · [Before (L1589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L1589)

```diff
-       return DD.replace(Bk, tk)
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cU;
+       return HU(UU, sU(UU), pU).map((UU => {
+         let {
+           request: pU
+         } = UU;
+         return pU
+       }))
```

#### 73. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1591-L1598` → after: `L778-L786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L778-L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L778-L786) · [Before (L1591-L1598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L1591-L1598)

```diff
- 
-     function uT(DD) {
-       let ED = 0,
-         aD = !1;
-       for (let cD = DD.length - 1; cD >= 0; cD--) {
-         let mD = DD.charCodeAt(cD) - 48;
-         if (0 > mD || mD > 9) return !1;
-         aD && (mD *= 2, mD > 9 && (mD -= 9)), ED += mD, aD = !aD
+   },
+   43787: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => EU
+     });
+     class EU extends Error {
+       constructor(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         super(UU), this.status = pU, this.storageCode = aU
```

#### 74. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1715-L1833` → after: `L819-L820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L819-L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L819-L820) · [Before (L1715-L1833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L1715-L1833)

```diff
-         stringValue: cm(String(DD))
-       }
-     }
- 
-     function jT(DD, ED, aD, cD) {
-       const mD = [],
-         kD = Math.min(DD.length, 1e3);
-       let TD = 0;
-       for (; kD > TD && aD.remainingNodes > 0; TD++) try {
-         const kD = TD in DD ? DD[TD] : void 0;
-         if (ta(kD)) continue;
-         mD.push(FT(kD, ED, aD, cD))
-       } catch (DD) {
-         mD.push({
-           stringValue: am
-         })
- ... (103 more removed lines; see GitHub link above)
+         count: Math.ceil(UU.segmentDurationMs / UU.partDurationMs) + 1,
+         maxBytes: Math.ceil(1.5 * UU.bitrate / 8 * (UU.partDurationMs / 1e3)) + 32768
```

#### 75. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1836-L12783` → after: `L823-L824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L823-L824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/338.js#L823-L824) · [Before (L1836-L12783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/338.js#L1836-L12783)

```diff
- 
-     function NT(DD, ED, aD, cD) {
-       const mD = DD.level || "info",
-         {
-           text: kD,
-           number: TD
-         } = MT[mD] || AT,
-         vD = function() {
-           let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-           return String(DD) + "000000"
-         }(Ka(cD) ? cD : void 0),
-         nD = {};
-       ED.distinctId && (nD.posthogDistinctId = ED.distinctId), ED.sessionId && (nD.sessionId = ED.sessionId), ED.windowId && (nD["window.id"] = ED.windowId), ta(ED.sessionStartTimestamp) || (nD.sessionStartTimestamp = String(ED.sessionStartTimestamp)), ta(ED.lastActivityTimestamp … [truncated]
-       const sD = bm({}, nD),
-         ID = DD.attributes;
-       if (ID) {
- ... (10932 more removed lines; see GitHub link above)
+     const HU = 24576,
+       sU = (Math.ceil(HU / 3), 432e5)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/339.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/339.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2)

#### 1. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/339.js#L4-L7) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/339.js#L4-L6)

```diff
-   43748: (DD, ED, aD) => {
-     aD.r(ED), aD.d(ED, {
-       playDocsSound: () => nD
+   44990: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => EU,
+       d: () => cU
```

#### 2. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L8-L26` → after: `L9-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L9-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/339.js#L9-L87) · [Before (L8-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/339.js#L8-L26)

```diff
-     var cD = aD(8652),
-       mD = aD(14255),
-       kD = aD(1530),
-       TD = aD(14245);
-     const vD = new Map;
- 
-     function nD(DD, ED, aD, nD, sD) {
-       let ID, uD = 0;
-       if (ED) ID = new cD.Howl({
-         src: [`${kD.clientSideServerUrls.staticUrl}/sounds/music/${DD}.mp3`],
-         html5: !0,
-         volume: aD
-       });
-       else {
-         const ED = (0, mD.s)(DD);
-         uD = ED.ms / 1e3, ID = vD.get(DD), ID || (ID = new cD.Howl({
- ... (3 more removed lines; see GitHub link above)
+     const EU = "The world isn't loaded, so no blocks can be seen.",
+       cU = "The world isn't loaded, so nothing in it can be seen."
+   },
+   45120: (UU, pU, aU) => {
+     aU.d(pU, {
+       B: () => oU,
+       C: () => NU,
+       D: () => SU,
+       G: () => GU,
+       H: () => sp,
+       J: () => YU,
+       L: () => jU,
+       O: () => iU,
+       P: () => uU,
+       Q: () => OU,
+       U: () => Ep,
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L28-L36` → after: `L89-L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L89-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/339.js#L89-L362) · [Before (L28-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/339.js#L28-L36)

```diff
-       const yD = ED ? ID.play() : (0, TD.c)(ID, aD);
-       nD > 0 && ID.seek(nD, yD);
-       const SD = () => {
-         const DD = ID.duration();
-         return ED || DD > 0 ? DD : uD
-       };
-       let CD = !1;
-       const FD = DD => {
-           CD || (CD = !0, ID.off("play", jD, yD), ID.off("end", VD, yD), ID.off("loaderror", bD), ID.off("playerror", eD, yD), ED && ID.unload(), sD.onEnd(DD))
+     }
+ 
+     function NU(UU) {
+       return ZU.add(UU), () => {
+         ZU.delete(UU)
+       }
+     }
+ 
+     function LU() {
+       (0, sU.i)(HU.s.Menu, (0, dU.C)() ? 0 : HU.s.Menu)
+     }
+ 
+     function GU() {
+       WU = !1, qU = 0, LU(), ap()
+     }
+ 
+ ... (258 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L38-L39` → after: `L364-L424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L364-L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/339.js#L364-L424) · [Before (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/339.js#L38-L39)

```diff
-         jD = () => {
-           sD.onPlay(SD())
+         events: {
+           hotbarSlotRequested: {
+             watch: () => () => {}
+           },
+           hotbarScrolled: {
+             watch: () => () => {}
+           },
+           hotbarDropRequested: {
+             watch: () => () => {}
+           },
+           inventoryDropRequested: {
+             watch: () => () => {}
+           },
+           numberKeyPressed: {
+             watch: () => () => {}
+           },
+ ... (45 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L41-L42` → after: `L426-L500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L426-L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/339.js#L426-L500) · [Before (L41-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/339.js#L41-L42)

```diff
-         VD = () => {
-           FD(!1)
+         commands: {
+           selectHotbarSlot: dU,
+           removeInventoryItem: () => !1,
+           swapInventorySlots: () => !1,
+           moveInventoryItem: () => !1,
+           quickMoveInventoryItem: () => null,
+           closeChest: dU,
+           setInventoryOpen: dU,
+           changeIronChestPasskey: dU,
+           dragReplayCamera: dU,
+           applyTemporaryThirdPerson: dU,
+           holdEmoteWheel: dU,
+           recordFlyingMiddleText: dU,
+           focusCrafting: dU,
+           craftRecipe: () => ({
+             Es: 0,
+ ... (59 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L44-L45` → after: `L502-L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L502-L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/339.js#L502-L508) · [Before (L44-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/339.js#L44-L45)

```diff
-         eD = (ED, aD) => {
-           console.error(`Could not play docs sound ${DD}`, aD), FD(!0)
+         queries: {
+           enchantingOffer: () => ({
+             perks: [],
+             options: []
+           }),
+           worldCodeAiChunk: () => EU.c,
+           worldCodeAiGameState: () => EU.d
```

#### 7. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L47-L71` → after: `L510-L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L510-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/339.js#L510-L525) · [Before (L47-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/339.js#L47-L71)

```diff
-         bD = (aD, cD) => {
-           ED || vD.get(DD) !== ID || (vD.delete(DD), ID.unload()), eD(aD, cD)
-         };
-       return ID.on("play", jD, yD), ID.once("end", VD, yD), ID.once("loaderror", bD), ID.once("playerror", eD, yD), {
-         pause: () => {
-           ID.pause(yD)
-         },
-         resume: () => {
-           ID.play(yD)
-         },
-         seek: DD => {
-           const ED = SD(),
-             aD = Math.max(DD, 0);
-           ID.seek(ED > 0 ? Math.min(aD, ED) : aD, yD)
-         },
-         xW: () => {
- ... (9 more removed lines; see GitHub link above)
+         lookups: {
+           localPos: () => HU,
+           targetedBlockPos: () => null,
+           blockAtViewPoint: () => null,
+           momentumFrac: () => 0,
+           screenPos: () => ({
+             x: 0,
+             y: 0
+           }),
+           cameraZoom: () => 0,
+           freeCameraPos: () => null,
+           blocksStandingOn: () => [],
+           dropAhead: () => !1,
+           replayCamera: () => null,
+           leaveGameReloadsPage: () => !1,
+           codeBlockClickable: () => !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/340.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/340.js` (547 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f)

#### 1. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4)

```diff
-   44391: (DD, ED, aD) => {
+   43838: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6-L8` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6-L7) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6-L8)

```diff
-       e: () => vD,
-       g: () => sD,
-       h: () => nD
+       d: () => Wh,
+       f: () => UM
```

#### 3. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10-L55` → after: `L9-L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9-L159) · [Before (L10-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10-L55)

```diff
-     var cD = aD(44196),
-       mD = aD(44106),
-       kD = aD(44333),
-       TD = aD(44234);
-     class vD {
-       get DaD() {
-         return this._isDisposed
-       }
-       constructor(DD, ED, aD) {
-         let mD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           kD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           vD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           nD = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           sD = arguments.length > 7 ? arguments[7] : void 0,
-           ID = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, TD.c)(), DD && DD.ZED ? this._engine = DD.ZED().bV() : this._engine = DD, this._updatable = aD, this._instanced = vD, this._divisor = sD || 1, this._label = ID, ED instanceof cD.b ? (this._data = null, this._buffer = E … [truncated]
- ... (30 more removed lines; see GitHub link above)
+     const EU = "0.9.4",
+       cU = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: EU
+       };
+     var XU = cU;
+     const dU = "$early_access_features",
+       HU = "$active_feature_flags",
+       sU = "$feature_flag_details",
+       hU = "$feature_flag_errors",
+       DU = "$feature_flag_evaluated_at",
+       vU = "$feature_flag_request_id",
+       AU = "$minimal_flag_called_events",
+       nU = "$enabled_feature_flags",
+ ... (135 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L57-L70` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L161) · [Before (L57-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L57-L70)

```diff
-       }
-       update(DD) {
-         this.create(DD)
-       }
-       updateDirectly(DD, ED, aD) {
-         let cD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, DD, cD ? ED : ED * Float32Array.BYTES_PER_ELEMENT, aD ? aD * this.byteStride : void 0), this._data = 0 === ED && void 0 === aD ? DD : null)
-       }
-       _increaseReferences() {
-         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
-       }
-       dispose() {
-         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
-       }
+       }))) && void 0 !== pU ? pU : "null"
```

#### 5. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L72-L118` → after: `L163-L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L163-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L163-L175) · [Before (L72-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L72-L118)

```diff
-     class nD {
-       get DaD() {
-         return this._isDisposed
-       }
-       get instanceDivisor() {
-         return this._instanceDivisor
-       }
-       set instanceDivisor(DD) {
-         const ED = 0 != DD;
-         this._instanceDivisor = DD, ED !== this._instanced && (this._instanced = ED, this._computeHashCode())
-       }
-       get _maxVerticesCount() {
-         const DD = this.getData();
-         return DD ? Array.isArray(DD) ? DD.length / (this.byteStride / 4) - this.byteOffset / 4 : (DD.byteLength - this.byteOffset) / this.byteStride : 0
-       }
-       constructor(DD, ED, aD, cD, mD, TD, uD, yD, SD, CD) {
- ... (31 more removed lines; see GitHub link above)
+     const ba = Object.prototype,
+       Ca = ba.hasOwnProperty,
+       ra = ba.toString,
+       Ta = Array.isArray || function(UU) {
+         return "[object Array]" === ra.call(UU)
+       },
+       fa = UU => "function" == typeof UU,
+       Wa = UU => UU === Object(UU) && !Ta(UU),
+       qa = UU => {
+         if (Wa(UU)) {
+           for (const pU in UU)
+             if (Ca.call(UU, pU)) return !1;
+           return !0
```

#### 6. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L121-L138` → after: `L209-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L209-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L209-L219) · [Before (L121-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L121-L138)

```diff
-       _computeHashCode() {
-         this.hashCode = (nD._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
-       }
-       _rebuild() {
-         this._buffer?._rebuild()
-       }
-       getKind() {
-         return this._kind
-       }
-       isUpdatable() {
-         return this._buffer.isUpdatable()
-       }
-       getData() {
-         return this._buffer.getData()
-       }
-       getFloatData(DD, ED) {
- ... (2 more removed lines; see GitHub link above)
+     }
+ 
+     function Ga(UU) {
+       return "u" > typeof Event && Sa(UU, Event)
+     }
+ 
+     function Sa(UU, pU) {
+       try {
+         return UU instanceof pU
+       } catch (UU) {
+         return !1
```

#### 7. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L140-L141` → after: `L221-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L221-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L221-L231) · [Before (L140-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L140-L141)

```diff
-       getBuffer() {
-         return this._buffer.getBuffer()
+     }
+     const ia = [!0, "true", 1, "1", "yes"],
+       ja = UU => na(ia, UU),
+       ea = [!1, "false", 0, "0", "no"];
+ 
+     function Qa(UU, pU, aU, EU, cU, XU, dU) {
+       try {
+         var HU = UU[XU](dU),
+           sU = HU.value
+       } catch (UU) {
+         return void aU(UU)
```

#### 8. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L143-L144` → after: `L233-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L233-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L233-L251) · [Before (L143-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L143-L144)

```diff
-       getWrapperBuffer() {
-         return this._buffer
+       HU.done ? pU(sU) : Promise.resolve(sU).then(EU, cU)
+     }
+ 
+     function ta(UU) {
+       return function() {
+         var pU = this,
+           aU = arguments;
+         return new Promise((function(EU, cU) {
+           var XU = UU.apply(pU, aU);
+ 
+           function dU(UU) {
+             Qa(XU, EU, cU, dU, HU, "next", UU)
+           }
+ 
+           function HU(UU) {
+             Qa(XU, EU, cU, dU, HU, "throw", UU)
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L146-L147` → after: `L253-L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L253-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L253-L279) · [Before (L146-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L146-L147)

```diff
-       getStrideSize() {
-         return this.byteStride / (0, kD.j)(this.type)
+     }
+     const Ja = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
+       ya = new Map,
+       ka = function(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         if (!UU) return !1;
+         const aU = function(UU, pU) {
+             let aU = "";
+             for (let EU = 0; pU.length > EU; EU++) {
+               const UU = pU[EU];
+               aU += UU.length + ":" + UU
+             }
+             return UU.length + ":" + UU + "|" + pU.length + ":" + aU
+           }(UU, pU),
+           EU = ya.get(aU);
+         if (void 0 !== EU) return EU;
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L149-L150` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L281-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L281-L283) · [Before (L149-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L149-L150)

```diff
-       saD() {
-         return this.byteOffset / (0, kD.j)(this.type)
+       _applyRefill(UU, pU) {
+         const aU = Math.floor((pU - UU.lastAccess) / this._refillInterval);
+         aU > 0 && (UU.tokens = Math.min(UU.tokens + aU * this._refillRate, this._bucketSize), UU.lastAccess = UU.lastAccess + aU * this._refillInterval)
```

#### 11. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L152-L153` → after: `L285-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L285-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L285-L293) · [Before (L152-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L152-L153)

```diff
-       getSize() {
-         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, kD.j)(this.type) : this._size
+       consumeRateLimit(UU) {
+         var pU;
+         const aU = Date.now(),
+           EU = String(UU);
+         let cU = this._buckets[EU];
+         return cU ? this._applyRefill(cU, aU) : (cU = {
+           tokens: this._bucketSize,
+           lastAccess: aU
+         }, this._buckets[EU] = cU), 0 === cU.tokens || (cU.tokens--, 0 === cU.tokens && (null === (pU = this._onBucketRateLimited) || void 0 === pU || pU.call(this, UU)), 0 === cU.tokens)
```

#### 12. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L155-L156` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L295-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L295-L296) · [Before (L155-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L155-L156)

```diff
-       getIsInstanced() {
-         return this._instanced
+       stop() {
+         this._buckets = {}
```

#### 13. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L158-L159` → after: `L298-L484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L298-L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L298-L484) · [Before (L158-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L158-L159)

```diff
-       getInstanceDivisor() {
-         return this._instanceDivisor
+     };
+     const ma = "Mobile",
+       wa = "Android",
+       Oa = "Tablet",
+       UE = "Android Tablet",
+       pE = "iPad",
+       aE = "Apple Watch",
+       EE = "Safari",
+       cE = "BlackBerry",
+       XE = "Samsung Internet",
+       dE = "Chrome",
+       HE = "Chrome iOS",
+       sE = "Internet Explorer",
+       hE = "Internet Explorer Mobile",
+       DE = "Opera",
+       vE = "Microsoft Edge",
+ ... (171 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L161-L162` → after: `L486-L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L486-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L486-L495) · [Before (L161-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L161-L162)

```diff
-       create(DD) {
-         this._buffer.create(DD), this._alignBuffer()
+       return pU
+     }
+ 
+     function Xc(UU, pU) {
+       if (!pU) return UU;
+       let aU = [];
+       try {
+         aU = Object.keys(pU)
+       } catch (UU) {
+         aU = []
```

#### 15. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L164-L165` → after: `L497-L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L497-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L497-L509) · [Before (L164-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L164-L165)

```diff
-       update(DD) {
-         this._buffer.update(DD), this._alignBuffer()
+       for (const EU of aU) {
+         let aU;
+         try {
+           aU = pU[EU]
+         } catch (UU) {
+           aU = Ec
+         }
+         Object.defineProperty(UU, EU, {
+           value: aU,
+           enumerable: !0,
+           writable: !0,
+           configurable: !0
+         })
```

#### 16. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L167-L169` → after: `L511-L533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L511-L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L511-L533) · [Before (L167-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L167-L169)

```diff
-       updateDirectly(DD, ED) {
-         let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this._buffer.updateDirectly(DD, ED, void 0, aD), this._alignBuffer()
+       return UU
+     }
+     Date, Date;
+     const dc = 3e5;
+     var Hc = class {
+       record(UU) {
+         if ("too-large" === UU.kind) return;
+         if ("retry-later" !== UU.kind) return void this.reset();
+         if (!UU.retryAfterMs) return;
+         const pU = this.isOpen(),
+           aU = Date.now(),
+           EU = Math.min(UU.retryAfterMs, dc);
+         if (!pU) return this._installedAt = aU, void(this._until = aU + EU);
+         this._until = Math.max(this._until, Math.min(aU + EU, this._installedAt + dc))
+       }
+       remainingMs() {
+ ... (7 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L171-L172` → after: `L535-L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L535-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L535-L536) · [Before (L171-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L171-L172)

```diff
-       dispose() {
-         this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
+       reset() {
+         this._until = 0, this._installedAt = 0
```

#### 18. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L174-L177` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L538-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L538-L539) · [Before (L174-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L174-L177)

```diff
-       forEach(DD, ED) {
-         (0, kD.d)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, DD, this.normalized, ((DD, aD) => {
-           for (let cD = 0; cD < this._size; cD++) ED(DD[cD], aD + cD)
-         }))
+       constructor() {
+         this._until = 0, this._installedAt = 0
```

#### 19. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L179` → after: `L541-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L541-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L541-L546) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L179)

```diff
-       _alignBuffer() {}
+     };
+     const sc = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
+ 
+     function hc(UU, pU) {
+       return "string" == typeof(aU = UU) && sc.test(aU) ? UU : pU();
+       var aU
```

#### 20. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L182-L204` → after: `L549-L559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L549-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L549-L559) · [Before (L182-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L182-L204)

```diff
-     function sD(DD) {
-       switch (DD) {
-         case nD.UVKind:
-         case nD.UV2Kind:
-         case nD.UV3Kind:
-         case nD.UV4Kind:
-         case nD.UV5Kind:
-         case nD.UV6Kind:
-           return 2;
-         case nD.NormalKind:
-         case nD.PositionKind:
-           return 3;
-         case nD.ColorKind:
-         case nD.ColorInstanceKind:
-         case nD.MatricesIndicesKind:
-         case nD.MatricesIndicesExtraKind:
- ... (7 more removed lines; see GitHub link above)
+     function Dc(UU, pU) {
+       const aU = new Error(pU);
+       try {
+         Object.defineProperty(aU, "name", {
+           value: UU,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+         })
+       } catch (UU) {}
+       return aU
```

#### 21. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L208` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L563) · [Before (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L208)

```diff
-       return DD instanceof Int8Array ? nD.BYTE : DD instanceof Uint8Array ? nD.UNSIGNED_BYTE : DD instanceof Int16Array ? nD.SHORT : DD instanceof Uint16Array ? nD.UNSIGNED_SHORT : DD instanceof Int32Array ? nD.INT : DD instanceof Uint32Array ? nD.UNSIGNED_INT : nD.FLOAT
+       return UU ? UU.split("#")[0] : UU
```

#### 22. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L224-L251` → after: `L566-L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L566-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L566-L570) · [Before (L224-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L224-L251)

```diff
-     function kD(DD, ED, aD, cD) {
-       switch (ED) {
-         case 5120: {
-           let ED = DD.getInt8(aD);
-           return cD && (ED = Math.max(ED / 127, -1)), ED
-         }
-         case 5121: {
-           let ED = DD.getUint8(aD);
-           return cD && (ED /= 255), ED
-         }
-         case 5122: {
-           let ED = DD.getInt16(aD, !0);
-           return cD && (ED = Math.max(ED / 32767, -1)), ED
-         }
-         case 5123: {
-           let ED = DD.getUint16(aD, !0);
- ... (12 more removed lines; see GitHub link above)
+     function Ac(UU) {
+       try {
+         return UU()
+       } catch (UU) {
+         return
```

#### 23. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L255-L283` → after: `L574-L576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L574-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L574-L576) · [Before (L255-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L255-L283)

```diff
-     function TD(DD, ED, aD, cD, kD) {
-       switch (ED) {
-         case 5120:
-           cD && (kD = Math.round(127 * kD)), DD.setInt8(aD, kD);
-           break;
-         case 5121:
-           cD && (kD = Math.round(255 * kD)), DD.setUint8(aD, kD);
-           break;
-         case 5122:
-           cD && (kD = Math.round(32767 * kD)), DD.setInt16(aD, kD, !0);
-           break;
-         case 5123:
-           cD && (kD = Math.round(65535 * kD)), DD.setUint16(aD, kD, !0);
-           break;
-         case 5131:
-           DD.setUint16(aD, (0, mD.h)(kD), !0);
- ... (13 more removed lines; see GitHub link above)
+     function nc(UU, pU) {
+       const aU = setTimeout(UU, pU);
+       return null != aU && aU.unref && (null == aU || aU.unref()), aU
```

#### 24. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L286-L301` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L579-L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L579-L580) · [Before (L286-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L286-L301)

```diff
-     function vD(DD) {
-       switch (DD) {
-         case 5120:
-         case 5121:
-           return 1;
-         case 5122:
-         case 5123:
-         case 5131:
-           return 2;
-         case 5124:
-         case 5125:
-         case 5126:
-           return 4;
-         default:
-           throw new Error(`Invalid type '${DD}'`)
-       }
+     function Mc(UU, pU, aU) {
+       return Kc.apply(this, arguments)
```

#### 25. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L304-L323` → after: `L583-L597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L583-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L583-L597) · [Before (L304-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L304-L323)

```diff
-     function nD(DD, ED, aD, cD, mD, nD, sD, ID) {
-       const uD = new Array(cD),
-         yD = new Array(cD);
-       if (DD instanceof Array) {
-         let mD = ED / 4;
-         const kD = aD / 4;
-         for (let ED = 0; ED < nD; ED += cD) {
-           for (let ED = 0; ED < cD; ED++) uD[ED] = yD[ED] = DD[mD + ED];
-           ID(yD, ED);
-           for (let ED = 0; ED < cD; ED++) uD[ED] !== yD[ED] && (DD[mD + ED] = yD[ED]);
-           mD += kD
-         }
-       } else {
-         const SD = ArrayBuffer.isView(DD) ? new DataView(DD.buffer, DD.byteOffset, DD.byteLength) : new DataView(DD),
-           CD = vD(mD);
-         for (let DD = 0; DD < nD; DD += cD) {
- ... (4 more removed lines; see GitHub link above)
+     function Kc() {
+       return (Kc = ta((function*(UU, pU, aU) {
+         let EU;
+         try {
+           return yield Promise.race([UU, new Promise(((UU, cU) => {
+             EU = nc((() => {
+               try {
+                 null == aU || aU(), UU()
+               } catch (UU) {
+                 cU(UU)
+               }
+             }), pU)
+           }))])
+         } finally {
+           clearTimeout(EU)
```

#### 26. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L325` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L599) · [Before (L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L325)

```diff
-       }
+       }))).apply(this, arguments)
```

#### 27. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L328-L348` → after: `L602-L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L602-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L602-L607) · [Before (L328-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L328-L348)

```diff
-     function sD(DD, ED, aD, mD, kD, TD, sD, ID) {
-       const uD = ED * vD(aD),
-         yD = sD * ED;
-       if (5126 !== aD || kD !== uD) {
-         const cD = new Float32Array(yD);
-         return nD(DD, mD, kD, ED, aD, yD, TD, ((DD, aD) => {
-           for (let mD = 0; mD < ED; mD++) cD[aD + mD] = DD[mD]
-         })), cD
-       }
-       if (!(DD instanceof Array || DD instanceof Float32Array) || 0 !== mD || DD.length !== yD) {
-         if (DD instanceof Array) {
-           const ED = mD / 4;
-           return DD.slice(ED, ED + yD)
-         }
-         if (ArrayBuffer.isView(DD)) {
-           const ED = DD.byteOffset + mD;
- ... (5 more removed lines; see GitHub link above)
+     function Vc(UU) {
+       return Vc = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, Vc(UU)
```

#### 28. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L351-L402` → after: `L610-L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L610-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L610-L628) · [Before (L351-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L351-L402)

```diff
-     function ID(DD, ED, aD, mD, kD, TD, sD) {
-       const ID = vD(aD),
-         uD = function(DD) {
-           switch (DD) {
-             case 5120:
-               return Int8Array;
-             case 5121:
-               return Uint8Array;
-             case 5122:
-               return Int16Array;
-             case 5123:
-             case 5131:
-               return Uint16Array;
-             case 5124:
-               return Int32Array;
-             case 5125:
- ... (36 more removed lines; see GitHub link above)
+     function bc(UU, pU, aU) {
+       return (pU = function(UU) {
+         var pU = function(UU) {
+           if ("object" != Vc(UU) || !UU) return UU;
+           var pU = UU[Symbol.toPrimitive];
+           if (void 0 !== pU) {
+             var aU = pU.call(UU, "string");
+             if ("object" != Vc(aU)) return aU;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return String(UU)
+         }(UU);
+         return "symbol" == Vc(pU) ? pU : pU + ""
+       }(pU)) in UU ? Object.defineProperty(UU, pU, {
+         value: aU,
+         enumerable: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L405-L423` → after: `L631-L639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L631-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L631-L639) · [Before (L405-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L405-L423)

```diff
-     function uD(DD, ED, aD, mD, kD, TD, sD, ID) {
-       const uD = ED * vD(aD),
-         yD = sD * ED;
-       if (ID.length !== yD) throw new Error("Output length is not valid");
-       if (5126 === aD && kD === uD)
-         if (DD instanceof Array) {
-           const ED = mD / 4;
-           ID.set(DD, ED)
-         } else if (ArrayBuffer.isView(DD)) {
-         const ED = DD.byteOffset + mD;
-         if (0 !== (3 & ED)) return cD.b.Warn("Float array must be aligned to 4-bytes border"), void ID.set(new Float32Array(DD.buffer.slice(ED, ED + yD * Float32Array.BYTES_PER_ELEMENT)));
-         const aD = new Float32Array(DD.buffer, ED, yD);
-         ID.set(aD)
-       } else {
-         const ED = new Float32Array(DD, mD, yD);
-         ID.set(ED)
- ... (3 more removed lines; see GitHub link above)
+     function Cc(UU, pU) {
+       var aU = Object.keys(UU);
+       if (Object.getOwnPropertySymbols) {
+         var EU = Object.getOwnPropertySymbols(UU);
+         pU && (EU = EU.filter((function(pU) {
+           return Object.getOwnPropertyDescriptor(UU, pU).enumerable
+         }))), aU.push.apply(aU, EU)
+       }
+       return aU
```

#### 30. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L427-L442` → after: `L643-L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L643-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L643-L649) · [Before (L427-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L427-L442)

```diff
-       const ED = DD.buffer;
-       if (ED instanceof ArrayBuffer) return DD;
-       const aD = new ArrayBuffer(DD.byteLength);
-       return new Uint8Array(aD).set(new Uint8Array(ED, DD.byteOffset, DD.byteLength)), aD
-     }
-   },
-   44196: (DD, ED, aD) => {
-     aD.d(ED, {
-       b: () => cD
-     });
-     class cD {
-       get underlyingResource() {
-         return null
-       }
-       constructor() {
-         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = cD._Counter++
+       for (var pU = 1; arguments.length > pU; pU++) {
+         var aU = null != arguments[pU] ? arguments[pU] : {};
+         pU % 2 ? Cc(Object(aU), !0).forEach((function(pU) {
+           bc(UU, pU, aU[pU])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : Cc(Object(aU)).forEach((function(pU) {
+           Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
+         }))
```

#### 31. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L445-L463` → after: `L653-L655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L653-L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L653-L655) · [Before (L445-L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L445-L463)

```diff
-     cD._Counter = 0
-   },
-   44465: (DD, ED, aD) => {
-     aD.d(ED, {
-       e: () => FD
-     });
-     var cD = aD(44281),
-       mD = aD(44284),
-       kD = aD(44370),
-       TD = aD(44077),
-       vD = aD(44245),
-       nD = aD(44471),
-       sD = aD(44106),
-       ID = aD(44141),
-       uD = aD(44480),
-       yD = aD(44446),
- ... (3 more removed lines; see GitHub link above)
+     let Tc, fc, Wc, qc;
+ 
+     function lc(UU) {
```

#### 32. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L465-L510` → after: `L657-L680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L657-L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L657-L680) · [Before (L465-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L465-L510)

```diff
-       let ED, aD, FD, jD, VD, eD, bD, WD, wD, MD, AD, PD, ND, GD, tD, KD, HD, QD, rD = nD.d,
-         qD = [],
-         BD = [],
-         JD = [],
-         RD = [],
-         XD = [],
-         oD = [],
-         LD = [],
-         xD = [],
-         iD = [],
-         zD = [],
-         fD = [],
-         lD = [],
-         hD = [],
-         YD = [],
-         UD = [],
- ... (30 more removed lines; see GitHub link above)
+       const aU = globalThis._posthogChunkIds,
+         EU = globalThis._debugIds;
+       if (!aU && !EU) return;
+       const cU = aU ? Object.keys(aU) : [],
+         XU = EU ? Object.keys(EU) : [];
+       if (qc && Rc(aU, cU, fc) && Rc(EU, XU, Wc)) return qc;
+       fc = aU ? rc({}, aU) : void 0, Wc = EU ? rc({}, EU) : void 0, qc = {}, null !== (pU = Tc) && void 0 !== pU || (Tc = {});
+       const dU = (pU, aU) => {
+         for (const cU of pU) {
+           const pU = aU[cU];
+           if (!pU) continue;
+           const XU = null == Tc ? void 0 : Tc[cU];
+           if (XU) {
+             qc[XU] = pU;
+             continue
+           }
+ ... (8 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L546-L547` → after: `L683-L706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L683-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L683-L706) · [Before (L546-L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L546-L547)

```diff
-         get inertia() {
-           return this._baseInertia
+       };
+       return EU && dU(XU, EU), aU && dU(cU, aU), qc
+     }
+ 
+     function Rc(UU, pU, aU) {
+       return UU && aU ? pU.length === Object.keys(aU).length && pU.every((pU => UU[pU] === aU[pU])) : UU === aU
+     }
+     var Fc = class {
+       constructor(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+         this.coercers = UU, this.stackParser = pU, this.modifiers = aU
+       }
+       buildFromUnknown(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const aU = pU && pU.mechanism || {
+             handled: !0,
+ ... (8 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L549-L550` → after: `L708-L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L708-L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L708-L722) · [Before (L549-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L549-L550)

```diff
-         set inertia(DD) {
-           this._baseInertia = DD
+       }
+       modifyFrames(UU) {
+         var pU = this;
+         return ta((function*() {
+           for (const aU of UU) aU.stacktrace && aU.stacktrace.frames && Ta(aU.stacktrace.frames) && (aU.stacktrace.frames = yield pU.applyModifiers(aU.stacktrace.frames));
+           return UU
+         }))()
+       }
+       coerceFallback(UU) {
+         var pU;
+         return {
+           type: "Error",
+           value: "Unknown error",
+           stack: null === (pU = UU.syntheticException) || void 0 === pU ? void 0 : pU.stack,
+           synthetic: !0
```

#### 35. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L552-L584` → after: `L724-L749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L724-L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L724-L749) · [Before (L552-L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L552-L584)

```diff
-         set mode(DD) {
-           this._mode = DD;
-           for (const ED of this._rigCameras) ED.mode = DD
-         }
-         get mode() {
-           return this._mode
-         }
-         get hasMoved() {
-           return this._hasMoved
-         }
-         constructor(ED, aD, mD) {
-           let nD = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-           (0, SD.d)(), super(ED, mD, !1), this.inputs = (0, cD.j)(this, qD), this._position = (0, cD.j)(this, BD, vD.p.Zero()), this._upVector = ((0, cD.j)(this, JD), (0, cD.j)(this, RD, vD.p.Up())), this.oblique = ((0, cD.j)(this, XD), null), this._orthoLeft = null, this._orthoR … [truncated]
-         }
-         storeState() {
-           return this._stateStored = !0, this._storedFov = this.fov, this
- ... (17 more removed lines; see GitHub link above)
+       }
+       parseStacktrace(UU, pU) {
+         var aU;
+         let EU, cU;
+         if (null != UU.cause && (EU = this.parseStacktrace(UU.cause, pU)), "" != UU.stack && null != UU.stack) try {
+           cU = this.applyChunkIds(this.stackParser(UU.stack, UU.synthetic ? pU.skipFirstLines : 0), pU.chunkIdMap)
+         } catch (UU) {}
+         return rc(rc({}, UU), {}, {
+           cause: EU,
+           stack: cU,
+           errors: null === (aU = UU.errors) || void 0 === aU ? void 0 : aU.map((UU => this.parseStacktrace(UU, pU)))
+         })
+       }
+       applyChunkIds(UU, pU) {
+         return UU.map((UU => (UU.filename && pU && (UU.chunk_id = pU[UU.filename]), UU)))
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L587-L592` → after: `L793-L918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L793-L918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L793-L918) · [Before (L587-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L587-L592)

```diff
-         applyVerticalCorrection() {
-           const DD = this.absoluteRotation.toEulerAngles();
-           this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -DD.x : DD.x
-         }
-         get globalPosition() {
-           return this._globalPosition
+       }
+       getAggregateErrors(UU) {
+         try {
+           if (La(UU)) {
+             let aU = Object.getPrototypeOf(UU);
+             for (let EU = 0; aU && 100 > EU; EU++) {
+               var pU;
+               const EU = null === (pU = Object.getOwnPropertyDescriptor(aU, "constructor")) || void 0 === pU ? void 0 : pU.value;
+               if ("function" == typeof EU && "AggregateError" === EU.name) {
+                 const pU = UU.errors;
+                 return Ta(pU) ? pU : void 0
+               }
+               aU = Object.getPrototypeOf(aU)
+             }
+           }
+         } catch (UU) {}
+ ... (110 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L594-L595` → after: `L920-L927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L920-L927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L920-L927) · [Before (L594-L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L594-L595)

```diff
-         getActiveMeshes() {
-           return this._activeMeshes
+         const EU = uc.exec(UU);
+         if (EU) {
+           if (EU[2] && 0 === EU[2].indexOf("eval")) {
+             const UU = Yc.exec(EU[2]);
+             UU && (EU[2] = UU[1], EU[3] = UU[2], EU[4] = UU[3])
+           }
+           const [UU, aU] = zc(EU[1] || "?", EU[2]);
+           return xc(pU, aU, UU, EU[3] ? +EU[3] : void 0, EU[4] ? +EU[4] : void 0)
```

#### 38. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L597-L598` → after: `L929-L941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L929-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L929-L941) · [Before (L597-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L597-L598)

```diff
-         isActiveMesh(DD) {
-           return -1 !== this._activeMeshes.indexOf(DD)
+       },
+       Lc = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
+       Gc = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
+       Sc = (UU, pU) => {
+         const aU = Lc.exec(UU);
+         if (aU) {
+           if (aU[3] && aU[3].indexOf(" > eval") > -1) {
+             const UU = Gc.exec(aU[3]);
+             UU && (aU[1] = aU[1] || "eval", aU[3] = UU[1], aU[4] = UU[2], aU[5] = "")
+           }
+           let UU = aU[3],
+             EU = aU[1] || "?";
+           return [EU, UU] = zc(EU, UU), xc(pU, UU, EU, aU[4] ? +aU[4] : void 0, aU[5] ? +aU[5] : void 0)
```

#### 39. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L600-L605` → after: `L943-L964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L943-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L943-L964) · [Before (L600-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L600-L605)

```diff
-         isReady() {
-           let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (DD)
-             for (const ED of this._postProcesses)
-               if (ED && !ED.isReady()) return !1;
-           return super.isReady(DD)
+       },
+       ic = /\(error: (.*)\)/;
+ 
+     function jc(UU, pU) {
+       return UU.filename === pU.filename && UU.function === pU.function && UU.module === pU.module && UU.lineno === pU.lineno && UU.colno === pU.colno
+     }
+ 
+     function ec(UU) {
+       for (let pU = 1; 10 >= pU; pU++) {
+         const aU = UU.length - 2 * pU;
+         if (0 > aU) break;
+         let EU = !0;
+         for (let cU = 0; pU > cU; cU++)
+           if (!jc(UU[aU + cU], UU[aU + pU + cU])) {
+             EU = !1;
+             break
+ ... (6 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L607-L608` → after: `L966-L1005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L966-L1005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L966-L1005) · [Before (L607-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L607-L608)

```diff
-         _initCache() {
-           super._initCache(), this._cache.position = new vD.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new vD.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = voi … [truncated]
+       }
+     }
+ 
+     function Qc(UU, pU) {
+       const aU = pU.start + pU.length,
+         EU = Jc(UU, pU);
+       EU && UU.splice(aU + EU === UU.length ? aU : pU.start, EU)
+     }
+ 
+     function tc(UU, pU) {
+       let aU = pU.start;
+       for (; aU > 0 && jc(UU[aU - 1], UU[aU - 1 + pU.length]);) aU--;
+       return pU.start - aU
+     }
+ 
+     function Jc(UU, pU) {
+ ... (24 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L610-L611` → after: `L1007-L1015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1007-L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1007-L1015) · [Before (L610-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L610-L611)

```diff
-         _updateCache(DD) {
-           DD || super._updateCache(), this._cache.position.ODD(this.position), this._cache.upVector.ODD(this.upVector)
+         coerce(UU, pU) {
+           const aU = Ra(UU.stack);
+           return {
+             type: this.getType(UU),
+             value: this.getValue(UU),
+             stack: aU ? UU.stack : void 0,
+             cause: UU.cause ? pU.next(UU.cause) : void 0,
+             synthetic: !1
+           }
```

#### 42. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L613-L614` → after: `L1017-L1018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1017-L1018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1017-L1018) · [Before (L613-L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L613-L614)

```diff
-         _isSynchronized() {
-           return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
+         getType(UU) {
+           return this.isDOMError(UU) ? "DOMError" : "DOMException"
```

#### 43. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L616-L617` → after: `L1020-L1022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1020-L1022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1020-L1022) · [Before (L616-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L616-L617)

```diff
-         _isSynchronizedViewMatrix() {
-           return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
+         getValue(UU) {
+           const pU = UU.name || (this.isDOMError(UU) ? "DOMError" : "DOMException");
+           return UU.message ? `${pU}: ${UU.message}` : pU
```

#### 44. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L619-L624` → after: `L1024-L1025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1024-L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1024-L1025) · [Before (L619-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L619-L624)

```diff
-         _isSynchronizedProjectionMatrix() {
-           const ED = this.ignoreCameraMaxZ ? 0 : this.maxZ;
-           let aD = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === ED;
-           if (!aD) return !1;
-           const cD = this.bV();
-           return this.mode === DD.PERSPECTIVE_CAMERA ? aD = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === cD.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (aD = this._cache.orthoLeft == … [truncated]
+         isDOMException(UU) {
+           return Na(UU, "DOMException")
```

#### 45. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L626-L629` → after: `L1027-L1028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1027-L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1027-L1028) · [Before (L626-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L626-L629)

```diff
-         attachControl(DD, ED) {}
-         detachControl(DD) {}
-         update() {
-           this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== DD.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
+         isDOMError(UU) {
+           return Na(UU, "DOMError")
```

#### 46. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L631-L632` → after: `L1030-L1033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1030-L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1030-L1033) · [Before (L631-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L631-L632)

```diff
-         _checkInputs() {
-           this.onAfterCheckInputsObservable.notifyObservers(this)
+       },
+       gc = class {
+         match(UU) {
+           return La(UU)
```

#### 47. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L634-L635` → after: `L1035-L1046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1035-L1046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1035-L1046) · [Before (L634-L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L634-L635)

```diff
-         get rigCameras() {
-           return this._rigCameras
+         coerce(UU, pU) {
+           var aU;
+           const EU = this.getStack(UU),
+             cU = void 0 === EU ? null === (aU = pU.syntheticException) || void 0 === aU ? void 0 : aU.stack : void 0,
+             XU = !!cU;
+           return {
+             type: this.getType(UU),
+             value: this.getMessage(UU, pU),
+             stack: null != EU ? EU : cU,
+             cause: UU.cause ? pU.next(UU.cause) : void 0,
+             synthetic: XU
+           }
```

#### 48. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L637-L638` → after: `L1048-L1049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1048-L1049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1048-L1049) · [Before (L637-L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L637-L638)

```diff
-         get rigPostProcess() {
-           return this._rigPostProcess
+         getType(UU) {
+           return UU.name || UU.constructor.name
```

#### 49. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L640-L643` → after: `L1051-L1053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1051-L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1051-L1053) · [Before (L640-L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L640-L643)

```diff
-         _getFirstPostProcess() {
-           for (let DD = 0; DD < this._postProcesses.length; DD++)
-             if (null !== this._postProcesses[DD]) return this._postProcesses[DD];
-           return null
+         getMessage(UU, pU) {
+           const aU = UU.message;
+           return String(aU.error && "string" == typeof aU.error.message ? aU.error.message : aU)
```

#### 50. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L645-L653` → after: `L1055-L1062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1055-L1062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1055-L1062) · [Before (L645-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L645-L653)

```diff
-         _cascadePostProcessesToRigCams() {
-           const DD = this._getFirstPostProcess();
-           DD && DD.markTextureDirty();
-           for (let ED = 0, aD = this._rigCameras.length; ED < aD; ED++) {
-             const DD = this._rigCameras[ED],
-               aD = DD._rigPostProcess;
-             if (aD) {
-               "pass" === aD.getEffectName() && (DD.isIntermediate = 0 === this._postProcesses.length), DD._postProcesses = this._postProcesses.slice(0).concat(aD), aD.markTextureDirty()
-             } else DD._postProcesses = this._postProcesses.slice(0)
+         getStack(UU) {
+           try {
+             const pU = UU.stacktrace;
+             if ("string" == typeof pU && pU.length > 0) return pU;
+             const aU = UU.stack;
+             return "string" == typeof aU && aU.length > 0 ? aU : void 0
+           } catch (UU) {
+             return
```

#### 51. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L656-L658` → after: `L1065-L1068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1065-L1068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1065-L1068) · [Before (L656-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L656-L658)

```diff
-         attachPostProcess(DD) {
-           let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           return !DD.isReusable() && this._postProcesses.indexOf(DD) > -1 ? (sD.b.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == ED || ED < 0 ? this._postProcesses.push(DD) : null === this._postProcesses[ED] ? this._postProcesses[ED] = DD : … [truncated]
+       },
+       mc = class {
+         match(UU) {
+           return !!Na(UU, "ErrorEvent") && (null != UU.error || this._hasUsableMessage(UU))
```

#### 52. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L660-L661` → after: `L1070-L1077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1070-L1077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1070-L1077) · [Before (L660-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L660-L661)

```diff
-         detachPostProcess(DD) {
-           const ED = this._postProcesses.indexOf(DD); - 1 !== ED && (this._postProcesses[ED] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.markAsDirty(), this._cascadePostProcessesToRigCams()
+         coerce(UU, pU) {
+           var aU;
+           if (null != UU.error) return pU.apply(UU.error);
+           const EU = pU.apply(UU.message);
+           return rc(rc({}, EU), {}, {
+             stack: null !== (aU = this._buildLocationStack(UU)) && void 0 !== aU ? aU : EU.stack,
+             synthetic: !0
+           })
```

#### 53. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L663-L664` → after: `L1079-L1080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1079-L1080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1079-L1080) · [Before (L663-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L663-L664)

```diff
-         getWorldMatrix() {
-           return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
+         _hasUsableMessage(UU) {
+           return Ra(UU.message) && UU.message.length > 0
```

#### 54. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L666-L667` → after: `L1082-L1087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1082-L1087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1082-L1087) · [Before (L666-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L666-L667)

```diff
-         _getViewMatrix() {
-           return vD.e.Identity()
+         _buildLocationStack(UU) {
+           var pU, aU;
+           const EU = UU,
+             cU = null !== (pU = EU.lineno) && void 0 !== pU ? pU : 0,
+             XU = null !== (aU = EU.colno) && void 0 !== aU ? aU : 0;
+           if (Ra(EU.filename) && 0 !== EU.filename.length && 0 !== cU) return `Error\n    at ${EU.filename}:${cU}:${XU}`
```

#### 55. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L669-L670` → after: `L1089-L1102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1089-L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1089-L1102) · [Before (L669-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L669-L670)

```diff
-         getViewMatrix(DD) {
-           return !DD && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.ZED().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams  … [truncated]
+       };
+     const wc = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
+     var Oc = class {
+       match(UU) {
+         return "string" == typeof UU
+       }
+       coerce(UU, pU) {
+         var aU;
+         const [EU, cU] = this.getInfos(UU);
+         return {
+           type: null != EU ? EU : "Error",
+           value: null != cU ? cU : UU,
+           stack: null === (aU = pU.syntheticException) || void 0 === aU ? void 0 : aU.stack,
+           synthetic: !0
```

#### 56. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L672-L673` → after: `L1104-L1161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1104-L1161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1104-L1161) · [Before (L672-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L672-L673)

```diff
-         freezeProjectionMatrix(DD) {
-           this._doNotComputeProjectionMatrix = !0, void 0 !== DD && (this._projectionMatrix = DD)
+       }
+       getInfos(UU) {
+         let pU = "Error",
+           aU = UU;
+         const EU = UU.match(wc);
+         return EU && (pU = EU[1], aU = EU[2]), [pU, aU]
+       }
+     };
+     const UX = ["fatal", "error", "warning", "log", "info", "debug"];
+ 
+     function pX(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
+       const aU = Object.keys(UU);
+       if (aU.sort(), !aU.length) return "[object has no keys]";
+       for (let EU = aU.length; EU > 0; EU--) {
+         const UU = aU.slice(0, EU).join(", ");
+ ... (42 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L675-L676` → after: `L1163-L1168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1163-L1168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1163-L1168) · [Before (L675-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L675-L676)

```diff
-         unfreezeProjectionMatrix() {
-           this._doNotComputeProjectionMatrix = !1
+         getErrorPropertyFromObject(UU) {
+           for (const pU in UU)
+             if ({}.hasOwnProperty.call(UU, pU)) {
+               const aU = UU[pU];
+               if (La(aU)) return aU
+             }
```

#### 58. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L678-L691` → after: `L1170-L1175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1170-L1175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1170-L1175) · [Before (L678-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L678-L691)

```diff
-         getProjectionMatrix(ED) {
-           if (this._doNotComputeProjectionMatrix || !ED && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
-           const aD = this.ignoreCameraMaxZ ? 0 : this.maxZ;
-           this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = aD, this._refreshFrustumPlanes = !0;
-           const cD = this.bV(),
-             mD = this.ZED(),
-             kD = cD.useReverseDepthBuffer;
-           if (this.mode === DD.PERSPECTIVE_CAMERA) {
-             let ED;
-             this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = cD.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), ED = mD.useRightHandedSystem ? vD.e.PerspectiveFovRHToRef … [truncated]
-           } else {
-             const DD = cD.getRenderWidth() / 2,
-               ED = cD.getRenderHeight() / 2;
-             mD.useRightHandedSystem ? this.oblique ? vD.e.ObliqueOffCenterRHToRef(this.orthoLeft ?? -DD, this.orthoRight ?? DD, this.orthoBottom ?? -ED, this.orthoTop ?? ED, kD ? aD : this.minZ, kD ? this.minZ : aD, this.oblique.length, this.oblique.angle, this._computeObliqueDis … [truncated]
+         getObjectClassName(UU) {
+           try {
+             const pU = Object.getPrototypeOf(UU);
+             return pU ? pU.constructor.name : void 0
+           } catch (UU) {
+             return
```

#### 59. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L695-L696` → after: `L1178-L1181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1178-L1181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1178-L1181) · [Before (L695-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L695-L696)

```diff
-         getTransformationMatrix() {
-           return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
+       },
+       EX = class {
+         match(UU) {
+           return Ga(UU)
```

#### 60. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L698-L699` → after: `L1183-L1191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1183-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1183-L1191) · [Before (L698-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L698-L699)

```diff
-         _computeObliqueDistance(DD) {
-           return (this.radius || (this.target ? vD.p.Distance(this.position, this.target) : this.position.length())) + DD
+         coerce(UU, pU) {
+           var aU;
+           const EU = UU.constructor.name;
+           return {
+             type: EU,
+             value: `${EU} captured as exception with keys: ${pX(UU)}`,
+             stack: null === (aU = pU.syntheticException) || void 0 === aU ? void 0 : aU.stack,
+             synthetic: !0
+           }
```

#### 61. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L701-L702` → after: `L1193-L1196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1193-L1196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1193-L1196) · [Before (L701-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L701-L702)

```diff
-         _updateFrustumPlanes() {
-           this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? yD.b.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = yD.b.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
+       },
+       cX = class {
+         match(UU) {
+           return Ya(UU)
```

#### 62. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L704-L709` → after: `L1198-L1204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1198-L1204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1198-L1204) · [Before (L704-L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L704-L709)

```diff
-         isInFrustum(DD) {
-           let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           if (this._updateFrustumPlanes(), ED && this.rigCameras.length > 0) {
-             let ED = !1;
-             for (const aD of this.rigCameras) aD._updateFrustumPlanes(), ED = ED || DD.isInFrustum(aD._frustumPlanes);
-             return ED
+         coerce(UU, pU) {
+           var aU;
+           return {
+             type: "Error",
+             value: `Primitive value captured as exception: ${String(UU)}`,
+             stack: null === (aU = pU.syntheticException) || void 0 === aU ? void 0 : aU.stack,
+             synthetic: !0
```

#### 63. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L713-L714` → after: `L1207-L1210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1207-L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1207-L1210) · [Before (L713-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L713-L714)

```diff
-         isCompletelyInFrustum(DD) {
-           return this._updateFrustumPlanes(), DD.isCompletelyInFrustum(this._frustumPlanes)
+       },
+       XX = class {
+         match(UU) {
+           return Na(UU, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(UU)
```

#### 64. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L716-L717` → after: `L1212-L1219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1212-L1219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1212-L1219) · [Before (L716-L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L716-L717)

```diff
-         getForwardRay() {
-           throw (0, ID.m)("Ray")
+         isCustomEventWrappingRejection(UU) {
+           if (!Ga(UU)) return !1;
+           try {
+             const pU = UU.detail;
+             return null != pU && "object" == typeof pU && "reason" in pU
+           } catch (UU) {
+             return !1
+           }
```

#### 65. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L719-L720` → after: `L1221-L1236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1221-L1236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1221-L1236) · [Before (L719-L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L719-L720)

```diff
-         getForwardRayToRef(DD) {
-           throw (0, ID.m)("Ray")
+         coerce(UU, pU) {
+           var aU;
+           const EU = this.getUnhandledRejectionReason(UU);
+           return Ya(EU) ? {
+             type: "UnhandledRejection",
+             value: `Non-Error promise rejection captured with value: ${String(EU)}`,
+             stack: null === (aU = pU.syntheticException) || void 0 === aU ? void 0 : aU.stack,
+             synthetic: !0
+           } : pU.apply(EU)
+         }
+         getUnhandledRejectionReason(UU) {
+           try {
+             if ("reason" in UU) return UU.reason;
+             if ("detail" in UU && null != UU.detail && "object" == typeof UU.detail && "reason" in UU.detail) return UU.detail.reason
+           } catch (UU) {}
+           return UU
```

#### 66. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L722-L730` → after: `L1238-L1267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1238-L1267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1238-L1267) · [Before (L722-L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L722-L730)

```diff
-         dispose(ED) {
-           let aD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.ZED().stopAnimation(this), this.ZED().removeCame … [truncated]
-             const DD = this._rigCameras.pop();
-             DD && DD.dispose()
-           }
-           if (this._parentContainer) {
-             const DD = this._parentContainer.cameras.indexOf(this);
-             DD > -1 && this._parentContainer.cameras.splice(DD, 1), this._parentContainer = null
+       };
+     const dX = "$message",
+       HX = "$timestamp",
+       sX = new Set([dX, HX]),
+       hX = {
+         enabled: !0,
+         max_bytes: 32768
+       };
+ 
+     function DX(UU) {
+       var pU;
+       return UU ? {
+         enabled: null !== (pU = UU.enabled) && void 0 !== pU ? pU : hX.enabled,
+         max_bytes: AX(UU.max_bytes, hX.max_bytes)
+       } : rc({}, hX)
+     }
+ ... (14 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L732-L738` → after: `L1269-L1279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1269-L1279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1269-L1279) · [Before (L732-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L732-L738)

```diff
-           if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
-           else if (this.cameraRigMode !== DD.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
-           else {
-             let DD = this._postProcesses.length;
-             for (; --DD >= 0;) {
-               const ED = this._postProcesses[DD];
-               ED && ED.dispose(this)
+           try {
+             const UU = JSON.parse(pU);
+             if (!Wa(UU)) return;
+             const aU = UU,
+               EU = aU[dX],
+               cU = aU[HX];
+             if (!Ra(EU) || 0 === EU.trim().length) return;
+             if (!Ra(cU) && !Za(cU)) return;
+             return {
+               step: aU,
+               json: pU
```

#### 68. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L741-L761` → after: `L1284-L1310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1284-L1310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1284-L1310) · [Before (L741-L761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L741-L761)

```diff
-           let cD = this.customRenderTargets.length;
-           for (; --cD >= 0;) this.customRenderTargets[cD].dispose();
-           this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.ZED().bV().releaseRenderPassId(this.renderPassId), super.dispose(ED, aD)
-         }
-         get isLeftCamera() {
-           return this._isLeftCamera
-         }
-         get isRightCamera() {
-           return this._isRightCamera
-         }
-         get leftCamera() {
-           return this._rigCameras.length < 1 ? null : this._rigCameras[0]
-         }
-         get rightCamera() {
-           return this._rigCameras.length < 2 ? null : this._rigCameras[1]
-         }
- ... (5 more removed lines; see GitHub link above)
+         }(UU);
+         if (!pU) return;
+         const aU = function(UU) {
+           if ("u" > typeof TextEncoder) return (new TextEncoder).encode(UU).length;
+           const pU = encodeURIComponent(UU);
+           let aU = 0;
+           for (let EU = 0; pU.length > EU; EU++) "%" === pU[EU] ? (aU += 1, EU += 2) : aU += 1;
+           return aU
+         }(pU.json);
+         aU > this._config.max_bytes || (this._entries.push({
+           step: pU.step,
+           bytes: aU
+         }), this._totalBytes += aU, this._trimToMaxBytes())
+       }
+       getAttachable() {
+         return this._entries.map((UU => UU.step))
+ ... (11 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L763-L773` → after: `L1312-L1357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1312-L1357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1312-L1357) · [Before (L763-L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L763-L773)

```diff
-         setCameraRigMode(ED, aD) {
-           if (this.cameraRigMode !== ED) {
-             for (; this._rigCameras.length > 0;) {
-               const DD = this._rigCameras.pop();
-               DD && DD.dispose()
-             }
-             if (this.cameraRigMode = ED, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = aD.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== DD.RI … [truncated]
-               const DD = this.createRigCamera(this.name + "_L", 0);
-               DD && (DD._isLeftCamera = !0);
-               const ED = this.createRigCamera(this.name + "_R", 1);
-               ED && (ED._isRightCamera = !0), DD && ED && (this._rigCameras.push(DD), this._rigCameras.push(ED))
+       }
+     };
+ 
+     function AX(UU, pU) {
+       if (!Za(UU) || 1 / 0 === UU || -1 / 0 === UU) return pU;
+       const aU = Math.floor(UU);
+       return 0 > aU ? pU : aU
+     }
+     const nX = UU => {
+       if ("string" != typeof UU) return UU;
+       try {
+         return JSON.parse(UU)
+       } catch (cU) {
+         return UU
+       }
+     };
+ ... (30 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L775-L800` → after: `L1359-L1393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1359-L1393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1359-L1393) · [Before (L775-L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L775-L800)

```diff
-             this._setRigMode(aD), this._cascadePostProcessesToRigCams(), this.update()
-           }
-         }
-         _setRigMode(DD) {}
-         _getVRProjectionMatrix() {
-           return vD.e.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.bV().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
-         }
-         setCameraRigParameter(DD, ED) {
-           this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[DD] = ED, "interaxialDistance" === DD && (this._cameraRigParams.stereoHalfAngle = ED / .0637 * (Math.PI / 180))
-         }
-         createRigCamera(DD, ED) {
-           return null
-         }
-         _updateRigCameras() {
-           for (let DD = 0; DD < this._rigCameras.length; DD++) this._rigCameras[DD].minZ = this.minZ, this._rigCameras[DD].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[DD].fov = this.fov, this._rigCameras[DD].upVector.ODD(this.upVector);
-           this.cameraRigMode === DD.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
- ... (10 more removed lines; see GitHub link above)
+             return fX
+           })();
+           let aU = 4294967295;
+           for (let EU = 0; UU.length > EU; EU++) aU = pU[255 & (aU ^ UU[EU])] ^ aU >>> 8;
+           return (4294967295 ^ aU) >>> 0
+         })(pU) && WX("invalid-crc");
+         const cU = pU.length >>> 0;
+         EU.getUint32(4, !0) !== cU && WX("invalid-size")
+       })), function(UU, pU) {
+         return lX.apply(this, arguments)
+       });
+     var lX;
+ 
+     function RX() {
+       return RX = ta((function*(UU) {
+         let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+ ... (19 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L802-L1115` → after: `L1395-L1396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1395-L1396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1395-L1396) · [Before (L802-L1115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L802-L1115)

```diff
-         getDirection(DD) {
-           const ED = vD.p.Zero();
-           return this.getDirectionToRef(DD, ED), ED
-         }
-         get absoluteRotation() {
-           return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
-         }
-         getDirectionToRef(DD, ED) {
-           vD.p.TransformNormalToRef(DD, this.getWorldMatrix(), ED)
-         }
-         static GetConstructorFromName(ED, aD, cD) {
-           let mD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-             kD = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-           const TD = nD.d.Construct(ED, aD, cD, {
-             interaxial_distance: mD,
-             isStereoscopicSideBySide: kD
- ... (298 more removed lines; see GitHub link above)
+         var EU
+       })), RX.apply(this, arguments)
```

#### 72. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1117-L1216` → after: `L1398-L1412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1398-L1412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1398-L1412) · [Before (L1117-L1216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L1117-L1216)

```diff
-     class ID {
-       constructor(DD, ED) {
-         this.inputMap = [], this.handlers = DD, this._createDefaultEntries = ED, this.resetInputMap()
-       }
-       resolveInteraction(DD, ED) {
-         for (const aD of this.inputMap)
-           if (aD.source === DD && this._entryMatches(aD, ED)) return aD;
-         return null
-       }
-       resetInputMap() {
-         this.inputMap = this._createDefaultEntries?.() ?? []
-       }
-       getEntry(DD, ED, aD) {
-         const cD = this.inputMap;
-         for (let mD = 0; mD < cD.length; mD++) {
-           const kD = cD[mD];
- ... (84 more removed lines; see GitHub link above)
+ 
+     function FX(UU, pU) {
+       if (null == UU) return {};
+       var aU, EU, cU = function(UU, pU) {
+         if (null == UU) return {};
+         var aU = {};
+         for (var EU in UU)
+           if ({}.hasOwnProperty.call(UU, EU)) {
+             if (pU.includes(EU)) continue;
+             aU[EU] = UU[EU]
+           } return aU
+       }(UU, pU);
+       if (Object.getOwnPropertySymbols) {
+         var XU = Object.getOwnPropertySymbols(UU);
+         for (EU = 0; XU.length > EU; EU++) pU.includes(aU = XU[EU]) || {}.propertyIsEnumerable.call(UU, aU) && (cU[aU] = UU[aU])
```

#### 73. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1218-L1219` → after: `L1414-L1470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1414-L1470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1414-L1470) · [Before (L1218-L1219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L1218-L1219)

```diff
-       _matchModifiers(DD, ED) {
-         return !DD || (void 0 === DD.ctrl || DD.ctrl === (ED?.ctrl ?? !1)) && ((void 0 === DD.shift || DD.shift === (ED?.shift ?? !1)) && (void 0 === DD.alt || DD.alt === (ED?.alt ?? !1)))
+       return cU
+     }
+     const PX = "[redacted]",
+       IX = /^[A-Za-z0-9+/\n\r]+=*$/,
+       ZX = /^[A-Za-z0-9_-]+={0,2}$/,
+       xX = /[-_]/,
+       zX = /^data:[^,\s]*;base64,/i,
+       BX = /^[A-Za-z0-9+/_-]+={0,2}$/,
+       uX = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
+       YX = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
+       NX = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
+       LX = /[\s<>"]/,
+       GX = new RegExp(NX.source, "i"),
+       SX = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
+       iX = new RegExp(`^${SX.source}`, "i"),
+       jX = new RegExp(SX.source, "gi"),
+ ... (41 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1221-L1223` → after: `L1472-L1475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1472-L1475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1472-L1475) · [Before (L1221-L1223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L1221-L1223)

```diff
-       _entryModifiersMatch(DD, ED) {
-         if (!ED) return !DD;
-         return void 0 !== ED.ctrl || void 0 !== ED.shift || void 0 !== ED.alt ? (void 0 === ED.ctrl || DD?.ctrl === ED.ctrl) && ((void 0 === ED.shift || DD?.shift === ED.shift) && (void 0 === ED.alt || DD?.alt === ED.alt)) : !DD || void 0 === DD.ctrl && void 0 === DD.shift && voi … [truncated]
+       return {
+         changed: EU,
+         lastFieldSensitive: cU,
+         serialized: aU.toString()
```

#### 75. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1226-L1253` → after: `L1478-L1487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1478-L1487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1478-L1487) · [Before (L1226-L1253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L1226-L1253)

```diff
-     class uD extends sD {
-       constructor(DD, ED, aD) {
-         super(DD, ED, aD), this.input = new ID({
-           translate: (DD, ED, aD) => {
-             this.panAccumulatedPixels.x += DD, this.panAccumulatedPixels.y += ED, this.panAccumulatedPixels.z += aD
-           },
-           rotate: (DD, ED) => {
-             this.rotationAccumulatedPixels.x += DD, this.rotationAccumulatedPixels.y += ED
-           }
-         }, (() => this._createDefaultInputMap()))
-       }
-       _createDefaultInputMap() {
-         return [{
-           source: "pointer",
-           interaction: "rotate"
-         }, {
- ... (12 more removed lines; see GitHub link above)
+ 
+     function Xd(UU, pU) {
+       if (!UU.includes("=")) return {
+         value: dd(UU, pU),
+         lastFieldSensitive: !1
+       };
+       const aU = cd(UU, pU);
+       return {
+         value: aU.changed ? aU.serialized : UU,
+         lastFieldSensitive: aU.lastFieldSensitive
```

#### 76. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1256-L1258` → after: `L1490-L1502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1490-L1502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1490-L1502) · [Before (L1256-L1258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L1256-L1258)

```diff
-     const yD = kD.e.Zero(),
-       SD = kD.g.Identity();
-     let CD = (() => {
+ 
+     function dd(UU, pU) {
+       return pU ? hd(UU, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : GX.test(UU) ? PX : UU
+     }
+ 
+     function Hd(UU, pU, aU) {
+       return "#" === UU ? !pU.fragment && (pU.fragment = !0) : "?" === UU && (pU.fragment ? "=" !== aU && !pU.fragmentQuery && (pU.fragmentQuery = !0) : !pU.query && (pU.query = !0))
+     }
+ 
+     function sd(UU, pU) {
```

#### 77. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1260-L1364` → after: `L1504-L1513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1504-L1513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1504-L1513) · [Before (L1260-L1364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L1260-L1364)

```diff
-       let ED, aD, sD, ID, CD = TD.e,
-         FD = [],
-         jD = [],
-         VD = [],
-         eD = [],
-         bD = [],
-         WD = [],
-         wD = [],
-         MD = [];
-       return DD = class extends CD {
-         get inertia() {
-           return this._targetInertia
-         }
-         set inertia(DD) {
-           this._targetInertia = DD, this.movement && (this.movement.panInertia = DD, this.movement.rotationInertia = DD)
-         }
- ... (89 more removed lines; see GitHub link above)
+       if (UU.length > 8192 && iX.test(UU)) return PX;
+       const {
+         address: EU,
+         suffix: cU
+       } = pU.stripPunctuation ? function(UU) {
+         let pU = UU.length;
+         for (; pU > 0 && ".,;:!?)]}'".includes(UU[pU - 1]);) pU--;
+         return {
+           address: UU.slice(0, pU),
+           suffix: UU.slice(pU)
```

#### 78. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1366-L1369` → after: `L1515-L1572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1515-L1572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1515-L1572) · [Before (L1366-L1369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L1366-L1369)

```diff
-         _computeViewMatrix(DD, ED, aD) {
-           if (this.ZED().useRightHandedSystem ? kD.e.LookAtRHToRef(DD, ED, aD, this._viewMatrix) : kD.e.LookAtLHToRef(DD, ED, aD, this._viewMatrix), this.parent) {
-             const DD = this.parent.getWorldMatrix();
-             this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(DD, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
+       }(UU) : {
+         address: UU,
+         suffix: ""
+       };
+       let XU;
+       try {
+         XU = new URL(EU)
+       } catch (UU) {
+         return PX + cU
+       }
+       const dU = XU.search.slice(1),
+         HU = "" !== XU.hash,
+         sU = function(UU) {
+           const pU = UU.slice(1),
+             aU = pU.indexOf("?");
+           return 0 > aU ? {
+ ... (42 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1371-L1375` → after: `L1574-L1601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1574-L1601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1574-L1601) · [Before (L1371-L1375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L1371-L1375)

```diff
-         }
-         createRigCamera(ED, aD) {
-           if (this.cameraRigMode !== TD.e.RIG_MODE_NONE) {
-             const aD = new DD(ED, this.position.clone(), this.ZED());
-             return aD.isRigCamera = !0, aD.rigParent = this, this.cameraRigMode === TD.e.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new kD.g), aD._cameraRigParams = {}, aD.rotationQuaternion = new kD.g), aD.mode = this.mode, aD.orthoLeft = this.orthoLef … [truncated]
+           return aU
+         }(UU);
+         if (0 === aU.length) return sd(UU, pU);
+         let EU = "",
+           cU = 0;
+         for (const XU of aU) EU += sd(UU.slice(cU, XU), rc(rc({}, pU), {}, {
+           stripPunctuation: !1
+         })), cU = XU;
+         return EU + sd(UU.slice(cU), pU)
+       }(aU, rc(rc({}, pU), {}, {
+         stripPunctuation: pU.stripPunctuation && aU.length !== UU.length
+       }))))
+     }
+ 
+     function Dd(UU) {
+       return UU.replace(uX, PX)
+ ... (12 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1377` → after: `L1603-L1613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1603-L1613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1603-L1613) · [Before (L1377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L1377)

```diff
-           return null
+           return BX.test(aU.replace(/[\r\n]/g, ""))
+         }(UU) || xX.test(UU) && ZX.test(UU))
+       }(UU) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(UU, pU, aU) {
+         const EU = 4 * aU.maxStringLength;
+         if (UU.length > EU) {
+           const cU = pU(UU.slice(0, function(UU, pU) {
+             let aU = pU;
+             for (; aU > 0 && !LX.test(UU[aU - 1]);) aU--;
+             return aU
+           }(UU, EU)));
+           if (cU.length >= 2 * aU.maxStringLength) return cU + aU.truncationSuffix
```

#### 81. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1379-L1464` → after: `L1615-L1619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1615-L1619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1615-L1619) · [Before (L1379-L1464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L1379-L1464)

```diff
-         _updateRigCameras() {
-           const DD = this._rigCameras[0],
-             ED = this._rigCameras[1];
-           switch (this.computeWorldMatrix(), this.cameraRigMode) {
-             case TD.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
-             case TD.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
-             case TD.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
-             case TD.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
-             case TD.e.RIG_MODE_STEREOSCOPIC_INTERLACED: {
-               const aD = this.cameraRigMode === TD.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
-                 cD = this.cameraRigMode === TD.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
-               this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * aD, DD), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * cD, ED);
-               break
-             }
-             case TD.e.RIG_MODE_VR:
-               DD.rotationQuaternion && ED.rotationQuaternion && this.rotationQuaternion ? (DD.rotationQuaternion.ODD(this.rotationQuaternion), ED.rotationQuaternion.ODD(this.rotationQuaternion)) : (DD.rotation.ODD(this.rotation), ED.rotation.ODD(this.rotation)), DD.position.ODD(t … [truncated]
- ... (70 more removed lines; see GitHub link above)
+         return pU(UU)
+       }(UU, (UU => function(UU) {
+         return hd(UU, {
+           allowNestedUrls: !0,
+           stripPunctuation: !0
```

#### 82. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1466-L1489` → after: `L1621-L1633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1621-L1633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1621-L1633) · [Before (L1466-L1489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L1466-L1489)

```diff
-       })(), DD._RigCamTransformMatrix = new kD.e, DD._TargetTransformMatrix = new kD.e, DD._TargetFocalPoint = new kD.p, DD
-     })();
-     var FD = aD(44106),
-       jD = aD(44295),
-       VD = {};
-     class eD {
-       constructor(DD) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = DD, this.checkInputs = () => {}
-       }
-       add(DD) {
-         const ED = DD.getSimpleName();
-         this.attached[ED] ? FD.b.Warn("camera input of type " + ED + " already exists on camera") : (this.attached[ED] = DD, DD.camera = this.camera, DD.checkInputs && (this.checkInputs = this._addCheckInputs(DD.checkInputs.bind(DD))), this.attachedToElement && DD.attachControl(t … [truncated]
-       }
-       remove(DD) {
-         for (const ED in this.attached) {
-           const aD = this.attached[ED];
- ... (8 more removed lines; see GitHub link above)
+       }(function(UU) {
+         let pU = UU.replace(tX, " ");
+         return pU = pU.replace(JX, PX), pU = pU.replace(yX, PX), pU = pU.replace(kX, `$1${PX}`), pU = pU.replace(gX, nd), pU = pU.replace(oX, PX), pU = pU.replace(wX, `$1${PX}`), pU = pU.replace(OX, `$1${PX}`), pU
+       }(Dd(UU)))), pU)
+     }
+ 
+     function Ad(UU) {
+       let pU = 0,
+         aU = !1;
+       for (let EU = UU.length - 1; EU >= 0; EU--) {
+         let cU = UU.charCodeAt(EU) - 48;
+         if (0 > cU || cU > 9) return !1;
+         aU && (cU *= 2, cU > 9 && (cU -= 9)), pU += cU, aU = !aU
```

#### 83. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1491-L1495` → after: `L1635-L1652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1635-L1652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1635-L1652) · [Before (L1491-L1495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L1491-L1495)

```diff
-       _addCheckInputs(DD) {
-         const ED = this.checkInputs;
-         return () => {
-           ED(), DD()
-         }
+       return pU % 10 == 0
+     }
+ 
+     function nd(UU) {
+       const pU = [];
+       for (let XU = mX.exec(UU); null !== XU; XU = mX.exec(UU)) pU.push({
+         digits: XU[0],
+         start: XU.index,
+         end: XU.index + XU[0].length
+       });
+       let aU = "",
+         EU = 0,
+         cU = 0;
+       for (; pU.length > cU;) {
+         let XU = "",
+           dU = -1;
+ ... (2 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1497-L1498` → after: `L1654-L1665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1654-L1665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1654-L1665) · [Before (L1497-L1498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L1497-L1498)

```diff
-       attachInput(DD) {
-         this.attachedToElement && DD.attachControl(this.noPreventDefault)
+       return aU + UU.slice(EU)
+     }
+     const Md = {}.propertyIsEnumerable;
+ 
+     function Kd(UU, pU) {
+       try {
+         return Cd(UU, pU, {
+           ancestors: new WeakSet,
+           remainingNodes: 1e4
+         }, 0)
+       } catch (UU) {
+         return []
```

#### 85. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1500-L1504` → after: `L1667-L1682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1667-L1682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1667-L1682) · [Before (L1500-L1504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L1500-L1504)

```diff
-       attachElement() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!this.attachedToElement) {
-           DD = !TD.e.ForceAttachControlToAlwaysPreventDefault && DD, this.attachedToElement = !0, this.noPreventDefault = DD;
-           for (const ED in this.attached) this.attached[ED].attachControl(DD)
+     }
+ 
+     function Vd(UU, pU, aU, EU) {
+       if (0 >= aU.remainingNodes) return {
+         stringValue: ac
+       };
+       if (aU.remainingNodes--, za(UU)) return {
+         boolValue: UU
+       };
+       if ("bigint" == typeof UU) return function(UU, pU) {
+         const aU = UU.toString(),
+           EU = BigInt("9223372036854775808");
+         return UU >= EU || -EU > UU ? (null == pU || pU.debug(`Attribute ${aU} is outside the int64 range; encoding it as a string`), {
+           stringValue: aU
+         }) : {
+           intValue: aU
```

#### 86. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1506-L1516` → after: `L1684-L1701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1684-L1701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1684-L1701) · [Before (L1506-L1516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L1506-L1516)

```diff
-       }
-       detachElement() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const ED in this.attached) this.attached[ED].detachControl(), DD && (this.attached[ED].camera = null);
-         this.attachedToElement = !1
-       }
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const DD in this.attached) {
-           const ED = this.attached[DD];
-           ED.checkInputs && (this.checkInputs = this._addCheckInputs(ED.checkInputs.bind(ED)))
+       }(UU, pU);
+       if ("number" == typeof UU) {
+         if (!Number.isFinite(UU)) return {
+           stringValue: String(UU)
+         };
+         if (Number.isInteger(UU)) {
+           if (Number.isSafeInteger(UU)) return {
+             intValue: String(UU)
+           };
+           if (typeof BigInt > "u") return {
+             stringValue: String(UU)
+           };
+           const aU = BigInt(UU).toString();
+           return UU >= 0x8000000000000000 || -0x8000000000000000 > UU ? (null == pU || pU.debug(`Attribute ${aU} is outside the int64 range; encoding it as a string`), {
+             stringValue: aU
+           }) : {
+ ... (2 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1518-L1527` → after: `L1703-L1704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1703-L1704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1703-L1704) · [Before (L1518-L1527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L1518-L1527)

```diff
-       }
-       clear() {
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
-       }
-       serialize(DD) {
-         const ED = {};
-         for (const aD in this.attached) {
-           const DD = this.attached[aD],
-             cD = jD.c.Serialize(DD);
-           ED[DD.getClassName()] = cD
+         return {
+           doubleValue: UU
```

#### 88. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1531-L1549` → after: `L1707-L1727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1707-L1727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1707-L1727) · [Before (L1531-L1549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L1531-L1549)

```diff
-       parse(DD) {
-         const ED = DD.inputsmgr;
-         if (ED) {
-           this.clear();
-           for (const DD in ED) {
-             const aD = VD[DD];
-             if (aD) {
-               const cD = ED[DD],
-                 mD = jD.c.Parse((() => new aD), cD, null);
-               this.add(mD)
-             }
-           }
-         } else
-           for (const aD in this.attached) {
-             const ED = VD[this.attached[aD].getClassName()];
-             if (ED) {
- ... (3 more removed lines; see GitHub link above)
+       if ("string" == typeof UU) return {
+         stringValue: cc(UU)
+       };
+       if ("function" == typeof UU) return {
+         stringValue: "[Function]"
+       };
+       if ("symbol" == typeof UU) return {
+         stringValue: String(UU)
+       };
+       if ("object" == typeof UU && null !== UU) {
+         if (aU.ancestors.has(UU)) return {
+           stringValue: "[Circular]"
+         };
+         if (EU >= 20) return {
+           stringValue: ac
+         };
+ ... (5 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1599-L1611` → after: `L1730-L1738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1730-L1738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1730-L1738) · [Before (L1599-L1611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L1599-L1611)

```diff
-         detachControl() {
-           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
-         }
-         checkInputs() {
-           if (this._onKeyboardObserver) {
-             const DD = this.camera,
-               ED = DD.movement.input,
-               aD = ED.getEntry("keyboard", "translate"),
-               cD = ED.getEntry("keyboard", "rotate"),
-               mD = cD?.sensitivity ?? 1,
-               TD = DD._localDirection.copyFromFloats(0, 0, 0);
-             for (let kD = 0; kD < this._keys.length; kD++) {
-               const ED = this._keys[kD]; - 1 !== this.keysLeft.indexOf(ED) ? TD.x -= 1 : -1 !== this.keysUp.indexOf(ED) ? TD.z += 1 : -1 !== this.keysRight.indexOf(ED) ? TD.x += 1 : -1 !== this.keysDown.indexOf(ED) ? TD.z -= 1 : -1 !== this.keysUpward.indexOf(ED) ? TD.y += 1 : -1 … [truncated]
+         aU.ancestors.add(UU);
+         try {
+           try {
+             const cU = UU.toJSON;
+             if ("function" == typeof cU) return Vd(cU.call(UU), pU, aU, EU + 1)
+           } catch (UU) {}
+           return Ta(UU) ? {
+             arrayValue: {
+               values: bd(UU, pU, aU, EU + 1)
```

#### 90. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1613-L1615` → after: `L1740-L1742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1740-L1742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1740-L1742) · [Before (L1613-L1615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L1613-L1615)

```diff
-             if (aD && (0 !== TD.x || 0 !== TD.y || 0 !== TD.z)) {
-               const ED = DD._computeLocalCameraSpeed() * (aD.sensitivity ?? 1);
-               TD.normalize().scaleInPlace(ED), DD.ZED().useRightHandedSystem && (TD.z *= -1), DD.getViewMatrix().invertToRef(DD._cameraTransformMatrix), kD.p.TransformNormalToRef(TD, DD._cameraTransformMatrix, DD._transformedDirection), DD.cameraDirection.addInPlace(DD._transform … [truncated]
+           } : {
+             kvlistValue: {
+               values: Cd(UU, pU, aU, EU + 1)
```

#### 91. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1619-L1990` → after: `L1748-L1764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1748-L1764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1748-L1764) · [Before (L1619-L1990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L1619-L1990)

```diff
-         getClassName() {
-           return "FreeCameraKeyboardMoveInput"
-         }
-         _onLostFocus() {
-           this._keys.length = 0
-         }
-         getSimpleName() {
-           return "keyboard"
-         }
-         _getLocalRotation() {
-           const DD = this.camera._calculateHandednessMultiplier();
-           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * DD
-         }
-       }, (() => {
-         const kD = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         ED = [(0, mD.u)()], aD = [(0, mD.u)()], TD = [(0, mD.u)()], vD = [(0, mD.u)()], nD = [(0, mD.u)()], sD = [(0, mD.u)()], ID = [(0, mD.u)()], uD = [(0, mD.u)()], yD = [(0, mD.u)()], SD = [(0, mD.u)()], CD = [(0, mD.u)()], (0, cD.g)(null, null, ED, {
- ... (356 more removed lines; see GitHub link above)
+       }
+       return {
+         stringValue: cc(String(UU))
+       }
+     }
+ 
+     function bd(UU, pU, aU, EU) {
+       const cU = [],
+         XU = Math.min(UU.length, 1e3);
+       let dU = 0;
+       for (; XU > dU && aU.remainingNodes > 0; dU++) try {
+         const XU = dU in UU ? UU[dU] : void 0;
+         if (Ia(XU)) continue;
+         cU.push(Vd(XU, pU, aU, EU))
+       } catch (UU) {
+         cU.push({
+ ... (1 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1992-L2086` → after: `L1766-L1778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1766-L1778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1766-L1778) · [Before (L1992-L2086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L1992-L2086)

```diff
-       })(), DD
-     })();
-     var tD;
-     ! function(DD) {
-       DD[DD.MoveRelative = 0] = "MoveRelative", DD[DD.RotateRelative = 1] = "RotateRelative", DD[DD.MoveScene = 2] = "MoveScene"
-     }(tD || (tD = {}));
-     let KD = (() => {
-       var DD;
-       let ED, aD, TD, vD, nD, sD, ID, uD, yD, SD = GD,
-         CD = [];
-       return DD = class extends SD {
-         constructor() {
-           super(...arguments), this.camera = (0, cD.j)(this, CD), this._moveRelative = kD.p.Zero(), this._rotateRelative = kD.p.Zero(), this._moveScene = kD.p.Zero(), this._wheelXAction = tD.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = tD.MoveRelative, thi … [truncated]
-         }
-         getClassName() {
-           return "FreeCameraMouseWheelInput"
- ... (79 more removed lines; see GitHub link above)
+       }
+       return UU.length > dU && cU.push({
+         stringValue: ac
+       }), cU
+     }
+ 
+     function Cd(UU, pU, aU, EU) {
+       const cU = [];
+       for (const XU in UU)
+         if (Md.call(UU, XU)) {
+           if (!XU) {
+             null == pU || pU.debug("Dropping an attribute with an empty key");
+             continue
```

#### 93. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2088-L2253` → after: `L1780-L1795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1780-L1795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1780-L1795) · [Before (L2088-L2253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2088-L2253)

```diff
-           switch (aD) {
-             case 0:
-               cD.set(DD, 0, 0);
-               break;
-             case 1:
-               cD.set(0, DD, 0);
-               break;
-             case 2:
-               cD.set(0, 0, DD)
-           }
-         }
-       }, (() => {
-         const kD = "function" === typeof Symbol && Symbol.metadata ? Object.create(SD[Symbol.metadata] ?? null) : void 0;
-         ED = [(0, mD.u)()], aD = [(0, mD.u)()], TD = [(0, mD.u)()], vD = [(0, mD.u)()], nD = [(0, mD.u)()], sD = [(0, mD.u)()], ID = [(0, mD.u)()], uD = [(0, mD.u)()], yD = [(0, mD.u)()], (0, cD.g)(DD, null, ED, {
-           kind: "setter",
-           name: "wheelXMoveRelative",
- ... (150 more removed lines; see GitHub link above)
+           if (cU.length >= 1e3 || 0 >= aU.remainingNodes) {
+             null == pU || pU.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
+             break
+           }
+           try {
+             const dU = UU[XU];
+             if (Pa(dU) || la(dU)) continue;
+             cU.push({
+               key: cc(XU),
+               value: Vd(dU, pU, aU, EU)
+             })
+           } catch (UU) {
+             cU.push({
+               key: cc(XU),
+               value: {
+                 stringValue: Ec
```

#### 94. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2255-L2257` → after: `L1797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1797) · [Before (L2255-L2257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2255-L2257)

```diff
-             }), this._observer = this.camera.ZED()._inputManager._addCameraPointerObserver(this._pointerInput, AD.b.POINTERDOWN | AD.b.POINTERUP | AD.b.POINTERMOVE), this._onLostFocus) {
-             const DD = this.camera.bV().getInputElement();
-             DD && DD.addEventListener("blur", this._onLostFocus)
+             })
```

#### 95. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2260-L2320` → after: `L1861-L1929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1861-L1929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1861-L1929) · [Before (L2260-L2320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2260-L2320)

```diff
-         detachControl() {
-           if (this._pointerInput) {
-             if (this._observer && (this.camera.ZED()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
-               const DD = this.camera.bV().getInputElement();
-               DD && DD.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
-             }
-             this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
-           }
-         }
-         checkInputs() {
-           if (null === this._offsetX || null === this._offsetY) return;
-           if (0 === this._offsetX && 0 === this._offsetY) return;
-           const DD = this.camera,
-             ED = DD.movement.input,
-             aD = ED.getEntry("touch", "rotate"),
-             cD = ED.getEntry("touch", "translate"),
- ... (45 more removed lines; see GitHub link above)
+       },
+       ld = qd.info;
+ 
+     function Rd(UU) {
+       try {
+         return cc(String(UU))
+       } catch (UU) {
+         return Ec
+       }
+     }
+ 
+     function Fd(UU, pU, aU, EU) {
+       const cU = UU.level || "info",
+         {
+           text: XU,
+           number: dU
+ ... (53 more added lines; see GitHub link above)
```

#### 96. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2322-L2333` → after: `L1931-L1941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1931-L1941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1931-L1941) · [Before (L2322-L2333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2322-L2333)

```diff
-           metadata: kD
-         }, nD, sD), kD && Object.defineProperty(DD, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: kD
-         })
-       })(), DD
-     })();
-     VD.FreeCameraTouchInput = HD;
-     var QD, rD, qD, BD = aD(44141);
-     class JD extends eD {
+           scopeLogs: [{
+             scope: {
+               name: aU,
+               version: EU
+             },
+             logRecords: UU
+           }]
+         }]
+       }
+     }
+     var Zd = class {
```

#### 97. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2335` → after: `L1943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1943) · [Before (L2335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2335)

```diff
-         super(DD), this._mouseInput = null, this._mouseWheelInput = null
+         this._onFire = UU, this._firesAt = 0
```

#### 98. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2337-L2338` → after: `L1945-L1946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1945-L1946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1945-L1946) · [Before (L2337-L2338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2337-L2338)

```diff
-       addKeyboard() {
-         return this.add(new wD), this
+       get pending() {
+         return !!this._timer
```

#### 99. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2340-L2342` → after: `L1948-L1954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1948-L1954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1948-L1954) · [Before (L2340-L2342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2340-L2342)

```diff
-       addMouse() {
-         let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         return this._mouseInput || (this._mouseInput = new PD(DD), this.add(this._mouseInput)), this
+       arm(UU) {
+         this.clear(), this._firesAt = Date.now() + UU, this._timer = nc((() => {
+           this._timer = void 0, this._onFire()
+         }), UU)
+       }
+       armNoEarlierThan(UU) {
+         this._timer && Date.now() + UU <= this._firesAt || this.arm(UU)
```

#### 100. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2344-L2345` → after: `L1956-L1957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1956-L1957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1956-L1957) · [Before (L2344-L2345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2344-L2345)

```diff
-       removeMouse() {
-         return this._mouseInput && this.remove(this._mouseInput), this
+       clear() {
+         this._timer && (clearTimeout(this._timer), this._timer = void 0)
```

#### 101. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2347-L2348` → after: `L1959-L1975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1959-L1975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1959-L1975) · [Before (L2347-L2348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2347-L2348)

```diff
-       addMouseWheel() {
-         return this._mouseWheelInput || (this._mouseWheelInput = new KD, this.add(this._mouseWheelInput)), this
+     };
+ 
+     function xd() {
+       return .75 + .5 * Math.random()
+     }
+ 
+     function zd(UU, pU, aU, EU) {
+       const cU = Math.min(Math.max(0, pU - 1), 6),
+         XU = UU * Math.pow(2, cU);
+       return Math.round((void 0 === EU ? XU : Math.min(XU, Math.max(EU, UU))) * aU)
+     }
+     var Bd = class {
+       constructor(UU, pU, aU, EU, cU) {
+         let XU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
+           dU = arguments.length > 6 ? arguments[6] : void 0;
+         var HU;
+ ... (1 more added lines; see GitHub link above)
```

#### 102. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2350-L2351` → after: `L1977-L1978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1977-L1978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1977-L1978) · [Before (L2350-L2351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2350-L2351)

```diff
-       removeMouseWheel() {
-         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
+       clearQueue() {
+         this._queueGeneration++, this._instance.setPersistedProperty(ha.LogsQueue, [])
```

#### 103. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2353-L2354` → after: `L1980-L1981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1980-L1981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1980-L1981) · [Before (L2353-L2354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2353-L2354)

```diff
-       addTouch() {
-         return this.add(new HD), this
+       reset() {
+         this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
```

#### 104. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2356-L2357` → after: `L1983-L1984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1983-L1984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1983-L1984) · [Before (L2356-L2357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2356-L2357)

```diff
-       clear() {
-         super.clear(), this._mouseInput = null
+       onReconnect() {
+         this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
```

#### 105. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2359-L2362` → after: `L1986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1986) · [Before (L2359-L2362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2359-L2362)

```diff
-     }(QD = JD.prototype).addDeviceOrientation ?? (QD.addDeviceOrientation = (0, BD.j)("FreeCameraInputsManager", "addDeviceOrientation")), (rD = JD.prototype).addVirtualJoystick ?? (rD.addVirtualJoystick = (0, BD.j)("FreeCameraInputsManager", "addVirtualJoystick")), (qD = JD.prot … [truncated]
-     var RD = aD(44162),
-       XD = aD(44271);
-     let oD = (() => {
+       captureLog(UU, pU) {
```

#### 106. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2364-L2432` → after: `L1988-L2050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1988-L2050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L1988-L2050) · [Before (L2364-L2432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2364-L2432)

```diff
-         let ED, aD, TD, vD, nD = CD,
-           sD = [],
-           ID = [],
-           uD = [],
-           yD = [],
-           SD = [],
-           FD = [],
-           jD = [],
-           VD = [];
-         return DD = class extends nD {
-           get angularSensibility() {
-             const DD = this.inputs.attached.mouse;
-             return DD ? DD.angularSensibility : 0
-           }
-           set angularSensibility(DD) {
-             const ED = this.inputs.attached.mouse;
- ... (53 more removed lines; see GitHub link above)
+         if (this._instance.isDisabled) return;
+         if (this._instance.optedOut) return;
+         if (!(null == UU ? void 0 : UU.body)) return;
+         const EU = this._runBeforeSend(UU);
+         if (null === EU) return;
+         if (!EU.body) return void this._logger.info("Log was rejected in beforeSend function");
+         if (!this._checkRateLimit()) return;
+         const cU = {
+           record: Fd(EU, null !== (aU = null == pU ? void 0 : pU.context) && void 0 !== aU ? aU : this._getContext(), this._logger, null == pU ? void 0 : pU.occurredAtMs)
+         };
+         this._onReady((() => this._enqueue(cU)))
+       }
+       _runBeforeSend(UU) {
+         const pU = this._config.beforeSend;
+         if (!pU) return UU;
+         const aU = Ta(pU) ? pU : [pU];
+ ... (47 more added lines; see GitHub link above)
```

#### 107. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2434-L2747` → after: `L2052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2052) · [Before (L2434-L2747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2434-L2747)

```diff
-           set keysRotateLeft(DD) {
-             const ED = this.inputs.attached.keyboard;
-             ED && (ED.keysRotateLeft = DD)
-           }
-           get keysRotateRight() {
-             const DD = this.inputs.attached.keyboard;
-             return DD ? DD.keysRotateRight : []
-           }
-           set keysRotateRight(DD) {
-             const ED = this.inputs.attached.keyboard;
-             ED && (ED.keysRotateRight = DD)
-           }
-           get keysRotateUp() {
-             const DD = this.inputs.attached.keyboard;
-             return DD ? DD.keysRotateUp : []
-           }
- ... (298 more removed lines; see GitHub link above)
+         }))()
```

#### 108. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2749-L2760` → after: `L2054-L2061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2054-L2061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2054-L2061) · [Before (L2749-L2760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2749-L2760)

```diff
-       static IntersectsSphere(DD, ED, aD, cD) {
-         const kD = TD._TmpVector3[0];
-         mD.p.ClampToRef(aD, DD, ED, kD);
-         return mD.p.DistanceSquared(aD, kD) <= cD * cD
-       }
-       static IsCompletelyInFrustum(DD, ED) {
-         for (let aD = 0; aD < 6; ++aD) {
-           const cD = ED[aD];
-           for (let ED = 0; ED < 8; ++ED)
-             if (cD.dotCoordinate(DD[ED]) < 0) return !1
-         }
-         return !0
+       _persistQueueAdvance(UU) {
+         var pU = this;
+         return ta((function*() {
+           var aU;
+           const EU = Math.max(0, UU - pU._evictedSinceAdvance),
+             cU = null !== (aU = pU._instance.getPersistedProperty(ha.LogsQueue)) && void 0 !== aU ? aU : [];
+           pU._instance.setPersistedProperty(ha.LogsQueue, cU.slice(EU)), yield pU._waitForStoragePersist()
+         }))()
```

#### 109. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2762-L2772` → after: `L2063-L2064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2063-L2064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2063-L2064) · [Before (L2762-L2772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2762-L2772)

```diff
-       static IsInFrustum(DD, ED) {
-         for (let aD = 0; aD < 6; ++aD) {
-           let cD = !0;
-           const mD = ED[aD];
-           for (let ED = 0; ED < 8; ++ED)
-             if (mD.dotCoordinate(DD[ED]) >= 0) {
-               cD = !1;
-               break
-             } if (cD) return !1
-         }
-         return !0
+       _buildResourceAttributes() {
+         return Pd(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
```

#### 110. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2774-L2805` → after: `L2066-L2070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2066-L2070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2066-L2070) · [Before (L2774-L2805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2774-L2805)

```diff
-     }
-     TD._TmpVector3 = (0, cD.e)(3, mD.p.Zero);
-     class vD {
-       constructor(DD, ED, aD) {
-         this.center = mD.p.Zero(), this.centerWorld = mD.p.Zero(), this.minimum = mD.p.Zero(), this.maximum = mD.p.Zero(), this.reConstruct(DD, ED, aD)
-       }
-       reConstruct(DD, ED, aD) {
-         this.minimum.ODD(DD), this.maximum.ODD(ED);
-         const cD = mD.p.Distance(DD, ED);
-         ED.addToRef(DD, this.center).scaleInPlace(.5), this.radius = .5 * cD, this._update(aD || mD.e.IdentityReadOnly)
-       }
-       scale(DD) {
-         const ED = vD._TmpVector3,
-           aD = this.maximum.subtractToRef(this.minimum, ED[0]),
-           cD = aD.length();
-         aD.normalizeFromLength(cD);
- ... (16 more removed lines; see GitHub link above)
+       _enqueue(UU) {
+         var pU;
+         if (this._instance.optedOut) return;
+         const aU = null !== (pU = this._instance.getPersistedProperty(ha.LogsQueue)) && void 0 !== pU ? pU : [];
+         this._maxQueueSize > aU.length || (aU.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), aU.push(UU), this._instance.setPersistedProperty(ha.LogsQueue, aU), this._maxBufferSize > aU.length || this._retryAfter.isOpen()  … [truncated]
```

#### 111. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2807-L2812` → after: `L2072-L2073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2072-L2073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2072-L2073) · [Before (L2807-L2812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2807-L2812)

```diff
-       isInFrustum(DD) {
-         const ED = this.centerWorld,
-           aD = this.radiusWorld;
-         for (let cD = 0; cD < 6; cD++)
-           if (DD[cD].dotCoordinate(ED) <= -aD) return !1;
-         return !0
+       _armFlushTimer() {
+         this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
```

#### 112. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2814-L2818` → after: `L2075-L2076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2075-L2076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2075-L2076) · [Before (L2814-L2818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2814-L2818)

```diff
-       isCenterInFrustum(DD) {
-         const ED = this.centerWorld;
-         for (let aD = 0; aD < 6; aD++)
-           if (DD[aD].dotCoordinate(ED) < 0) return !1;
-         return !0
+       _nextFlushDelay() {
+         return Math.max(zd(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
```

#### 113. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2820-L2822` → after: `L2078-L2080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2078-L2080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2078-L2080) · [Before (L2820-L2822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2820-L2822)

```diff
-       intersectsPoint(DD) {
-         const ED = mD.p.DistanceSquared(this.centerWorld, DD);
-         return !(this.radiusWorld * this.radiusWorld < ED)
+       _hasQueuedRecords() {
+         const UU = this._instance.getPersistedProperty(ha.LogsQueue);
+         return !!UU && UU.length > 0
```

#### 114. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2824-L2827` → after: `L2082-L2088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2082-L2088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2082-L2088) · [Before (L2824-L2827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2824-L2827)

```diff
-       static Intersects(DD, ED) {
-         const aD = mD.p.DistanceSquared(DD.centerWorld, ED.centerWorld),
-           cD = DD.radiusWorld + ED.radiusWorld;
-         return !(cD * cD < aD)
+       shutdown(UU) {
+         var pU = this;
+         return ta((function*() {
+           pU._flushTimer.clear();
+           const aU = pU.flush().catch((() => {}));
+           void 0 !== UU ? yield Mc(aU, UU): yield aU
+         }))()
```

#### 115. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2829-L2832` → after: `L2090-L2106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2090-L2106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2090-L2106) · [Before (L2829-L2832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2829-L2832)

```diff
-       static CreateFromCenterAndRadius(DD, ED, aD) {
-         this._TmpVector3[0].ODD(DD), this._TmpVector3[1].copyFromFloats(0, 0, ED), this._TmpVector3[2].ODD(DD), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].subtractInPlace(this._TmpVector3[1]);
-         const cD = new vD(this._TmpVector3[0], this._TmpVector3[2]);
-         return cD._worldMatrix = aD || mD.e.Identity(), cD
+       flushWithTimeout(UU) {
+         var pU = this;
+         return ta((function*() {
+           const aU = pU.flush();
+           yield Mc(aU, UU, (() => {
+             aU.catch((() => {}))
+           }))
+         }))()
+       }
+       _flushInBackground() {
+         this.flush().then((() => {
+           this._consecutiveFlushFailures = 0, this._flushJitter = 1
+         }), (UU => {
+           this._consecutiveFlushFailures++, this._flushJitter = xd(), this._logger.error("PostHog logs flush failed:", UU)
+         })).finally((() => {
+           !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
+ ... (1 more added lines; see GitHub link above)
```

#### 116. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2835-L2850` → after: `L2114-L2119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2114-L2119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2114-L2119) · [Before (L2835-L2850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2835-L2850)

```diff
-     vD._TmpVector3 = (0, cD.e)(3, mD.p.Zero);
-     const nD = {
-         min: 0,
-         max: 0
-       },
-       sD = {
-         min: 0,
-         max: 0
-       },
-       ID = (DD, ED, aD) => {
-         const cD = mD.p.Dot(ED.centerWorld, DD),
-           kD = Math.abs(mD.p.Dot(ED.directions[0], DD)) * ED.extendSize.x + Math.abs(mD.p.Dot(ED.directions[1], DD)) * ED.extendSize.y + Math.abs(mD.p.Dot(ED.directions[2], DD)) * ED.extendSize.z;
-         aD.min = cD - kD, aD.max = cD + kD
-       },
-       uD = (DD, ED, aD) => (ID(DD, ED, nD), ID(DD, aD, sD), !(nD.min > sD.max || sD.min > nD.max));
-     class yD {
+ 
+     function Nd(UU, pU, aU, EU) {
+       let cU = "";
+       return EU && (cU = Object.keys(EU).sort().map((UU => `${JSON.stringify(UU)}:${JSON.stringify(EU[UU])}`)).join(",")), `${UU}\0${pU}\0${null!=aU?aU:""}\0${cU}`
+     }
+     var Ld = class {
```

#### 117. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2852-L2867` → after: `L2121-L2123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2121-L2123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2121-L2123) · [Before (L2852-L2867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2852-L2867)

```diff
-         this._isLocked = !1, this.boundingBox = new TD(DD, ED, aD), this.boundingSphere = new vD(DD, ED, aD)
-       }
-       reConstruct(DD, ED, aD) {
-         this.boundingBox.reConstruct(DD, ED, aD), this.boundingSphere.reConstruct(DD, ED, aD)
-       }
-       get minimum() {
-         return this.boundingBox.minimum
-       }
-       get maximum() {
-         return this.boundingBox.maximum
-       }
-       get isLocked() {
-         return this._isLocked
-       }
-       set isLocked(DD) {
-         this._isLocked = DD
+         this._instance = UU, this._config = pU, this._logger = aU, this._series = new Map, this._flushTimer = new Zd((() => this.flush().catch((UU => {
+           this._logger.error("Metrics flush failed:", UU)
+         })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new Hc, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
```

#### 118. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2869-L2889` → after: `L2125-L2134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2125-L2134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2125-L2134) · [Before (L2869-L2889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2869-L2889)

```diff
-       update(DD) {
-         this._isLocked || (this.boundingBox._update(DD), this.boundingSphere._update(DD))
-       }
-       centerOn(DD, ED) {
-         const aD = yD._TmpVector3[0].ODD(DD).subtractInPlace(ED),
-           cD = yD._TmpVector3[1].ODD(DD).addInPlace(ED);
-         return this.boundingBox.reConstruct(aD, cD, this.boundingBox.getWorldMatrix()), this.boundingSphere.reConstruct(aD, cD, this.boundingBox.getWorldMatrix()), this
-       }
-       encapsulate(DD) {
-         const ED = mD.p.Minimize(this.minimum, DD),
-           aD = mD.p.Maximize(this.maximum, DD);
-         return this.reConstruct(ED, aD, this.boundingBox.getWorldMatrix()), this
-       }
-       encapsulateBoundingInfo(DD) {
-         const ED = mD.l.Matrix[0];
-         this.boundingBox.getWorldMatrix().invertToRef(ED);
- ... (5 more removed lines; see GitHub link above)
+       count(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           aU = arguments.length > 2 ? arguments[2] : void 0;
+         this._capture({
+           name: UU,
+           type: "count",
+           value: pU,
+           unit: null == aU ? void 0 : aU.unit,
+           attributes: null == aU ? void 0 : aU.attributes
+         })
```

#### 119. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2891-L2895` → after: `L2136-L2143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2136-L2143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2136-L2143) · [Before (L2891-L2895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2891-L2895)

```diff
-       isInFrustum(DD) {
-         let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         if ((2 === ED || 3 === ED) && this.boundingSphere.isCenterInFrustum(DD)) return !0;
-         if (!this.boundingSphere.isInFrustum(DD)) return !1;
-         return !(1 !== ED && 3 !== ED) || this.boundingBox.isInFrustum(DD)
+       gauge(UU, pU, aU) {
+         this._capture({
+           name: UU,
+           type: "gauge",
+           value: pU,
+           unit: null == aU ? void 0 : aU.unit,
+           attributes: null == aU ? void 0 : aU.attributes
+         })
```

#### 120. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2897-L2899` → after: `L2145-L2152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2145-L2152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2145-L2152) · [Before (L2897-L2899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2897-L2899)

```diff
-       get diagonalLength() {
-         const DD = this.boundingBox;
-         return DD.maximumWorld.subtractToRef(DD.minimumWorld, yD._TmpVector3[0]).length()
+       histogram(UU, pU, aU) {
+         this._capture({
+           name: UU,
+           type: "histogram",
+           value: pU,
+           unit: null == aU ? void 0 : aU.unit,
+           attributes: null == aU ? void 0 : aU.attributes
+         })
```

#### 121. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2901-L2902` → after: `L2154-L2167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2154-L2167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2154-L2167) · [Before (L2901-L2902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2901-L2902)

```diff
-       isCompletelyInFrustum(DD) {
-         return this.boundingBox.isCompletelyInFrustum(DD)
+       flush() {
+         var UU = this;
+         const pU = this._flushPromise,
+           aU = function() {
+             var aU = ta((function*() {
+               pU && (yield pU.catch((() => {}))), yield UU._doFlush()
+             }));
+             return function() {
+               return aU.apply(this, arguments)
+             }
+           }()().finally((() => {
+             this._flushPromise === aU && (this._flushPromise = null)
+           }));
+         return this._flushPromise = aU, aU
```

#### 122. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2904-L2905` → after: `L2169-L2172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2169-L2172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2169-L2172) · [Before (L2904-L2905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2904-L2905)

```diff
-       _checkCollision(DD) {
-         return DD._canDoCollision(this.boundingSphere.centerWorld, this.boundingSphere.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
+       drainWindow() {
+         if (0 === this._series.size) return null;
+         const UU = this._series;
+         return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(UU)
```

#### 123. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2907-L2908` → after: `L2174-L2202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2174-L2202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2174-L2202) · [Before (L2907-L2908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2907-L2908)

```diff
-       intersectsPoint(DD) {
-         return !!this.boundingSphere.centerWorld && (!!this.boundingSphere.intersectsPoint(DD) && !!this.boundingBox.intersectsPoint(DD))
+       reset() {
+         this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Se … [truncated]
+       }
+       _capture(UU) {
+         if (this._instance.isDisabled || this._instance.optedOut) return;
+         const pU = this._runBeforeSend(UU);
+         if (null === pU) return;
+         if (!pU.name || "string" != typeof pU.name) return void this._logger.warn("Dropping metric with empty name");
+         if ("number" != typeof pU.value || !Number.isFinite(pU.value)) return void this._logger.warn(`Dropping metric '${pU.name}': value must be a finite number`);
+         if ("count" === pU.type && 0 > pU.value) return void this._logger.warn(`Dropping count '${pU.name}': counters are monotonic, value must be >= 0`);
+         let aU, EU;
+         try {
+           aU = pU.attributes ? rc({}, pU.attributes) : void 0, EU = Nd(pU.type, pU.name, pU.unit, aU)
+         } catch (UU) {
+           return void this._logger.warn(`Dropping metric '${pU.name}': attributes could not be serialized`, UU)
+         }
+ ... (13 more added lines; see GitHub link above)
```

#### 124. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2910-L2916` → after: `L2204-L2205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2204-L2205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2204-L2205) · [Before (L2910-L2916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2910-L2916)

```diff
-       intersects(DD, ED) {
-         if (!vD.Intersects(this.boundingSphere, DD.boundingSphere)) return !1;
-         if (!TD.Intersects(this.boundingBox, DD.boundingBox)) return !1;
-         if (!ED) return !0;
-         const aD = this.boundingBox,
-           cD = DD.boundingBox;
-         return !!uD(aD.directions[0], aD, cD) && (!!uD(aD.directions[1], aD, cD) && (!!uD(aD.directions[2], aD, cD) && (!!uD(cD.directions[0], aD, cD) && (!!uD(cD.directions[1], aD, cD) && (!!uD(cD.directions[2], aD, cD) && (!!uD(mD.p.Cross(aD.directions[0], cD.directions[0]), aD … [truncated]
+       _admitNewSeries() {
+         return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribut … [truncated]
```

#### 125. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2918-L2945` → after: `L2207-L2230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2207-L2230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2207-L2230) · [Before (L2918-L2945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2918-L2945)

```diff
-     }
-     yD._TmpVector3 = (0, cD.e)(2, mD.p.Zero)
-   },
-   44229: (DD, ED, aD) => {
-     aD.d(ED, {
-       d: () => kD
-     });
-     var cD = aD(44162);
-     let mD = !1;
- 
-     function kD() {
-       mD || (mD = !0, cD.b.prototype.getRenderPassNames = function() {
-         return this._renderPassNames
-       }, cD.b.prototype.getCurrentRenderPassName = function() {
-         return this._renderPassNames[this.currentRenderPassId]
-       }, cD.b.prototype.createRenderPassId = function(DD) {
- ... (12 more removed lines; see GitHub link above)
+       _fold(UU, pU) {
+         switch (UU.type) {
+           case "count":
+             var aU;
+             UU.total = (null !== (aU = UU.total) && void 0 !== aU ? aU : 0) + pU;
+             break;
+           case "gauge":
+             UU.last = pU;
+             break;
+           case "histogram": {
+             UU.hist || (UU.hist = {
+               count: 0,
+               sum: 0,
+               min: pU,
+               max: pU,
+               bucketCounts: new Array(ud.length + 1).fill(0)
+ ... (8 more added lines; see GitHub link above)
```

#### 126. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2982-L3004` → after: `L2234-L2244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2234-L2244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2234-L2244) · [Before (L2982-L3004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L2982-L3004)

```diff
-       isValid(DD) {
-         return !0
-       }
-       process(DD, ED, aD) {
-         let cD = "";
-         if (this.line) {
-           let aD = this.line;
-           const mD = ED.processor;
-           if (mD) {
-             mD.lineProcessor && (aD = mD.lineProcessor(aD, ED.isFragment, ED.processingContext));
-             const cD = ED.processor?.attributeKeywordName ?? "attribute",
-               kD = ED.isFragment && ED.processor?.varyingFragmentKeywordName ? ED.processor?.varyingFragmentKeywordName : !ED.isFragment && ED.processor?.varyingVertexKeywordName ? ED.processor?.varyingVertexKeywordName : "varying";
-             if (!ED.isFragment && mD.attributeProcessor && this.line.startsWith(cD)) aD = mD.attributeProcessor(this.line, DD, ED.processingContext);
-             else if (mD.varyingProcessor && (mD.varyingCheck?.(this.line, ED.isFragment) || !mD.varyingCheck && this.line.startsWith(kD))) aD = mD.varyingProcessor(this.line, ED.isFragment, DD, ED.processingContext);
-             else if (mD.uniformProcessor && mD.uniformRegexp && mD.uniformRegexp.test(this.line)) ED.lookForClosingBracketForUniformBuffer || (aD = mD.uniformProcessor(this.line, ED.isFragment, DD, ED.processingContext));
-             else if (mD.uniformBufferProcessor && mD.uniformBufferRegexp && mD.uniformBufferRegexp.test(this.line)) ED.lookForClosingBracketForUniformBuffer || (aD = mD.uniformBufferProcessor(this.line, ED.isFragment, ED.processingContext), ED.lookForClosingBracketForUniformBuffe … [truncated]
- ... (7 more removed lines; see GitHub link above)
+       _runBeforeSend(UU) {
+         const pU = this._config.beforeSend;
+         if (!pU) return UU;
+         const aU = Ta(pU) ? pU : [pU];
+         let EU = UU;
+         for (const cU of aU) try {
+           const UU = cU(EU);
+           if (!UU) return this._logger.info("Metric was rejected in beforeSend function"), null;
+           EU = UU
+         } catch (UU) {
+           return this._logger.error("Error in beforeSend function for metric:", UU), null
```

#### 127. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3006-L3007` → after: `L2246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2246) · [Before (L3006-L3007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3006-L3007)

```diff
-         for (const mD of this.children) cD += mD.process(DD, ED, aD);
-         return this.additionalDefineKey && (DD[this.additionalDefineKey] = this.additionalDefineValue || "true", aD[this.additionalDefineKey] = DD[this.additionalDefineKey]), cD
+         return EU
```

#### 128. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3009-L3012` → after: `L2248-L2249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2248-L2249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2248-L2249) · [Before (L3009-L3012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3009-L3012)

```diff
-     }
-     class mD {
-       constructor() {
-         this._lines = []
+       _armFlushTimer() {
+         this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
```

#### 129. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3014-L3015` → after: `L2251-L2252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2251-L2252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2251-L2252) · [Before (L3014-L3015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3014-L3015)

```diff
-       get currentLine() {
-         return this._lines[this.lineIndex]
+       _nextFlushDelay() {
+         return Math.max(zd(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
```

#### 130. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3017-L3018` → after: `L2254-L2291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2254-L2291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2254-L2291) · [Before (L3017-L3018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3017-L3018)

```diff
-       get canRead() {
-         return this.lineIndex < this._lines.length - 1
+       _doFlush() {
+         var UU = this;
+         return ta((function*() {
+           if (UU._flushTimer.clear(), 0 === UU._series.size) return;
+           const pU = UU._series;
+           UU._series = new Map, UU._seriesCapWarned = !1, UU._typeByName = new Map, UU._typeCollisionWarned = new Set;
+           const aU = UU._generation,
+             EU = yield UU._instance._sendMetricsBatch(UU._buildPayload(pU));
+           if (aU === UU._generation) switch (UU._retryAfter.record(EU), "retry-later" === EU.kind ? (UU._consecutiveFlushFailures++, UU._flushJitter = xd()) : (UU._consecutiveFlushFailures = 0, UU._flushJitter = 1), UU._flushTimer.pending && UU._flushTimer.arm(UU._nextFlushDelay( … [truncated]
+             case "ok":
+               return;
+             case "retry-later":
+               return UU._mergeWindowBack(pU), void UU._flushTimer.armNoEarlierThan(UU._nextFlushDelay());
+             case "too-large":
+               return void UU._logger.warn("Metrics batch exceeded the server size limit and was dropped");
+             case "fatal":
+ ... (22 more added lines; see GitHub link above)
```

#### 131. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3020-L3043` → after: `L2293-L2343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2293-L2343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2293-L2343) · [Before (L3020-L3043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3020-L3043)

```diff
-       set lines(DD) {
-         this._lines.length = 0;
-         for (const ED of DD) {
-           if (!ED || "\r" === ED) continue;
-           if ("#" === ED[0]) {
-             this._lines.push(ED);
-             continue
-           }
-           const DD = ED.trim();
-           if (!DD) continue;
-           if (DD.startsWith("//")) {
-             this._lines.push(ED);
-             continue
-           }
-           const aD = DD.indexOf(";");
-           if (-1 === aD) this._lines.push(DD);
- ... (8 more removed lines; see GitHub link above)
+       _buildMetrics(UU) {
+         const pU = Yd(Date.now()),
+           aU = new Map;
+         for (const dU of UU.values()) {
+           var EU;
+           const UU = Nd(dU.type, dU.name, dU.unit, void 0);
+           let HU = aU.get(UU);
+           HU || (HU = rc({
+             name: dU.name
+           }, dU.unit && {
+             unit: dU.unit
+           }), "count" === dU.type ? HU.sum = {
+             aggregationTemporality: 1,
+             isMonotonic: !0,
+             dataPoints: []
+           } : "gauge" === dU.type ? HU.gauge = {
+ ... (35 more added lines; see GitHub link above)
```

#### 132. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3046-L3051` → after: `L2347-L2363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2347-L2363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2347-L2363) · [Before (L3046-L3051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3046-L3051)

```diff
-     }
-     class kD extends cD {
-       process(DD, ED, aD) {
-         for (let cD = 0; cD < this.children.length; cD++) {
-           const mD = this.children[cD];
-           if (mD.isValid(DD)) return mD.process(DD, ED, aD)
+       _mergeWindowBack(UU) {
+         for (const [EU, cU] of UU) {
+           const UU = this._series.get(EU);
+           if (UU) switch (UU.windowStartMs = Math.min(UU.windowStartMs, cU.windowStartMs), UU.type) {
+             case "count":
+               var pU, aU;
+               UU.total = (null !== (pU = UU.total) && void 0 !== pU ? pU : 0) + (null !== (aU = cU.total) && void 0 !== aU ? aU : 0);
+               break;
+             case "gauge":
+               break;
+             case "histogram":
+               if (cU.hist)
+                 if (UU.hist) {
+                   UU.hist.count += cU.hist.count, UU.hist.sum += cU.hist.sum, UU.hist.min = Math.min(UU.hist.min, cU.hist.min), UU.hist.max = Math.max(UU.hist.max, cU.hist.max);
+                   for (let pU = 0; UU.hist.bucketCounts.length > pU; pU++) UU.hist.bucketCounts[pU] += cU.hist.bucketCounts[pU]
+                 } else UU.hist = cU.hist
+ ... (1 more added lines; see GitHub link above)
```

#### 133. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3065-L3082` → after: `L2366-L2380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2366-L2380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2366-L2380) · [Before (L3065-L3082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3065-L3082)

```diff
-       static postfixToInfix(DD) {
-         const ED = [];
-         for (const aD of DD)
-           if (void 0 === vD._OperatorPriority[aD]) ED.push(aD);
-           else {
-             const DD = ED[ED.length - 1],
-               cD = ED[ED.length - 2];
-             ED.length -= 2, ED.push(`(${cD}${aD}${DD})`)
-           } return ED[ED.length - 1]
-       }
-       static infixToPostfix(DD) {
-         const ED = vD._InfixToPostfixCache.get(DD);
-         if (ED) return ED.accessTime = Date.now(), ED.result;
-         if (!DD.includes("&&") && !DD.includes("||") && !DD.includes(")") && !DD.includes("(")) return [DD];
-         const aD = [];
-         let cD = -1;
- ... (2 more removed lines; see GitHub link above)
+     };
+     const Gd = function(UU) {
+         let {
+           debugEnabled: pU
+         } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const aU = {
+           _log(aU) {
+             let EU;
+             try {
+               EU = typeof window > "u" ? void 0 : window
+             } catch (UU) {
+               return
+             }
+             for (var XU = arguments.length, dU = new Array(XU > 1 ? XU - 1 : 0), HU = 1; HU < XU; HU++) dU[HU - 1] = arguments[HU];
+             EU && (cU.DEBUG || EU.POSTHOG_DEBUG || pU) && !la(EU.console) && EU.console && ("__rrweb_original__" in EU.console[aU] ? EU.console[aU].__rrweb_original__ : EU.console[aU])(UU, ...dU)
```

#### 134. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3084-L3085` → after: `L2382-L2384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2382-L2384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2382-L2384) · [Before (L3084-L3085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3084-L3085)

```diff
-           kD = DD => {
-             cD < vD._Stack.length - 1 && (vD._Stack[++cD] = DD)
+           debug() {
+             for (var UU = arguments.length, pU = new Array(UU), EU = 0; EU < UU; EU++) pU[EU] = arguments[EU];
+             aU._log("debug", ...pU)
```

#### 135. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3087-L3134` → after: `L2386-L2413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2386-L2413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2386-L2413) · [Before (L3087-L3134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3087-L3134)

```diff
-           TD = () => vD._Stack[cD],
-           nD = () => -1 === cD ? "!!INVALID EXPRESSION!!" : vD._Stack[cD--];
-         let sD = 0,
-           ID = "";
-         for (; sD < DD.length;) {
-           const ED = DD.charAt(sD),
-             uD = sD < DD.length - 1 ? DD.substring(sD, 2 + sD) : "";
-           if ("(" === ED) ID = "", kD(ED);
-           else if (")" === ED) {
-             for (mD(); - 1 !== cD && "(" !== TD();) aD.push(nD());
-             nD()
-           } else if (vD._OperatorPriority[uD] > 1) {
-             for (mD(); - 1 !== cD && vD._OperatorPriority[TD()] >= vD._OperatorPriority[uD];) aD.push(nD());
-             kD(uD), sD++
-           } else ID += ED;
-           sD++
- ... (32 more removed lines; see GitHub link above)
+           info() {
+             for (var UU = arguments.length, pU = new Array(UU), EU = 0; EU < UU; EU++) pU[EU] = arguments[EU];
+             aU._log("log", ...pU)
+           },
+           warn() {
+             for (var UU = arguments.length, pU = new Array(UU), EU = 0; EU < UU; EU++) pU[EU] = arguments[EU];
+             aU._log("warn", ...pU)
+           },
+           error() {
+             for (var UU = arguments.length, pU = new Array(UU), EU = 0; EU < UU; EU++) pU[EU] = arguments[EU];
+             aU._log("error", ...pU)
+           },
+           critical() {
+             for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
+             console.error(UU, ...aU)
+           },
+ ... (12 more added lines; see GitHub link above)
```

#### 136. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3136-L3139` → after: `L2415-L2435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2415-L2435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2415-L2435) · [Before (L3136-L3139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3136-L3139)

```diff
-     class ID extends vD {
-       isTrue(DD) {
-         return this.leftOperand.isTrue(DD) && this.rightOperand.isTrue(DD)
-       }
+ 
+     function Qd(UU, pU) {
+       if (!Ia(UU))
+         if (Ta(UU)) UU.forEach(pU);
+         else if ((UU => UU instanceof FormData)(UU)) UU.forEach(((UU, aU) => pU(UU, aU)));
+       else
+         for (const aU in UU) Ca.call(UU, aU) && pU(UU[aU], aU)
+     }
+     const td = function(UU) {
+       for (var pU = arguments.length, aU = new Array(pU > 1 ? pU - 1 : 0), EU = 1; EU < pU; EU++) aU[EU - 1] = arguments[EU];
+       for (const cU of aU)
+         for (const pU in cU) void 0 !== cU[pU] && (UU[pU] = cU[pU]);
+       return UU
+     };
+ 
+     function Jd(UU) {
+ ... (5 more added lines; see GitHub link above)
```

#### 137. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3141-L3170` → after: `L2437-L2444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2437-L2444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2437-L2444) · [Before (L3141-L3170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3141-L3170)

```diff
-     class uD extends vD {
-       constructor(DD, ED, aD) {
-         super(), this.define = DD, this.operand = ED, this.testValue = aD
-       }
-       toString() {
-         return `${this.define} ${this.operand} ${this.testValue}`
-       }
-       isTrue(DD) {
-         let ED = !1;
-         const aD = parseInt(void 0 != DD[this.define] ? DD[this.define] : this.define),
-           cD = parseInt(void 0 != DD[this.testValue] ? DD[this.testValue] : this.testValue);
-         if (isNaN(aD) || isNaN(cD)) return !1;
-         switch (this.operand) {
-           case ">":
-             ED = aD > cD;
-             break;
- ... (14 more removed lines; see GitHub link above)
+     const yd = function(UU) {
+         return function() {
+           try {
+             for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
+             return UU.apply(this, aU)
+           } catch (UU) {
+             Sd.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), Sd.critical(UU)
+           }
```

#### 138. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3172-L3173` → after: `L2446-L2459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2446-L2459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2446-L2459) · [Before (L3172-L3173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3172-L3173)

```diff
-         return ED
-       }
+       },
+       kd = function(UU) {
+         const pU = {};
+         return Qd(UU, (function(UU, aU) {
+           (Ra(UU) && UU.length > 0 || Za(UU)) && (pU[aU] = UU)
+         })), pU
+       };
+ 
+     function od(UU) {
+       const pU = rc({}, UU);
+       for (const aU of ["name", "message", "stack", "cause", "errors"]) try {
+         aU in UU && (pU[aU] = UU[aU])
+       } catch (UU) {}
+       return pU
```

#### 139. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3175-L3184` → after: `L2461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2461) · [Before (L3175-L3184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3175-L3184)

```diff
-     var yD = aD(44141),
-       SD = aD(44133);
-     const CD = /defined\s*?\((.+?)\)/g,
-       FD = /defined\s*?\[(.+?)\]/g,
-       jD = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
-       VD = /__decl__/,
-       eD = /light\{X\}.(\w*)/g,
-       bD = /\{X\}/g,
-       WD = [],
-       wD = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;
+     const gd = ["herokuapp.com", "vercel.app", "netlify.app"];
```

#### 140. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3187` → after: `L2464-L2469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2464-L2469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2464-L2469) · [Before (L3187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3187)

```diff
-       DD.processor && DD.processor.initializeShaders && DD.processor.initializeShaders(DD.processingContext)
+       const pU = null == UU ? void 0 : UU.hostname;
+       if (!Ra(pU)) return !1;
+       const aU = pU.split(".").slice(-2).join(".");
+       for (const EU of gd)
+         if (aU === EU) return !1;
+       return !0
```

#### 141. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3191-L3212` → after: `L2473-L2480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2473-L2480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2473-L2480) · [Before (L3191-L3212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3191-L3212)

```diff
-       ED.processor?.preProcessShaderCode && (DD = ED.processor.preProcessShaderCode(DD, ED.isFragment)), rD(DD, ED, (DD => {
-         ED.processCodeAfterIncludes && (DD = ED.processCodeAfterIncludes(ED.isFragment ? "fragment" : "vertex", DD, ED.defines));
-         const mD = function(DD, ED, aD) {
-           let cD = function(DD, ED) {
-             if (ED.processor?.noPrecision) return DD;
-             const aD = ED.shouldUseHighPrecisionShader; - 1 === DD.indexOf("precision highp float") ? DD = aD ? "precision highp float;\n" + DD : "precision mediump float;\n" + DD : aD || (DD = DD.replace("precision highp float", "precision mediump float"));
-             return DD
-           }(DD, ED);
-           if (!ED.processor) return cD;
-           if (0 === ED.processor.shaderLanguage && -1 !== cD.indexOf("#version 3") && (cD = cD.replace("#version 300 es", ""), !ED.processor.parseGLES3)) return cD;
-           const mD = ED.defines,
-             kD = QD(ED, aD);
-           ED.processor.preProcessor && (cD = ED.processor.preProcessor(cD, mD, kD, ED.isFragment, ED.processingContext));
-           const TD = {};
-           cD = HD(cD, kD, ED, TD), ED.processor.postProcessor && (cD = ED.processor.postProcessor(cD, mD, ED.isFragment, ED.processingContext, aD ? {
-             drawBuffersExtensionDisabled: !aD.getCaps().drawBuffersExtension
- ... (6 more removed lines; see GitHub link above)
+       const {
+         capture: cU = !1,
+         passive: XU = !0
+       } = null != EU ? EU : {};
+       null == UU || UU.addEventListener(pU, aU, {
+         capture: cU,
+         passive: XU
+       })
```

#### 142. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3215-L3219` → after: `L2483-L2484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2483-L2484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2483-L2484) · [Before (L3215-L3219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3215-L3219)

```diff
-     function PD(DD, ED, aD) {
-       return aD.processor && aD.processor.finalizeShaders ? aD.processor.finalizeShaders(DD, ED, aD.processingContext) : {
-         vertexCode: DD,
-         fragmentCode: ED
-       }
+     function Od(UU) {
+       return "ph_toolbar_internal" === UU.name
```

#### 143. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3221-L3265` → after: `L2486-L2525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2486-L2525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2486-L2525) · [Before (L3221-L3265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3221-L3265)

```diff
- 
-     function ND(DD) {
-       const ED = /defined\((.+)\)/.exec(DD);
-       if (ED && ED.length) return new nD(ED[1].trim(), "!" === DD[0]);
-       const aD = ["==", "!=", ">=", "<=", "<", ">"];
-       let cD = "",
-         mD = 0;
-       for (cD of aD)
-         if (mD = DD.indexOf(cD), mD > -1) break;
-       if (-1 === mD) return new nD(DD);
-       const kD = DD.substring(0, mD).trim(),
-         TD = DD.substring(mD + cD.length).trim();
-       return new uD(kD, cD, TD)
-     }
- 
-     function GD(DD, ED) {
- ... (29 more removed lines; see GitHub link above)
+     const UH = UU => {
+       if (Ua) {
+         try {
+           const pU = UU + "=",
+             aU = Ua.cookie.split(";").filter((UU => UU.length));
+           for (let UU = 0; aU.length > UU; UU++) {
+             let EU = aU[UU];
+             for (;
+               " " == EU.charAt(0);) EU = EU.substring(1, EU.length);
+             if (0 === EU.indexOf(pU)) return decodeURIComponent(EU.substring(pU.length, EU.length))
+           }
+         } catch (UU) {}
+         return null
+       }
+     };
+     Math.trunc || (Math.trunc = function(UU) {
+ ... (24 more added lines; see GitHub link above)
```

#### 144. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3267-L3269` → after: `L2527-L2562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2527-L2562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2527-L2562) · [Before (L3267-L3269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3267-L3269)

```diff
-         if ("#elif" === TD) {
-           const DD = GD(kD, 5);
-           ED.children.push(DD), aD = DD
+         compareTo(UU) {
+           for (let pU = 0; 16 > pU; pU++) {
+             const aU = this.bytes[pU] - UU.bytes[pU];
+             if (0 !== aU) return Math.sign(aU)
+           }
+           return 0
+         }
+       },
+       aH = class {
+         generate() {
+           const UU = this.generateOrAbort();
+           if (!la(UU)) return UU;
+           {
+             this._timestamp = 0;
+             const UU = this.generateOrAbort();
+             if (la(UU)) throw new Error("Could not generate UUID after timestamp reset");
+ ... (20 more added lines; see GitHub link above)
```

#### 145. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3272-L3305` → after: `L2575-L2634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2575-L2634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2575-L2634) · [Before (L3272-L3305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3272-L3305)

```diff
-     }
- 
-     function KD(DD, ED, aD) {
-       for (; DD.canRead;) {
-         DD.lineIndex++;
-         const mD = DD.currentLine;
-         if (mD.indexOf("#") >= 0) {
-           const cD = wD.exec(mD);
-           if (cD && cD.length) {
-             switch (cD[0]) {
-               case "#ifdef": {
-                 const cD = new kD;
-                 ED.children.push(cD);
-                 const TD = GD(mD, 6);
-                 cD.children.push(TD), tD(DD, cD, TD, aD);
-                 break
- ... (18 more removed lines; see GitHub link above)
+       constructor() {
+         this._buffer = new Uint32Array(8), this._cursor = 1 / 0
+       }
+     };
+     let XH;
+     const dH = () => HH().toString(),
+       HH = () => (XH || (XH = new aH)).generate();
+     let sH = "";
+     const hH = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
+     let DH = null;
+     const vH = {
+       _is_supported() {
+         if (!Pa(DH)) return DH;
+         if (DH = !1, Ua) try {
+           const UU = `__ph_cookie_support_${dH()}`;
+           vH._set(UU, "xyz"), DH = '"xyz"' === UH(UU), vH._remove(UU)
+ ... (44 more added lines; see GitHub link above)
```

#### 146. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3308` → after: `L2638-L2642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2638-L2642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2638-L2642) · [Before (L3308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3308)

```diff
-             continue
+             return ""
+           }(Ua.location.hostname, EU);
+           if (aU) {
+             const UU = new Date;
+             UU.setTime(UU.getTime() + 864e5 * aU), XU = "; expires=" + UU.toUTCString()
```

#### 147. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3311-L3314` → after: `L2650-L2655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2650-L2655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2650-L2655) · [Before (L3311-L3314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3311-L3314)

```diff
-         const TD = new cD;
-         if (TD.line = mD, ED.children.push(TD), "#" === mD[0] && "d" === mD[1]) {
-           const DD = mD.replace(";", "").split(" ");
-           TD.additionalDefineKey = DD[1], 3 === DD.length && (TD.additionalDefineValue = DD[2])
+       },
+       _remove(UU, pU) {
+         if ((null == Ua ? void 0 : Ua.cookie) && (!pU || !Pa(UH(UU)))) try {
+           vH._set(UU, "", -1, pU)
+         } catch (UU) {
+           return
```

#### 148. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3317-L3356` → after: `L2658-L2669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2658-L2669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2658-L2669) · [Before (L3317-L3356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3317-L3356)

```diff
-       return !1
-     }
- 
-     function HD(DD, ED, aD, kD) {
-       const TD = new cD,
-         vD = new mD;
-       return vD.lineIndex = -1, vD.lines = DD.split("\n"), KD(vD, TD, kD), TD.process(ED, aD, kD)
-     }
- 
-     function QD(DD, ED) {
-       const aD = DD.defines,
-         cD = {};
-       for (const mD of aD) {
-         const DD = mD.replace("#define", "").replace(";", "").trim().split(" ");
-         cD[DD[0]] = DD.length > 1 ? DD[1] : ""
-       }
- ... (24 more removed lines; see GitHub link above)
+     };
+     let AH = null;
+     const nH = {
+         _is_supported() {
+           if (!Pa(AH)) return AH;
+           let UU = !0;
+           if (la(mp)) UU = !1;
+           else try {
+             const pU = "__mplssupport__";
+             nH._set(pU, "xyz"), '"xyz"' !== nH._get(pU) && (UU = !1), nH._remove(pU)
+           } catch (cU) {
+             UU = !1
```

#### 149. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3358-L3367` → after: `L2671-L2680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2671-L2680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2671-L2680) · [Before (L3358-L3367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3358-L3367)

```diff
-           if (vD[4]) {
-             const DD = vD[5];
-             if (-1 !== DD.indexOf("..")) {
-               const cD = DD.split(".."),
-                 mD = parseInt(cD[0]);
-               let kD = parseInt(cD[1]),
-                 TD = aD.slice(0);
-               aD = "", isNaN(kD) && (kD = ED.indexParameters[cD[1]]);
-               for (let DD = mD; DD < kD; DD++) ED.supportsUniformBuffers || (TD = TD.replace(eD, ((DD, ED) => ED + "{X}"))), aD += TD.replace(bD, DD.toString()) + "\n"
-             } else ED.supportsUniformBuffers || (aD = aD.replace(eD, ((DD, ED) => ED + "{X}"))), aD = aD.replace(bD, DD)
+           return UU || Sd.error("localStorage unsupported; falling back to cookie store"), AH = UU, UU
+         },
+         _error(UU) {
+           Sd.error("localStorage error: " + UU)
+         },
+         _get(UU) {
+           try {
+             return null == mp ? void 0 : mp.localStorage.getItem(UU)
+           } catch (UU) {
+             nH._error(UU)
```

#### 150. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3369-L3373` → after: `L2682-L2702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2682-L2702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2682-L2702) · [Before (L3369-L3373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3369-L3373)

```diff
-           const cD = [];
-           for (const DD of mD) {
-             const ED = DD.split(vD[0]);
-             for (let DD = 0; DD < ED.length - 1; DD++) cD.push(ED[DD]), cD.push(aD);
-             cD.push(ED[ED.length - 1])
+           return null
+         },
+         _parse(UU) {
+           try {
+             return JSON.parse(nH._get(UU)) || {}
+           } catch (UU) {}
+           return null
+         },
+         _set(UU, pU) {
+           try {
+             return null == mp || mp.localStorage.setItem(UU, JSON.stringify(pU)), !0
+           } catch (UU) {
+             nH._error(UU)
+           }
+           return !1
+         },
+ ... (5 more added lines; see GitHub link above)
```

#### 151. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3377-L3381` → after: `L2705-L2771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2705-L2771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2705-L2771) · [Before (L3377-L3381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3377-L3381)

```diff
-       }
-       WD.length = 0;
-       const TD = mD.join("");
-       kD ? rD(TD.toString(), ED, aD) : aD(TD)
-     }
+       },
+       MH = [KU, HU, nU, sU, CU, vU, DU, hU, VU],
+       KH = [lU, qU, wU, OU, lp, qp, ZU, Cp],
+       VH = UU => UU + "_cpm",
+       bH = ["__proto__", "constructor", "prototype"],
+       CH = UU => {
+         if (!Wa(UU)) return {};
+         const pU = {};
+         return Object.keys(UU).forEach((aU => {
+           -1 === bH.indexOf(aU) && (pU[aU] = UU[aU])
+         })), pU
+       },
+       rH = function(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         const aU = {};
+         return [...KH, ...pU].forEach((pU => {
+ ... (51 more added lines; see GitHub link above)
```

#### 152. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3383-L3384` → after: `L2773-L2814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2773-L2814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2773-L2814) · [Before (L3383-L3384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3383-L3384)

```diff
-       loadFile: (DD, ED, aD, cD, mD, kD) => {
-         throw (0, yD.m)("FileTools")
+       _is_supported() {
+         if (!Pa(FH)) return FH;
+         if (FH = !0, la(mp)) FH = !1;
+         else try {
+           const UU = "__support__";
+           PH._set(UU, "xyz"), '"xyz"' !== PH._get(UU) && (FH = !1), PH._remove(UU)
+         } catch (EU) {
+           FH = !1
+         }
+         return FH
+       },
+       _error(UU) {
+         Sd.error("sessionStorage error: ", UU)
+       },
+       _get(UU) {
+         try {
+ ... (26 more added lines; see GitHub link above)
```

#### 153. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3386-L3394` → after: `L2816-L2819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2816-L2819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2816-L2819) · [Before (L3386-L3394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3386-L3394)

```diff
-     }
-   },
-   44210: (DD, ED, aD) => {
-     aD.d(ED, {
-       c: () => cD
-     });
-     class cD {
-       get underlyingResource() {
-         return this._webGLTexture
+     };
+     var IH = class {
+       constructor(UU) {
+         this._instance = UU
```

#### 154. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3396-L3400` → after: `L2821-L2822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2821-L2822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2821-L2822) · [Before (L3396-L3400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3396-L3400)

```diff
-       constructor() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           ED = arguments.length > 1 ? arguments[1] : void 0;
-         if (this._MSAARenderBuffers = null, this._context = ED, !DD && (DD = ED.createTexture(), !DD)) throw new Error("Unable to create webGL texture");
-         this.set(DD)
+       get _config() {
+         return this._instance.config
```

#### 155. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3402-L3404` → after: `L2824-L2825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2824-L2825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2824-L2825) · [Before (L3402-L3404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3402-L3404)

```diff
-       setUsage() {}
-       set(DD) {
-         this._webGLTexture = DD
+       get consent() {
+         return this._getDnt() ? 0 : this._storedConsent
```

#### 156. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3406-L3407` → after: `L2827-L2828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2827-L2828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2827-L2828) · [Before (L3406-L3407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3406-L3407)

```diff
-       reset() {
-         this._webGLTexture = null, this._MSAARenderBuffers = null
+       isOptedOut() {
+         return "always" === this._config.cookieless_mode || this.isRejected() || -1 === this.consent && "on_reject" === this._config.cookieless_mode
```

#### 157. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3409-L3410` → after: `L2830-L2831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2830-L2831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2830-L2831) · [Before (L3409-L3410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3409-L3410)

```diff
-       addMSAARenderBuffer(DD) {
-         this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(DD)
+       isOptedIn() {
+         return !this.isOptedOut()
```

#### 158. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3412-L3416` → after: `L2833-L2837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2833-L2837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2833-L2837) · [Before (L3412-L3416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3412-L3416)

```diff
-       releaseMSAARenderBuffers() {
-         if (this._MSAARenderBuffers) {
-           for (const DD of this._MSAARenderBuffers) this._context.deleteRenderbuffer(DD);
-           this._MSAARenderBuffers = null
-         }
+       isExplicitlyOptedOut() {
+         return 0 === this.consent
+       }
+       isRejected() {
+         return 0 === this.consent || -1 === this.consent && this._config.opt_out_capturing_by_default
```

#### 159. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3418-L3420` → after: `L2839-L2869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2839-L2869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2839-L2869) · [Before (L3418-L3420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3418-L3420)

```diff
-       getMSAARenderBuffer() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return this._MSAARenderBuffers?.[DD] ?? null
+       optInOut(UU) {
+         this.ZpU._set(this._storageKey, UU ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
+       }
+       reset() {
+         this.ZpU._remove(this._storageKey, this._config.cross_subdomain_cookie)
+       }
+       get _storageKey() {
+         const {
+           token: UU,
+           opt_out_capturing_cookie_prefix: pU,
+           consent_persistence_name: aU
+         } = this._instance.config;
+         return aU || (pU ? pU + UU : "__ph_opt_in_out_" + UU)
+       }
+       get _storedConsent() {
+         const UU = this.ZpU._get(this._storageKey);
+ ... (15 more added lines; see GitHub link above)
```

#### 160. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3422-L3423` → after: `L2871-L2881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2871-L2881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2871-L2881) · [Before (L3422-L3423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3422-L3423)

```diff
-       release() {
-         this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
+     };
+ 
+     function ZH(UU, pU) {
+       var aU;
+       const EU = null == UU || null === (aU = UU.config) || void 0 === aU ? void 0 : aU.get_current_url;
+       if (!fa(EU)) return pU;
+       try {
+         const UU = EU(pU);
+         return Ra(UU) && UU ? UU : pU
+       } catch (UU) {
+         return Sd.error("Error in get_current_url, falling back to window.location.href", UU), pU
```

#### 161. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3426-L3436` → after: `L2884-L2892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2884-L2892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2884-L2892) · [Before (L3426-L3436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3426-L3436)

```diff
-   },
-   44133: (DD, ED, aD) => {
-     aD.d(ED, {
-       b: () => mD,
-       c: () => kD,
-       d: () => vD,
-       h: () => TD,
-       j: () => nD
-     });
-     var cD = aD(44141);
-     const mD = {};
+ 
+     function xH(UU) {
+       var pU;
+       return UU instanceof Element && ("__POSTHOG_TOOLBAR__" === UU.id || !!(null === (pU = UU.closest) || void 0 === pU ? void 0 : pU.call(UU, ".toolbar-global-fade-container")))
+     }
+ 
+     function zH(UU) {
+       return !!UU && 1 === UU.nodeType
+     }
```

#### 162. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3439` → after: `L2895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2895) · [Before (L3439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3439)

```diff
-       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (ED ? ED + "\n" : "") + DD
+       return !!UU && !!UU.tagName && UU.tagName.toLowerCase() === pU.toLowerCase()
```

#### 163. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3442-L3445` → after: `L2898-L2899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2898-L2899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2898-L2899) · [Before (L3442-L3445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3442-L3445)

```diff
-     function TD(DD, ED, aD, kD, TD, vD, nD) {
-       const sD = nD || mD.loadFile;
-       if (!sD) throw (0, cD.m)("FileTools");
-       return sD(DD, ED, aD, kD, TD, vD)
+     function uH(UU) {
+       return !!UU && 3 === UU.nodeType
```

#### 164. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3448-L3453` → after: `L2902-L2907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2902-L2907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2902-L2907) · [Before (L3448-L3453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3448-L3453)

```diff
-     function vD(DD, ED, aD, cD) {
-       if (DD) return ED ? DD.IS_NDC_HALF_ZRANGE = "" : delete DD.IS_NDC_HALF_ZRANGE, aD ? DD.USE_REVERSE_DEPTHBUFFER = "" : delete DD.USE_REVERSE_DEPTHBUFFER, void(cD ? DD.USE_EXACT_SRGB_CONVERSIONS = "" : delete DD.USE_EXACT_SRGB_CONVERSIONS);
-       {
-         let DD = "";
-         return ED && (DD += "#define IS_NDC_HALF_ZRANGE"), aD && (DD && (DD += "\n"), DD += "#define USE_REVERSE_DEPTHBUFFER"), cD && (DD && (DD += "\n"), DD += "#define USE_EXACT_SRGB_CONVERSIONS"), DD
-       }
+     function YH(UU) {
+       return !!UU && 11 === UU.nodeType && zH(UU.host)
+     }
+ 
+     function NH(UU) {
+       return UU ? Ma(UU).split(/\s+/) : []
```

#### 165. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3457-L3499` → after: `L2911-L2916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2911-L2916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2911-L2916) · [Before (L3457-L3499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3457-L3499)

```diff
-       let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         cD = arguments.length > 3 ? arguments[3] : void 0;
-       switch (DD) {
-         case 3: {
-           const DD = new Int8Array(ED);
-           return cD && DD.set(new Int8Array(cD)), DD
-         }
-         case 0: {
-           const DD = new Uint8Array(ED);
-           return cD && DD.set(new Uint8Array(cD)), DD
-         }
-         case 4: {
-           const DD = "number" !== typeof ED ? new Int16Array(ED) : new Int16Array(aD ? ED / 2 : ED);
-           return cD && DD.set(new Int16Array(cD)), DD
-         }
-         case 5:
- ... (27 more removed lines; see GitHub link above)
+       const aU = function(UU) {
+         var pU;
+         const aU = null == mp || null === (pU = mp.location) || void 0 === pU ? void 0 : pU.href;
+         return la(aU) ? void 0 : ZH(UU, aU)
+       }(pU);
+       return !!(aU && UU && UU.some((UU => aU.match(UU))))
```

#### 166. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3501-L3572` → after: `L2918-L2929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2918-L2929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2918-L2929) · [Before (L3501-L3572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3501-L3572)

```diff
-   },
-   44162: (DD, ED, aD) => {
-     aD.d(ED, {
-       b: () => eD
-     });
-     var cD = aD(44077),
-       mD = aD(44097),
-       kD = aD(44084),
-       TD = aD(44106),
-       vD = aD(44168),
-       nD = aD(44177);
-     class sD {
-       constructor() {
-         let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, DD && this.reset()
-       }
- ... (56 more removed lines; see GitHub link above)
+ 
+     function GH(UU) {
+       let pU = "";
+       switch (typeof UU.className) {
+         case "string":
+           pU = UU.className;
+           break;
+         case "object":
+           pU = (UU.className && "baseVal" in UU.className ? UU.className.baseVal : null) || UU.getAttribute("class") || "";
+           break;
+         default:
+           pU = ""
```

#### 167. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3575-L3662` → after: `L2933-L2935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2933-L2935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2933-L2935) · [Before (L3575-L3662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3575-L3662)

```diff
-     class ID {
-       get isDirty() {
-         return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
-       }
-       get func() {
-         return this._func
-       }
-       set func(DD) {
-         this._func !== DD && (this._func = DD, this._isStencilFuncDirty = !0)
-       }
-       get backFunc() {
-         return this._func
-       }
-       set backFunc(DD) {
-         this._backFunc !== DD && (this._backFunc = DD, this._isStencilFuncDirty = !0)
-       }
- ... (72 more removed lines; see GitHub link above)
+ 
+     function SH(UU) {
+       return Ia(UU) ? null : Ma(UU).split(/(\s+)/).filter((UU => Vs(UU))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
```

#### 168. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3664-L3738` → after: `L2937-L2957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2937-L2957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2937-L2957) · [Before (L3664-L3738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3664-L3738)

```diff
-     class uD {
-       constructor() {
-         this.reset()
-       }
-       reset() {
-         this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = uD.ALWAYS, this.opStencilFail = uD.KEEP, this.opDepthFail = uD.KEEP, this.opStencilDepthPass = uD.REPLACE, this.backFunc = uD.ALWAYS, this.backOpStencilFail = uD.KEEP, this.backOpDepthF … [truncated]
-       }
-       get stencilFunc() {
-         return this.func
-       }
-       set stencilFunc(DD) {
-         this.func = DD
-       }
-       get stencilBackFunc() {
-         return this.backFunc
-       }
- ... (59 more removed lines; see GitHub link above)
+ 
+     function iH(UU) {
+       let pU = "";
+       return Hs(UU) && !ss(UU) && UU.childNodes && UU.childNodes.length && Qd(UU.childNodes, (function(UU) {
+         var aU;
+         uH(UU) && UU.textContent && (pU += null !== (aU = SH(UU.textContent)) && void 0 !== aU ? aU : "")
+       })), Ma(pU)
+     }
+ 
+     function jH(UU) {
+       var pU;
+       return la(UU.target) ? UU.srcElement || null : (null === (pU = UU.target) || void 0 === pU ? void 0 : pU.shadowRoot) ? UU.composedPath()[0] || null : UU.target || null
+     }
+     const eH = ["a", "button", "form", "input", "select", "textarea", "label"];
+ 
+     function QH(UU, pU) {
+ ... (5 more added lines; see GitHub link above)
```

#### 169. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3740-L3741` → after: `L2959-L2992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2959-L2992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2959-L2992) · [Before (L3740-L3741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3740-L3741)

```diff
-       set stencilTest(DD) {
-         this.enabled = DD
+     }
+ 
+     function tH(UU, pU) {
+       if (la(pU)) return !0;
+       for (const aU of UU)
+         if (pU.some((UU => QH(aU, UU)))) return !0;
+       return !1
+     }
+ 
+     function JH(UU) {
+       const pU = UU.parentNode;
+       return !(!pU || !zH(pU)) && pU
+     }
+     const yH = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
+       kH = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
+       oH = [...kH, "+", "-", "\u2212", "\u2013"],
+ ... (18 more added lines; see GitHub link above)
```

#### 170. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3744-L3749` → after: `L2995-L2996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2995-L2996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2995-L2996) · [Before (L3744-L3749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3744-L3749)

```diff
-     uD.ALWAYS = 519, uD.KEEP = 7680, uD.REPLACE = 7681;
-     var yD = aD(44179),
-       SD = aD(44141),
-       CD = aD(44072),
-       FD = aD(44127),
-       jD = aD(44133);
+     const as = [".ph-no-rageclick", ".ph-no-capture"],
+       Es = ["", "text", "search", "email", "password", "url", "tel", "number"];
```

#### 171. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3752-L3754` → after: `L2999-L3017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2999-L3017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L2999-L3017) · [Before (L3752-L3754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3752-L3754)

```diff
-       if (ED) {
-         const {
-           requestAnimationFrame: aD
+       if (!mp || Xs(UU)) return !1;
+       let aU, EU, cU;
+       var XU, dU;
+       if (za(pU) ? (aU = !!pU && as, EU = void 0, cU = !1) : (aU = null !== (XU = null == pU ? void 0 : pU.css_selector_ignorelist) && void 0 !== XU ? XU : as, EU = null == pU ? void 0 : pU.content_ignorelist, cU = null !== (dU = null == pU ? void 0 : pU.ignore_text_selection) && … [truncated]
+       if (cU && function(UU) {
+           return !(!UU || !zH(UU)) && (!!BH(UU, "textarea") || (BH(UU, "input") ? na(Es, (UU.getAttribute("type") || "").toLowerCase()) : function(UU) {
+             var pU;
+             if (UU.isContentEditable) return !0;
+             const aU = null === (pU = UU.getAttribute) || void 0 === pU ? void 0 : pU.call(UU, "contenteditable");
+             return "true" === aU || "" === aU
+           }(UU)))
+         }(UU)) return !1;
+       const {
+         targetElementList: HU
+       } = ds(UU, !1);
+       return !(EU && function(UU, pU) {
+ ... (3 more added lines; see GitHub link above)
```

#### 172. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3756-L3764` → after: `L3019-L3039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3019-L3039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3019-L3039) · [Before (L3756-L3764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3756-L3764)

```diff
-         if ("function" === typeof aD) return aD(DD)
-       }
-       if ((0, FD.i)()) {
-         const {
-           requestAnimationFrame: aD
-         } = ED || window;
-         if ("function" === typeof aD) return aD(DD)
-       } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(DD);
-       return setTimeout(DD, 16)
+         if (!0 === UU) aU = kH;
+         else {
+           if (!Ta(UU)) return !1;
+           if (UU.length > gH) return Sd.error(`[PostHog] content_ignorelist array cannot exceed ${gH} items. Use css_selector_ignorelist for more complex matching.`), !1;
+           aU = UU.map((UU => UU.toLowerCase()))
+         }
+         return aU.some((UU => OH(EU, UU) || OH(cU, UU)))
+       }(EU, function(UU, pU) {
+         for (const aU of pU)
+           if (Us(aU)) return ps(aU);
+         for (const aU of pU) {
+           try {
+             if ("pointer" !== (null == mp ? void 0 : mp.getComputedStyle(aU).getPropertyValue("cursor"))) break
+           } catch (UU) {
+             break
+           }
+ ... (5 more added lines; see GitHub link above)
```

#### 173. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3766-L3813` → after: `L3041-L3062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3041-L3062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3041-L3062) · [Before (L3766-L3813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3766-L3813)

```diff
-     class eD {
-       get frameId() {
-         return this._frameId
-       }
-       get isWebGPU() {
-         return this._isWebGPU
-       }
-       _getShaderProcessor(DD) {
-         return this._shaderProcessor
-       }
-       _resetAlphaMode() {
-         this._alphaMode.fill(-1), this._alphaEquation.fill(-1)
-       }
-       get shaderPlatformName() {
-         return this._shaderPlatformName
-       }
- ... (32 more removed lines; see GitHub link above)
+     const Xs = UU => !UU || BH(UU, "html") || !zH(UU),
+       ds = (UU, pU) => {
+         if (!mp || Xs(UU)) return {
+           parentIsUsefulElement: !1,
+           targetElementList: []
+         };
+         let aU = !1;
+         const EU = [UU];
+         let cU = UU;
+         for (; cU.parentNode && !BH(cU, "body");) {
+           if (YH(cU.parentNode)) {
+             EU.push(cU.parentNode.host), cU = cU.parentNode.host;
+             continue
+           }
+           const XU = JH(cU);
+           if (!XU) break;
+ ... (6 more added lines; see GitHub link above)
```

#### 174. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3815-L3827` → after: `L3064-L3066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3064-L3066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3064-L3066) · [Before (L3815-L3827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3815-L3827)

```diff
-       }
-       _rebuildInternalTextures() {
-         const DD = this._internalTexturesCache.slice();
-         for (const ED of DD) ED._rebuild()
-       }
-       _rebuildRenderTargetWrappers() {
-         const DD = this._renderTargetWrapperCache.slice();
-         for (const ED of DD) ED.textures?.some((DD => 15 === DD.source)) || ED._rebuild()
-       }
-       _rebuildEffects() {
-         for (const DD in this._compiledEffects) {
-           const ED = this._compiledEffects[DD];
-           ED._pipelineContext = null, ED._prepareEffect()
+         return {
+           parentIsUsefulElement: aU,
+           targetElementList: EU
```

#### 175. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3829-L3862` → after: `L3068-L3084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3068-L3084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3068-L3084) · [Before (L3829-L3862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3829-L3862)

```diff
-         mD.c.ResetCache()
-       }
-       _rebuildGraphicsResources() {
-         this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
-       }
-       _flagContextRestored() {
-         TD.b.Warn(this.name + " context successfully restored."), this.onContextRestoredObservable.notifyObservers(this), this._contextWasLost = !1
-       }
-       _restoreEngineAfterContextLost(DD) {
-         setTimeout((() => {
-           this._clearEmptyResources();
-           const ED = this._depthCullingState.depthTest,
-             aD = this._depthCullingState.depthFunc,
-             cD = this._depthCullingState.depthMask,
-             mD = this._stencilState.stencilTest;
-           DD(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = ED, this._depthCullingState.depthFunc = aD, this._depthCullingState.depthMask = cD, this._stencilState.stencilTest = mD, this._flagContextRestored()
- ... (18 more removed lines; see GitHub link above)
+       };
+ 
+     function Hs(UU) {
+       const pU = new Set;
+       let aU = 0;
+       for (let XU = UU; XU.parentNode && !BH(XU, "body"); XU = XU.parentNode) {
+         if (aU++ >= 1e3 || pU.has(XU)) return !1;
+         pU.add(XU);
+         const UU = GH(XU);
+         if (na(UU, "ph-sensitive") || na(UU, "ph-no-capture")) return !1
+       }
+       if (na(GH(UU), "ph-include")) return !0;
+       const EU = UU.type || "";
+       if (Ra(EU)) switch (EU.toLowerCase()) {
+         case "hidden":
+         case "password":
+ ... (1 more added lines; see GitHub link above)
```

#### 176. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3864-L3865` → after: `L3086-L3105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3086-L3105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3086-L3105) · [Before (L3864-L3865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3864-L3865)

```diff
-       get emptyTexture3D() {
-         return this._emptyTexture3D || (this._emptyTexture3D = this.createRawTexture3D(new Uint8Array(4), 1, 1, 1, 5, !1, !1, 1)), this._emptyTexture3D
+       const cU = UU.name || UU.id || "";
+       return !Ra(cU) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(cU.replace(/[^a-zA-Z0-9]/g, ""))
+     }
+ 
+     function ss(UU) {
+       return !!(BH(UU, "input") && !["button", "checkbox", "submit", "reset"].includes(UU.type) || BH(UU, "select") || BH(UU, "textarea") || "true" === UU.getAttribute("contenteditable"))
+     }
+     const hs = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
+       Ds = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
+       vs = [16, 15, 14, 13],
+       As = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
+       ns = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
+       Ms = /[0-9A-Za-z_]/;
+ 
+     function Ks(UU) {
+       let pU = 0,
+ ... (4 more added lines; see GitHub link above)
```

#### 177. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3867-L3868` → after: `L3107-L3139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3107-L3139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3107-L3139) · [Before (L3867-L3868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3867-L3868)

```diff
-       get emptyTexture2DArray() {
-         return this._emptyTexture2DArray || (this._emptyTexture2DArray = this.createRawTexture2DArray(new Uint8Array(4), 1, 1, 1, 5, !1, !1, 1)), this._emptyTexture2DArray
+       return pU % 10 == 0
+     }
+ 
+     function Vs(UU) {
+       let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       if (Ia(UU)) return !1;
+       if (Ra(UU)) {
+         if (UU = Ma(UU), pU ? hs.test((UU || "").replace(/[- ]/g, "")) : function(UU) {
+             let pU;
+             for (Ds.lastIndex = 0; pU = Ds.exec(UU);) {
+               const UU = pU[2];
+               if (!UU) continue;
+               const aU = UU.replace(/[- ]/g, "");
+               for (let pU = 0; aU.length > pU; pU++)
+                 for (const UU of vs) {
+                   const EU = pU + UU;
+ ... (17 more added lines; see GitHub link above)
```

#### 178. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3870-L3874` → after: `L3141-L3157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3141-L3157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3141-L3157) · [Before (L3870-L3874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3870-L3874)

```diff
-       get emptyCubeTexture() {
-         if (!this._emptyCubeTexture) {
-           const DD = new Uint8Array(4),
-             ED = [DD, DD, DD, DD, DD, DD];
-           this._emptyCubeTexture = this.createRawCubeTexture(ED, 1, 5, 0, !1, !1, 1)
+       return !0
+     }
+ 
+     function bs(UU) {
+       let pU = iH(UU);
+       return pU = `${pU} ${Cs(UU)}`.trim(), Vs(pU) ? pU : ""
+     }
+ 
+     function Cs(UU) {
+       let pU = "";
+       return UU && UU.childNodes && UU.childNodes.length && Qd(UU.childNodes, (function(UU) {
+         var aU;
+         if (UU && "span" === (null === (aU = UU.tagName) || void 0 === aU ? void 0 : aU.toLowerCase())) try {
+           const aU = iH(UU);
+           pU = `${pU} ${aU}`.trim(), UU.childNodes && UU.childNodes.length && (pU = `${pU} ${Cs(UU)}`.trim())
+         } catch (UU) {
+ ... (1 more added lines; see GitHub link above)
```

#### 179. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3876` → after: `L3159-L3180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3159-L3180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3159-L3180) · [Before (L3876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3876)

```diff
-         return this._emptyCubeTexture
+       })), pU
+     }
+ 
+     function rs(UU) {
+       return UU.replace(/"|\\"/g, '\\"')
+     }
+ 
+     function Ts(UU) {
+       const pU = UU.attr__class;
+       if (pU) return Ta(pU) ? pU : NH(pU)
+     }
+     const fs = jd("[Dead Clicks]"),
+       Ws = () => !0,
+       qs = UU => {
+         var pU;
+         const aU = !!(null === (pU = UU.instance.persistence) || void 0 === pU ? void 0 : pU.get_property(iU)),
+ ... (6 more added lines; see GitHub link above)
```

#### 180. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3878-L3879` → after: `L3182-L3201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3182-L3201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3182-L3201) · [Before (L3878-L3879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3878-L3879)

```diff
-       set framebufferDimensionsObject(DD) {
-         this._framebufferDimensionsObject = DD
+       constructor(UU, pU, aU) {
+         this.instance = UU, this.isEnabled = pU, this.onCapture = aU, this.startIfEnabledOrStop()
+       }
+       onRemoteConfig(UU) {
+         if (!UU.ok) return;
+         const pU = UU.config;
+         "captureDeadClicks" in pU && (this.instance.persistence && this.instance.persistence.register({
+           [iU]: pU.captureDeadClicks
+         }), this.startIfEnabledOrStop())
+       }
+       startIfEnabledOrStop() {
+         this.isEnabled(this) ? this._loadScript((() => {
+           this._start()
+         })) : this.stop()
+       }
+       _loadScript(UU) {
+ ... (4 more added lines; see GitHub link above)
```

#### 181. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3881-L3882` → after: `L3203-L3210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3203-L3210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3203-L3210) · [Before (L3881-L3882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3881-L3882)

```diff
-       get activeRenderLoops() {
-         return this._activeRenderLoops
+       _start() {
+         var UU;
+         if (Ua) {
+           if (!this._lazyLoadedDeadClicksAutocapture && (null === (UU = sa.__PosthogExtensions__) || void 0 === UU ? void 0 : UU.initDeadClicksAutocapture)) {
+             const UU = Wa(this.instance.config.capture_dead_clicks) ? rc({}, this.instance.config.capture_dead_clicks) : {};
+             UU.__onCapture = this.onCapture, this.onCapture && (UU.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = sa.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, UU), this._lazyLoadedDeadClicksAutocapture.start(Ua), fs.info("starting...")
+           }
+         } else fs.error("`document` not found. Cannot start.")
```

#### 182. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3884-L3887` → after: `L3212-L3213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3212-L3213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3212-L3213) · [Before (L3884-L3887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3884-L3887)

```diff
-       stopRenderLoop(DD) {
-         if (!DD) return this._activeRenderLoops.length = 0, void this._cancelFrame();
-         const ED = this._activeRenderLoops.indexOf(DD);
-         ED >= 0 && (this._activeRenderLoops.splice(ED, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
+       stop() {
+         this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, fs.info("stopping..."))
```

#### 183. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3889-L3896` → after: `L3215-L3340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3215-L3340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3215-L3340) · [Before (L3889-L3896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3889-L3896)

```diff
-       _cancelFrame() {
-         if (this.customAnimationFrameRequester) {
-           if (0 !== this._frameHandler) {
-             this._frameHandler = 0;
-             const {
-               cancelAnimationFrame: DD
-             } = this.customAnimationFrameRequester;
-             DD && DD(this.customAnimationFrameRequester.yaD), delete this.customAnimationFrameRequester.yaD
+     };
+     const Rs = jd("[SegmentIntegration]");
+ 
+     function Fs(UU, pU) {
+       let aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+       const EU = UU.config.segment;
+       if (!EU) return pU();
+       const {
+         analytics: cU,
+         filterProperties: XU
+       } = (UU => fa(UU.register))(dU = EU) ? {
+         analytics: dU
+       } : dU;
+       var dU;
+       ! function(UU, pU, aU, EU) {
+         const cU = pU => {
+ ... (110 more added lines; see GitHub link above)
```

#### 184. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3908-L3929` → after: `L3343-L3355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3343-L3355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3343-L3355) · [Before (L3908-L3929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3908-L3929)

```diff
-       }
-       beginFrame() {
-         this.onBeginFrameObservable.notifyObservers(this)
-       }
-       endFrame() {
-         this._frameId++, this.onEndFrameObservable.notifyObservers(this)
-       }
-       get maxFPS() {
-         return this._maxFPS
-       }
-       set maxFPS(DD) {
-         this._maxFPS = DD, void 0 !== DD && (this._minFrameTime = DD <= 0 ? Number.MAX_VALUE : 1e3 / DD)
-       }
-       _isOverFrameTime(DD) {
-         if (!DD || void 0 === this._maxFPS) return !1;
-         const ED = DD - this._lastFrameTime;
- ... (6 more removed lines; see GitHub link above)
+       },
+       xs = class {
+         constructor(UU) {
+           this._onSessionIdChange = (UU, pU, aU) => {
+             aU && (aU.noSessionId || aU.activityTimeout || aU.sessionPastMaximumLength || aU.crossTabAdoption) && (Sd.info("[PageViewManager] Session rotated, clearing pageview state", {
+               sessionId: UU,
+               changeReason: aU
+             }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
+           }, this._instance = UU, this._setupSessionRotationHandler()
+         }
+         _setupSessionRotationHandler() {
+           var UU;
+           this._unsubscribeSessionId = null === (UU = this._instance.sessionManager) || void 0 === UU ? void 0 : UU.onSessionId(this._onSessionIdChange)
```

#### 185. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3931-L3937` → after: `L3357-L3359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3357-L3359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3357-L3359) · [Before (L3931-L3937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3931-L3937)

```diff
-       }
-       _renderLoop(DD) {
-         this._processFrame(DD), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
-       }
-       _renderFrame() {
-         for (let DD = 0; DD < this._activeRenderLoops.length; DD++) {
-           (0, this._activeRenderLoops[DD])()
+         destroy() {
+           var UU;
+           null === (UU = this._unsubscribeSessionId) || void 0 === UU || UU.call(this), this._unsubscribeSessionId = void 0
```

#### 186. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3939-L4048` → after: `L3361-L3383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3361-L3383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3361-L3383) · [Before (L3939-L4048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L3939-L4048)

```diff
-       }
-       _renderViews() {
-         return !1
-       }
-       _queueNewFrame(DD, ED) {
-         return VD(DD, ED)
-       }
-       _queueNewFrameForRenderLoop() {
-         this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.yaD = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester. … [truncated]
-       }
-       runRenderLoop(DD) {
-         -1 === this._activeRenderLoops.indexOf(DD) && (this._activeRenderLoops.push(DD), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
-       }
-       getDepthBuffer() {
-         return this._depthCullingState.depthTest
-       }
- ... (94 more removed lines; see GitHub link above)
+         doPageView(UU, pU) {
+           var aU;
+           const EU = this._previousPageViewProperties(UU, pU);
+           return this._currentPageview = {
+             pathname: null !== (aU = null == mp ? void 0 : mp.location.pathname) && void 0 !== aU ? aU : "",
+             pageViewId: pU,
+             timestamp: UU
+           }, this._instance.scrollManager.resetContext(), EU
+         }
+         doPageLeave(UU) {
+           var pU;
+           return this._previousPageViewProperties(UU, null === (pU = this._currentPageview) || void 0 === pU ? void 0 : pU.pageViewId)
+         }
+         doEvent() {
+           var UU;
+           return {
+ ... (7 more added lines; see GitHub link above)
```

#### 187. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4050-L4070` → after: `L3385-L3387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3385-L3387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3385-L3387) · [Before (L4050-L4070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4050-L4070)

```diff
-           if (uD) {
-             const DD = async DD => {
-               try {
-                 await ED(DD)
-               } catch (aD) {
-                 HD("Failed to parse texture data", aD)
-               }
-             };
-             uD instanceof ArrayBuffer ? DD(new Uint8Array(uD)) : ArrayBuffer.isView(uD) ? DD(uD) : nD && nD("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
-           } else this._loadFile(DD, (async DD => {
-             try {
-               await ED(new Uint8Array(DD))
-             } catch (aD) {
-               HD("Failed to parse texture data", aD)
-             }
-           }), void 0, cD ? cD.offlineProvider : void 0, !0, ((DD, ED) => {
- ... (5 more removed lines; see GitHub link above)
+           let EU = {
+             $pageview_id: pU,
+             $prev_pageview_id: aU.pageViewId
```

#### 188. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4072-L4076` → after: `L3389-L3417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3389-L3417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3389-L3417) · [Before (L4072-L4076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4072-L4076)

```diff
-           !WD || MD ? uD && ("string" === typeof uD.decoding || uD.close) ? aD(uD) : eD._FileToolsLoadImage(DD || "", aD, HD, cD ? cD.offlineProvider : null, jD, AD.invertY && this._features.needsInvertingBitmap ? {
-             imageOrientation: "flipY"
-           } : void 0, this) : "string" === typeof uD || uD instanceof ArrayBuffer || ArrayBuffer.isView(uD) || uD instanceof Blob ? eD._FileToolsLoadImage(uD, aD, HD, cD ? cD.offlineProvider : null, jD, AD.invertY && this._features.needsInvertingBitmap ? {
-             imageOrientation: "flipY"
-           } : void 0, this) : uD && aD(uD)
+           const cU = this._instance.scrollManager.getContext();
+           if (cU && !this._instance.config.disable_scroll_properties) {
+             let {
+               maxScrollHeight: UU,
+               lastScrollY: pU,
+               maxScrollY: aU,
+               maxContentHeight: XU,
+               lastContentY: dU,
+               maxContentY: HU
+             } = cU;
+             if (!(la(UU) || la(pU) || la(aU) || la(XU) || la(dU) || la(HU))) {
+               UU = Math.ceil(UU), pU = Math.ceil(pU), aU = Math.ceil(aU), XU = Math.ceil(XU), dU = Math.ceil(dU), HU = Math.ceil(HU);
+               const cU = UU > 1 ? oa(pU / UU, 0, 1, Sd) : 1,
+                 sU = UU > 1 ? oa(aU / UU, 0, 1, Sd) : 1,
+                 hU = XU > 1 ? oa(dU / XU, 0, 1, Sd) : 1,
+                 DU = XU > 1 ? oa(HU / XU, 0, 1, Sd) : 1;
+ ... (13 more added lines; see GitHub link above)
```

#### 189. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4078-L4115` → after: `L3419-L3689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3419-L3689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3419-L3689) · [Before (L4078-L4115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4078-L4115)

```diff
-         return AD
-       }
-       _rebuildBuffers() {
-         for (const DD of this._uniformBuffers) DD._rebuildAfterContextLost()
-       }
-       get _shouldUseHighPrecisionShader() {
-         return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
-       }
-       getHostDocument() {
-         return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, FD.f)() ? document : null
-       }
-       getLoadedTexturesCache() {
-         return this._internalTexturesCache
-       }
-       clearInternalTexturesCache() {
-         this._internalTexturesCache.length = 0
- ... (22 more removed lines; see GitHub link above)
+       };
+     const zs = ["flags", "surveys"],
+       Bs = {
+         [WU]: {
+           exposure: "hidden"
+         },
+         [FU]: {
+           exposure: "hidden"
+         },
+         [PU]: {
+           exposure: "hidden"
+         },
+         [BU]: {
+           exposure: "hidden"
+         },
+         [ZU]: {
+ ... (255 more added lines; see GitHub link above)
```

#### 190. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4117-L4118` → after: `L3691-L3803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3691-L3803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3691-L3803) · [Before (L4117-L4118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4117-L4118)

```diff
-       getAudioContext() {
-         return this._audioContext
+     }
+     const Ls = () => {
+         try {
+           return "u" > typeof window && !1 !== window.navigator.onLine
+         } catch (EU) {
+           return !1
+         }
+       },
+       Gs = (UU, pU) => UU >= pU && Ls(),
+       Ss = (UU, pU, aU, EU) => {
+         if (0 === UU) {
+           if (Ls()) {
+             const UU = pU + 1;
+             return UU === aU && EU(), UU
+           }
+           return pU
+ ... (97 more added lines; see GitHub link above)
```

#### 191. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4120-L4121` → after: `L3805-L3829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3805-L3829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3805-L3829) · [Before (L4120-L4121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4120-L4121)

```diff
-       getAudioDestination() {
-         return this._audioDestination
+       return EU
+     }
+ 
+     function ah() {
+       return navigator.language || navigator.userLanguage
+     }
+ 
+     function Eh() {
+       const UU = ah();
+       return "string" == typeof UU ? UU.split("-")[0] : void 0
+     }
+     const ch = "$direct";
+ 
+     function Xh() {
+       return (null == Ua ? void 0 : Ua.referrer) || ch
+     }
+ ... (9 more added lines; see GitHub link above)
```

#### 192. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4123-L4124` → after: `L3831-L3848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3831-L3848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3831-L3848) · [Before (L4123-L4124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4123-L4124)

```diff
-       setHardwareScalingLevel(DD) {
-         this._hardwareScalingLevel = DD, this.resize()
+     }
+ 
+     function Hh(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       var aU;
+       const {
+         r: EU,
+         u: cU
+       } = UU, XU = pU ? vc(cU) : cU, dU = {
+         $referrer: EU,
+         $referring_domain: null == EU ? void 0 : EU == ch ? ch : null === (aU = Qs(EU)) || void 0 === aU ? void 0 : aU.host
+       };
+       if (XU) {
+         dU.$current_url = XU;
+         const UU = Qs(XU);
+         dU.$host = null == UU ? void 0 : UU.host, dU.$pathname = null == UU ? void 0 : UU.pathname;
+ ... (2 more added lines; see GitHub link above)
```

#### 193. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4126-L4127` → after: `L3850-L3852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3850-L3852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3850-L3852) · [Before (L4126-L4127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4126-L4127)

```diff
-       getHardwareScalingLevel() {
-         return this._hardwareScalingLevel
+       if (EU) {
+         const UU = ph(EU);
+         td(dU, UU)
```

#### 194. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4129-L4130` → after: `L3854-L3861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3854-L3861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3854-L3861) · [Before (L4129-L4130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4129-L4130)

```diff
-       get doNotHandleContextLost() {
-         return this._doNotHandleContextLost
+       return dU
+     }
+ 
+     function sh() {
+       try {
+         return (new Date).getTimezoneOffset()
+       } catch (EU) {
+         return
```

#### 195. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4132-L4133` → after: `L3863-L3935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3863-L3935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3863-L3935) · [Before (L4132-L4133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4132-L4133)

```diff
-       set doNotHandleContextLost(DD) {
-         this._doNotHandleContextLost = DD
+     }
+     const hh = {
+         flags: DU,
+         surveys: Hp
+       },
+       Dh = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
+       vh = UU => `${UU}_cookie_identity_change_pending`,
+       Ah = UU => {
+         let pU = "",
+           aU = 0;
+         for (const EU of UU) {
+           const UU = encodeURIComponent(JSON.stringify(EU).slice(1, -1)).length;
+           if (aU + UU > 1e3) break;
+           pU += EU, aU += UU
+         }
+         return pU
+ ... (57 more added lines; see GitHub link above)
```

#### 196. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4135-L4136` → after: `L3937-L3938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3937-L3938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3937-L3938) · [Before (L4135-L4136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4135-L4136)

```diff
-       get isStencilEnable() {
-         return this._isStencilEnable
+       onCrossTabFeatureFlagChange(UU) {
+         return this._crossTabFeatureFlagHandlers.add(UU), () => this._crossTabFeatureFlagHandlers.delete(UU)
```

#### 197. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4138-L4139` → after: `L3940-L3941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3940-L3941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3940-L3941) · [Before (L4138-L4139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4138-L4139)

```diff
-       getCreationOptions() {
-         return this._creationOptions
+       destroy() {
+         this._onStorage && mp && (mp.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
```

#### 198. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4141-L4178` → after: `L3943-L3949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3943-L3949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3943-L3949) · [Before (L4141-L4178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4141-L4178)

```diff
-       constructor(DD, ED, aD) {
-         this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new sD, this._stencilStateComposer = new ID, this._stencilState = new uD, this._alphaState = new yD.e(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._ac … [truncated]
-           x: 0,
-           y: 0,
-           z: 0,
-           w: 0
-         }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new cD.b, this.onCanvasFocusObservable = new cD.b, this.onNewSceneAddedObservable = new cD.b, this.onResizeObservable = new cD.b, this.onCanvasPointerOutObservable = new cD.b, this.onE … [truncated]
-           isMobile: !1
-         }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDep … [truncated]
-         const mD = (0, FD.i)() && window.devicePixelRatio || 1,
-           TD = ED.limitDeviceRatio || mD;
-         aD = aD || ED.adaptToDeviceRatio || !1, this.adaptToDeviceRatio = aD, this._hardwareScalingLevel = aD ? 1 / Math.min(TD, mD) : 1, this._lastDevicePixelRatio = mD, this._creationOptions = ED
-       }
-       resize() {
-         let DD, ED, aD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (this.adaptToDeviceRatio) {
- ... (22 more removed lines; see GitHub link above)
+       _syncCrossTabFeatureFlagProperties(UU, pU) {
+         let aU, EU, cU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         if (this._disabled) return !1;
+         try {
+           if (EU = nH._get(UU), Pa(EU)) {
+             const UU = this._slotWriteState(pU);
+             return UU.storageValue = null, pU !== nh && (UU.persisted = !1), !1
```

#### 199. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4180` → after: `L3951-L3953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3951-L3953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3951-L3953) · [Before (L4180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4180)

```diff
-           this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
+           aU = rh(EU)
+         } catch (UU) {
+           return !1
```

#### 200. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4182-L4188` → after: `L3955-L3958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3955-L3958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3955-L3958) · [Before (L4182-L4188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4182-L4188)

```diff
-         return !0
-       }
-       createRawTexture(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD, ID, uD) {
-         throw (0, SD.m)("engine.rawTexture")
-       }
-       createRawCubeTexture(DD, ED, aD, cD, mD, kD, TD, vD) {
-         throw (0, SD.m)("engine.rawTexture")
+         const XU = pU === nh ? aU : nH._parse(this._name);
+         if (XU && this._hasCrossTabFeatureFlagIdentityMismatch(XU)) return !1;
+         const dU = this._mergeCrossTabFeatureFlagProperties(aU, pU, cU);
+         return pU === nh && this._splitStorage && !Ch(this._partitionProps().main, aU) || this._rememberCrossTabStorageFingerprint(aU, pU, !0, EU), dU
```

#### 201. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4190-L4191` → after: `L3960-L3963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3960-L3963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3960-L3963) · [Before (L4190-L4191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4190-L4191)

```diff
-       createRawTexture3D(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD, ID) {
-         throw (0, SD.m)("engine.rawTexture")
+       _hasCrossTabFeatureFlagIdentityMismatch(UU) {
+         const pU = this.props[qU],
+           aU = UU[qU];
+         return !la(pU) && !la(aU) && pU !== aU
```

#### 202. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4193-L4197` → after: `L3965-L3972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3965-L3972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3965-L3972) · [Before (L4193-L4197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4193-L4197)

```diff
-       createRawTexture2DArray(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD, ID, uD) {
-         throw (0, SD.m)("engine.rawTexture")
-       }
-       _sharedInit(DD) {
-         this._renderingCanvas = DD
+       _rememberCrossTabStorageFingerprint(UU, pU, aU, EU) {
+         const cU = this._slotWriteState(pU);
+         cU.storageValue = EU, pU !== nh && (cU.persisted = aU);
+         try {
+           cU.fingerprint = this._entryFingerprint(UU, pU)
+         } catch (UU) {
+           cU.fingerprint = void 0
+         }
```

#### 203. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4199-L4203` → after: `L3974-L4014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3974-L4014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L3974-L4014) · [Before (L4199-L4203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4199-L4203)

```diff
-       _setupMobileChecks() {
-         navigator && navigator.userAgent && (this._checkForMobile = () => {
-           const DD = navigator.userAgent;
-           this.hostInformation.isMobile = -1 !== DD.indexOf("Mobile") || -1 !== DD.indexOf("Mac") && (0, FD.f)() && "ontouchend" in document
-         }, this._checkForMobile(), (0, FD.i)() && window.addEventListener("resize", this._checkForMobile))
+       _mergeCrossTabFeatureFlagProperties(UU, pU, aU) {
+         let EU = !1;
+         return Mh.forEach((aU => {
+           var cU;
+           const XU = null === (cU = Ys(aU)) || void 0 === cU ? void 0 : cU.storageGroup;
+           if (pU === nh && this._splitStorage && XU || pU !== nh && XU !== pU) return;
+           const dU = aU in UU,
+             HU = this._mergePendingCrossTabFeatureFlagChanges(aU, dU ? UU[aU] : void 0),
+             sU = this._pendingCrossTabFeatureFlagChanges.has(aU) ? aU in this.props : dU;
+           sU === aU in this.props && Ch(HU, this.props[aU]) || (sU ? this._setProp(aU, HU, !1) : this._deleteProp(aU, !1), EU = !0)
+         })), EU && aU && this._crossTabFeatureFlagHandlers.forEach((UU => UU())), EU
+       }
+       _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
+         if (!this._splitStorageEligible) return !1;
+         try {
+           this._crossTabFeatureFlagIdentityMismatch = !1;
+ ... (25 more added lines; see GitHub link above)
```

#### 204. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4205-L4206` → after: `L4016-L4019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4016-L4019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4016-L4019) · [Before (L4205-L4206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4205-L4206)

```diff
-       createVideoElement(DD) {
-         return document.createElement("video")
+       _setCrossTabFeatureFlagChangesPending(UU, pU) {
+         this._pendingCrossTabFeatureFlagChanges.set(UU, pU);
+         const aU = Ys(UU);
+         (null == aU ? void 0 : aU.volatile) || (this._slotWriteState((this._splitStorage ? null == aU ? void 0 : aU.storageGroup : void 0) || nh).fingerprint = void 0, this._markGroupDirty(UU))
```
