# Changed — Bundle Modifications Report (Part 026 / 100)

- **Updated at**: `2026-12-30T01:02 JST`
- **Part**: `26 / 100` (**270** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 025](part-025.md) · [Part 027 →](part-027.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/340.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/340.js` (103 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a)

#### 33. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L391-L394` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L257-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L257-L258) · [Before (L391-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L391-L394)

```diff
-       close(ZZ) {
-         this.finalized || (this.finalized = !0, void 0 !== ZZ && (this.finalError = ZZ), this.task.then((() => {
-           this.observers = void 0, this.onNoObservers = void 0
-         })))
+       reset() {
+         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L398-L412` → after: `L262-L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L262-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L262-L263) · [Before (L398-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L398-L412)

```diff
-     function tZ() {}
-     const iZ = 1e3,
-       HZ = 2,
-       PZ = 144e5,
-       UZ = .5;
- 
-     function kZ(ZZ) {
-       let fZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : HZ;
-       const QZ = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iZ) * Math.pow(fZ, ZZ),
-         aZ = Math.round(UZ * QZ * (Math.random() - .5) * 2);
-       return Math.min(PZ, QZ + aZ)
-     }
- 
-     function VZ(ZZ) {
-       return ZZ && ZZ._delegate ? ZZ._delegate : ZZ
+     function Lh() {
+       return new Qh
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L459-L469` → after: `L267-L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L267-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L267-L276) · [Before (L459-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L459-L469)

```diff
-       return ZZ !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (yZ || (yZ = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(ZZ) ? function() {
-         for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
-         return ZZ.apply(zZ(this), QZ), qZ(rZ.get(this))
-       } : function() {
-         for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
-         return qZ(ZZ.apply(zZ(this), QZ))
-       } : function(fZ) {
-         for (var QZ = arguments.length, aZ = new Array(QZ > 1 ? QZ - 1 : 0), sZ = 1; sZ < QZ; sZ++) aZ[sZ - 1] = arguments[sZ];
-         const GZ = ZZ.call(zZ(this), fZ, ...aZ);
-         return gZ.set(GZ, fZ.sort ? fZ.sort() : [fZ]), qZ(GZ)
-       }
+       let {
+         element: bh,
+         maskInputOptions: Bh,
+         tagName: xh,
+         type: Vh,
+         value: kh,
+         maskInputFn: Oh
+       } = hh, vh = kh || "";
+       const Zh = Vh && dh(Vh);
+       return (Bh[xh.toLowerCase()] || Zh && Bh[Zh]) && (vh = Oh ? Oh(vh, bh) : "*".repeat(vh.length)), vh
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L473-L489` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L280) · [Before (L473-L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L473-L489)

```diff
-       return "function" === typeof ZZ ? vZ(ZZ) : (ZZ instanceof IDBTransaction && function(ZZ) {
-         if (NZ.has(ZZ)) return;
-         const fZ = new Promise(((fZ, QZ) => {
-           const aZ = () => {
-               ZZ.removeEventListener("complete", sZ), ZZ.removeEventListener("error", GZ), ZZ.removeEventListener("abort", GZ)
-             },
-             sZ = () => {
-               fZ(), aZ()
-             },
-             GZ = () => {
-               QZ(ZZ.error || new DOMException("AbortError", "AbortError")), aZ()
-             };
-           ZZ.addEventListener("complete", sZ), ZZ.addEventListener("error", GZ), ZZ.addEventListener("abort", GZ)
-         }));
-         NZ.set(ZZ, fZ)
-       }(ZZ), fZ = ZZ, (pZ || (pZ = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((ZZ => fZ instanceof ZZ)) ? new Proxy(ZZ, KZ) : ZZ);
- ... (1 more removed lines; see GitHub link above)
+       return hh.toLowerCase()
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L493-L532` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L285-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L285-L286) · [Before (L493-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L493-L532)

```diff
-       if (ZZ instanceof IDBRequest) return function(ZZ) {
-         const fZ = new Promise(((fZ, QZ) => {
-           const aZ = () => {
-               ZZ.removeEventListener("success", sZ), ZZ.removeEventListener("error", GZ)
-             },
-             sZ = () => {
-               fZ(qZ(ZZ.result)), aZ()
-             },
-             GZ = () => {
-               QZ(ZZ.error), aZ()
-             };
-           ZZ.addEventListener("success", sZ), ZZ.addEventListener("error", GZ)
-         }));
-         return fZ.then((fZ => {
-           fZ instanceof IDBCursor && rZ.set(fZ, ZZ)
-         })).catch((() => {})), CZ.set(fZ, ZZ), fZ
- ... (24 more removed lines; see GitHub link above)
+       const bh = hh.type;
+       return hh.hasAttribute("data-rr-is-password") ? "password" : bh ? dh(bh) : null
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L617` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L292) · [Before (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L617)

```diff
-         ZZ.container.HfZ(fZ)
+         Bh = new URL(hh, bh ?? window.location.href)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L619` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L294) · [Before (L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L619)

```diff
-         WZ.debug(`Component ${fZ.name} failed to register with FirebaseApp ${ZZ.name}`, QZ)
+         return null
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L624` → after: `L305-L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L305-L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L305-L319) · [Before (L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L624)

```diff
-       ZZ.container.addOrOverwriteComponent(fZ)
+       return (hh || "").replace(ah, ((hh, Bh, xh, Vh, kh, Oh) => {
+         const vh = xh || kh || Oh,
+           Zh = Bh || Vh || "";
+         if (!vh) return hh;
+         if (Nh.test(vh) || gh.test(vh)) return `url(${Zh}${vh}${Zh})`;
+         if (Fh.test(vh)) return `url(${Zh}${vh}${Zh})`;
+         if ("/" === vh[0]) return `url(${Zh}${function(hh){let bh="";return bh=hh.indexOf("//")>-1?hh.split("/").slice(0,3).join("/"):hh.split("/")[0],bh=bh.split("?")[0],bh}(bh)+vh}${Zh})`;
+         const Rh = vh.split("#")[0],
+           nh = vh.substring(Rh.length),
+           oh = bh.split("#")[0].split("/"),
+           Wh = Rh.split("/");
+         oh.pop();
+         for (const bh of Wh) "." !== bh && (".." === bh ? oh.pop() : oh.push(bh));
+         return `url(${Zh}${oh.join("/")}${nh}${Zh})`
+       }))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L628-L639` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L326) · [Before (L628-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L628-L639)

```diff
-       const fZ = ZZ.name;
-       if (ff.has(fZ)) return WZ.debug(`There were multiple attempts to register component ${fZ}.`), !1;
-       ff.set(fZ, ZZ);
-       for (const QZ of Zf.values()) Qf(QZ, ZZ);
-       return !0
-     }
- 
-     function Gf(ZZ, fZ) {
-       const QZ = ZZ.container.getProvider("heartbeat").getImmediate({
-         optional: !0
-       });
-       return QZ && QZ.triggerHeartbeat(), ZZ.container.getProvider(fZ)
+       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? hh.replace(ch, "") : hh.replace(zh, "$1")
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L643-L705` → after: `L330-L375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L330-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L330-L375) · [Before (L643-L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L643-L705)

```diff
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jZ;
-       Gf(ZZ, fZ).clearInstance(QZ)
-     }
- 
-     function yf() {
-       ff.clear()
-     }
-     const rf = {
-         "no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first",
-         "bad-app-name": "Illegal App name: '{$appName}",
-         "duplicate-app": "Firebase App named '{$appName}' already exists with different options or config",
-         "app-deleted": "Firebase App named '{$appName}' already deleted",
-         "no-options": "Need to provide options, when not being deployed to hosting via source.",
-         "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.",
-         "invalid-log-argument": "First argument to `onLog` must be null or a function.",
-         "idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
- ... (47 more removed lines; see GitHub link above)
+       return function(hh, bh) {
+         let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const xh = Array.from(bh.childNodes),
+           Vh = [];
+         let kh = 0;
+         if (xh.length > 1 && hh && "string" === typeof hh) {
+           let bh = Dh(hh, Bh);
+           const Oh = bh.length / hh.length;
+           for (let vh = 1; vh < xh.length; vh++)
+             if (xh[vh].textContent && "string" === typeof xh[vh].textContent) {
+               const Zh = Dh(xh[vh].textContent, Bh),
+                 Rh = 100;
+               let nh = 3;
+               for (; nh < Zh.length && (Zh[nh].match(/[a-zA-Z0-9]/) || -1 !== Zh.indexOf(Zh.substring(0, nh), 1)); nh++);
+               for (; nh < Zh.length; nh++) {
+                 let oh = Zh.substring(0, nh),
+ ... (30 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L707-L727` → after: `L377-L378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L377-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L377-L378) · [Before (L707-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L707-L727)

```diff
-       }
-       const sZ = Object.assign({
-           name: jZ,
-           automaticDataCollectionEnabled: !1
-         }, fZ),
-         pZ = sZ.name;
-       if ("string" !== typeof pZ || !pZ) throw Nf.create("bad-app-name", {
-         appName: String(pZ)
-       });
-       if (QZ || (QZ = (0, GZ.M)()), !QZ) throw Nf.create("no-options");
-       const yZ = Zf.get(pZ);
-       if (yZ) {
-         if ((0, GZ.F)(QZ, yZ.options) && (0, GZ.F)(sZ, yZ.config)) return yZ;
-         throw Nf.create("duplicate-app", {
-           appName: pZ
-         })
- ... (5 more removed lines; see GitHub link above)
+         return Vh.push(hh), Vh
+       }(hh, bh).join("/* rr_split */")
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L731-L737` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L384) · [Before (L731-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L731-L737)

```diff
-       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jZ;
-       const fZ = Zf.get(ZZ);
-       if (!fZ && ZZ === jZ && (0, GZ.M)()) return Cf();
-       if (!fZ) throw Nf.create("no-app", {
-         appName: ZZ
-       });
-       return fZ
+       return eh++
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L740-L745` → after: `L391-L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L391-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L391-L392) · [Before (L740-L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L740-L745)

```diff
-     function vf() {
-       return Array.from(Zf.values())
-     }
-     async function uf(ZZ) {
-       const fZ = ZZ.name;
-       Zf.has(fZ) && (Zf.delete(fZ), await Promise.all(ZZ.container.getProviders().map((ZZ => ZZ.delete()))), ZZ.isDeleted = !0)
+     function Eh(hh, bh) {
+       return bh && "" !== bh.trim() ? hb(hh, bh) : bh
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L748-L761` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L395-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L395-L396) · [Before (L748-L761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L748-L761)

```diff
-     function qf(ZZ, fZ, QZ) {
-       var sZ;
-       let GZ = null !== (sZ = BZ[ZZ]) && void 0 !== sZ ? sZ : ZZ;
-       QZ && (GZ += `-${QZ}`);
-       const pZ = GZ.match(/\s|\//),
-         yZ = fZ.match(/\s|\//);
-       if (pZ || yZ) {
-         const ZZ = [`Unable to register library "${GZ}" with version "${fZ}":`];
-         return pZ && ZZ.push(`library name "${GZ}" contains illegal characters (whitespace or "/")`), pZ && yZ && ZZ.push("and"), yZ && ZZ.push(`version name "${fZ}" contains illegal characters (whitespace or "/")`), void WZ.warn(ZZ.join(" "))
-       }
-       sf(new aZ.g(`${GZ}-version`, (() => ({
-         library: GZ,
-         version: fZ
-       })), "VERSION"))
+     function uh(hh) {
+       return Boolean("svg" === hh.tagName || hh.ownerSVGElement)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L765-L766` → after: `L400-L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L400-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L400-L404) · [Before (L765-L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L765-L766)

```diff
-       if (null !== ZZ && "function" !== typeof ZZ) throw Nf.create("invalid-log-argument");
-       (0, sZ.i)(ZZ, fZ)
+       let Bh = Mh.get(hh);
+       if (Bh || (Bh = hh.createElement("a"), Mh.set(hh, Bh)), bh) {
+         if (bh.startsWith("blob:") || bh.startsWith("data:")) return bh
+       } else bh = "";
+       return Bh.setAttribute("href", bh), Bh.href
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L769-L772` → after: `L407-L6311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L407-L6311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L407-L6311) · [Before (L769-L772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L769-L772)

```diff
-     function hf(ZZ) {
-       (0, sZ.h)(ZZ)
-     }
-     const of = "firebase-heartbeat-store";
+     function bb(hh, bh, Bh, xh) {
+       return xh ? "src" === Bh || "href" === Bh && ("use" !== bh || "#" !== xh[0]) || "xlink:href" === Bh && "#" !== xh[0] || "background" === Bh && ["table", "td", "th"].includes(bh) ? Eh(hh, xh) : "srcset" === Bh ? function(hh, bh) {
+         if ("" === bh.trim()) return bh;
+         let Bh = 0;
+ 
+         function xh(hh) {
+           let xh;
+           const Vh = hh.exec(bh.substring(Bh));
+           return Vh ? (xh = Vh[0], Bh += xh.length, xh) : ""
+         }
+         const Vh = [];
+         for (; xh(Ah), !(Bh >= bh.length);) {
+           let kh = xh(Uh);
+           if ("," === kh.slice(-1)) kh = Eh(hh, kh.substring(0, kh.length - 1)), Vh.push(kh);
+           else {
+             let xh = "";
+ ... (5889 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L776` → after: `L9253-L9988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9253-L9988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L9253-L9988) · [Before (L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L776)

```diff
-       return nf || (nf = function(ZZ, fZ) {
+       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
+         bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
+       if ("scrollBehavior" in bh.documentElement.style && !0 !== hh.__forceSmoothScrollPolyfill__) return;
+       const Bh = hh.HTMLElement || hh.Element,
+         xh = {
+           scroll: hh.scroll || hh.scrollTo,
+           scrollBy: hh.scrollBy,
+           elementScroll: Bh.prototype.scroll || vh,
+           scrollIntoView: Bh.prototype.scrollIntoView
+         },
+         Vh = hh.performance && hh.performance.now ? hh.performance.now.bind(hh.performance) : Date.now;
+       const kh = (Oh = hh.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(Oh) ? 1 : 0);
+       var Oh;
+ 
+       function vh(hh, bh) {
+         this.scrollLeft = hh, this.scrollTop = bh
+ ... (720 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L778-L796` → after: `L9990-L10015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9990-L10015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L9990-L10015) · [Before (L778-L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L778-L796)

```diff
-           blocked: QZ,
-           upgrade: aZ,
-           blocking: sZ,
-           terminated: GZ
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const pZ = indexedDB.open(ZZ, fZ),
-           yZ = qZ(pZ);
-         return aZ && pZ.addEventListener("upgradeneeded", (ZZ => {
-           aZ(qZ(pZ.result), ZZ.oldVersion, ZZ.newVersion, qZ(pZ.transaction), ZZ)
-         })), QZ && pZ.addEventListener("blocked", (ZZ => QZ(ZZ.oldVersion, ZZ.newVersion, ZZ))), yZ.then((ZZ => {
-           GZ && ZZ.addEventListener("close", (() => GZ())), sZ && ZZ.addEventListener("versionchange", (ZZ => sZ(ZZ.oldVersion, ZZ.newVersion, ZZ)))
-         })).catch((() => {})), yZ
-       }("firebase-heartbeat-database", 1, {
-         upgrade: (ZZ, fZ) => {
-           if (0 === fZ) ZZ.createObjectStore(of)
-         }
- ... (3 more removed lines; see GitHub link above)
+           time: bh,
+           target: Bh,
+           mediaState: xh
+         } = hh;
+         if (xh.isPlaying) {
+           const hh = (bh - xh.lastInteractionTimeOffset) / 1e3 * xh.playbackRate,
+             Vh = "duration" in Bh && Bh.duration;
+           if (Number.isNaN(Vh)) return void this.waitForMetadata(Bh);
+           let kh = xh.currentTimeAtLastInteraction + hh;
+           Bh.loop && !1 !== Vh && (kh %= Vh), Bh.currentTime = kh
+         } else Bh.pause(), Bh.currentTime = xh.currentTimeAtLastInteraction
+       }
+       waitForMetadata(hh) {
+         if (this.metadataCallbackMap.has(hh)) return;
+         if (!("addEventListener" in hh)) return;
+         const bh = () => {
+ ... (10 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L798` → after: `L10017-L10124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10017-L10124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10017-L10124) · [Before (L798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L798)

```diff
-       }))), nf
+       }
+       getMediaStateFromMutation(hh) {
+         let {
+           target: bh,
+           timeOffset: Bh,
+           mutation: xh
+         } = hh;
+         const Vh = this.mediaMap.get(bh),
+           {
+             type: kh,
+             playbackRate: Oh,
+             currentTime: vh,
+             muted: Zh,
+             volume: Rh,
+             loop: nh
+           } = xh;
+ ... (92 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L800-L811` → after: `L10126-L10144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10126-L10144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10126-L10144) · [Before (L800-L811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L800-L811)

```diff
-     async function bf(ZZ, fZ) {
-       try {
-         const QZ = (await Jf()).transaction(of, "readwrite"),
-           aZ = QZ.objectStore(of);
-         await aZ.put(fZ, Af(ZZ)), await QZ.done
-       } catch (QZ) {
-         if (QZ instanceof GZ.k) WZ.warn(QZ.message);
-         else {
-           const ZZ = Nf.create("idb-set", {
-             originalErrorMessage: null === QZ || void 0 === QZ ? void 0 : QZ.message
-           });
-           WZ.warn(ZZ.message)
+     const VZ = function(hh) {
+         return {
+           all: hh = hh || new Map,
+           on: function(bh, Bh) {
+             var xh = hh.get(bh);
+             xh ? xh.push(Bh) : hh.set(bh, [Bh])
+           },
+           off: function(bh, Bh) {
+             var xh = hh.get(bh);
+             xh && (Bh ? xh.splice(xh.indexOf(Bh) >>> 0, 1) : hh.set(bh, []))
+           },
+           emit: function(bh, Bh) {
+             var xh = hh.get(bh);
+             xh && xh.slice().map((function(hh) {
+               hh(Bh)
+             })), (xh = hh.get("*")) && xh.slice().map((function(hh) {
+ ... (3 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L813-L814` → after: `L10146-L10153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10146-L10153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10146-L10153) · [Before (L813-L814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L813-L814)

```diff
-       }
-     }
+       },
+       kZ = "[replayer]",
+       OZ = {
+         duration: 500,
+         lineCap: "round",
+         lineWidth: 3,
+         strokeStyle: "red"
+       };
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L817` → after: `L10156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10156) · [Before (L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L817)

```diff
-       return `${ZZ.name}!${ZZ.options.appId}`
+       return hh.type == dO.IncrementalSnapshot && (hh.data.source == IO.TouchMove || hh.data.source == IO.MouseInteraction && hh.data.type == JO.TouchStart)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L820-L845` → after: `L10159-L10164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10159-L10164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10159-L10164) · [Before (L820-L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L820-L845)

```diff
-       constructor(ZZ) {
-         this.container = ZZ, this._heartbeatsCache = null;
-         const fZ = this.container.getProvider("app").getImmediate();
-         this.PfZ = new Lf(fZ), this._heartbeatsCachePromise = this.PfZ.read().then((ZZ => (this._heartbeatsCache = ZZ, ZZ)))
-       }
-       async triggerHeartbeat() {
-         const ZZ = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
-           fZ = Sf();
-         if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== fZ && !this._heartbeatsCache.heartbeats.some((ZZ => ZZ.date === fZ))) return this._heartbeatsCache.heartbeats.push({
-           date: fZ,
-           agent: ZZ
-         }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((ZZ => {
-           const fZ = new Date(ZZ.date).valueOf();
-           return Date.now() - fZ <= 2592e6
-         })), this.PfZ.overwrite(this._heartbeatsCache)
-       }
- ... (10 more removed lines; see GitHub link above)
+       constructor(hh, bh) {
+         var Bh = this;
+         if (kh(this, "wrapper"), kh(this, "iframe"), kh(this, "UNSAFE_replayCanvas", !1), kh(this, "service"), kh(this, "speedService"), kh(this, "config"), kh(this, "usingVirtualDom", !1), kh(this, "virtualDom", new ik), kh(this, "mouse"), kh(this, "mouseTail", null), kh(this, " … [truncated]
+             this.iframe.style.display = "inherit";
+             for (const bh of [this.mouseTail, this.iframe]) bh && (bh.setAttribute("width", String(hh.width)), bh.setAttribute("height", String(hh.height)))
+           })), kh(this, "applyEventsSynchronously", (hh => {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L847-L858` → after: `L10166-L10173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10166-L10173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10166-L10173) · [Before (L847-L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L847-L858)

```diff
-               const ZZ = QZ.find((ZZ => ZZ.agent === sZ.agent));
-               if (ZZ) {
-                 if (ZZ.dates.push(sZ.date), ef(QZ) > fZ) {
-                   ZZ.dates.pop();
-                   break
-                 }
-               } else if (QZ.push({
-                   agent: sZ.agent,
-                   dates: [sZ.date]
-                 }), ef(QZ) > fZ) {
-                 QZ.pop();
-                 break
+               switch (bh.type) {
+                 case dO.DomContentLoaded:
+                 case dO.Load:
+                   continue;
+                 case dO.FullSnapshot:
+                 case dO.Meta:
+                 case dO.Plugin:
+                 case dO.IncrementalSnapshot:
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L860` → after: `L10175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10175) · [Before (L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L860)

```diff
-               aZ = aZ.slice(1)
+               this.getCastFn(bh, !0)()
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L862-L864` → after: `L10177-L10221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10177-L10221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10177-L10221) · [Before (L862-L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L862-L864)

```diff
-             return {
-               heartbeatsToSend: QZ,
-               unsentEntries: aZ
+           })), kh(this, "getCastFn", (function(hh) {
+             let bh, xh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+             switch (hh.type) {
+               case dO.DomContentLoaded:
+               case dO.Load:
+                 break;
+               case dO.Custom:
+                 bh = () => {
+                   Bh.emitter.emit(gO.CustomEvent, hh)
+                 };
+                 break;
+               case dO.Meta:
+                 bh = () => Bh.emitter.emit(gO.Resize, {
+                   width: hh.data.width,
+                   height: hh.data.height
+                 });
+ ... (29 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L866-L890` → after: `L10223-L10295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10223-L10295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10223-L10295) · [Before (L866-L890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L866-L890)

```diff
-           }(this._heartbeatsCache.heartbeats),
-           aZ = (0, GZ.w)(JSON.stringify({
-             version: 2,
-             heartbeats: fZ
-           }));
-         return this._heartbeatsCache.lastSentHeartbeatDate = ZZ, QZ.length > 0 ? (this._heartbeatsCache.heartbeats = QZ, await this.PfZ.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this.PfZ.overwrite(this._heartbeatsCache)), aZ
-       }
-     }
- 
-     function Sf() {
-       return (new Date).toISOString().substring(0, 10)
-     }
-     class Lf {
-       constructor(ZZ) {
-         this.app = ZZ, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
-       }
- ... (9 more removed lines; see GitHub link above)
+             return () => {
+               bh && bh();
+               for (const bh of Bh.config.plugins || []) bh.handler && bh.handler(hh, xh, {
+                 replayer: Bh
+               });
+               Bh.service.send({
+                 type: "CAST_EVENT",
+                 payload: {
+                   event: hh
+                 }
+               });
+               const Vh = Bh.service.state.context.events.length - 1;
+               if (!Bh.config.liveMode && hh === Bh.service.state.context.events[Vh]) {
+                 const bh = () => {
+                   Vh < Bh.service.state.context.events.length - 1 || (Bh.backToNormal(), Bh.service.send("END"), Bh.emitter.emit(gO.Finish))
+                 };
+ ... (57 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L892-L897` → after: `L10297-L10367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10297-L10367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10297-L10367) · [Before (L892-L897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L892-L897)

```diff
-               if (fZ instanceof GZ.k) WZ.warn(fZ.message);
-               else {
-                 const ZZ = Nf.create("idb-get", {
-                   originalErrorMessage: null === fZ || void 0 === fZ ? void 0 : fZ.message
-                 });
-                 WZ.warn(ZZ.message)
+               this.warn(hh)
+             }
+             if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
+               for (const hh in this.legacy_missingNodeRetryMap) try {
+                 const bh = this.legacy_missingNodeRetryMap[hh],
+                   xh = wk(bh.node, this.mirror, this.virtualDom.mirror);
+                 Kk(xh, bh.node, Bh, this.virtualDom.mirror), bh.node = xh
+               } catch (bh) {
+                 this.warn(bh)
+               }
+             this.constructedStyleMutations.forEach((hh => {
+               this.applyStyleSheetMutation(hh)
+             })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((hh => {
+               this.applyAdoptedStyleSheet(hh)
+             })), this.adoptedStyleSheets = []
+           }
+ ... (55 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L903-L914` → after: `L10371-L10385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10371-L10385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10371-L10385) · [Before (L903-L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L903-L914)

```diff
-         }
-         return {
-           heartbeats: []
-         }
-       }
-       async overwrite(ZZ) {
-         var fZ;
-         if (await this._canUseIndexedDBPromise) {
-           const QZ = await this.read();
-           return bf(this.app, {
-             lastSentHeartbeatDate: null !== (fZ = ZZ.lastSentHeartbeatDate) && void 0 !== fZ ? fZ : QZ.lastSentHeartbeatDate,
-             heartbeats: ZZ.heartbeats
+         }, {
+           actions: {
+             setSpeed: (hh, bh) => {
+               "payload" in bh && hh.timer.setSpeed(bh.payload.speed)
+             },
+             recordSpeed: qv({
+               normalSpeed: hh => hh.timer.speed
+             }),
+             restoreSpeed: hh => {
+               hh.timer.setSpeed(hh.normalSpeed)
+             }
+           }
+         })), this.speedService.start(), this.speedService.subscribe((hh => {
+           this.emitter.emit(gO.StateChange, {
+             speed: hh
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L918-L926` → after: `L10413-L10414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10413-L10414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10413-L10414) · [Before (L918-L926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L918-L926)

```diff
-       async add(ZZ) {
-         var fZ;
-         if (await this._canUseIndexedDBPromise) {
-           const QZ = await this.read();
-           return bf(this.app, {
-             lastSentHeartbeatDate: null !== (fZ = ZZ.lastSentHeartbeatDate) && void 0 !== fZ ? fZ : QZ.lastSentHeartbeatDate,
-             heartbeats: [...QZ.heartbeats, ...ZZ.heartbeats]
-           })
-         }
+       get timer() {
+         return this.service.state.context.timer
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L928-L947` → after: `L10416-L10420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10416-L10420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10416-L10420) · [Before (L928-L947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L928-L947)

```diff
-     }
- 
-     function ef(ZZ) {
-       return (0, GZ.w)(JSON.stringify({
-         version: 2,
-         heartbeats: ZZ
-       })).length
-     }
-     var Mf;
-     Mf = "", sf(new aZ.g("platform-logger", (ZZ => new cZ(ZZ)), "PRIVATE")), sf(new aZ.g("heartbeat", (ZZ => new Wf(ZZ)), "PRIVATE")), qf(bZ, AZ, Mf), qf(bZ, AZ, "esm2017"), qf("fire-js", "")
-   },
-   44412: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => yZ,
-       g: () => sZ
-     });
- ... (4 more removed lines; see GitHub link above)
+       on(hh, bh) {
+         return this.emitter.on(hh, bh), this
+       }
+       off(hh, bh) {
+         return this.emitter.off(hh, bh), this
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L949-L950` → after: `L10422-L10430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10422-L10430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10422-L10430) · [Before (L949-L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L949-L950)

```diff
-       setInstantiationMode(ZZ) {
-         return this.instantiationMode = ZZ, this
+       setConfig(hh) {
+         Object.keys(hh).forEach((bh => {
+           hh[bh], this.config[bh] = hh[bh]
+         })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof hh.speed && this.speedService.send({
+           type: "SET_SPEED",
+           payload: {
+             speed: hh.speed
+           }
+         }), "undefined" !== typeof hh.mouseTail && (!1 === hh.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail … [truncated]
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L952-L953` → after: `L10432-L10439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10432-L10439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10432-L10439) · [Before (L952-L953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L952-L953)

```diff
-       setMultipleInstances(ZZ) {
-         return this.multipleInstances = ZZ, this
+       getMetaData() {
+         const hh = this.service.state.context.events[0],
+           bh = this.service.state.context.events[this.service.state.context.events.length - 1];
+         return {
+           startTime: hh.timestamp,
+           endTime: bh.timestamp,
+           totalTime: bh.timestamp - hh.timestamp
+         }
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L955-L956` → after: `L10441-L10442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10441-L10442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10441-L10442) · [Before (L955-L956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L955-L956)

```diff
-       setServiceProps(ZZ) {
-         return this.serviceProps = ZZ, this
+       getCurrentTime() {
+         return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L958-L959` → after: `L10444-L10449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10444-L10449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10444-L10449) · [Before (L958-L959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L958-L959)

```diff
-       setInstanceCreatedCallback(ZZ) {
-         return this.onInstanceCreated = ZZ, this
+       getTimeOffset() {
+         const {
+           baselineTime: hh,
+           events: bh
+         } = this.service.state.context;
+         return hh - bh[0].timestamp
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L961-L978` → after: `L10451-L10452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10451-L10452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10451-L10452) · [Before (L961-L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L961-L978)

```diff
-     }
-     const GZ = "[DEFAULT]";
-     class pZ {
-       constructor(ZZ, fZ) {
-         this.name = ZZ, this.container = fZ, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
-       }
-       get(ZZ) {
-         const fZ = this.normalizeInstanceIdentifier(ZZ);
-         if (!this.instancesDeferred.has(fZ)) {
-           const ZZ = new aZ.d;
-           if (this.instancesDeferred.set(fZ, ZZ), this.isInitialized(fZ) || this.shouldAutoInitialize()) try {
-             const QZ = this.getOrInitializeService({
-               instanceIdentifier: fZ
-             });
-             QZ && ZZ.resolve(QZ)
-           } catch (QZ) {}
- ... (2 more removed lines; see GitHub link above)
+       getMirror() {
+         return this.mirror
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L980-L995` → after: `L10454-L10464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10454-L10464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10454-L10464) · [Before (L980-L995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L980-L995)

```diff
-       getImmediate(ZZ) {
-         var fZ;
-         const QZ = this.normalizeInstanceIdentifier(null === ZZ || void 0 === ZZ ? void 0 : ZZ.identifier),
-           aZ = null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.optional) && void 0 !== fZ && fZ;
-         if (!this.isInitialized(QZ) && !this.shouldAutoInitialize()) {
-           if (aZ) return null;
-           throw Error(`Service ${this.name} is not available`)
-         }
-         try {
-           return this.getOrInitializeService({
-             instanceIdentifier: QZ
-           })
-         } catch (sZ) {
-           if (aZ) return null;
-           throw sZ
-         }
+       play() {
+         let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         var bh, Bh;
+         this.service.state.matches("paused") || this.service.send({
+           type: "PAUSE"
+         }), this.service.send({
+           type: "PLAY",
+           payload: {
+             timeOffset: hh
+           }
+         }), null == (Bh = null == (bh = this.iframe.contentDocument) ? void 0 : bh.getElementsByTagName("html")[0]) || Bh.classList.remove("rrweb-paused"), this.emitter.emit(gO.Start)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L997-L998` → after: `L10466-L10472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10466-L10472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10466-L10472) · [Before (L997-L998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L997-L998)

```diff
-       getComponent() {
-         return this.component
+       pause(hh) {
+         var bh, Bh;
+         void 0 === hh && this.service.state.matches("playing") && this.service.send({
+           type: "PAUSE"
+         }), "number" === typeof hh && (this.play(hh), this.service.send({
+           type: "PAUSE"
+         })), null == (Bh = null == (bh = this.iframe.contentDocument) ? void 0 : bh.getElementsByTagName("html")[0]) || Bh.classList.add("rrweb-paused"), this.emitter.emit(gO.Pause)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1000-L1018` → after: `L10474-L10485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10474-L10485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10474-L10485) · [Before (L1000-L1018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1000-L1018)

```diff
-       setComponent(ZZ) {
-         if (ZZ.name !== this.name) throw Error(`Mismatching Component ${ZZ.name} for Provider ${this.name}.`);
-         if (this.component) throw Error(`Component for ${this.name} has already been provided`);
-         if (this.component = ZZ, this.shouldAutoInitialize()) {
-           if (function(ZZ) {
-               return "EAGER" === ZZ.instantiationMode
-             }(ZZ)) try {
-             this.getOrInitializeService({
-               instanceIdentifier: GZ
-             })
-           } catch (fZ) {}
-           for (const [ZZ, QZ] of this.instancesDeferred.entries()) {
-             const aZ = this.normalizeInstanceIdentifier(ZZ);
-             try {
-               const ZZ = this.getOrInitializeService({
-                 instanceIdentifier: aZ
- ... (3 more removed lines; see GitHub link above)
+       resume() {
+         let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(hh), this.emitter.emit(gO.Resume)
+       }
+       destroy() {
+         this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(gO.Destroy)
+       }
+       startLive(hh) {
+         this.service.send({
+           type: "TO_LIVE",
+           payload: {
+             baselineTime: hh
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1020` → after: `L10487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10487) · [Before (L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1020)

```diff
-         }
+         })
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1022-L1024` → after: `L10489-L10496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10489-L10496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10489-L10496) · [Before (L1022-L1024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1022-L1024)

```diff
-       clearInstance() {
-         let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GZ;
-         this.instancesDeferred.delete(ZZ), this.instancesOptions.delete(ZZ), this.instances.delete(ZZ)
+       addEvent(hh) {
+         const bh = this.config.unpackFn ? this.config.unpackFn(hh) : hh;
+         vZ(bh) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
+           type: "ADD_EVENT",
+           payload: {
+             event: bh
+           }
+         })))
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1026-L1028` → after: `L10498-L10499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10498-L10499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10498-L10499) · [Before (L1026-L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1026-L1028)

```diff
-       async delete() {
-         const ZZ = Array.from(this.instances.values());
-         await Promise.all([...ZZ.filter((ZZ => "INTERNAL" in ZZ)).map((ZZ => ZZ.INTERNAL.delete())), ...ZZ.filter((ZZ => "_delete" in ZZ)).map((ZZ => ZZ._delete()))])
+       enableInteract() {
+         this.iframe.setAttribute("scrolling", "auto"), this.iframe.style.pointerEvents = "auto"
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1030-L1031` → after: `L10501-L10502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10501-L10502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10501-L10502) · [Before (L1030-L1031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1030-L1031)

```diff
-       isComponentSet() {
-         return null != this.component
+       disableInteract() {
+         this.iframe.setAttribute("scrolling", "no"), this.iframe.style.pointerEvents = "none"
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1033-L1035` → after: `L10504-L10505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10504-L10505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10504-L10505) · [Before (L1033-L1035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1033-L1035)

```diff
-       isInitialized() {
-         let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GZ;
-         return this.instances.has(ZZ)
+       resetCache() {
+         this.cache = MB()
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1037-L1039` → after: `L10507-L10519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10507-L10519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10507-L10519) · [Before (L1037-L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1037-L1039)

```diff
-       getOptions() {
-         let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GZ;
-         return this.instancesOptions.get(ZZ) || {}
+       setupDom() {
+         this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== t … [truncated]
+           var bh;
+           if (!hh.root.isConnected) throw new Error(EB);
+           const Bh = hh.root.ownerDocument.createElement("iframe");
+           for (const [Vh, kh] of Object.entries(hh.iframeAttributes || {})) "sandbox" !== Vh && Bh.setAttribute(Vh, kh);
+           Bh.setAttribute("sandbox", "allow-same-origin"), hh.root.appendChild(Bh);
+           const xh = Bh.contentDocument;
+           if (!xh || !Bh.contentWindow) throw null == (bh = Bh.parentNode) || bh.removeChild(Bh), new Error(EB);
+           return uB.add(xh), Bh
+         }({
+           root: this.wrapper
+         }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (Iv(this.iframe.contentWindow, this.iframe.contentDocument), TO(this.iframe.contentWindow))
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1041-L1042` → after: `L10521-L10550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10521-L10550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10521-L10550) · [Before (L1041-L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1041-L1042)

```diff
-       initialize() {
-         let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       rebuildFullSnapshot(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
+         Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
+         const Bh = [],
+           xh = new Set,
+           Vh = (bh, Vh) => {
+             if ("DIALOG" === bh.nodeName && xh.add(bh), this.collectIframeAndAttachDocument(Bh, bh), this.mediaManager.isSupportedMediaElement(bh)) {
+               const {
+                 events: Bh
+               } = this.service.state.context;
+               this.mediaManager.addMediaElements(bh, hh.timestamp - Bh[0].timestamp, this.mirror)
+             }
+             for (const hh of this.config.plugins || []) hh.onBuild && hh.onBuild(bh, {
+               id: Vh,
+               replayer: this
+ ... (14 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1044-L1053` → after: `L10552-L10618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10552-L10618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10552-L10618) · [Before (L1044-L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1044-L1053)

```diff
-           options: fZ = {}
-         } = ZZ, QZ = this.normalizeInstanceIdentifier(ZZ.instanceIdentifier);
-         if (this.isInitialized(QZ)) throw Error(`${this.name}(${QZ}) has already been initialized`);
-         if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
-         const aZ = this.getOrInitializeService({
-           instanceIdentifier: QZ,
-           options: fZ
-         });
-         for (const [sZ, GZ] of this.instancesDeferred.entries()) {
-           QZ === this.normalizeInstanceIdentifier(sZ) && GZ.resolve(aZ)
+           documentElement: kh,
+           head: Oh
+         } = this.iframe.contentDocument;
+         this.insertStyleRules(kh, Oh), xh.forEach((hh => BZ(hh))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(gO.FullsnapshotRebuilded, hh), bh || this.waitForStylesheetLoad … [truncated]
+       }
+       insertStyleRules(hh, bh) {
+         var Bh;
+         const xh = (Vh = this.config.blockClass, [`.${Vh} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
+         var Vh;
+         if (this.config.pauseAnimation && xh.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), xh.length)
+           if (this.usingVirtualDom) {
+             const Bh = this.virtualDom.createElement("style");
+             this.virtualDom.mirror.add(Bh, qk(Bh, this.virtualDom.unserializedId)), hh.insertBefore(Bh, bh), Bh.rules.push({
+               source: IO.StyleSheetRule,
+               adds: xh.map(((hh, bh) => ({
+                 rule: hh,
+ ... (51 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1057` → after: `L10621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10621) · [Before (L1057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1057)

```diff
-       onInit(ZZ, fZ) {
+       waitForStylesheetLoad() {
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1059-L1064` → after: `L10623-L10642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10623-L10642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10623-L10642) · [Before (L1059-L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1059-L1064)

```diff
-         const aZ = this.normalizeInstanceIdentifier(fZ),
-           sZ = null !== (QZ = this.onInitCallbacks.get(aZ)) && void 0 !== QZ ? QZ : new Set;
-         sZ.add(ZZ), this.onInitCallbacks.set(aZ, sZ);
-         const GZ = this.instances.get(aZ);
-         return GZ && ZZ(GZ, aZ), () => {
-           sZ.delete(ZZ)
+         const bh = null == (hh = this.iframe.contentDocument) ? void 0 : hh.head;
+         if (bh) {
+           const hh = new Set;
+           let Bh, xh = this.service.state;
+           const Vh = () => {
+             xh = this.service.state
+           };
+           this.emitter.on(gO.Start, Vh), this.emitter.on(gO.Pause, Vh);
+           const kh = () => {
+             this.emitter.off(gO.Start, Vh), this.emitter.off(gO.Pause, Vh)
+           };
+           bh.querySelectorAll('link[rel="stylesheet"]').forEach((bh => {
+             bh.sheet || (hh.add(bh), bh.addEventListener("load", (() => {
+               hh.delete(bh), 0 === hh.size && -1 !== Bh && (xh.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(gO.LoadStylesheetEnd), Bh && clearTimeout(Bh), kh())
+             })))
+           })), hh.size > 0 && (this.service.send({
+ ... (4 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1067-L1072` → after: `L10645-L10653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10645-L10653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10645-L10653) · [Before (L1067-L1072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1067-L1072)

```diff
-       invokeOnInitCallbacks(ZZ, fZ) {
-         const QZ = this.onInitCallbacks.get(fZ);
-         if (QZ)
-           for (const sZ of QZ) try {
-             sZ(ZZ, fZ)
-           } catch (aZ) {}
+       async preloadAllImages() {
+         const hh = [];
+         for (const bh of this.service.state.context.events)
+           if (bh.type === dO.IncrementalSnapshot && bh.data.source === IO.CanvasMutation) {
+             hh.push(this.deserializeAndPreloadCanvasEvents(bh.data, bh));
+             ("commands" in bh.data ? bh.data.commands : [bh.data]).forEach((hh => {
+               this.preloadImages(hh, bh)
+             }))
+           } return Promise.all(hh)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1074-L1086` → after: `L10655-L10687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10655-L10687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10655-L10687) · [Before (L1074-L1086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1074-L1086)

```diff
-       getOrInitializeService(ZZ) {
-         let {
-           instanceIdentifier: fZ,
-           options: QZ = {}
-         } = ZZ, aZ = this.instances.get(fZ);
-         if (!aZ && this.component && (aZ = this.component.instanceFactory(this.container, {
-             instanceIdentifier: (sZ = fZ, sZ === GZ ? void 0 : sZ),
-             options: QZ
-           }), this.instances.set(fZ, aZ), this.instancesOptions.set(fZ, QZ), this.invokeOnInitCallbacks(aZ, fZ), this.component.onInstanceCreated)) try {
-           this.component.onInstanceCreated(this.container, fZ, aZ)
-         } catch (pZ) {}
-         var sZ;
-         return aZ || null
+       preloadImages(hh, bh) {
+         if ("drawImage" === hh.property && "string" === typeof hh.args[0] && !this.imageMap.has(bh)) {
+           const hh = document.createElement("canvas"),
+             bh = hh.getContext("2d"),
+             Bh = null == bh ? void 0 : bh.createImageData(hh.width, hh.height);
+           null == bh || bh.putImageData(Bh, 0, 0)
+         }
+       }
+       async deserializeAndPreloadCanvasEvents(hh, bh) {
+         if (!this.canvasEventMap.has(bh)) {
+           const Bh = {
+             isUnchanged: !0
+           };
+           if ("commands" in hh) {
+             const xh = await Promise.all(hh.commands.map((async hh => {
+               const bh = await Promise.all(hh.args.map(Mv(this.imageMap, null, Bh)));
+ ... (17 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1088-L1090` → after: `L10689-L10850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10689-L10850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10689-L10850) · [Before (L1088-L1090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1088-L1090)

```diff
-       normalizeInstanceIdentifier() {
-         let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GZ;
-         return this.component ? this.component.multipleInstances ? ZZ : GZ : ZZ
+       applyIncremental(hh, bh) {
+         var Bh, xh, Vh;
+         const {
+           data: kh
+         } = hh;
+         switch (kh.source) {
+           case IO.Mutation:
+             try {
+               this.applyMutation(kh, bh)
+             } catch (Oh) {
+               this.warn(`Exception in mutation ${Oh.message||Oh}`, kh)
+             }
+             break;
+           case IO.Drag:
+           case IO.TouchMove:
+           case IO.MouseMove:
+ ... (146 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1092-L1093` → after: `L10852-L11020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10852-L11020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10852-L11020) · [Before (L1092-L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1092-L1093)

```diff
-       shouldAutoInitialize() {
-         return !!this.component && "EXPLICIT" !== this.component.instantiationMode
+       applyMutation(hh, bh) {
+         if (this.config.useVirtualDom && !this.usingVirtualDom && bh && (this.usingVirtualDom = !0, Fk(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
+           for (const Zh in this.legacy_missingNodeRetryMap) try {
+             const hh = this.legacy_missingNodeRetryMap[Zh],
+               bh = gk(hh.node, this.virtualDom, this.mirror);
+             bh && (hh.node = bh)
+           } catch (vh) {
+             this.warn(vh)
+           }
+         const Bh = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
+         hh.removes = hh.removes.filter((bh => !!Bh.getNode(bh.id) || (this.warnNodeNotFound(hh, bh.id), !1))), hh.removes.forEach((bh => {
+           var xh;
+           const Vh = Bh.getNode(bh.id);
+           if (!Vh) return;
+           let kh = Bh.getNode(bh.parentId);
+           if (!kh) return this.warnNodeNotFound(hh, bh.parentId);
+ ... (153 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1095-L1098` → after: `L11022-L11043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11022-L11043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L11022-L11043) · [Before (L1095-L1098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1095-L1098)

```diff
-     }
-     class yZ {
-       constructor(ZZ) {
-         this.name = ZZ, this.providers = new Map
+       applyScroll(hh, bh) {
+         var Bh, xh;
+         const Vh = this.mirror.getNode(hh.id);
+         if (!Vh) return this.debugNodeNotFound(hh, hh.id);
+         const kh = this.mirror.getMeta(Vh);
+         if (Vh === this.iframe.contentDocument) null == (Bh = this.iframe.contentWindow) || Bh.scrollTo({
+           top: hh.y,
+           left: hh.x,
+           behavior: bh ? "auto" : "smooth"
+         });
+         else if ((null == kh ? void 0 : kh.type) === FO.Document) null == (xh = Vh.defaultView) || xh.scrollTo({
+           top: hh.y,
+           left: hh.x,
+           behavior: bh ? "auto" : "smooth"
+         });
+         else try {
+ ... (6 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1100-L1103` → after: `L11045-L11050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11045-L11050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L11045-L11050) · [Before (L1100-L1103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1100-L1103)

```diff
-       HfZ(ZZ) {
-         const fZ = this.getProvider(ZZ.name);
-         if (fZ.isComponentSet()) throw new Error(`Component ${ZZ.name} has already been registered with ${this.name}`);
-         fZ.setComponent(ZZ)
+       applyInput(hh) {
+         const bh = this.mirror.getNode(hh.id);
+         if (!bh) return this.debugNodeNotFound(hh, hh.id);
+         try {
+           bh.checked = hh.isChecked, bh.value = hh.text
+         } catch (Bh) {}
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1105-L1106` → after: `L11052-L11078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11052-L11078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L11052-L11078) · [Before (L1105-L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1105-L1106)

```diff
-       addOrOverwriteComponent(ZZ) {
-         this.getProvider(ZZ.name).isComponentSet() && this.providers.delete(ZZ.name), this.HfZ(ZZ)
+       applySelection(hh) {
+         try {
+           const bh = new Set,
+             Bh = hh.eW.map((hh => {
+               let {
+                 start: Bh,
+                 startOffset: xh,
+                 end: Vh,
+                 endOffset: kh
+               } = hh;
+               const Oh = this.mirror.getNode(Bh),
+                 vh = this.mirror.getNode(Vh);
+               if (!Oh || !vh) return;
+               const Zh = new Range;
+               Zh.setStart(Oh, xh), Zh.setEnd(vh, kh);
+               const Rh = Oh.ownerDocument,
+ ... (11 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1108-L1111` → after: `L11080-L11083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11080-L11083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L11080-L11083) · [Before (L1108-L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1108-L1111)

```diff
-       getProvider(ZZ) {
-         if (this.providers.has(ZZ)) return this.providers.get(ZZ);
-         const fZ = new pZ(ZZ, this);
-         return this.providers.set(ZZ, fZ), fZ
+       applyStyleSheetMutation(hh) {
+         var bh;
+         let Bh = null;
+         hh.styleId ? Bh = this.styleMirror.getStyle(hh.styleId) : hh.id && (Bh = (null == (bh = this.mirror.getNode(hh.id)) ? void 0 : bh.sheet) || null), Bh && (hh.source === IO.StyleSheetRule ? this.applyStyleSheetRule(hh, Bh) : hh.source === IO.StyleDeclaration && this.applySt … [truncated]
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1113-L1114` → after: `L11085-L11122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11085-L11122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L11085-L11122) · [Before (L1113-L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1113-L1114)

```diff
-       getProviders() {
-         return Array.from(this.providers.values())
+       applyStyleSheetRule(hh, bh) {
+         var Bh, xh, Vh, kh;
+         if (null == (Bh = hh.adds) || Bh.forEach((hh => {
+             let {
+               rule: Bh,
+               index: xh
+             } = hh;
+             try {
+               if (Array.isArray(xh)) {
+                 const {
+                   positions: hh,
+                   index: Vh
+                 } = lO(xh), kh = wO(bh.cssRules, hh);
+                 null == kh || kh.insertRule(Bh, Vh)
+               } else {
+                 const hh = void 0 === xh ? void 0 : Math.min(xh, bh.cssRules.length);
+ ... (22 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1116-L1156` → after: `L11124-L11132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11124-L11132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L11124-L11132) · [Before (L1116-L1156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1116-L1156)

```diff
-     }
-   },
-   44425: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => sZ,
-       e: () => NZ,
-       h: () => gZ,
-       i: () => IZ
-     });
-     const aZ = [];
-     var sZ;
-     ! function(ZZ) {
-       ZZ[ZZ.DEBUG = 0] = "DEBUG", ZZ[ZZ.VERBOSE = 1] = "VERBOSE", ZZ[ZZ.INFO = 2] = "INFO", ZZ[ZZ.WARN = 3] = "WARN", ZZ[ZZ.ERROR = 4] = "ERROR", ZZ[ZZ.SILENT = 5] = "SILENT"
-     }(sZ || (sZ = {}));
-     const GZ = {
-         debug: sZ.DEBUG,
- ... (25 more removed lines; see GitHub link above)
+       applyStyleDeclaration(hh, bh) {
+         if (hh.set) {
+           const Bh = wO(bh.rules, hh.index);
+           (null == Bh ? void 0 : Bh.style) && Bh.style.setProperty(hh.set.property, hh.set.value, hh.set.priority)
+         }
+         if (hh.remove) {
+           const Bh = wO(bh.rules, hh.index);
+           (null == Bh ? void 0 : Bh.style) && Bh.style.removeProperty(hh.remove.property)
+         }
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1158-L1159` → after: `L11134-L11154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11134-L11154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L11134-L11154) · [Before (L1158-L1159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1158-L1159)

```diff
-       get logLevel() {
-         return this._logLevel
+       applyAdoptedStyleSheet(hh) {
+         var bh;
+         const Bh = this.mirror.getNode(hh.id);
+         if (!Bh) return;
+         null == (bh = hh.styles) || bh.forEach((hh => {
+           var bh;
+           let xh = null,
+             Vh = null;
+           if (mO(Bh) ? Vh = (null == (bh = Bh.ownerDocument) ? void 0 : bh.defaultView) || null : "#document" === Bh.nodeName && (Vh = Bh.defaultView), Vh) try {
+             xh = new Vh.CSSStyleSheet, this.styleMirror.add(xh, hh.styleId), this.applyStyleSheetRule({
+               source: IO.StyleSheetRule,
+               adds: hh.rules
+             }, xh)
+           } catch (kh) {}
+         }));
+         let xh = 0;
+ ... (5 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1161-L1163` → after: `L11156-L11174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11156-L11174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L11156-L11174) · [Before (L1161-L1163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1161-L1163)

```diff
-       set logLevel(ZZ) {
-         if (!(ZZ in sZ)) throw new TypeError(`Invalid value "${ZZ}" assigned to \`logLevel\``);
-         this._logLevel = ZZ
+       legacy_resolveMissingNode(hh, bh, Bh, xh) {
+         const {
+           previousId: Vh,
+           nextId: kh
+         } = xh, Oh = Vh && hh[Vh], vh = kh && hh[kh];
+         if (Oh) {
+           const {
+             node: xh,
+             mutation: Vh
+           } = Oh;
+           bh.insertBefore(xh, Bh), delete hh[Vh.node.id], delete this.legacy_missingNodeRetryMap[Vh.node.id], (Vh.previousId || Vh.nextId) && this.legacy_resolveMissingNode(hh, bh, xh, Vh)
+         }
+         if (vh) {
+           const {
+             node: xh,
+             mutation: Vh
+ ... (3 more added lines; see GitHub link above)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1165-L1166` → after: `L11176-L11185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11176-L11185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L11176-L11185) · [Before (L1165-L1166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1165-L1166)

```diff
-       setLogLevel(ZZ) {
-         this._logLevel = "string" === typeof ZZ ? GZ[ZZ] : ZZ
+       moveAndHover(hh, bh, Bh, xh, Vh) {
+         const kh = this.mirror.getNode(Bh);
+         if (!kh) return this.debugNodeNotFound(Vh, Bh);
+         const Oh = KO(kh, this.iframe),
+           vh = hh * Oh.absoluteScale + Oh.x,
+           Zh = bh * Oh.absoluteScale + Oh.y;
+         this.mouse.style.left = `${vh}px`, this.mouse.style.top = `${Zh}px`, xh || this.drawMouseTail({
+           x: vh,
+           y: Zh
+         }), this.hoverElements(kh)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1168-L1169` → after: `L11187-L11201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11187-L11201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L11187-L11201) · [Before (L1168-L1169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1168-L1169)

```diff
-       get logHandler() {
-         return this._logHandler
+       drawMouseTail(hh) {
+         if (!this.mouseTail) return;
+         const {
+           lineCap: bh,
+           lineWidth: Bh,
+           strokeStyle: xh,
+           duration: Vh
+         } = !0 === this.config.mouseTail ? OZ : Object.assign({}, OZ, this.config.mouseTail), kh = () => {
+           if (!this.mouseTail) return;
+           const hh = this.mouseTail.getContext("2d");
+           hh && this.tailPositions.length && (hh.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), hh.beginPath(), hh.lineWidth = Bh, hh.lineCap = bh, hh.strokeStyle = xh, hh.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((bh => h … [truncated]
+         };
+         this.tailPositions.push(hh), kh(), setTimeout((() => {
+           this.tailPositions = this.tailPositions.filter((bh => bh !== hh)), kh()
+         }), Vh / this.speedService.state.context.timer.speed)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1171-L1173` → after: `L11203-L11209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11203-L11209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L11203-L11209) · [Before (L1171-L1173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1171-L1173)

```diff
-       set logHandler(ZZ) {
-         if ("function" !== typeof ZZ) throw new TypeError("Value assigned to `logHandler` must be a function");
-         this._logHandler = ZZ
+       hoverElements(hh) {
+         var bh;
+         null == (bh = this.lastHoveredRootNode || this.iframe.contentDocument) || bh.querySelectorAll(".\\:hover").forEach((hh => {
+           hh.classList.remove(":hover")
+         })), this.lastHoveredRootNode = hh.getRootNode();
+         let Bh = hh;
+         for (; Bh;) Bh.classList && Bh.classList.add(":hover"), Bh = Bh.parentElement
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1175-L1176` → after: `L11211-L11212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11211-L11212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L11211-L11212) · [Before (L1175-L1176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1175-L1176)

```diff
-       get userLogHandler() {
-         return this._userLogHandler
+       isUserInteraction(hh) {
+         return hh.type === dO.IncrementalSnapshot && (hh.data.source > IO.Mutation && hh.data.source <= IO.Input)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1178-L1179` → after: `L11214-L11219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11214-L11219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L11214-L11219) · [Before (L1178-L1179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1178-L1179)

```diff
-       set userLogHandler(ZZ) {
-         this._userLogHandler = ZZ
+       backToNormal() {
+         this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
+           type: "BACK_TO_NORMAL"
+         }), this.emitter.emit(gO.SkipEnd, {
+           speed: this.speedService.state.context.normalSpeed
+         }))
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1181-L1183` → after: `L11221-L11222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11221-L11222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L11221-L11222) · [Before (L1181-L1183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1181-L1183)

```diff
-       debug() {
-         for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
-         this._userLogHandler && this._userLogHandler(this, sZ.DEBUG, ...fZ), this._logHandler(this, sZ.DEBUG, ...fZ)
+       warnNodeNotFound(hh, bh) {
+         this.warn(`Node with id '${bh}' not found. `, hh)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1185-L1187` → after: `L11224-L11225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11224-L11225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L11224-L11225) · [Before (L1185-L1187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1185-L1187)

```diff
-       log() {
-         for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
-         this._userLogHandler && this._userLogHandler(this, sZ.VERBOSE, ...fZ), this._logHandler(this, sZ.VERBOSE, ...fZ)
+       warnCanvasMutationFailed(hh, bh) {
+         this.warn("Has error on canvas update", bh, "canvas mutation:", hh)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1189-L1191` → after: `L11227-L11228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11227-L11228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L11227-L11228) · [Before (L1189-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1189-L1191)

```diff
-       info() {
-         for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
-         this._userLogHandler && this._userLogHandler(this, sZ.INFO, ...fZ), this._logHandler(this, sZ.INFO, ...fZ)
+       debugNodeNotFound(hh, bh) {
+         this.debug(`Node with id '${bh}' not found. `, hh)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1194-L1199` → after: `L11231-L11234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11231-L11234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L11231-L11234) · [Before (L1194-L1199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1194-L1199)

```diff
-         for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
-         this._userLogHandler && this._userLogHandler(this, sZ.WARN, ...fZ), this._logHandler(this, sZ.WARN, ...fZ)
-       }
-       error() {
-         for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
-         this._userLogHandler && this._userLogHandler(this, sZ.ERROR, ...fZ), this._logHandler(this, sZ.ERROR, ...fZ)
+         if (this.config.showWarning) {
+           for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
+           this.config.logger.warn(kZ, ...bh)
+         }
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1201-L1230` → after: `L11236-L11239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11236-L11239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L11236-L11239) · [Before (L1201-L1230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1201-L1230)

```diff
-     }
- 
-     function gZ(ZZ) {
-       aZ.forEach((fZ => {
-         fZ.setLogLevel(ZZ)
-       }))
-     }
- 
-     function IZ(ZZ, fZ) {
-       for (const QZ of aZ) {
-         let aZ = null;
-         fZ && fZ.level && (aZ = GZ[fZ.level]), QZ.userLogHandler = null === ZZ ? null : function(fZ, QZ) {
-           for (var GZ = arguments.length, pZ = new Array(GZ > 2 ? GZ - 2 : 0), yZ = 2; yZ < GZ; yZ++) pZ[yZ - 2] = arguments[yZ];
-           const rZ = pZ.map((ZZ => {
-             if (null == ZZ) return null;
-             if ("string" === typeof ZZ) return ZZ;
- ... (14 more removed lines; see GitHub link above)
+       debug() {
+         if (this.config.showDebug) {
+           for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
+           this.config.logger.log(kZ, ...bh)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/341.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/341.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/341.js#L4) · [Before (L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/341.js#L5)

```diff
-   44434: (ZZ, fZ, QZ) => {
+   44324: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L7-L18` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/341.js#L6) · [Before (L7-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/341.js#L7-L18)

```diff
-       getAnalytics: () => lf,
-       getGoogleAnalyticsClientId: () => Bf,
-       initializeAnalytics: () => xf,
-       isSupported: () => wf,
-       logEvent: () => sQ,
-       setAnalyticsCollectionEnabled: () => QQ,
-       setConsent: () => GQ,
-       setCurrentScreen: () => jf,
-       setDefaultEventParameters: () => aQ,
-       setUserId: () => ZQ,
-       setUserProperties: () => fQ,
-       settings: () => Rf
+       PRESET_SOURCES: () => xh
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L20-L37` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L8-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/341.js#L8-L15) · [Before (L20-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/341.js#L20-L37)

```diff
-     var aZ = QZ(44409),
-       sZ = QZ(44425),
-       GZ = QZ(44420),
-       pZ = QZ(44412);
-     let yZ, rZ;
-     const NZ = new WeakMap,
-       gZ = new WeakMap,
-       IZ = new WeakMap,
-       CZ = new WeakMap,
-       KZ = new WeakMap;
-     let vZ = {
-       get(ZZ, fZ, QZ) {
-         if (ZZ instanceof IDBTransaction) {
-           if ("done" === fZ) return gZ.get(ZZ);
-           if ("objectStoreNames" === fZ) return ZZ.objectStoreNames || IZ.get(ZZ);
-           if ("store" === fZ) return QZ.objectStoreNames[1] ? void 0 : QZ.objectStore(QZ.objectStoreNames[0])
- ... (2 more removed lines; see GitHub link above)
+     const xh = {
+       low: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
+         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L39-L136` → after: `L17-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L17-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/341.js#L17-L26) · [Before (L39-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/341.js#L39-L136)

```diff
-       set: (ZZ, fZ, QZ) => (ZZ[fZ] = QZ, !0),
-       has: (ZZ, fZ) => ZZ instanceof IDBTransaction && ("done" === fZ || "store" === fZ) || fZ in ZZ
-     };
- 
-     function uZ(ZZ) {
-       return ZZ !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (rZ || (rZ = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(ZZ) ? function() {
-         for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
-         return ZZ.apply(hZ(this), QZ), zZ(NZ.get(this))
-       } : function() {
-         for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
-         return zZ(ZZ.apply(hZ(this), QZ))
-       } : function(fZ) {
-         for (var QZ = arguments.length, aZ = new Array(QZ > 1 ? QZ - 1 : 0), sZ = 1; sZ < QZ; sZ++) aZ[sZ - 1] = arguments[sZ];
-         const GZ = ZZ.call(hZ(this), fZ, ...aZ);
-         return IZ.set(GZ, fZ.sort ? fZ.sort() : [fZ]), zZ(GZ)
-       }
- ... (82 more removed lines; see GitHub link above)
+       high: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// High: shade under cover, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOWS                          // Real shadows, not shade under\n                        … [truncated]
+         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
+         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop and glitter (SPARKLES).\n\n// One travelling sine wave: height, and slope along world x and z … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L138-L675` → after: `L28-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L28-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/341.js#L28-L37) · [Before (L138-L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/341.js#L138-L675)

```diff
-       XZ = new GZ.h("installations", "Installations", MZ);
- 
-     function dZ(ZZ) {
-       return ZZ instanceof GZ.k && ZZ.code.includes("request-failed")
-     }
- 
-     function EZ(ZZ) {
-       let {
-         projectId: fZ
-       } = ZZ;
-       return `https://firebaseinstallations.googleapis.com/v1/projects/${fZ}/installations`
-     }
- 
-     function tZ(ZZ) {
-       return {
-         token: ZZ.token,
- ... (522 more removed lines; see GitHub link above)
+       ultra: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Ultra Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Ultra: real shadows, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SHADOWS                             // Real shadows, not shade under\n                            … [truncated]
+         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
+         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop and glitter (SPARKLES).\n\n// One travelling sine wave: height, and slope along world x and z … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/342.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/342.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/342.js#L1) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/342.js#L1)

```diff
- /*! For license information please see vulf6.342.6f56b7d3.chunk.js.LICENSE.txt */
+ /*! For license information please see vzkonn.342.dd6406d1.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5-L4026` → after: `L5-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L5-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/342.js#L5-L31) · [Before (L5-L4026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/342.js#L5-L4026)

```diff
-     44439: (ZZ, fZ, QZ) => {
-         QZ.r(fZ), QZ.d(fZ, {
-           ActionCodeOperation: () => CZ,
-           ActionCodeURL: () => Bf,
-           AuthCredential: () => Vf,
-           AuthErrorCodes: () => zZ,
-           EmailAuthCredential: () => mf,
-           EmailAuthProvider: () => fQ,
-           FacebookAuthProvider: () => GQ,
-           FactorId: () => rZ,
-           GithubAuthProvider: () => yQ,
-           GoogleAuthProvider: () => pQ,
-           OAuthCredential: () => xf,
-           OAuthProvider: () => sQ,
-           OperationType: () => IZ,
-           PhoneAuthCredential: () => jf,
- ... (4006 more removed lines; see GitHub link above)
+   44332: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       FirebaseError: () => xh.e,
+       SDK_VERSION: () => xh.h,
+       _DEFAULT_ENTRY_NAME: () => xh.l,
+       _addComponent: () => xh.p,
+       _addOrOverwriteComponent: () => xh.t,
+       _apps: () => xh.w,
+       _clearComponents: () => xh.x,
+       _components: () => xh.B,
+       _getProvider: () => xh.D,
+       _registerComponent: () => xh.G,
+       _removeServiceInstance: () => xh.H,
+       deleteApp: () => xh.K,
+       getApp: () => xh.P,
+       getApps: () => xh.N,
+ ... (11 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/343.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/343.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392)

#### 1. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L4-L9` → after: `L5-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L5-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/343.js#L5-L30) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/343.js#L4-L9)

```diff
-   44442: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       VenatusHashedEmailId: () => IZ,
-       hashEmailForVenatus: () => gZ,
-       normaliseEmailForVenatus: () => NZ,
-       startVenatusHashedEmailId: () => CZ
+   44351: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       A: () => Sh,
+       D: () => Lh,
+       F: () => Jh,
+       H: () => oh,
+       L: () => nh,
+       O: () => Wh,
+       P: () => ch,
+       R: () => Hh,
+       T: () => fh,
+       V: () => Qh,
+       Z: () => Kh,
+       b: () => Th,
+       bb: () => mh,
+       db: () => th,
+ ... (10 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L11-L16` → after: `L32-L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L32-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/343.js#L32-L274) · [Before (L11-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/343.js#L11-L16)

```diff
-     var aZ = QZ(1082),
-       sZ = QZ(1203),
-       GZ = QZ(1743),
-       pZ = QZ(6634),
-       yZ = QZ(23),
-       rZ = QZ(1428);
+     const xh = function(hh) {
+         const bh = [];
+         let Bh = 0;
+         for (let xh = 0; xh < hh.length; xh++) {
+           let Vh = hh.charCodeAt(xh);
+           Vh < 128 ? bh[Bh++] = Vh : Vh < 2048 ? (bh[Bh++] = Vh >> 6 | 192, bh[Bh++] = 63 & Vh | 128) : 55296 === (64512 & Vh) && xh + 1 < hh.length && 56320 === (64512 & hh.charCodeAt(xh + 1)) ? (Vh = 65536 + ((1023 & Vh) << 10) + (1023 & hh.charCodeAt(++xh)), bh[Bh++] = Vh >> 1 … [truncated]
+         }
+         return bh
+       },
+       Vh = {
+         byteToCharMap_: null,
+         charToByteMap_: null,
+         byteToCharMapWebSafe_: null,
+         charToByteMapWebSafe_: null,
+         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
+         get ENCODED_VALS() {
+ ... (227 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L19-L21` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L277-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/343.js#L277-L279) · [Before (L19-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/343.js#L19-L21)

```diff
-       const fZ = ZZ.trim().toLowerCase(),
-         QZ = fZ.lastIndexOf("@");
-       return "gmail.com" !== fZ.slice(QZ + 1) ? fZ : `${fZ.slice(0,QZ).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
+       for (const bh in hh)
+         if (Object.prototype.hasOwnProperty.call(hh, bh)) return !1;
+       return !0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L23-L25` → after: `L281-L648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L281-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/343.js#L281-L648) · [Before (L23-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/343.js#L23-L25)

```diff
-     async function gZ(ZZ) {
-       const fZ = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(NZ(ZZ)));
-       return (0, pZ.f)(new Uint8Array(fZ))
+ 
+     function Lh(hh, bh) {
+       if (hh === bh) return !0;
+       const Bh = Object.keys(hh),
+         xh = Object.keys(bh);
+       for (const Vh of Bh) {
+         if (!xh.includes(Vh)) return !1;
+         const Bh = hh[Vh],
+           kh = bh[Vh];
+         if (ph(Bh) && ph(kh)) {
+           if (!Lh(Bh, kh)) return !1
+         } else if (Bh !== kh) return !1
+       }
+       for (const Vh of xh)
+         if (!Bh.includes(Vh)) return !1;
+       return !0
+ ... (352 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L29` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/343.js#L666) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/343.js#L29)

```diff
-         this.firebaseSdk = ZZ, this.setHashedEmail = fZ, this.clearHashedEmail = QZ, this.sentHash = null, this.latestUpdate = 0
+         this._isDeleted = !1, this._options = Object.assign({}, hh), this._config = Object.assign({}, bh), this._name = bh.name, this._automaticDataCollectionEnabled = bh.automaticDataCollectionEnabled, this._container = Bh, this.container.IBh(new xh.g("app", (() => this), "PUBLI … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L31-L35` → after: `L668-L669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L668-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/343.js#L668-L669) · [Before (L31-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/343.js#L31-L35)

```diff
-       async onLogin(ZZ) {
-         const fZ = ++this.latestUpdate,
-           QZ = (0, aZ.h)(sZ.q, ZZ) ? await this.emailOf(ZZ) : null,
-           GZ = null === QZ ? null : await gZ(QZ);
-         fZ === this.latestUpdate && GZ !== this.sentHash && (this.sentHash = GZ, null === GZ ? this.clearHashedEmail() : this.setHashedEmail(GZ))
+       get automaticDataCollectionEnabled() {
+         return this.checkDestroyed(), this._automaticDataCollectionEnabled
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L37-L40` → after: `L671-L706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L671-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/343.js#L671-L706) · [Before (L37-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/343.js#L37-L40)

```diff
-       async emailOf(ZZ) {
-         var fZ, QZ;
-         const aZ = null !== (fZ = await (null === (QZ = await this.firebaseSdk()) || void 0 === QZ ? void 0 : QZ.getCurrentUserEmail(ZZ))) && void 0 !== fZ ? fZ : null;
-         return null === aZ && console.warn(`AD: The ${ZZ} login has no email to hash for Venatus`), aZ
+       set automaticDataCollectionEnabled(hh) {
+         this.checkDestroyed(), this._automaticDataCollectionEnabled = hh
+       }
+       get name() {
+         return this.checkDestroyed(), this._name
+       }
+       get options() {
+         return this.checkDestroyed(), this._options
+       }
+       get config() {
+         return this.checkDestroyed(), this._config
+       }
+       get container() {
+         return this._container
+       }
+       get isDeleted() {
+ ... (20 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L45-L60` → after: `L731-L1232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L731-L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/343.js#L731-L1232) · [Before (L45-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/343.js#L45-L60)

```diff
-       const ZZ = new IZ((() => GZ.bloxdSdkManager.firebase()), (ZZ => {
-           window.__VM.push(((fZ, QZ) => {
-             QZ.Instances.userIdentityManager.setUserHashedUserEmail(ZZ), console.log("AD: Gave Venatus the hashed email ID", ZZ)
-           }))
-         }), (() => {
-           window.__VM.push(((ZZ, fZ) => {
-             fZ.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
-           }))
-         })),
-         fZ = fZ => {
-           ZZ.onLogin(fZ.type).catch((ZZ => {
-             console.error("AD: Failed to give Venatus the hashed email ID:", ZZ)
-           }))
-         },
-         QZ = rZ.userContextManager.peekCurrentUserContext();
-       null !== QZ && fZ(QZ), yZ.l.subscribe("userContextUpdated", fZ)
+       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Eh;
+       const bh = hb.get(hh);
+       if (!bh && hh === Eh && (0, kh.H)()) return Wb();
+       if (!bh) throw Rb.create("no-app", {
+         appName: hh
+       });
+       return bh
+     }
+ 
+     function Hb() {
+       return Array.from(hb.values())
+     }
+     async function tb(hh) {
+       const bh = hh.name;
+       hb.has(bh) && (hb.delete(bh), await Promise.all(hh.container.getProviders().map((hh => hh.delete()))), hh.isDeleted = !0)
+     }
+ ... (486 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/344.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/344.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14)

#### 1. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L4-L145` → after: `L5-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L5-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L5-L18) · [Before (L4-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L4-L145)

```diff
-   44456: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       $d: () => BZ,
-       $f: () => VQ,
-       Ae: () => uQ,
-       Af: () => sa,
-       B: () => lf,
-       Bb: () => aQ,
-       Bd: () => rZ,
-       Bg: () => vQ,
-       Cb: () => Kf,
-       Cd: () => gZ,
-       Cg: () => qQ,
-       Dc: () => If,
-       Df: () => pa,
-       Eb: () => yf,
- ... (126 more removed lines; see GitHub link above)
+   44365: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       getAnalytics: () => Pb,
+       getGoogleAnalyticsClientId: () => Mb,
+       initializeAnalytics: () => rb,
+       isSupported: () => Ub,
+       logEvent: () => BB,
+       setAnalyticsCollectionEnabled: () => hB,
+       setConsent: () => xB,
+       setCurrentScreen: () => Ab,
+       setDefaultEventParameters: () => bB,
+       setUserId: () => Eb,
+       setUserProperties: () => ub,
+       settings: () => Gb
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L147-L805` → after: `L20-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L20-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L20-L41) · [Before (L147-L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L147-L805)

```diff
-     const aZ = -2147483648,
-       sZ = 12,
-       GZ = 12,
-       pZ = 4095,
-       yZ = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       rZ = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
- ... (643 more removed lines; see GitHub link above)
+     var xh = Bh(44341),
+       Vh = Bh(44359),
+       kh = Bh(44351),
+       Oh = Bh(44348);
+     let vh, Zh;
+     const Rh = new WeakMap,
+       nh = new WeakMap,
+       oh = new WeakMap,
+       Wh = new WeakMap,
+       Th = new WeakMap;
+     let Hh = {
+       get(hh, bh, Bh) {
+         if (hh instanceof IDBTransaction) {
+           if ("done" === bh) return nh.get(hh);
+           if ("objectStoreNames" === bh) return hh.objectStoreNames || oh.get(hh);
+           if ("store" === bh) return Bh.objectStoreNames[1] ? void 0 : Bh.objectStore(Bh.objectStoreNames[0])
+ ... (6 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L807-L861` → after: `L43-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L43-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L43-L53) · [Before (L807-L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L807-L861)

```diff
-     function gQ(ZZ, fZ, QZ, aZ, sZ) {
-       var GZ, pZ, yZ, rZ, NZ, gZ, IZ, CZ, KZ, vZ, uZ, qZ, zZ, hZ, oZ, nZ, JZ, cZ, bZ, AZ, WZ, SZ, LZ, eZ, MZ;
-       switch (ZZ) {
-         case 32:
-           return 4 === aZ && (null === (GZ = sZ.tickEnd) || void 0 === GZ || GZ.call(sZ, zf.oC(fZ, QZ)), !0);
-         case 33:
-           return 12 === aZ && (null === (pZ = sZ.entitySpawned) || void 0 === pZ || pZ.call(sZ, hf.serverId(fZ, QZ), hf.index(fZ, QZ), hf.kind(fZ, QZ)), !0);
-         case 34:
-           return 12 === aZ && (null === (yZ = sZ.entityDespawned) || void 0 === yZ || yZ.call(sZ, hf.serverId(fZ, QZ), hf.index(fZ, QZ), hf.kind(fZ, QZ)), !0);
-         case 39:
-           return !(aZ < 20) && (null === (rZ = sZ.changeBlockFail) || void 0 === rZ || rZ.call(sZ, of.pos(fZ, QZ, 0), of.pos(fZ, QZ, 1), of.pos(fZ, QZ, 2), of.actual(fZ, QZ), of.dataLen(fZ, QZ), QZ + 20, aZ - 20), !0);
-         case 46:
-           return 0 === aZ && (null === (NZ = sZ.changeBlockFailEnd) || void 0 === NZ || NZ.call(sZ), !0);
-         case 48:
-           return 20 === aZ && (null === (gZ = sZ.inventoryEvent) || void 0 === gZ || gZ.call(sZ, nf.what(fZ, QZ), nf.value(fZ, QZ), nf.pos(fZ, QZ, 0), nf.pos(fZ, QZ, 1), nf.pos(fZ, QZ, 2), nf.block(fZ, QZ)), !0);
-         case 49:
- ... (39 more removed lines; see GitHub link above)
+     function th(hh) {
+       return hh !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (Zh || (Zh = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(hh) ? function() {
+         for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
+         return hh.apply(Kh(this), Bh), Xh(Rh.get(this))
+       } : function() {
+         for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
+         return Xh(hh.apply(Kh(this), Bh))
+       } : function(bh) {
+         for (var Bh = arguments.length, xh = new Array(Bh > 1 ? Bh - 1 : 0), Vh = 1; Vh < Bh; Vh++) xh[Vh - 1] = arguments[Vh];
+         const kh = hh.call(Kh(this), bh, ...xh);
+         return oh.set(kh, bh.sort ? bh.sort() : [bh]), Xh(kh)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L923` → after: `L58-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L58-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L58-L74) · [Before (L923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L923)

```diff
-       return CQ.buffer !== ZZ.buffer && (CQ = new Uint8Array(ZZ.buffer)), CQ
+       return "function" === typeof hh ? th(hh) : (hh instanceof IDBTransaction && function(hh) {
+         if (nh.has(hh)) return;
+         const bh = new Promise(((bh, Bh) => {
+           const xh = () => {
+               hh.removeEventListener("complete", Vh), hh.removeEventListener("error", kh), hh.removeEventListener("abort", kh)
+             },
+             Vh = () => {
+               bh(), xh()
+             },
+             kh = () => {
+               Bh(hh.error || new DOMException("AbortError", "AbortError")), xh()
+             };
+           hh.addEventListener("complete", Vh), hh.addEventListener("error", kh), hh.addEventListener("abort", kh)
+         }));
+         nh.set(hh, bh)
+       }(hh), bh = hh, (vh || (vh = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((hh => bh instanceof hh)) ? new Proxy(hh, Hh) : hh);
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L926-L929` → after: `L77-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L77-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L77-L97) · [Before (L926-L929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L926-L929)

```diff
-     function vQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(66, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint8(aZ + 0, QZ), !0
+     function Xh(hh) {
+       if (hh instanceof IDBRequest) return function(hh) {
+         const bh = new Promise(((bh, Bh) => {
+           const xh = () => {
+               hh.removeEventListener("success", Vh), hh.removeEventListener("error", kh)
+             },
+             Vh = () => {
+               bh(Xh(hh.result)), xh()
+             },
+             kh = () => {
+               Bh(hh.error), xh()
+             };
+           hh.addEventListener("success", Vh), hh.addEventListener("error", kh)
+         }));
+         return bh.then((bh => {
+           bh instanceof IDBCursor && Rh.set(bh, hh)
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L932-L935` → after: `L104-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L104-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L104-L117) · [Before (L932-L935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L932-L935)

```diff
-     function uQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(67, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint32(aZ + 0, QZ, !0), !0
+     function Ch(hh, bh) {
+       if (!(hh instanceof IDBDatabase) || bh in hh || "string" !== typeof bh) return;
+       if (lh.get(bh)) return lh.get(bh);
+       const Bh = bh.replace(/FromIndex$/, ""),
+         xh = bh !== Bh,
+         Vh = wh.includes(Bh);
+       if (!(Bh in (xh ? IDBIndex : IDBObjectStore).prototype) || !Vh && !mh.includes(Bh)) return;
+       const kh = async function(hh) {
+         const bh = this.transaction(hh, Vh ? "readwrite" : "readonly");
+         let kh = bh.store;
+         for (var Oh = arguments.length, vh = new Array(Oh > 1 ? Oh - 1 : 0), Zh = 1; Zh < Oh; Zh++) vh[Zh - 1] = arguments[Zh];
+         return xh && (kh = kh.index(vh.shift())), (await Promise.all([kh[Bh](...vh), Vh && bh.done]))[0]
+       };
+       return lh.set(bh, kh), kh
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L938-L941` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L140-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L140-L141) · [Before (L938-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L938-L941)

```diff
-     function qQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(68, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint8(aZ + 0, QZ), !0
+     function Sh(hh) {
+       return hh instanceof kh.i && hh.code.includes("request-failed")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L944-L948` → after: `L144-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L144-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L144-L148) · [Before (L944-L948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L944-L948)

```diff
-     function zQ(ZZ, fZ, QZ, aZ) {
-       const sZ = ZZ.KC(69, fZ, 4 + aZ.length);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       return GZ.setUint8(sZ + 0, QZ), KQ(GZ).set(aZ, GZ.byteOffset + sZ + 4), !0
+     function ah(hh) {
+       let {
+         projectId: bh
+       } = hh;
+       return `https://firebaseinstallations.googleapis.com/v1/projects/${bh}/installations`
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L951-L955` → after: `L151-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L151-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L151-L158) · [Before (L951-L955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L951-L955)

```diff
-     function hQ(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = ZZ.KC(128, fZ, 4 + sZ.length);
-       if (GZ < 0) return !1;
-       const pZ = ZZ.view;
-       return pZ.setUint8(GZ + 0, QZ), pZ.setUint16(GZ + 2, aZ, !0), KQ(pZ).set(sZ, pZ.byteOffset + GZ + 4), !0
+     function Nh(hh) {
+       return {
+         token: hh.token,
+         requestStatus: 2,
+         expiresIn: (bh = hh.expiresIn, Number(bh.replace("s", "000"))),
+         creationTime: Date.now()
+       };
+       var bh
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L957-L961` → after: `L160-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L160-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L160-L167) · [Before (L957-L961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L957-L961)

```diff
- 
-     function oQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(131, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setInt32(aZ + 0, QZ, !0), !0
+     async function gh(hh, bh) {
+       const Bh = (await bh.json()).error;
+       return Jh.create("request-failed", {
+         requestName: hh,
+         serverCode: Bh.code,
+         serverMessage: Bh.message,
+         serverStatus: Bh.status
+       })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L964-L967` → after: `L170-L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L170-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L170-L178) · [Before (L964-L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L964-L967)

```diff
-     function nQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(132, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint32(aZ + 0, QZ, !0), !0
+     function Fh(hh) {
+       let {
+         apiKey: bh
+       } = hh;
+       return new Headers({
+         "Content-Type": "application/json",
+         Accept: "application/json",
+         "x-goog-api-key": bh
+       })
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L970-L973` → after: `L181-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L181-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L181-L188) · [Before (L970-L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L970-L973)

```diff
-     function JQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(133, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint32(aZ + 0, QZ, !0), !0
+     function sh(hh, bh) {
+       let {
+         refreshToken: Bh
+       } = bh;
+       const xh = Fh(hh);
+       return xh.append("Authorization", function(hh) {
+         return `${ph} ${hh}`
+       }(Bh)), xh
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L975-L979` → after: `L190-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L190-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L190-L192) · [Before (L975-L979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L975-L979)

```diff
- 
-     function cQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(144, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint8(aZ + 0, QZ), !0
+     async function qh(hh) {
+       const bh = await hh();
+       return bh.status >= 500 && bh.status < 600 ? hh() : bh
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L982-L986` → after: `L195-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L195-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L195-L198) · [Before (L982-L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L982-L986)

```diff
-     function bQ(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = ZZ.KC(145, fZ, 12);
-       if (GZ < 0) return !1;
-       const pZ = ZZ.view;
-       return pZ.setInt32(GZ + 0, QZ, !0), pZ.setInt32(GZ + 4, aZ, !0), pZ.setInt32(GZ + 8, sZ, !0), !0
+     function zh(hh) {
+       return new Promise((bh => {
+         setTimeout(bh, hh)
+       }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L989-L993` → after: `L202-L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L202-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L202-L214) · [Before (L989-L993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L989-L993)

```diff
-     function AQ(ZZ, fZ, QZ, aZ) {
-       const sZ = ZZ.KC(256, fZ, 4 + aZ.length);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       return GZ.setUint16(sZ + 0, QZ, !0), KQ(GZ).set(aZ, GZ.byteOffset + sZ + 4), !0
+     function Dh() {
+       try {
+         const hh = new Uint8Array(17);
+         (self.crypto || self.msCrypto).getRandomValues(hh), hh[0] = 112 + hh[0] % 16;
+         const bh = function(hh) {
+           const bh = (Bh = hh, btoa(String.fromCharCode(...Bh)).replace(/\+/g, "-").replace(/\//g, "_"));
+           var Bh;
+           return bh.substr(0, 22)
+         }(hh);
+         return ch.test(bh) ? bh : ""
+       } catch (hh) {
+         return ""
+       }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L996-L999` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L217-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L217-L218) · [Before (L996-L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L996-L999)

```diff
-     function WQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(258, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint8(aZ + 0, QZ), !0
+     function jh(hh) {
+       return `${hh.appName}!${hh.appId}`
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1002-L1009` → after: `L222-L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L222-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L222-L232) · [Before (L1002-L1009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1002-L1009)

```diff
-     function SQ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
-       const NZ = ZZ.KC(320, fZ, 48 + rZ.length);
-       if (NZ < 0) return !1;
-       const gZ = ZZ.view;
-       gZ.setUint32(NZ + 0, QZ, !0), gZ.setUint16(NZ + 4, aZ, !0), gZ.setUint16(NZ + 6, sZ, !0), gZ.setUint32(NZ + 8, GZ, !0);
-       for (let IZ = 0; IZ < 3; IZ++) gZ.setFloat64(NZ + 12 + 8 * IZ, pZ[IZ], !0);
-       for (let IZ = 0; IZ < 3; IZ++) gZ.setFloat32(NZ + 36 + 4 * IZ, yZ[IZ], !0);
-       return KQ(gZ).set(rZ, gZ.byteOffset + NZ + 48), !0
+     function Gh(hh, bh) {
+       const Bh = jh(hh);
+       yh(Bh, bh),
+         function(hh, bh) {
+           const Bh = rh();
+           Bh && Bh.postMessage({
+             key: hh,
+             fid: bh
+           });
+           Uh()
+         }(Bh, bh)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1012-L1019` → after: `L235-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L235-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L235-L238) · [Before (L1012-L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1012-L1019)

```diff
-     function LQ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
-       const NZ = ZZ.KC(321, fZ, 48 + rZ.length);
-       if (NZ < 0) return !1;
-       const gZ = ZZ.view;
-       gZ.setUint32(NZ + 0, QZ, !0), gZ.setInt32(NZ + 4, aZ, !0), gZ.setUint16(NZ + 8, sZ, !0), gZ.setUint16(NZ + 10, GZ, !0);
-       for (let IZ = 0; IZ < 3; IZ++) gZ.setFloat64(NZ + 12 + 8 * IZ, pZ[IZ], !0);
-       for (let IZ = 0; IZ < 3; IZ++) gZ.setFloat32(NZ + 36 + 4 * IZ, yZ[IZ], !0);
-       return KQ(gZ).set(rZ, gZ.byteOffset + NZ + 48), !0
+     function yh(hh, bh) {
+       const Bh = eh.get(hh);
+       if (Bh)
+         for (const xh of Bh) xh(bh)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1022-L1029` → after: `L242-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L242-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L242-L245) · [Before (L1022-L1029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1022-L1029)

```diff
-     function eQ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-       const yZ = ZZ.KC(322, fZ, 44 + pZ.length);
-       if (yZ < 0) return !1;
-       const rZ = ZZ.view;
-       rZ.setUint32(yZ + 0, QZ, !0), rZ.setUint32(yZ + 4, aZ, !0);
-       for (let NZ = 0; NZ < 3; NZ++) rZ.setFloat64(yZ + 8 + 8 * NZ, sZ[NZ], !0);
-       for (let NZ = 0; NZ < 3; NZ++) rZ.setFloat32(yZ + 32 + 4 * NZ, GZ[NZ], !0);
-       return KQ(rZ).set(pZ, rZ.byteOffset + yZ + 44), !0
+     function rh() {
+       return !Ph && "BroadcastChannel" in self && (Ph = new BroadcastChannel("[Firebase] FID Change"), Ph.onmessage = hh => {
+         yh(hh.data.key, hh.data.fid)
+       }), Ph
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1032-L1035` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L248-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L248-L249) · [Before (L1032-L1035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1032-L1035)

```diff
-     function MQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(323, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint32(aZ + 0, QZ, !0), !0
+     function Uh() {
+       0 === eh.size && Ph && (Ph.close(), Ph = null)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1038-L1044` → after: `L254-L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L254-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L254-L273) · [Before (L1038-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1038-L1044)

```diff
-     function XQ(ZZ, fZ, QZ, aZ, sZ, GZ) {
-       const pZ = ZZ.KC(324, fZ, 32 + GZ.length);
-       if (pZ < 0) return !1;
-       const yZ = ZZ.view;
-       yZ.setUint32(pZ + 0, QZ, !0), yZ.setUint32(pZ + 4, aZ, !0);
-       for (let rZ = 0; rZ < 3; rZ++) yZ.setFloat64(pZ + 8 + 8 * rZ, sZ[rZ], !0);
-       return KQ(yZ).set(GZ, yZ.byteOffset + pZ + 32), !0
+     function Eh() {
+       return Mh || (Mh = function(hh, bh) {
+         let {
+           blocked: Bh,
+           upgrade: xh,
+           blocking: Vh,
+           terminated: kh
+         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const Oh = indexedDB.open(hh, bh),
+           vh = Xh(Oh);
+         return xh && Oh.addEventListener("upgradeneeded", (hh => {
+           xh(Xh(Oh.result), hh.oldVersion, hh.newVersion, Xh(Oh.transaction))
+         })), Bh && Oh.addEventListener("blocked", (() => Bh())), vh.then((hh => {
+           kh && hh.addEventListener("close", (() => kh())), Vh && hh.addEventListener("versionchange", (() => Vh()))
+         })).catch((() => {})), vh
+       }("firebase-installations-database", 1, {
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1046-L1048` → after: `L275-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L275-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L275-L280) · [Before (L1046-L1048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1046-L1048)

```diff
- 
-     function dQ(ZZ, fZ) {
-       return !(ZZ.KC(325, fZ, 0) < 0)
+     async function uh(hh, bh) {
+       const Bh = jh(hh),
+         xh = (await Eh()).transaction(Ah, "readwrite"),
+         Vh = xh.objectStore(Ah),
+         kh = await Vh.get(Bh);
+       return await Vh.put(bh, Bh), await xh.done, kh && kh.fid === bh.fid || Gh(hh, bh.fid), bh
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1050-L1055` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L282-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L282-L285) · [Before (L1050-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1050-L1055)

```diff
- 
-     function EQ(ZZ, fZ, QZ, aZ, sZ, GZ) {
-       const pZ = ZZ.KC(384, fZ, 16);
-       if (pZ < 0) return !1;
-       const yZ = ZZ.view;
-       return yZ.setUint32(pZ + 0, QZ, !0), yZ.setUint32(pZ + 4, aZ, !0), yZ.setFloat32(pZ + 8, sZ, !0), yZ.setFloat32(pZ + 12, GZ, !0), !0
+     async function hb(hh) {
+       const bh = jh(hh),
+         Bh = (await Eh()).transaction(Ah, "readwrite");
+       await Bh.objectStore(Ah).delete(bh), await Bh.done
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1057-L1064` → after: `L287-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L287-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L287-L293) · [Before (L1057-L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1057-L1064)

```diff
- 
-     function tQ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-       const yZ = ZZ.KC(385, fZ, 36 + pZ.length);
-       if (yZ < 0) return !1;
-       const rZ = ZZ.view;
-       rZ.setUint32(yZ + 0, QZ, !0), rZ.setUint32(yZ + 4, aZ, !0);
-       for (let NZ = 0; NZ < 3; NZ++) rZ.setFloat64(yZ + 8 + 8 * NZ, sZ[NZ], !0);
-       return rZ.setUint32(yZ + 32, GZ, !0), KQ(rZ).set(pZ, rZ.byteOffset + yZ + 36), !0
+     async function bb(hh, bh) {
+       const Bh = jh(hh),
+         xh = (await Eh()).transaction(Ah, "readwrite"),
+         Vh = xh.objectStore(Ah),
+         kh = await Vh.get(Bh),
+         Oh = bh(kh);
+       return void 0 === Oh ? await Vh.delete(Bh) : await Vh.put(Oh, Bh), await xh.done, !Oh || kh && kh.fid === Oh.fid || Gh(hh, Oh.fid), Oh
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1066-L1074` → after: `L295-L386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L295-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L295-L386) · [Before (L1066-L1074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1066-L1074)

```diff
- 
-     function iQ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
-       const NZ = ZZ.KC(386, fZ, 56 + rZ.length);
-       if (NZ < 0) return !1;
-       const gZ = ZZ.view;
-       gZ.setUint32(NZ + 0, QZ, !0), gZ.setUint8(NZ + 4, aZ);
-       for (let IZ = 0; IZ < 4; IZ++) gZ.setFloat32(NZ + 8 + 4 * IZ, sZ[IZ], !0);
-       for (let IZ = 0; IZ < 3; IZ++) gZ.setFloat64(NZ + 24 + 8 * IZ, GZ[IZ], !0);
-       return gZ.setUint32(NZ + 48, pZ, !0), gZ.setUint32(NZ + 52, yZ, !0), KQ(gZ).set(rZ, gZ.byteOffset + NZ + 56), !0
+     async function Bb(hh) {
+       let bh;
+       const Bh = await bb(hh.appConfig, (Bh => {
+         const xh = function(hh) {
+             const bh = hh || {
+               fid: Dh(),
+               registrationStatus: 0
+             };
+             return kb(bh)
+           }(Bh),
+           Vh = function(hh, bh) {
+             if (0 === bh.registrationStatus) {
+               if (!navigator.onLine) {
+                 return {
+                   installationEntry: bh,
+                   registrationPromise: Promise.reject(Jh.create("app-offline"))
+ ... (76 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1076-L1086` → after: `L388-L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L388-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L388-L398) · [Before (L1076-L1086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1076-L1086)

```diff
- 
-     function HQ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
-       const NZ = ZZ.KC(387, fZ, 56);
-       if (NZ < 0) return !1;
-       const gZ = ZZ.view;
-       gZ.setUint32(NZ + 0, QZ, !0), gZ.setUint16(NZ + 4, aZ, !0), gZ.setUint8(NZ + 6, sZ);
-       for (let IZ = 0; IZ < 3; IZ++) gZ.setFloat64(NZ + 8 + 8 * IZ, GZ[IZ], !0);
-       for (let IZ = 0; IZ < 2; IZ++) gZ.setFloat32(NZ + 32 + 4 * IZ, pZ[IZ], !0);
-       gZ.setFloat32(NZ + 40, yZ, !0);
-       for (let IZ = 0; IZ < 3; IZ++) gZ.setFloat32(NZ + 44 + 4 * IZ, rZ[IZ], !0);
-       return !0
+     async function xb(hh) {
+       let bh = await Vb(hh.appConfig);
+       for (; 1 === bh.registrationStatus;) await zh(100), bh = await Vb(hh.appConfig);
+       if (0 === bh.registrationStatus) {
+         const {
+           installationEntry: bh,
+           registrationPromise: Bh
+         } = await Bb(hh);
+         return Bh || bh
+       }
+       return bh
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1089-L1092` → after: `L401-L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L401-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L401-L405) · [Before (L1089-L1092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1089-L1092)

```diff
-     function PQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(388, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint32(aZ + 0, QZ, !0), !0
+     function Vb(hh) {
+       return bb(hh, (hh => {
+         if (!hh) throw Jh.create("installation-not-found");
+         return kb(hh)
+       }))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1095-L1099` → after: `L408-L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L408-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L408-L413) · [Before (L1095-L1099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1095-L1099)

```diff
-     function UQ(ZZ, fZ, QZ, aZ) {
-       const sZ = ZZ.KC(389, fZ, 8);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       return GZ.setInt32(sZ + 0, QZ, !0), GZ.setFloat32(sZ + 4, aZ, !0), !0
+     function kb(hh) {
+       return 1 === (bh = hh).registrationStatus && bh.registrationTime + Qh < Date.now() ? {
+         fid: hh.fid,
+         registrationStatus: 0
+       } : hh;
+       var bh
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1101-L1106` → after: `L415-L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L415-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L415-L449) · [Before (L1101-L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1101-L1106)

```diff
- 
-     function kQ(ZZ, fZ, QZ, aZ) {
-       const sZ = ZZ.KC(390, fZ, 8);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       return GZ.setInt32(sZ + 0, QZ, !0), GZ.setFloat32(sZ + 4, aZ, !0), !0
+     async function Ob(hh, bh) {
+       let {
+         appConfig: Bh,
+         heartbeatServiceProvider: xh
+       } = hh;
+       const Vh = function(hh, bh) {
+           let {
+             fid: Bh
+           } = bh;
+           return `${ah(hh)}/${Bh}/authTokens:generate`
+         }(Bh, bh),
+         kh = sh(Bh, bh),
+         Oh = xh.getImmediate({
+           optional: !0
+         });
+       if (Oh) {
+ ... (19 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1108-L1113` → after: `L451-L500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L451-L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L451-L500) · [Before (L1108-L1113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1108-L1113)

```diff
- 
-     function VQ(ZZ, fZ, QZ, aZ, sZ, GZ) {
-       const pZ = ZZ.KC(391, fZ, 12);
-       if (pZ < 0) return !1;
-       const yZ = ZZ.view;
-       return yZ.setFloat32(pZ + 0, QZ, !0), yZ.setFloat32(pZ + 4, aZ, !0), yZ.setUint8(pZ + 8, sZ), yZ.setUint8(pZ + 9, GZ), !0
+     async function vb(hh) {
+       let bh, Bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const xh = await bb(hh.appConfig, (xh => {
+         if (!Rb(xh)) throw Jh.create("not-registered");
+         const Vh = xh.authToken;
+         if (!Bh && function(hh) {
+             return 2 === hh.requestStatus && ! function(hh) {
+               const bh = Date.now();
+               return bh < hh.creationTime || hh.creationTime + hh.expiresIn < bh + dh
+             }(hh)
+           }(Vh)) return xh;
+         if (1 === Vh.requestStatus) return bh = async function(hh, bh) {
+           let Bh = await Zb(hh.appConfig);
+           for (; 1 === Bh.authToken.requestStatus;) await zh(100), Bh = await Zb(hh.appConfig);
+           const xh = Bh.authToken;
+           return 0 === xh.requestStatus ? vb(hh, bh) : xh
+ ... (34 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1116-L1119` → after: `L503-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L503-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L503-L513) · [Before (L1116-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1116-L1119)

```diff
-     function DQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(392, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint32(aZ + 0, QZ, !0), !0
+     function Zb(hh) {
+       return bb(hh, (hh => {
+         if (!Rb(hh)) throw Jh.create("not-registered");
+         const bh = hh.authToken;
+         return 1 === (Bh = bh).requestStatus && Bh.requestTime + Qh < Date.now() ? Object.assign(Object.assign({}, hh), {
+           authToken: {
+             requestStatus: 0
+           }
+         }) : hh;
+         var Bh
+       }))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1122-L1126` → after: `L516-L517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L516-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L516-L517) · [Before (L1122-L1126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1122-L1126)

```diff
-     function YQ(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = ZZ.KC(393, fZ, 12);
-       if (GZ < 0) return !1;
-       const pZ = ZZ.view;
-       return pZ.setUint32(GZ + 0, QZ, !0), pZ.setUint16(GZ + 4, aZ, !0), pZ.setFloat32(GZ + 8, sZ, !0), !0
+     function Rb(hh) {
+       return void 0 !== hh && 2 === hh.registrationStatus
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1128-L1137` → after: `L519-L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L519-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L519-L528) · [Before (L1128-L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1128-L1137)

```diff
- 
-     function OQ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ, IZ, CZ) {
-       const KZ = ZZ.KC(394, fZ, 60 + CZ.length);
-       if (KZ < 0) return !1;
-       const vZ = ZZ.view;
-       vZ.setUint32(KZ + 0, QZ, !0), vZ.setUint16(KZ + 4, aZ, !0), vZ.setUint8(KZ + 6, sZ), vZ.setUint8(KZ + 7, GZ);
-       for (let uZ = 0; uZ < 3; uZ++) vZ.setFloat64(KZ + 8 + 8 * uZ, pZ[uZ], !0);
-       vZ.setFloat32(KZ + 32, yZ, !0), vZ.setInt32(KZ + 36, rZ, !0);
-       for (let uZ = 0; uZ < 3; uZ++) vZ.setFloat32(KZ + 40 + 4 * uZ, NZ[uZ], !0);
-       return vZ.setFloat32(KZ + 52, gZ, !0), vZ.setFloat32(KZ + 56, IZ, !0), KQ(vZ).set(CZ, vZ.byteOffset + KZ + 60), !0
+     async function nb(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const Bh = hh;
+       await async function(hh) {
+         const {
+           registrationPromise: bh
+         } = await Bb(hh);
+         bh && await bh
+       }(Bh);
+       return (await vb(Bh, bh)).token
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1140-L1143` → after: `L531-L534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L531-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L531-L534) · [Before (L1140-L1143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1140-L1143)

```diff
-     function FQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(398, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint32(aZ + 0, QZ, !0), !0
+     function ob(hh) {
+       return Jh.create("missing-app-config-values", {
+         valueName: hh
+       })
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1146-L1150` → after: `L594-L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L594-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L594-L601) · [Before (L1146-L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1146-L1150)

```diff
-     function TQ(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = ZZ.KC(399, fZ, 12);
-       if (GZ < 0) return !1;
-       const pZ = ZZ.view;
-       return pZ.setUint32(GZ + 0, QZ, !0), pZ.setUint32(GZ + 4, aZ, !0), pZ.setFloat32(GZ + 8, sZ, !0), !0
+     function wb(hh) {
+       if (!hh.startsWith(fb)) {
+         const bh = mb.create("invalid-gtag-resource", {
+           gtagURL: hh
+         });
+         return Xb.warn(bh.message), ""
+       }
+       return hh
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1153-L1158` → after: `L604-L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L604-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L604-L605) · [Before (L1153-L1158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1153-L1158)

```diff
-     function RQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(400, fZ, 128);
-       if (aZ < 0) return !1;
-       const sZ = ZZ.view;
-       for (let GZ = 0; GZ < 32; GZ++) sZ.setFloat32(aZ + 0 + 4 * GZ, QZ[GZ], !0);
-       return !0
+     function lb(hh) {
+       return Promise.all(hh.map((hh => hh.catch((hh => hh)))))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1161-L1164` → after: `L608-L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L608-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L608-L617) · [Before (L1161-L1164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1161-L1164)

```diff
-     function mQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(448, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setFloat32(aZ + 0, QZ, !0), !0
+     function Cb(hh, bh) {
+       const Bh = function(hh, bh) {
+           let Bh;
+           return window.trustedTypes && (Bh = window.trustedTypes.createPolicy(hh, bh)), Bh
+         }("firebase-js-sdk-policy", {
+           createScriptURL: wb
+         }),
+         xh = document.createElement("script"),
+         Vh = `${fb}?l=${hh}&id=${bh}`;
+       xh.src = Bh ? null === Bh || void 0 === Bh ? void 0 : Bh.createScriptURL(Vh) : Vh, xh.async = !0, document.head.appendChild(xh)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1168-L1172` → after: `L621-L676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L621-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L621-L676) · [Before (L1168-L1172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1168-L1172)

```diff
-       const sZ = ZZ.KC(450, fZ, 12);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       for (let pZ = 0; pZ < 2; pZ++) GZ.setFloat32(sZ + 0 + 4 * pZ, QZ[pZ], !0);
-       return GZ.setUint8(sZ + 8, aZ), !0
+       return async function(Vh) {
+         try {
+           for (var kh = arguments.length, Oh = new Array(kh > 1 ? kh - 1 : 0), vh = 1; vh < kh; vh++) Oh[vh - 1] = arguments[vh];
+           if ("event" === Vh) {
+             const [xh, Vh] = Oh;
+             await async function(hh, bh, Bh, xh, Vh) {
+               try {
+                 let kh = [];
+                 if (Vh && Vh.send_to) {
+                   let hh = Vh.send_to;
+                   Array.isArray(hh) || (hh = [hh]);
+                   const xh = await lb(Bh);
+                   for (const Bh of hh) {
+                     const hh = xh.find((hh => hh.measurementId === Bh)),
+                       Vh = hh && bh[hh.appId];
+                     if (!Vh) {
+ ... (40 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1175-L1179` → after: `L695-L699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L695-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L695-L699) · [Before (L1175-L1179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1175-L1179)

```diff
-     function xQ(ZZ, fZ, QZ, aZ) {
-       const sZ = ZZ.KC(452, fZ, 8);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       return GZ.setFloat32(sZ + 0, QZ, !0), GZ.setUint8(sZ + 4, aZ), !0
+     function Qb(hh) {
+       return new Headers({
+         Accept: "application/json",
+         "x-goog-api-key": hh
+       })
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1181-L1186` → after: `L701-L814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L701-L814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L701-L814) · [Before (L1181-L1186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1181-L1186)

```diff
- 
-     function wQ(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = ZZ.KC(454, fZ, 4);
-       if (GZ < 0) return !1;
-       const pZ = ZZ.view;
-       return pZ.setUint8(GZ + 0, QZ), pZ.setUint8(GZ + 1, aZ), pZ.setUint8(GZ + 2, sZ), !0
+     async function Lb(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yb,
+         Bh = arguments.length > 2 ? arguments[2] : void 0;
+       const {
+         appId: xh,
+         apiKey: Vh,
+         measurementId: kh
+       } = hh.options;
+       if (!xh) throw mb.create("no-app-id");
+       if (!Vh) {
+         if (kh) return {
+           measurementId: kh,
+           appId: xh
+         };
+         throw mb.create("no-api-key")
+       }
+ ... (98 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1189-L1194` → after: `L818-L819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L818-L819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L818-L819) · [Before (L1189-L1194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1189-L1194)

```diff
-     function jQ(ZZ, fZ, QZ, aZ) {
-       const sZ = ZZ.KC(455, fZ, 40);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       for (let pZ = 0; pZ < 9; pZ++) GZ.setInt32(sZ + 0 + 4 * pZ, QZ[pZ], !0);
-       return GZ.setUint32(sZ + 36, aZ, !0), !0
+     function Sb(hh) {
+       Jb = hh
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1197-L1201` → after: `L822-L859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L822-L859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L822-L859) · [Before (L1197-L1201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1197-L1201)

```diff
-     function BQ(ZZ, fZ, QZ, aZ) {
-       const sZ = ZZ.KC(456, fZ, 8);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       return GZ.setFloat32(sZ + 0, QZ, !0), GZ.setUint8(sZ + 4, aZ), !0
+     function ab(hh) {
+       Ib = hh
+     }
+     async function Nb(hh, bh, Bh, xh, Vh, Oh, vh) {
+       var Zh;
+       const Rh = Lb(hh);
+       Rh.then((bh => {
+         Bh[bh.measurementId] = bh.appId, hh.options.measurementId && bh.measurementId !== hh.options.measurementId && Xb.warn(`The measurement ID in the local Firebase config (${hh.options.measurementId}) does not match the measurement ID fetched from the server (${bh.measurement … [truncated]
+       })).catch((hh => Xb.error(hh))), bh.push(Rh);
+       const nh = async function() {
+         if (!(0, kh.bb)()) return Xb.warn(mb.create("indexeddb-unavailable", {
+           errorInfo: "IndexedDB is not available in this environment."
+         }).message), !1;
+         try {
+           await (0, kh.mb)()
+         } catch (hh) {
+ ... (22 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1204-L1210` → after: `L868-L870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L868-L870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L868-L870) · [Before (L1204-L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1204-L1210)

```diff
-     function Za(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = ZZ.KC(457, fZ, 16);
-       if (GZ < 0) return !1;
-       const pZ = ZZ.view;
-       for (let yZ = 0; yZ < 3; yZ++) pZ.setInt32(GZ + 0 + 4 * yZ, QZ[yZ], !0);
-       for (let yZ = 0; yZ < 3; yZ++) pZ.setInt8(GZ + 12 + 1 * yZ, aZ[yZ]);
-       return pZ.setUint8(GZ + 15, sZ), !0
+     function Gb(hh) {
+       if (eb) throw mb.create("already-initialized");
+       hh.dataLayerName && (Db = hh.dataLayerName), hh.gtagName && (jb = hh.gtagName)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1213-L1218` → after: `L873-L914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L873-L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L873-L914) · [Before (L1213-L1218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1213-L1218)

```diff
-     function fa(ZZ, fZ, QZ, aZ) {
-       const sZ = ZZ.KC(458, fZ, 16);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       for (let pZ = 0; pZ < 3; pZ++) GZ.setFloat32(sZ + 0 + 4 * pZ, QZ[pZ], !0);
-       return GZ.setFloat32(sZ + 12, aZ, !0), !0
+     function yb(hh, bh, Bh) {
+       ! function() {
+         const hh = [];
+         if ((0, kh.T)() && hh.push("This is a browser extension environment."), (0, kh.m)() || hh.push("Cookies are not available."), hh.length > 0) {
+           const bh = hh.map(((hh, bh) => `(${bh+1}) ${hh}`)).join(" "),
+             Bh = mb.create("invalid-analytics-context", {
+               errorInfo: bh
+             });
+           Xb.warn(Bh.message)
+         }
+       }();
+       const xh = hh.options.appId;
+       if (!xh) throw mb.create("no-app-id");
+       if (!hh.options.apiKey) {
+         if (!hh.options.measurementId) throw mb.create("no-api-key");
+         Xb.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${hh.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
+ ... (26 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1221-L1225` → after: `L917-L921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L917-L921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L917-L921) · [Before (L1221-L1225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1221-L1225)

```diff
-     function Qa(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = ZZ.KC(459, fZ, 12);
-       if (GZ < 0) return !1;
-       const pZ = ZZ.view;
-       return pZ.setInt32(GZ + 0, QZ, !0), pZ.setUint32(GZ + 4, aZ, !0), pZ.setUint8(GZ + 8, sZ), !0
+     function Pb() {
+       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, xh.P)();
+       hh = (0, kh.P)(hh);
+       const bh = (0, xh.D)(hh, tb);
+       return bh.isInitialized() ? bh.getImmediate() : rb(hh)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1228-L1232` → after: `L924-L944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L924-L944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L924-L944) · [Before (L1228-L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1228-L1232)

```diff
-     function aa(ZZ, fZ, QZ, aZ) {
-       const sZ = ZZ.KC(530, fZ, 4 + aZ.length);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       return GZ.setUint8(sZ + 0, QZ), KQ(GZ).set(aZ, GZ.byteOffset + sZ + 4), !0
+     function rb(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const Bh = (0, xh.D)(hh, tb);
+       if (Bh.isInitialized()) {
+         const hh = Bh.getImmediate();
+         if ((0, kh.D)(bh, Bh.getOptions())) return hh;
+         throw mb.create("already-initialized")
+       }
+       return Bh.initialize({
+         options: bh
+       })
+     }
+     async function Ub() {
+       if ((0, kh.T)()) return !1;
+       if (!(0, kh.m)()) return !1;
+       if (!(0, kh.bb)()) return !1;
+ ... (5 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1235-L1239` → after: `L947-L966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L947-L966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L947-L966) · [Before (L1235-L1239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1235-L1239)

```diff
-     function sa(ZZ, fZ, QZ, aZ, sZ, GZ) {
-       const pZ = ZZ.KC(531, fZ, 12 + GZ.length);
-       if (pZ < 0) return !1;
-       const yZ = ZZ.view;
-       return yZ.setFloat32(pZ + 0, QZ, !0), yZ.setFloat32(pZ + 4, aZ, !0), yZ.setUint32(pZ + 8, sZ, !0), KQ(yZ).set(GZ, yZ.byteOffset + pZ + 12), !0
+     function Ab(hh, bh, Bh) {
+       hh = (0, kh.P)(hh), async function(hh, bh, Bh, xh) {
+         if (xh && xh.global) return hh("set", {
+           screen_name: Bh
+         }), Promise.resolve();
+         hh("config", await bh, {
+           update: !0,
+           screen_name: Bh
+         })
+       }(cb, Fb[hh.app.options.appId], bh, Bh).catch((hh => Xb.error(hh)))
+     }
+     async function Mb(hh) {
+       return hh = (0, kh.P)(hh), async function(hh, bh) {
+         const Bh = await bh;
+         return new Promise(((bh, xh) => {
+           hh("get", Bh, "client_id", (hh => {
+ ... (4 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1242-L1246` → after: `L969-L978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L969-L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L969-L978) · [Before (L1242-L1246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1242-L1246)

```diff
-     function Ga(ZZ, fZ, QZ, aZ, sZ, GZ) {
-       const pZ = ZZ.KC(532, fZ, 12 + GZ.length);
-       if (pZ < 0) return !1;
-       const yZ = ZZ.view;
-       return yZ.setInt32(pZ + 0, QZ, !0), yZ.setInt32(pZ + 4, aZ, !0), yZ.setUint32(pZ + 8, sZ, !0), KQ(yZ).set(GZ, yZ.byteOffset + pZ + 12), !0
+     function Eb(hh, bh, Bh) {
+       hh = (0, kh.P)(hh), async function(hh, bh, Bh, xh) {
+         if (xh && xh.global) return hh("set", {
+           user_id: Bh
+         }), Promise.resolve();
+         hh("config", await bh, {
+           update: !0,
+           user_id: Bh
+         })
+       }(cb, Fb[hh.app.options.appId], bh, Bh).catch((hh => Xb.error(hh)))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1249-L1253` → after: `L981-L992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L981-L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L981-L992) · [Before (L1249-L1253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1249-L1253)

```diff
-     function pa(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = ZZ.KC(533, fZ, 8 + sZ.length);
-       if (GZ < 0) return !1;
-       const pZ = ZZ.view;
-       return pZ.setInt32(GZ + 0, QZ, !0), pZ.setInt32(GZ + 4, aZ, !0), KQ(pZ).set(sZ, pZ.byteOffset + GZ + 8), !0
+     function ub(hh, bh, Bh) {
+       hh = (0, kh.P)(hh), async function(hh, bh, Bh, xh) {
+         if (xh && xh.global) {
+           const bh = {};
+           for (const hh of Object.keys(Bh)) bh[`user_properties.${hh}`] = Bh[hh];
+           return hh("set", bh), Promise.resolve()
+         }
+         hh("config", await bh, {
+           update: !0,
+           user_properties: Bh
+         })
+       }(cb, Fb[hh.app.options.appId], bh, Bh).catch((hh => Xb.error(hh)))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1257` → after: `L996-L999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L996-L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L996-L999) · [Before (L1257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1257)

```diff
-       return !(ZZ.KC(576, fZ, 0) < 0)
+       hh = (0, kh.P)(hh), async function(hh, bh) {
+         const Bh = await hh;
+         window[`ga-disable-${Bh}`] = !bh
+       }(Fb[hh.app.options.appId], bh).catch((hh => Xb.error(hh)))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1260-L1267` → after: `L1002-L1003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1002-L1003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L1002-L1003) · [Before (L1260-L1267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1260-L1267)

```diff
-     function ra(ZZ, fZ, QZ, aZ, sZ, GZ) {
-       const pZ = ZZ.KC(577, fZ, 36 + GZ.length);
-       if (pZ < 0) return !1;
-       const yZ = ZZ.view;
-       yZ.setUint8(pZ + 0, QZ);
-       for (let rZ = 0; rZ < 16; rZ++) yZ.setUint8(pZ + 4 + 1 * rZ, aZ[rZ]);
-       for (let rZ = 0; rZ < 16; rZ++) yZ.setUint8(pZ + 20 + 1 * rZ, sZ[rZ]);
-       return KQ(yZ).set(GZ, yZ.byteOffset + pZ + 36), !0
+     function bB(hh) {
+       cb ? cb("set", hh) : ab(hh)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1271-L1274` → after: `L1007-L1015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1007-L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L1007-L1015) · [Before (L1271-L1274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1271-L1274)

```diff
-       const sZ = ZZ.KC(578, fZ, 4 + aZ.length);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       return GZ.setUint8(sZ + 0, QZ), KQ(GZ).set(aZ, GZ.byteOffset + sZ + 4), !0
+       hh = (0, kh.P)(hh), async function(hh, bh, Bh, xh, Vh) {
+         if (Vh && Vh.global) hh("event", Bh, xh);
+         else {
+           const Vh = await bh;
+           hh("event", Bh, Object.assign(Object.assign({}, xh), {
+             send_to: Vh
+           }))
+         }
+       }(cb, Fb[hh.app.options.appId], bh, Bh, xh).catch((hh => Xb.error(hh)))
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1277-L1281` → after: `L1018-L1019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1018-L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L1018-L1019) · [Before (L1277-L1281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1277-L1281)

```diff
-     function ga(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ) {
-       const rZ = ZZ.KC(579, fZ, 36);
-       if (rZ < 0) return !1;
-       const NZ = ZZ.view;
-       return NZ.setFloat64(rZ + 0, QZ, !0), NZ.setFloat64(rZ + 8, aZ, !0), NZ.setFloat64(rZ + 16, sZ, !0), NZ.setFloat64(rZ + 24, GZ, !0), NZ.setUint16(rZ + 32, pZ, !0), NZ.setUint8(rZ + 34, yZ), !0
+     function xB(hh) {
+       cb ? cb("consent", "update", hh) : Sb(hh)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1283-L1289` → after: `L1021-L1037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1021-L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L1021-L1037) · [Before (L1283-L1289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1283-L1289)

```diff
-     class Ia {
-       constructor(ZZ, fZ) {
-         this.core = ZZ, this.afterCall = fZ
-       }
-       canModify(ZZ, fZ, QZ) {
-         const aZ = this.core.Tm(ZZ, fZ, QZ);
-         return this.afterCall(), aZ
+     const VB = "@firebase/analytics",
+       kB = "0.10.0";
+     (0, xh.G)(new Oh.g(tb, ((hh, bh) => {
+       let {
+         options: Bh
+       } = bh;
+       return yb(hh.getProvider("app").getImmediate(), hh.getProvider("installations-internal").getImmediate(), Bh)
+     }), "PUBLIC")), (0, xh.G)(new Oh.g("analytics-internal", (function(hh) {
+       try {
+         const bh = hh.getProvider(tb).getImmediate();
+         return {
+           logEvent: (hh, Bh, xh) => BB(bh, hh, Bh, xh)
+         }
+       } catch (bh) {
+         throw mb.create("interop-component-reg-failed", {
+           reason: bh
+ ... (1 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1291-L1431` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/344.js#L1039) · [Before (L1291-L1431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/344.js#L1291-L1431)

```diff
-       terrainBlocked(ZZ, fZ, QZ, aZ, sZ) {
-         const GZ = this.core.B_(ZZ, fZ, QZ, aZ, sZ);
-         return this.afterCall(), GZ
-       }
-       DC(ZZ, fZ, QZ, aZ) {
-         const sZ = this.core.h_(ZZ, fZ, QZ, aZ);
-         return this.afterCall(), sZ
-       }
-       blockData(ZZ, fZ, QZ) {
-         const aZ = this.core.jR(ZZ, fZ, QZ);
-         return this.afterCall(), aZ
-       }
-       cameraSweep(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-         const yZ = this.core.Um(ZZ, fZ, QZ, aZ, sZ, GZ, pZ);
-         return this.afterCall(), yZ
-       }
- ... (125 more removed lines; see GitHub link above)
+     }), "PRIVATE")), (0, xh.W)(VB, kB), (0, xh.W)(VB, kB, "esm2017")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/345.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/345.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L4-L211` → after: `L5-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L5-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/345.js#L5-L98) · [Before (L4-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/345.js#L4-L211)

```diff
-   44481: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => rZ,
-       g: () => yZ,
-       i: () => pZ
-     });
-     var aZ = QZ(44488),
-       sZ = QZ(8383),
-       GZ = QZ(44497);
- 
-     function pZ(ZZ) {
-       return ZZ.payloadKind === sZ.Rc.Msgpack ? (0, aZ.d)(ZZ.payload) : void 0
-     }
- 
-     function yZ(ZZ, fZ) {
-       if (fZ.payloadKind === sZ.Rc.Bytes || fZ.payloadKind === sZ.Rc.MsgpackBin) return (0, GZ.b)(ZZ, fZ.payload)
- ... (192 more removed lines; see GitHub link above)
+     44367: (hh, bh, Bh) => {
+         Bh.r(bh), Bh.d(bh, {
+           ActionCodeOperation: () => Wh,
+           ActionCodeURL: () => Mb,
+           AuthCredential: () => qb,
+           AuthErrorCodes: () => Xh,
+           EmailAuthCredential: () => yb,
+           EmailAuthProvider: () => ub,
+           FacebookAuthProvider: () => xB,
+           FactorId: () => Zh,
+           GithubAuthProvider: () => kB,
+           GoogleAuthProvider: () => VB,
+           OAuthCredential: () => rb,
+           OAuthProvider: () => BB,
+           OperationType: () => oh,
+           PhoneAuthCredential: () => Ab,
+ ... (78 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L215-L387` → after: `L102-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L102-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/345.js#L102-L144) · [Before (L215-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/345.js#L215-L387)

```diff
-         return aZ.decode(QZ.subarray(fZ, fZ + ZZ))
-       }
-       bin(ZZ) {
-         const fZ = this.take(ZZ);
-         return this.bytes.subarray(fZ, fZ + ZZ)
-       }
-       enter() {
-         if (++this.depth > 512) throw new Error("msgpack: nested too deep")
-       }
-       array(ZZ) {
-         this.enter();
-         const fZ = [];
-         for (let QZ = 0; QZ < ZZ; QZ++) fZ.push(this.value());
-         return this.depth--, fZ
-       }
-       map(ZZ) {
- ... (157 more removed lines; see GitHub link above)
+         Object.create;
+         Object.create;
+         "function" === typeof SuppressedError && SuppressedError;
+         var Oh = Bh(44359),
+           vh = Bh(44348);
+         const Zh = {
+             PHONE: "phone",
+             TOTP: "totp"
+           },
+           Rh = {
+             FACEBOOK: "facebook.com",
+             GITHUB: "github.com",
+             GOOGLE: "google.com",
+             PASSWORD: "password",
+             PHONE: "phone",
+             TWITTER: "twitter.com"
+ ... (27 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L391-L515` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/345.js#L147) · [Before (L391-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/345.js#L391-L515)

```diff
-         return sZ.decode(this.buf.subarray(fZ, QZ))
-       }
-       bytes() {
-         return this.fixed(this.size())
-       }
-       fixed(ZZ) {
-         const fZ = this.take(ZZ);
-         return this.buf.slice(fZ, fZ + ZZ)
-       }
-       index(ZZ) {
-         const fZ = this.long();
-         if (!(fZ >= 0 && fZ < ZZ)) throw new RangeError(`avro: index ${fZ} of ${ZZ}`);
-         return fZ
-       }
-       aC(ZZ) {
-         const fZ = [];
- ... (109 more removed lines; see GitHub link above)
+         const Hh = function() {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L517-L519` → after: `L149-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L149-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/345.js#L149-L253) · [Before (L517-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/345.js#L517-L519)

```diff
-               mQ: lZ(ZZ),
-               lQ: ZZ.float(),
-               xQ: ZZ.long()
+               "admin-restricted-operation": "This operation is restricted to administrators only.",
+               "argument-error": "",
+               "app-not-authorized": "This app, identified by the domain where it's hosted, is not authorized to use Firebase Authentication with the provided API key. Review your key configuration in the Google API console.",
+               "app-not-installed": "The requested mobile application corresponding to the identifier (Android package name or iOS bundle ID) provided is not installed on this device.",
+               "captcha-check-failed": "The reCAPTCHA response token provided is either invalid, expired, already used or the domain associated with it does not match the list of whitelisted domains.",
+               "code-expired": "The SMS code has expired. Please re-send the verification code to try again.",
+               "cordova-not-ready": "Cordova framework is not ready.",
+               "cors-unsupported": "This browser is not supported.",
+               "credential-already-in-use": "This credential is already associated with a different user account.",
+               "custom-token-mismatch": "The custom token corresponds to a different audience.",
+               "requires-recent-login": "This operation is sensitive and requires recent authentication. Log in again before retrying this request.",
+               "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK.",
+               "dynamic-link-not-activated": "Please activate Dynamic Links in the Firebase Console and agree to the terms and conditions.",
+               "email-change-needs-verification": "Multi-factor users must always have a verified email.",
+               "email-already-in-use": "The email address is already in use by another account.",
+               "emulator-config-failed": 'Auth instance has already been used to make a network call. Auth can no longer be configured to use the emulator. Try calling "connectAuthEmulator()" sooner.',
+ ... (89 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L521-L526` → after: `L255-L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L255-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/345.js#L255-L557) · [Before (L521-L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/345.js#L521-L526)

```diff
-           }(fZ);
-         case sZ:
-           return function(ZZ) {
-             return {
-               HG: tZ(ZZ),
-               PG: tZ(ZZ)
+           },
+           th = Th,
+           fh = new xh.e("auth", "Firebase", {
+             "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
+           }),
+           Xh = {
+             ADMIN_ONLY_OPERATION: "auth/admin-restricted-operation",
+             ARGUMENT_ERROR: "auth/argument-error",
+             APP_NOT_AUTHORIZED: "auth/app-not-authorized",
+             APP_NOT_INSTALLED: "auth/app-not-installed",
+             CAPTCHA_CHECK_FAILED: "auth/captcha-check-failed",
+             CODE_EXPIRED: "auth/code-expired",
+             CORDOVA_NOT_READY: "auth/cordova-not-ready",
+             CORS_UNSUPPORTED: "auth/cors-unsupported",
+             CREDENTIAL_ALREADY_IN_USE: "auth/credential-already-in-use",
+             CREDENTIAL_MISMATCH: "auth/custom-token-mismatch",
+ ... (287 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L528-L533` → after: `L559-L673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L559-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/345.js#L559-L673) · [Before (L528-L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/345.js#L528-L533)

```diff
-           }(fZ);
-         case GZ:
-           return function(ZZ) {
-             return {
-               yf: ZZ.bool(),
-               rf: tZ(ZZ)
+           } catch (kh) {
+             if (kh instanceof xh.i) throw kh;
+             wh(hh, "network-request-failed", {
+               message: String(kh)
+             })
+           }
+         }
+         async function ch(hh, bh, Bh, xh) {
+           let Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+           const kh = await qh(hh, bh, Bh, xh, Vh);
+           return "mfaPendingCredential" in kh && wh(hh, "multi-factor-auth-required", {
+             _serverResponse: kh
+           }), kh
+         }
+ 
+         function Dh(hh, bh, Bh, xh) {
+ ... (99 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L535-L542` → after: `L675-L688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L675-L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/345.js#L675-L688) · [Before (L535-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/345.js#L535-L542)

```diff
-           }(fZ);
-         case pZ:
-           return fZ.str();
-         case yZ:
-           return function(ZZ) {
-             return {
-               id: ZZ.long(),
-               qQ: pf(ZZ)
+           }
+           schedule() {
+             let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+             if (!this.isRunning) return;
+             const bh = this.getInterval(hh);
+             this.timerId = setTimeout((async () => {
+               await this.iteration()
+             }), bh)
+           }
+           async iteration() {
+             try {
+               await this.user.getIdToken(!0)
+             } catch (hh) {
+               return void("auth/network-request-failed" === (null === hh || void 0 === hh ? void 0 : hh.code) && this.schedule(!0))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L544-L546` → after: `L690-L703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L690-L703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/345.js#L690-L703) · [Before (L544-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/345.js#L544-L546)

```diff
-           }(fZ);
-         case rZ:
-           return function(ZZ) {
+             this.schedule()
+           }
+         }
+         class Eh {
+           constructor(hh, bh) {
+             this.createdAt = hh, this.lastLoginAt = bh, this._initializeTime()
+           }
+           _initializeTime() {
+             this.lastSignInTime = Gh(this.lastLoginAt), this.creationTime = Gh(this.createdAt)
+           }
+           _copy(hh) {
+             this.createdAt = hh.createdAt, this.lastLoginAt = hh.lastLoginAt, this._initializeTime()
+           }
+           toJSON() {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L548-L549` → after: `L705-L706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L705-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/345.js#L705-L706) · [Before (L548-L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/345.js#L548-L549)

```diff
-               Ia: tZ(ZZ),
-               Ca: rf(ZZ)
+               createdAt: this.createdAt,
+               lastLoginAt: this.lastLoginAt
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L551-L558` → after: `L708-L725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L708-L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/345.js#L708-L725) · [Before (L551-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/345.js#L551-L558)

```diff
-           }(fZ);
-         case NZ:
-           return fZ.str();
-         case gZ:
-         case IZ:
-           return fZ.long();
-         case CZ:
-           return function(ZZ) {
+           }
+         }
+         async function uh(hh) {
+           var bh;
+           const Bh = hh.auth,
+             xh = await hh.getIdToken(),
+             Vh = await Ah(hh, async function(hh, bh) {
+               return qh(hh, "POST", "/v1/accounts:lookup", bh)
+             }(Bh, {
+               idToken: xh
+             }));
+           Qh(null === Vh || void 0 === Vh ? void 0 : Vh.users.length, Bh, "internal-error");
+           const Oh = Vh.users[0];
+           hh._notifyReloadListener(Oh);
+           const vh = (null === (bh = Oh.providerUserInfo) || void 0 === bh ? void 0 : bh.length) ? Oh.providerUserInfo.map((hh => {
+             var {
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L560-L562` → after: `L727-L732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L727-L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/345.js#L727-L732) · [Before (L560-L562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/345.js#L560-L562)

```diff
-               Qa: ZZ.long(),
-               aa: ZZ.bool(),
-               sa: ZZ.float()
+               providerId: bh,
+               uid: Bh.rawId || "",
+               displayName: Bh.displayName || null,
+               email: Bh.email || null,
+               phoneNumber: Bh.phoneNumber || null,
+               photoURL: Bh.photoUrl || null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L564-L568` → after: `L734-L828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L734-L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/345.js#L734-L828) · [Before (L564-L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/345.js#L564-L568)

```diff
-           }(fZ);
-         case KZ:
-           return fZ.long();
-         case vZ:
-           return function(ZZ) {
+           })) : [];
+           const Zh = (Rh = hh.providerData, nh = vh, [...Rh.filter((hh => !nh.some((bh => bh.providerId === hh.providerId)))), ...nh]);
+           var Rh, nh;
+           const oh = hh.isAnonymous,
+             Wh = !(hh.email && Oh.passwordHash) && !(null === Zh || void 0 === Zh ? void 0 : Zh.length),
+             Th = !!oh && Wh,
+             Hh = {
+               uid: Oh.localId,
+               displayName: Oh.displayName || null,
+               photoURL: Oh.photoUrl || null,
+               email: Oh.email || null,
+               emailVerified: Oh.emailVerified || !1,
+               phoneNumber: Oh.phoneNumber || null,
+               tenantId: Oh.tenantId || null,
+               providerData: Zh,
+               metadata: new Eh(Oh.createdAt, Oh.lastLoginAt),
+ ... (79 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L570-L571` → after: `L830-L832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L830-L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/345.js#L830-L832) · [Before (L570-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/345.js#L570-L571)

```diff
-               qa: ZZ.bool(),
-               za: If(ZZ)
+               refreshToken: this.refreshToken,
+               accessToken: this.accessToken,
+               expirationTime: this.expirationTime
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L573-L581` → after: `L834-L1198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L834-L1198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/345.js#L834-L1198) · [Before (L573-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/345.js#L573-L581)

```diff
-           }(fZ);
-         case uZ:
-           return function(ZZ) {
-             return {
-               id: ZZ.str(),
-               position: gf(ZZ),
-               vf: Cf(ZZ),
-               style: VZ(ZZ),
-               hf: ZZ.bool()
+           }
+           _assign(hh) {
+             this.accessToken = hh.accessToken, this.refreshToken = hh.refreshToken, this.expirationTime = hh.expirationTime
+           }
+           _clone() {
+             return Object.assign(new bb, this.toJSON())
+           }
+           _performRefresh() {
+             return Lh("not implemented")
+           }
+         }
+ 
+         function Bb(hh, bh) {
+           Qh("string" === typeof hh || "undefined" === typeof hh, "internal-error", {
+             appName: bh
+           })
+ ... (349 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L583-L587` → after: `L1200-L1271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1200-L1271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/345.js#L1200-L1271) · [Before (L583-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/345.js#L583-L587)

```diff
-           }(fZ);
-         case qZ:
-           return function(ZZ) {
-             return {
-               id: tZ(ZZ)
+             return new Promise(((hh, xh) => {
+               (async function(hh) {
+                 if (!bh) {
+                   if (null == hh.tenantId && null != hh._agentRecaptchaConfig) return hh._agentRecaptchaConfig.siteKey;
+                   if (null != hh.tenantId && void 0 !== hh._tenantRecaptchaConfigs[hh.tenantId]) return hh._tenantRecaptchaConfigs[hh.tenantId].siteKey
+                 }
+                 return new Promise((async (bh, Bh) => {
+                   lb(hh, {
+                     clientType: "CLIENT_TYPE_WEB",
+                     version: "RECAPTCHA_ENTERPRISE"
+                   }).then((xh => {
+                     if (void 0 !== xh.recaptchaKey) {
+                       const Bh = new Yb(xh);
+                       return null == hh.tenantId ? hh._agentRecaptchaConfig = Bh : hh._tenantRecaptchaConfigs[hh.tenantId] = Bh, bh(Bh.siteKey)
+                     }
+                     Bh(new Error("recaptcha Enterprise site key undefined"))
+ ... (56 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L589-L606` → after: `L1273-L1286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1273-L1286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/345.js#L1273-L1286) · [Before (L589-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/345.js#L589-L606)

```diff
-           }(fZ);
-         case zZ:
-           return function(ZZ) {
-             return {
-               kf: ZZ.long(),
-               Vf: ZZ.str(),
-               Df: sf(ZZ),
-               Yf: sf(ZZ),
-               Of: tZ(ZZ),
-               Ff: tZ(ZZ),
-               Tf: tZ(ZZ),
-               Rf: tZ(ZZ),
-               mf: tZ(ZZ),
-               lf: sf(ZZ),
-               wf: sf(ZZ),
-               jf: tZ(ZZ),
- ... (2 more removed lines; see GitHub link above)
+           }
+           async runMiddleware(hh) {
+             if (this.auth.currentUser === hh) return;
+             const bh = [];
+             try {
+               for (const Bh of this.queue) await Bh(hh), Bh.onAbort && bh.push(Bh.onAbort)
+             } catch (Bh) {
+               bh.reverse();
+               for (const hh of bh) try {
+                 hh()
+               } catch (xh) {}
+               throw this.auth._errorFactory.create("login-blocked", {
+                 originalMessage: null === Bh || void 0 === Bh ? void 0 : Bh.message
+               })
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L608-L618` → after: `L1288-L1322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1288-L1322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/345.js#L1288-L1322) · [Before (L608-L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/345.js#L608-L618)

```diff
-           }(fZ);
-         case hZ:
-           return fZ.str();
-         case oZ:
-           return fZ.long();
-         case nZ:
-           return function(ZZ) {
-             return {
-               pQ: ZZ.long(),
-               yQ: ZZ.str(),
-               rQ: ZZ.float()
+           }
+         }
+         class Jb {
+           constructor(hh, bh, Bh, xh) {
+             this.app = hh, this.heartbeatServiceProvider = bh, this.appCheckServiceProvider = Bh, this.config = xh, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new ab(this), this.idTokenSubscription = new  … [truncated]
+               appVerificationDisabledForTesting: !1
+             }, this.frameworks = [], this.name = hh.name, this.clientVersion = xh.sdkClientVersion
+           }
+           _initializeWithPersistence(hh, bh) {
+             return bh && (this._popupRedirectResolver = kb(bh)), this._initializationPromise = this.queue((async () => {
+               var Bh, xh;
+               if (!this._deleted && (this.persistenceManager = await Rb.create(this, hh), !this._deleted)) {
+                 if (null === (Bh = this._popupRedirectResolver) || void 0 === Bh ? void 0 : Bh._shouldInitProactively) try {
+                   await this._popupRedirectResolver._initialize(this)
+                 } catch (Vh) {}
+                 await this.initializeCurrentUser(bh), this.lastNotifiedUid = (null === (xh = this.currentUser) || void 0 === xh ? void 0 : xh.uid) || null, this._deleted || (this._isInitialized = !0)
+ ... (19 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L620-L631` → after: `L1324-L1331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1324-L1331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/345.js#L1324-L1331) · [Before (L620-L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/345.js#L620-L631)

```diff
-           }(fZ);
-         case JZ:
-           return function(ZZ) {
-             return {
-               Us: ZZ.bool(),
-               ks: tZ(ZZ),
-               Vs: ZZ.str(),
-               Ds: vf(ZZ),
-               Ys: vf(ZZ),
-               Os: ZZ.bool(),
-               Fs: ZZ.long(),
-               Ts: uf(ZZ)
+             if (!xh) return this.directlySetCurrentUser(null);
+             if (!xh._redirectEventId) {
+               if (Vh) try {
+                 await this.beforeStateQueue.runMiddleware(xh)
+               } catch (kh) {
+                 xh = Bh, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(kh)))
+               }
+               return xh ? this.reloadAndSetCurrentUserOrClear(xh) : this.directlySetCurrentUser(null)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L633-L637` → after: `L1333-L1340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1333-L1340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/345.js#L1333-L1340) · [Before (L633-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/345.js#L633-L637)

```diff
-           }(fZ);
-         case cZ:
-           return function(ZZ) {
-             return {
-               Ep: tZ(ZZ)
+             return Qh(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === xh._redirectEventId ? this.directlySetCurrentUser(xh) : this.reloadAndSetCurrentUserOrClear(xh … [truncated]
+           }
+           async tryRedirectSignIn(hh) {
+             let bh = null;
+             try {
+               bh = await this._popupRedirectResolver._completeRedirectFn(this, hh, !0)
+             } catch (Bh) {
+               await this._setRedirectUser(null)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L639-L648` → after: `L1342-L1348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1342-L1348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/345.js#L1342-L1348) · [Before (L639-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/345.js#L639-L648)

```diff
-           }(fZ);
-         case bZ:
-           return function(ZZ) {
-             return {
-               vZ: ZZ.str(),
-               uZ: ZZ.str(),
-               qZ: qf(ZZ),
-               zZ: ZZ.str(),
-               hZ: jZ(ZZ),
-               oZ: ZZ.float()
+             return bh
+           }
+           async reloadAndSetCurrentUserOrClear(hh) {
+             try {
+               await uh(hh)
+             } catch (bh) {
+               if ("auth/network-request-failed" !== (null === bh || void 0 === bh ? void 0 : bh.code)) return this.directlySetCurrentUser(null)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L650-L656` → after: `L1350-L1387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1350-L1387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/345.js#L1350-L1387) · [Before (L650-L656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/345.js#L650-L656)

```diff
-           }(fZ);
-         case AZ:
-           return function(ZZ) {
-             return {
-               vZ: ZZ.str(),
-               uZ: ZZ.str(),
-               qZ: qf(ZZ)
+             return this.directlySetCurrentUser(hh)
+           }
+           useDeviceLanguage() {
+             this.languageCode = function() {
+               if ("undefined" === typeof navigator) return null;
+               const hh = navigator;
+               return hh.languages && hh.languages[0] || hh.language || null
+             }()
+           }
+           async _delete() {
+             this._deleted = !0
+           }
+           async updateCurrentUser(hh) {
+             const bh = hh ? (0, xh.P)(hh) : null;
+             return bh && Qh(bh.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(bh && bh._clone(this))
+           }
+ ... (22 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L658-L664` → after: `L1389-L1409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1389-L1409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/345.js#L1389-L1409) · [Before (L658-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/345.js#L658-L664)

```diff
-           }(fZ);
-         case WZ:
-           return function(ZZ) {
-             return ZZ.aC(zf)
-           }(fZ);
-         case SZ:
-           return function(ZZ) {
+           }
+           _getRecaptchaConfig() {
+             return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
+           }
+           _getPersistence() {
+             return this.assertedPersistence.persistence.type
+           }
+           _updateErrorMap(hh) {
+             this._errorFactory = new xh.e("auth", "Firebase", hh())
+           }
+           onAuthStateChanged(hh, bh, Bh) {
+             return this.registerStateListener(this.authStateSubscription, hh, bh, Bh)
+           }
+           beforeAuthStateChanged(hh, bh) {
+             return this.beforeStateQueue.pushCallback(hh, bh)
+           }
+ ... (5 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L666-L667` → after: `L1411-L1414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1411-L1414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/345.js#L1411-L1414) · [Before (L666-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/345.js#L666-L667)

```diff
-               Ms: of(ZZ),
-               Ps: OZ(ZZ)
+               apiKey: this.config.apiKey,
+               authDomain: this.config.authDomain,
+               appName: this.name,
+               currentUser: null === (hh = this._currentUser) || void 0 === hh ? void 0 : hh.toJSON()
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L669-L677` → after: `L1416-L1424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1416-L1424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/345.js#L1416-L1424) · [Before (L669-L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/345.js#L669-L677)

```diff
-           }(fZ);
-         case LZ:
-           return function(ZZ) {
-             return {
-               Ea: ZZ.bool(),
-               ta: tZ(ZZ),
-               ia: Jf(ZZ),
-               Pa: kf(ZZ),
-               es: ZZ.bool()
+           }
+           async _setRedirectUser(hh, bh) {
+             const Bh = await this.getOrInitRedirectPersistenceManager(bh);
+             return null === hh ? Bh.removeCurrentUser() : Bh.setCurrentUser(hh)
+           }
+           async getOrInitRedirectPersistenceManager(hh) {
+             if (!this.redirectPersistenceManager) {
+               const bh = hh && kb(hh) || this._popupRedirectResolver;
+               Qh(bh, this, "argument-error"), this.redirectPersistenceManager = await Rb.create(this, [kb(bh._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L679-L1127` → after: `L1426-L4026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1426-L4026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/345.js#L1426-L4026) · [Before (L679-L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/345.js#L679-L1127)

```diff
-           }(fZ);
-         default:
-           throw new Error(`no reader for to-client message ${ZZ}`)
-       }
-     }
- 
-     function MZ(ZZ) {
-       return {
-         entityName: ZZ.str()
-       }
-     }
- 
-     function XZ(ZZ) {
-       const fZ = ZZ.index(4);
-       return 0 === fZ ? ZZ.str() : 1 === fZ ? ZZ.long() : 2 === fZ ? ZZ.bool() : MZ(ZZ)
-     }
- ... (433 more removed lines; see GitHub link above)
+             return this.redirectPersistenceManager
+           }
+           async _redirectUserForId(hh) {
+             var bh, Bh;
+             return this._isInitialized && await this.queue((async () => {})), (null === (bh = this._currentUser) || void 0 === bh ? void 0 : bh._redirectEventId) === hh ? this._currentUser : (null === (Bh = this.redirectUser) || void 0 === Bh ? void 0 : Bh._redirectEventId) === h … [truncated]
+           }
+           async _persistUserIfCurrent(hh) {
+             if (hh === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(hh)))
+           }
+           _notifyListenersIfCurrent(hh) {
+             hh === this.currentUser && this.notifyAuthListeners()
+           }
+           _key() {
+             return `${this.config.authDomain}:${this.config.apiKey}:${this.name}`
+           }
+           _startProactiveRefresh() {
+ ... (2585 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/346.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/346.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L4-L11` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/346.js#L4-L9) · [Before (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/346.js#L4-L11)

```diff
-   44760: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => sZ,
-       e: () => hZ,
-       f: () => zZ,
-       j: () => qZ,
-       m: () => uZ,
-       n: () => KZ
+   44371: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       VenatusHashedEmailId: () => oh,
+       hashEmailForVenatus: () => nh,
+       normaliseEmailForVenatus: () => Rh,
+       startVenatusHashedEmailId: () => Wh
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L13-L22` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L11-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/346.js#L11-L16) · [Before (L13-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/346.js#L13-L22)

```diff
-     const aZ = 4,
-       sZ = 1e4;
-     let GZ = 0,
-       pZ = 0,
-       yZ = 0,
-       rZ = 0,
-       NZ = 0,
-       gZ = 0,
-       IZ = !1;
-     const CZ = [];
+     var xh = Bh(1046),
+       Vh = Bh(1167),
+       kh = Bh(1738),
+       Oh = Bh(6715),
+       vh = Bh(23),
+       Zh = Bh(1391);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L25-L188` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L19-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/346.js#L19-L21) · [Before (L25-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/346.js#L25-L188)

```diff
-       CZ.push(ZZ), vZ()
-     }
- 
-     function vZ() {
-       if (!IZ) {
-         IZ = !0;
-         try {
-           for (; gZ < aZ && CZ.length > 0;) {
-             const ZZ = CZ.shift();
-             gZ++;
-             let fZ = !1;
-             const QZ = () => {
-                 fZ || (fZ = !0, clearTimeout(aZ), gZ--, vZ())
-               },
-               aZ = setTimeout(QZ, sZ);
-             ZZ(QZ)
- ... (148 more removed lines; see GitHub link above)
+       const bh = hh.trim().toLowerCase(),
+         Bh = bh.lastIndexOf("@");
+       return "gmail.com" !== bh.slice(Bh + 1) ? bh : `${bh.slice(0,Bh).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L191-L193` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/346.js#L24-L25) · [Before (L191-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/346.js#L191-L193)

```diff
-       let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aZ.v,
-         QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
-       return WZ(await cZ(ZZ, fZ), "string" === typeof ZZ ? ZZ : null, QZ)
+       const bh = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(Rh(hh)));
+       return (0, Oh.e)(new Uint8Array(bh))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L195-L202` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L27-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/346.js#L27-L29) · [Before (L195-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/346.js#L195-L202)

```diff
-     async function cZ(ZZ, fZ) {
-       if ("string" !== typeof ZZ) return ZZ;
-       try {
-         return await fZ(ZZ)
-       } catch (QZ) {
-         throw new nZ("fetch", ZZ, {
-           cause: QZ
-         })
+     class oh {
+       constructor(hh, bh, Bh) {
+         this.firebaseSdk = hh, this.setHashedEmail = bh, this.clearHashedEmail = Bh, this.sentHash = null, this.latestUpdate = 0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L204-L227` → after: `L31-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L31-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/346.js#L31-L35) · [Before (L204-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/346.js#L204-L227)

```diff
-     }
-     let bZ = null;
- 
-     function AZ(ZZ) {
-       bZ = ZZ
-     }
-     async function WZ(ZZ, fZ, QZ) {
-       const aZ = bZ,
-         sZ = null === aZ ? 0 : performance.now();
-       let GZ, pZ = 0;
-       try {
-         const fZ = new Blob([ZZ.slice()], {
-             type: "image/png"
-           }),
-           sZ = createImageBitmap(fZ, {
-             premultiplyAlpha: "none",
- ... (8 more removed lines; see GitHub link above)
+       async onLogin(hh) {
+         const bh = ++this.latestUpdate,
+           Bh = (0, xh.h)(Vh.h, hh) ? await this.emailOf(hh) : null,
+           kh = null === Bh ? null : await nh(Bh);
+         bh === this.latestUpdate && kh !== this.sentHash && (this.sentHash = kh, null === kh ? this.clearHashedEmail() : this.setHashedEmail(kh))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L229-L275` → after: `L37-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L37-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/346.js#L37-L40) · [Before (L229-L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/346.js#L229-L275)

```diff
-       if (null !== aZ) try {
-         aZ({
-           url: fZ,
-           bytes: ZZ.byteLength,
-           width: GZ.width,
-           height: GZ.height,
-           startMs: sZ,
-           returnedMs: pZ,
-           resolvedMs: performance.now()
-         })
-       } catch (rZ) {
-         console.warn("an image decode listener threw", rZ)
-       }
-       return GZ
-     }
-     async function SZ(ZZ, fZ, QZ) {
- ... (31 more removed lines; see GitHub link above)
+       async emailOf(hh) {
+         var bh, Bh;
+         const xh = null !== (bh = await (null === (Bh = await this.firebaseSdk()) || void 0 === Bh ? void 0 : Bh.getCurrentUserEmail(hh))) && void 0 !== bh ? bh : null;
+         return null === xh && console.warn(`AD: The ${hh} login has no email to hash for Venatus`), xh
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L280-L378` → after: `L45-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L45-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/346.js#L45-L47) · [Before (L280-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/346.js#L280-L378)

```diff
-       var ZZ;
-       if (void 0 === (null === (ZZ = LZ) || void 0 === ZZ ? void 0 : ZZ.SZZ) || (0, NZ.q)()) return !1;
-       const fZ = dZ("labImageLevels");
-       return "on" === fZ || "off" === fZ ? "on" === fZ : (0, IZ.c)()
-     }
-     let tZ = !1;
-     async function iZ(ZZ, fZ, QZ) {
-       if (!EZ()) return null;
-       const aZ = await (0, GZ.j)(ZZ, "flipY" === fZ, QZ.bleed).catch((ZZ => (console.warn("[shellImages] an image's levels couldn't be asked for; it loads as a bitmap", ZZ), "not_sent")));
-       return "string" === typeof aZ ? (rZ = aZ, tZ || (tZ = !0, console.warn(`[shellImages] an image loads without its mip levels, which the GPU draws: ${rZ} (said once a page)`), (0, sZ.logClientLineFromEveryPage)("image_levels_missing", {
-         ...(0, pZ.d)(),
-         why: rZ,
-         site: yZ.siteUsed
-       })), null) : PZ(aZ);
-       var rZ
-     }
- ... (83 more removed lines; see GitHub link above)
+       const hh = new oh((() => kh.bloxdSdkManager.firebase()), (hh => {
+           window.__VM.push(((bh, Bh) => {
+             Bh.Instances.userIdentityManager.setUserHashedUserEmail(hh), console.log("AD: Gave Venatus the hashed email ID", hh)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L380-L510` → after: `L49-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L49-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/346.js#L49-L60) · [Before (L380-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/346.js#L380-L510)

```diff
-         }(ZZ, fZ, QZ, aZ) : (fZ.trying = !1, aZ())
-       }))) : fZ.blocked = !0
-     }
- 
-     function RZ() {
-       var ZZ;
-       return "function" === typeof(null === (ZZ = LZ) || void 0 === ZZ ? void 0 : ZZ.LZZ)
-     }
- 
-     function mZ(ZZ, fZ, QZ) {
-       const aZ = LZ;
-       if (void 0 === (null === aZ || void 0 === aZ ? void 0 : aZ.LZZ)) return null;
-       const sZ = MZ++;
-       return aZ.LZZ(sZ, fZ, QZ, ZZ), sZ
-     }
- 
- ... (115 more removed lines; see GitHub link above)
+         }), (() => {
+           window.__VM.push(((hh, bh) => {
+             bh.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
+           }))
+         })),
+         bh = bh => {
+           hh.onLogin(bh.type).catch((hh => {
+             console.error("AD: Failed to give Venatus the hashed email ID:", hh)
+           }))
+         },
+         Bh = Zh.userContextManager.peekCurrentUserContext();
+       null !== Bh && bh(Bh), vh.i.subscribe("userContextUpdated", bh)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/347.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/347.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84)

#### 1. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/347.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/347.js#L4)

```diff
-   44857: (ZZ, fZ, QZ) => {
+   44382: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L6` → after: `L6-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L6-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/347.js#L6-L86) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/347.js#L6)

```diff
-       b: () => CZ,
+       Ad: () => Fh,
+       Bb: () => Vh,
+       Cc: () => rb,
+       Cg: () => wB,
+       D: () => Ih,
+       Dc: () => xb,
+       De: () => eB,
+       Df: () => vx,
+       Ed: () => gh,
+       Eg: () => rB,
+       F: () => dh,
+       Fb: () => Xh,
+       Fe: () => TB,
+       Fg: () => KB,
+       Hc: () => ob,
+       Hf: () => Bx,
+ ... (65 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L8` → after: `L88-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L88-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/347.js#L88-L145) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/347.js#L8)

```diff
-       g: () => gZ
+       g: () => ih,
+       gd: () => Ob,
+       gf: () => YB,
+       gg: () => MB,
+       hb: () => VB,
+       hc: () => kb,
+       hd: () => fh,
+       he: () => jh,
+       ig: () => sB,
+       je: () => lh,
+       jf: () => dB,
+       k: () => sh,
+       kc: () => Kh,
+       kd: () => th,
+       l: () => RB,
+       lb: () => zh,
+ ... (42 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L10-L69` → after: `L147-L861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L147-L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/347.js#L147-L861) · [Before (L10-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/347.js#L10-L69)

```diff
-     var aZ = QZ(2645),
-       sZ = QZ(1610),
-       GZ = QZ(44476),
-       pZ = QZ(44481),
-       yZ = QZ(44501);
-     const rZ = new class {
-       constructor() {
-         this.members = new Map
-       }
-       apply(ZZ) {
-         const fZ = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const aZ of ZZ.Ms) {
- ... (44 more removed lines; see GitHub link above)
+     const xh = -2147483648,
+       Vh = 12,
+       kh = 12,
+       Oh = 4095,
+       vh = {
+         Lifeform: 1,
+         Throwable: 2,
+         Mesh: 3,
+         Audio: 4,
+         Item: 5
+       },
+       Zh = {
+         Alive: 1,
+         Crouching: 2,
+         OnGround: 4,
+         InFluid: 8,
+ ... (699 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L72` → after: `L920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/347.js#L920) · [Before (L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/347.js#L72)

```diff
-     let NZ = {};
+     let nB = new Uint8Array(0);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L75` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/347.js#L923) · [Before (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/347.js#L75)

```diff
-       return NZ[ZZ]
+       return nB.buffer !== hh.buffer && (nB = new Uint8Array(hh.buffer)), nB
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L79-L80` → after: `L926-L929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L926-L929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/347.js#L926-L929) · [Before (L79-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/347.js#L79-L80)

```diff
-     function CZ(ZZ) {
-       return IZ.add(ZZ)
+     function WB(hh, bh, Bh) {
+       const xh = hh.wW(66, bh, 4);
+       if (xh < 0) return !1;
+       return hh.view.setUint8(xh + 0, Bh), !0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L83-L156` → after: `L932-L936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L932-L936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/347.js#L932-L936) · [Before (L83-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/347.js#L83-L156)

```diff
-     function KZ(ZZ) {
-       IZ.callEach(ZZ, "a roster listener")
-     }(0, yZ.n)(GZ.Z, (ZZ => {
-       const fZ = (0, pZ.g)(GZ.Z, ZZ);
-       if (void 0 === fZ) return;
-       const QZ = fZ.Ms.some((ZZ => {
-           let {
-             Xs: fZ,
-             ds: QZ
-           } = ZZ;
-           return null !== QZ && rZ.has(fZ) && rZ.getName(fZ) !== QZ
-         })),
-         {
-           added: sZ,
-           removed: yZ,
-           settingChanges: NZ
- ... (58 more removed lines; see GitHub link above)
+     function TB(hh, bh, Bh) {
+       const xh = hh.wW(67, bh, 4);
+       if (xh < 0) return !1;
+       return hh.view.setUint32(xh + 0, Bh, !0), !0
+     }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L158-L201` → after: `L938-L942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L938-L942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/347.js#L938-L942) · [Before (L158-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/347.js#L158-L201)

```diff
-     function gZ(ZZ) {
-       const fZ = ZZ.host(),
-         QZ = [],
-         aZ = [NaN, NaN, NaN];
-       let GZ = Number.MAX_SAFE_INTEGER,
-         pZ = !1;
-       if (null !== fZ && void 0 !== fZ && fZ.isCoreRunning)
-         if (fZ.api.readPosition(fZ.api.localId, aZ)) {
-           pZ = fZ.chunks.isLoaded(aZ[0], aZ[1], aZ[2]);
-           const ZZ = fZ.api.apiView;
-           GZ = Math.max(Math.abs(sZ.t.localVel(ZZ, 0, 0)), Math.abs(sZ.t.localVel(ZZ, 0, 1)), Math.abs(sZ.t.localVel(ZZ, 0, 2))), pZ || QZ.push("the player's chunk isn't stored")
-         } else QZ.push("the local player hasn't spawned");
-       else QZ.push("no game session");
-       const yZ = ZZ.header();
-       let gZ = !0;
-       if (ZZ.rendererBound()) {
- ... (28 more removed lines; see GitHub link above)
+     function HB(hh, bh, Bh) {
+       const xh = hh.wW(68, bh, 4);
+       if (xh < 0) return !1;
+       return hh.view.setUint8(xh + 0, Bh), !0
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L203-L273` → after: `L944-L1429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L944-L1429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/347.js#L944-L1429) · [Before (L203-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/347.js#L203-L273)

```diff
-     function CZ(ZZ) {
-       const fZ = () => {
-           const ZZ = (0, yZ.h)();
-           return null !== ZZ && void 0 !== ZZ && ZZ.isCoreRunning ? ZZ : null
-         },
-         QZ = [0, 0, 0];
-       return {
-         loadState: () => {
-           const QZ = gZ({
-               host: yZ.h,
-               ...ZZ
-             }),
-             aZ = fZ(),
-             [GZ, pZ, rZ] = QZ.playerPosition;
-           let NZ = 0;
-           if (aZ && Number.isFinite(GZ) && Number.isFinite(pZ) && Number.isFinite(rZ))
- ... (55 more removed lines; see GitHub link above)
+     function tB(hh, bh, Bh, xh) {
+       const Vh = hh.wW(69, bh, 4 + xh.length);
+       if (Vh < 0) return !1;
+       const kh = hh.view;
+       return kh.setUint8(Vh + 0, Bh), oB(kh).set(xh, kh.byteOffset + Vh + 4), !0
+     }
+ 
+     function fB(hh, bh, Bh, xh, Vh) {
+       const kh = hh.wW(128, bh, 4 + Vh.length);
+       if (kh < 0) return !1;
+       const Oh = hh.view;
+       return Oh.setUint8(kh + 0, Bh), Oh.setUint16(kh + 2, xh, !0), oB(Oh).set(Vh, Oh.byteOffset + kh + 4), !0
+     }
+ 
+     function XB(hh, bh, Bh) {
+       const xh = hh.wW(131, bh, 4);
+ ... (470 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/348.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/348.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934)

#### 1. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L4-L9` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/348.js#L4-L8) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/348.js#L4-L9)

```diff
-   44908: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       iconPackKib: () => CZ,
-       loadIconPack: () => rZ,
-       packedBlockTexture: () => gZ,
-       packedItemSprite: () => IZ
+   44414: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => Zh,
+       c: () => vh,
+       f: () => Oh
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L11-L13` → after: `L10-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L10-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/348.js#L10-L35) · [Before (L11-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/348.js#L11-L13)

```diff
-     let aZ = null,
-       sZ = null,
-       GZ = null;
+     var xh = Bh(44417),
+       Vh = Bh(8389),
+       kh = Bh(44424);
+ 
+     function Oh(hh) {
+       return hh.payloadKind === Vh.Bc.Msgpack ? (0, xh.e)(hh.payload) : void 0
+     }
+ 
+     function vh(hh, bh) {
+       if (bh.payloadKind === Vh.Bc.Bytes || bh.payloadKind === Vh.Bc.MsgpackBin) return (0, kh.e)(hh, bh.payload)
+     }
+ 
+     function Zh(hh) {
+       return null !== hh && "object" === typeof hh
+     }
+   },
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L18-L55` → after: `L50-L448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L50-L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/348.js#L50-L448) · [Before (L18-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/348.js#L18-L55)

```diff
-       const ZZ = "static/media/iconpack.edc28d1e9c454a49.bin";
-       return GZ ??= (async () => {
-         const fZ = await fetch(`${QZ.p}${ZZ}`, {
-           priority: "low"
-         });
-         if (!fZ.ok) throw new Error(`HTTP ${fZ.status}`);
-         const GZ = await fZ.blob(),
-           pZ = new DataView(await GZ.slice(0, 4).arrayBuffer()).getUint32(0, !0),
-           yZ = JSON.parse(await GZ.slice(4, 4 + pZ).text());
-         let rZ = 4 + pZ;
-         const NZ = ZZ => {
-             const fZ = new Map;
-             for (const [QZ, aZ] of ZZ) fZ.set(QZ, {
-               start: rZ,
-               end: rZ + aZ
-             }), rZ += aZ;
- ... (22 more removed lines; see GitHub link above)
+       return 0 !== Zh
+     }
+ 
+     function Wh(hh) {
+       return Oh.add(hh), () => {
+         Oh.delete(hh)
+       }
+     }
+ 
+     function Th(hh) {
+       return vh.add(hh), () => {
+         vh.delete(hh)
+       }
+     }
+     const Hh = "A raw message listener threw";
+ 
+ ... (383 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L59-L60` → after: `L452-L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L452-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/348.js#L452-L510) · [Before (L59-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/348.js#L59-L60)

```diff
-       return NZ("blocks", ZZ, fZ)
-     }
+       const Bh = new kh(bh),
+         Vh = (0, xh.mb)(hh, Bh);
+       return Bh.end(), Vh
+     }
+   },
+   44411: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       D: () => Vh,
+       H: () => vh,
+       L: () => Th,
+       N: () => Qh,
+       P: () => Yh,
+       T: () => Ch,
+       X: () => nh,
+       Z: () => oh,
+       bb: () => Lh,
+ ... (43 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L63-L67` → after: `L513-L1136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L513-L1136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/348.js#L513-L1136) · [Before (L63-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/348.js#L63-L67)

```diff
-       return NZ("items", ZZ, fZ)
-     }
- 
-     function CZ() {
-       return null === aZ ? 0 : Math.round(aZ.size / 1024)
+       switch (hh) {
+         case xh:
+           return function(hh) {
+             return {
+               hx: Uh(hh),
+               Vx: hh.float(),
+               kx: hh.long()
+             }
+           }(bh);
+         case Vh:
+           return function(hh) {
+             return {
+               XV: Nh(hh),
+               KV: Nh(hh)
+             }
+           }(bh);
+ ... (608 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/349.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/349.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab)

#### 1. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L4)

```diff
-   45062: (ZZ, fZ, QZ) => {
+   44712: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L6` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L6-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L6-L11) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L6)

```diff
-       c: () => Df
+       e: () => Vh,
+       f: () => Kh,
+       i: () => Xh,
+       k: () => fh,
+       n: () => th,
+       o: () => Th
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L8-L122` → after: `L13-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L13-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L13-L22) · [Before (L8-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L8-L122)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(92),
-       GZ = QZ(1360),
-       pZ = QZ.n(GZ),
-       yZ = QZ(4775),
-       rZ = QZ(42606),
-       NZ = QZ(1509),
-       gZ = QZ(39628),
-       IZ = QZ(2269),
-       CZ = QZ(45070),
-       KZ = QZ(45008),
-       vZ = QZ(1909),
-       uZ = QZ(1794),
-       qZ = QZ(1829),
-       zZ = QZ(45078),
-       hZ = QZ(44994),
- ... (99 more removed lines; see GitHub link above)
+     const xh = 4,
+       Vh = 1e4;
+     let kh = 0,
+       Oh = 0,
+       vh = 0,
+       Zh = 0,
+       Rh = 0,
+       nh = 0,
+       oh = !1;
+     const Wh = [];
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L125-L146` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L25) · [Before (L125-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L125-L146)

```diff
-       let {
-         friend: fZ
-       } = ZZ;
-       const QZ = (0, aZ.useRef)(null);
-       return (0, aZ.useEffect)((() => () => {
-         AZ.e.release(QZ)
-       }), []), (0, eZ.jsx)("button", {
-         ref: QZ,
-         type: "button",
-         className: "AchievementFriendName",
-         [AZ.f]: !0,
-         onClick: () => {
-           const ZZ = (0, bZ.c)(fZ.achName);
-           AZ.e.toggle(QZ, {
-             playerSocialPreview: null !== ZZ && void 0 !== ZZ ? ZZ : EZ(fZ),
-             isFriend: !0,
- ... (6 more removed lines; see GitHub link above)
+       Wh.push(hh), Hh()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L149-L158` → after: `L28-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L28-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L28-L43) · [Before (L149-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L149-L158)

```diff
-     function EZ(ZZ) {
-       return {
-         isError: !1,
-         name: ZZ.achName,
-         urlId: ZZ.achUrlId,
-         ranks: [],
-         cosmetics: {},
-         nameColour: oZ.e,
-         location: {
-           status: "offline"
+     function Hh() {
+       if (!oh) {
+         oh = !0;
+         try {
+           for (; nh < xh && Wh.length > 0;) {
+             const hh = Wh.shift();
+             nh++;
+             let bh = !1;
+             const Bh = () => {
+                 bh || (bh = !0, clearTimeout(xh), nh--, Hh())
+               },
+               xh = setTimeout(Bh, Vh);
+             hh(Bh)
+           }
+         } finally {
+           oh = !1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L309-L358` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L48-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L48-L50) · [Before (L309-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L309-L358)

```diff
-     function OZ(ZZ) {
-       let {
-         view: fZ,
-         next: QZ,
-         onPick: aZ
-       } = ZZ;
-       const {
-         t: sZ,
-         selectedLanguage: GZ
-       } = (0, NZ.J)(), yZ = null === fZ.unlockedAt, rZ = yZ ? (0, kZ.P)(sZ, GZ.code, fZ.xp) : fZ.undated ? sZ("achievements:earned") : (0, kZ.c)(GZ.code, fZ.unlockedAt);
-       return (0, eZ.jsxs)("button", {
-         type: "button",
-         className: pZ()("AchievementCabinetTier", (0, hZ.f)(fZ.difficulty), {
-           Locked: yZ,
-           Next: QZ
-         }),
- ... (34 more removed lines; see GitHub link above)
+     function th(hh, bh) {
+       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       kh += Bh, Oh += Bh * hh, vh += Bh * bh
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L361-L381` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L53-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L53-L54) · [Before (L361-L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L361-L381)

```diff
-     function FZ(ZZ) {
-       let {
-         text: fZ
-       } = ZZ;
-       return (0, eZ.jsx)(uZ.h, {
-         delayShow: 0,
-         tapToggles: !0,
-         edgeGap: 8,
-         tooltipInner: (0, eZ.jsx)("div", {
-           className: "CircleInfoTooltip",
-           children: fZ
-         }),
-         children: (0, eZ.jsx)("button", {
-           type: "button",
-           className: "AchievementCabinetDetailCountsIn",
-           "aria-label": fZ,
- ... (5 more removed lines; see GitHub link above)
+     function fh() {
+       Zh++
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L384-L417` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L57-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L57-L58) · [Before (L384-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L384-L417)

```diff
-     function TZ(ZZ) {
-       let {
-         badge: fZ,
-         snapshot: QZ,
-         save: sZ
-       } = ZZ;
-       const {
-         t: GZ
-       } = (0, NZ.J)(), [pZ, yZ] = (0, aZ.useState)(!1), gZ = (0, HZ.f)(), [IZ, CZ] = (0, aZ.useState)(null), zZ = ZZ => (0, KZ.d)(fZ, ZZ), hZ = QZ.showcase.some(zZ), oZ = !hZ && QZ.showcase.length >= rZ.c;
-       return (0, eZ.jsxs)(eZ.Fragment, {
-         children: [(0, eZ.jsx)(uZ.h, {
-           tooltipInner: GZ("achievements:showcaseFull"),
-           hideTooltip: !oZ,
-           children: (0, eZ.jsxs)(vZ.U, {
-             className: "AchievementCabinetDetailAction",
-             active: hZ,
- ... (18 more removed lines; see GitHub link above)
+     function Xh() {
+       Rh++
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L479-L487` → after: `L61-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L61-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L61-L68) · [Before (L479-L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L479-L487)

```diff
-     function lZ(ZZ, fZ) {
-       let {
-         endsIn: QZ = null,
-         ...aZ
-       } = ZZ, {
-         endsIn: sZ = null,
-         ...GZ
-       } = fZ;
-       return (0, RZ.fd)(aZ, GZ) && (0, RZ.fd)(QZ, sZ)
+     function Kh() {
+       return {
+         keptImages: kh,
+         keptImageKiB: Math.round(Oh / 1024),
+         keptDecodedKiB: Math.round(vh / 1024),
+         imageRedecodes: Zh,
+         imageRedecodeFailures: Rh
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L489` → after: `L70-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L70-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L70-L88) · [Before (L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L489)

```diff
-     var xZ = QZ(45015);
+   },
+   44604: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Ch,
+       f: () => Wh,
+       j: () => mh,
+       l: () => lh,
+       p: () => wh,
+       t: () => ih
+     });
+     var xh = Bh(872),
+       Vh = Bh(19),
+       kh = Bh(23),
+       Oh = Bh(6490),
+       vh = Bh(1594),
+       Zh = Bh(39642),
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L491-L558` → after: `L90-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L90-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L90-L100) · [Before (L491-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L491-L558)

```diff
-     function wZ(ZZ) {
-       let {
-         snapshot: fZ,
-         set: QZ,
-         badges: aZ,
-         summary: sZ,
-         retiresAtMs: GZ,
-         nowMs: yZ,
-         rarities: rZ,
-         picked: gZ,
-         onPick: IZ,
-         dragProps: CZ,
-         sectionRef: KZ
-       } = ZZ;
-       const {
-         t: vZ,
- ... (52 more removed lines; see GitHub link above)
+     function Wh() {
+       var hh;
+       const bh = (0, Oh.D)(),
+         Bh = function(hh, bh) {
+           return {
+             sampleCount: hh.antiAliasing ? 4 : 1,
+             n: (0, Oh.y)(hh.pixelScale, bh),
+             pixelated: (0, Oh.v)(hh.pixelSmoothing)
+           }
+         }(Vh.d.get("clientEscMenuOptions"), bh);
+       return Bh.sampleCount > 1 && (0, Zh.d)() && (Bh.sampleCount = 1), Bh.n = null !== (hh = (0, Zh.B)()) && void 0 !== hh ? hh : Bh.n, xh.h.includes((0, nh.getSoftwareRenderer)()) && (Bh.sampleCount = 1, Bh.n = Math.max(Bh.n, (0, Oh.y)(oh.t.pixelScale, bh))), Bh
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L561-L609` → after: `L107-L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L107-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L107-L108) · [Before (L561-L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L561-L609)

```diff
-     function jZ(ZZ) {
-       let {
-         groups: fZ,
-         rarities: QZ,
-         picked: aZ,
-         onPick: sZ,
-         dragProps: GZ
-       } = ZZ;
-       const {
-         t: pZ,
-         selectedLanguage: yZ
-       } = (0, NZ.J)();
-       return (0, eZ.jsxs)("section", {
-         className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
-         children: [(0, eZ.jsx)("div", {
-           className: "AchievementCabinetShelfLabel",
- ... (33 more removed lines; see GitHub link above)
+     function Xh() {
+       for (const hh of th) hh()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L614-L663` → after: `L111-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L111-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L111-L116) · [Before (L614-L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L614-L663)

```diff
-     function ff(ZZ) {
-       let {
-         tabs: fZ,
-         onPick: QZ
-       } = ZZ;
-       const sZ = (0, aZ.useRef)(null),
-         GZ = fZ.map((ZZ => ZZ.value)).join(),
-         {
-           before: yZ,
-           after: rZ
-         } = (0, IZ.k)(sZ, "x", GZ),
-         NZ = (ZZ, fZ) => {
-           const QZ = sZ.current,
-             aZ = ZZ * QZ.clientWidth * .75,
-             GZ = (0, IZ.i)(QZ, "x", QZ.scrollLeft + aZ),
-             pZ = ZZ < 0 ? QZ.firstElementChild : QZ.lastElementChild;
- ... (34 more removed lines; see GitHub link above)
+     function Kh() {
+       if (null === Th) {
+         const hh = document.createElement("div");
+         hh.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", hh.setAttribute("aria-hidden", "true"), document.body.append(hh), Hh = hh, Th = new Oh.c(hh, Xh)
+       }
+       return Th
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L667-L685` → after: `L120-L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L120-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L120-L122) · [Before (L667-L685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L667-L685)

```diff
-       let {
-         direction: fZ,
-         onClick: QZ
-       } = ZZ;
-       const {
-         t: aZ
-       } = (0, NZ.J)();
-       return (0, eZ.jsx)("button", {
-         type: "button",
-         className: pZ()("AchievementSetPickerArrow", fZ < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
-         "aria-label": aZ(fZ < 0 ? "achievements:setsBack" : "achievements:setsMore"),
-         "data-pad-ignore": !0,
-         onClick: ZZ => {
-           QZ(fZ, ZZ.currentTarget)
-         },
-         children: (0, eZ.jsx)(qZ.d, {
- ... (3 more removed lines; see GitHub link above)
+       const bh = (0, Oh.j)(),
+         [Bh, xh] = Kh().size(bh);
+       return (0, Oh.h)(Bh, xh, bh, hh.n)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L691` → after: `L126-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L126-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L126-L131) · [Before (L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L691)

```diff
-       return ZZ.classList.contains(sf)
+       var bh, Bh, xh, Vh;
+       const kh = (0, Oh.j)(),
+         [Zh, Rh] = Kh().size(kh);
+       if (Zh <= 0 || Rh <= 0) return null;
+       const nh = (0, Oh.h)(Zh, Rh, kh, Wh().n);
+       return (0, Oh.g)(hh, nh), hh.style.left = `${null!==(bh=null===(Bh=fh)||void 0===Bh?void 0:Bh.rect.left)&&void 0!==bh?bh:0}px`, hh.style.top = `${null!==(xh=null===(Vh=fh)||void 0===Vh?void 0:Vh.rect.top)&&void 0!==xh?xh:0}px`, (0, vh.Rb)(hh.style, fh), nh
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L695-L703` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L135) · [Before (L695-L703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L695-L703)

```diff
-       ZZ.classList.remove(sf), ZZ.style.flexBasis = ""
-     }
- 
-     function yf(ZZ, fZ, QZ) {
-       const aZ = function(ZZ, fZ, QZ) {
-         const aZ = ZZ.scrollHeight - fZ.offsetHeight - QZ;
-         return ZZ.scrollTop + ZZ.clientHeight - aZ
-       }(ZZ, fZ, QZ);
-       return aZ <= 0 ? null : Math.max(0, Math.ceil(aZ - QZ))
+       fh = hh, Kh(), (0, vh.Lb)(Hh.style, hh, ""), Xh()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L707-L748` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L139) · [Before (L707-L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L707-L748)

```diff
-       null !== fZ ? (ZZ.classList.add(sf), ZZ.style.flexBasis = `${fZ}px`) : pf(ZZ)
-     }
- 
-     function Nf(ZZ, fZ, QZ) {
-       if (!Gf(fZ)) return;
-       const aZ = yf(ZZ, fZ, QZ);
-       (null === aZ || aZ < fZ.offsetHeight) && rf(fZ, aZ)
-     }
- 
-     function gf(ZZ, fZ, QZ) {
-       const sZ = (0, aZ.useRef)(null),
-         GZ = (0, aZ.useCallback)((() => parseFloat(getComputedStyle(fZ.current).rowGap) || 0), [fZ]),
-         pZ = (0, aZ.useCallback)((() => {
-           var fZ, QZ, aZ;
-           fZ = ZZ.current, QZ = sZ.current, aZ = GZ(), QZ.offsetHeight > 0 && rf(QZ, yf(fZ, QZ, aZ))
-         }), [ZZ, GZ]),
- ... (26 more removed lines; see GitHub link above)
+       hh.style.imageRendering = (0, Oh.F)(bh.pixelated)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L789-L791` → after: `L143-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L143-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L143-L149) · [Before (L789-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L789-L791)

```diff
-       return {
-         state: ZZ,
-         effect: fZ
+       const Bh = (0, kh.m)("appManagerUpdated|clientEscMenuOptions", (() => {
+           Ch(hh, Wh()), bh()
+         })),
+         xh = (0, Zh.M)(bh),
+         Vh = (0, Rh.r)(bh);
+       return Kh(), th.add(bh), () => {
+         Bh(), xh(), Vh(), th.delete(bh)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L794-L804` → after: `L152-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L152-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L152-L189) · [Before (L794-L804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L794-L804)

```diff
- 
-     function Af(ZZ) {
-       return bf(nf, "dragging" === ZZ.phase ? {
-         type: "cancel"
-       } : "pending" === ZZ.phase ? {
-         type: "release"
-       } : Jf)
-     }
- 
-     function Wf(ZZ, fZ, QZ) {
-       return Math.hypot(fZ - ZZ.startX, QZ - ZZ.startY) > vf
+   },
+   44682: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       B: () => uh,
+       D: () => hb,
+       E: () => rh,
+       d: () => mh,
+       e: () => lh,
+       i: () => jh,
+       l: () => Ch,
+       m: () => Mh,
+       q: () => Qh,
+       s: () => sh,
+       v: () => Ah,
+       x: () => Uh
+     });
+ ... (22 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L806-L808` → after: `L191-L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L191-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L191-L194) · [Before (L806-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L806-L808)

```diff
- 
-     function Sf(ZZ) {
-       return String(ZZ)
+     async function Ch(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xh.I,
+         Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
+       return Lh(await ih(hh, bh), "string" === typeof hh ? hh : null, Bh)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L810-L816` → after: `L196-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L196-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L196-L204) · [Before (L810-L816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L810-L816)

```diff
-     var Lf = QZ(13541);
-     const ef = 600,
-       Mf = 150;
- 
-     function Xf(ZZ, fZ) {
-       var QZ, aZ, sZ;
-       return "off" === (sZ = null === (QZ = document.elementFromPoint(ZZ, fZ)) || void 0 === QZ || null === (aZ = QZ.closest(`[${of}]`)) || void 0 === aZ ? void 0 : aZ.getAttribute(of)) || "row" === sZ ? sZ : null !== sZ && void 0 !== sZ && /^\d+$/.test(sZ) ? Number(sZ) : null
+     async function ih(hh, bh) {
+       if ("string" !== typeof hh) return hh;
+       try {
+         return await bh(hh)
+       } catch (Bh) {
+         throw new lh("fetch", hh, {
+           cause: Bh
+         })
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L820-L828` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L209) · [Before (L820-L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L820-L828)

```diff
-       const fZ = new AbortController;
-       window.addEventListener("click", (QZ => {
-         QZ.target instanceof Node && ZZ.contains(QZ.target) && (QZ.preventDefault(), QZ.stopPropagation()), fZ.abort()
-       }), {
-         capture: !0,
-         signal: fZ.signal
-       }), setTimeout((() => {
-         fZ.abort()
-       }), ef)
+       Yh = hh
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L830-L852` → after: `L211-L222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L211-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L211-L222) · [Before (L830-L852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L830-L852)

```diff
- 
-     function Ef(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-       let yZ, rZ = nf,
-         NZ = 0,
-         gZ = 0,
-         IZ = null,
-         CZ = {
-           x: ZZ.clientX,
-           y: ZZ.clientY
-         },
-         KZ = !1,
-         vZ = !1;
-       const uZ = new AbortController,
-         qZ = ZZ.target instanceof Node && ZZ.target !== fZ ? ZZ.target : null;
-       null === qZ || void 0 === qZ || qZ.addEventListener("touchmove", sZ, {
-         passive: !1,
- ... (7 more removed lines; see GitHub link above)
+     async function Lh(hh, bh, Bh) {
+       const xh = Yh,
+         Vh = null === xh ? 0 : performance.now();
+       let kh, Oh = 0;
+       try {
+         const bh = new Blob([hh.slice()], {
+             type: "image/png"
+           }),
+           Vh = createImageBitmap(bh, {
+             premultiplyAlpha: "none",
+             colorSpaceConversion: "none",
+             imageOrientation: Bh
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L854-L1035` → after: `L224-L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L224-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L224-L227) · [Before (L854-L1035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L854-L1035)

```diff
-           var fZ, QZ, aZ;
-           IZ.moveTo(ZZ.x, ZZ.y);
-           const sZ = Xf(ZZ.x, ZZ.y);
-           return vZ = "number" === typeof sZ || "row" === sZ, "row" === sZ ? null : sZ
-         },
-         hZ = (ZZ, fZ) => {
-           CZ = {
-             x: ZZ,
-             y: fZ
-           }, GZ().over(QZ, zZ())
-         },
-         oZ = ZZ => {
-           const fZ = ZZ - gZ;
-           if (gZ = ZZ, NZ = requestAnimationFrame(oZ), null === aZ || !KZ || vZ) return;
-           const QZ = aZ.getBoundingClientRect(),
-             sZ = aZ.scrollTop;
- ... (166 more removed lines; see GitHub link above)
+         Oh = null === xh ? 0 : performance.now(), kh = await Vh
+       } catch (vh) {
+         throw new lh("decode", null !== bh && void 0 !== bh ? bh : `${hh.byteLength} bytes`, {
+           cause: vh
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1037-L1050` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L229-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L229-L230) · [Before (L1037-L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L1037-L1050)

```diff
-       }), {
-         signal: bZ
-       }), window.addEventListener("contextmenu", (ZZ => {
-         ZZ.preventDefault()
-       }), {
-         capture: !0,
-         signal: bZ
-       }), window.addEventListener("visibilitychange", (() => {
-         document.hidden && cZ({
-           type: "cancel"
-         })
-       }), {
-         signal: bZ
-       }), window.addEventListener("blur", (() => {
+       }
+       if (null !== xh) try {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1052` → after: `L232-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L232-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L232-L238) · [Before (L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L1052)

```diff
-           type: "cancel"
+           url: bh,
+           bytes: hh.byteLength,
+           width: kh.width,
+           height: kh.height,
+           startMs: Vh,
+           returnedMs: Oh,
+           resolvedMs: performance.now()
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1054-L1063` → after: `L240-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L240-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L240-L241) · [Before (L1054-L1063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L1054-L1063)

```diff
-       }), {
-         signal: bZ
-       }), cZ({
-         type: "press",
-         pointerId: ZZ.pointerId,
-         x: ZZ.clientX,
-         y: ZZ.clientY
-       }), {
-         dispatch: cZ,
-         dragging: () => "dragging" === rZ.phase
+       } catch (Zh) {
+         console.warn("an image decode listener threw", Zh)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1066-L1223` → after: `L245-L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L245-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L245-L261) · [Before (L1066-L1223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L1066-L1223)

```diff
- 
-     function tf(ZZ, fZ, QZ) {
-       const [sZ, GZ] = (0, aZ.useState)(null), [pZ, yZ] = (0, aZ.useState)(null), [rZ, NZ] = (0, aZ.useState)((() => window.matchMedia("(pointer: fine)").matches)), gZ = (0, aZ.useRef)(void 0), IZ = (0, aZ.useCallback)((() => {
-         clearTimeout(gZ.current), GZ(null), yZ(null)
-       }), []), CZ = function(ZZ, fZ) {
-         const QZ = (0, aZ.useRef)(fZ);
-         QZ.current = fZ;
-         const sZ = (0, aZ.useRef)(null),
-           GZ = (0, aZ.useCallback)((() => {
-             var ZZ;
-             null === (ZZ = sZ.current) || void 0 === ZZ || ZZ.dispatch({
-               type: "cancel"
-             })
-           }), []);
-         (0, aZ.useEffect)((() => GZ), [GZ]);
-         const pZ = (0, aZ.useRef)({
- ... (142 more removed lines; see GitHub link above)
+     async function ph(hh, bh, Bh) {
+       const xh = URL.createObjectURL(new Blob([hh.slice()], {
+         type: "image/png"
+       }));
+       try {
+         const hh = new Image;
+         return hh.src = xh, await hh.decode(), await createImageBitmap(hh, {
+           premultiplyAlpha: "none",
+           colorSpaceConversion: "none",
+           imageOrientation: Bh
+         })
+       } catch (Vh) {
+         throw new lh("decode", null !== bh && void 0 !== bh ? bh : `${hh.byteLength} bytes`, {
+           cause: Vh
+         })
+       } finally {
+ ... (1 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1226-L1509` → after: `L264-L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L264-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L264-L267) · [Before (L1226-L1509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L1226-L1509)

```diff
-     const Hf = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
-       Pf = .6,
-       Uf = 120,
-       kf = "creatorGames";
- 
-     function Vf(ZZ, fZ) {
-       return fZ.offsetHeight + (parseFloat(getComputedStyle(ZZ).rowGap) || 0)
-     }
- 
-     function Df(ZZ) {
-       let {
-         snapshot: fZ,
-         context: QZ,
-         openOnKey: GZ = null,
-         tabsInMenuBar: vZ
-       } = ZZ;
- ... (268 more removed lines; see GitHub link above)
+     let dh = null;
+     const Ih = new Map;
+     let Jh = 1;
+     const Sh = new Map;
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1512-L1522` → after: `L270-L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L270-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L270-L276) · [Before (L1512-L1522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L1512-L1522)

```diff
-       const [fZ, QZ] = (0, aZ.useState)(null), [sZ, GZ] = (0, aZ.useState)(null);
-       return {
-         claiming: fZ === ZZ,
-         failed: sZ === ZZ,
-         send: fZ => {
-           QZ(ZZ), GZ(null), fZ().catch((fZ => {
-             console.warn("Couldn't claim achievements", fZ), GZ(ZZ)
-           })).finally((() => {
-             QZ((fZ => fZ === ZZ ? null : fZ))
-           }))
-         }
+       if ("undefined" === typeof window) return null;
+       const bh = new URLSearchParams(window.location.search).get(hh);
+       if (null !== bh) return bh;
+       try {
+         return window.localStorage.getItem(hh)
+       } catch {
+         return null
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1608-L1653` → after: `L281-L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L281-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L281-L298) · [Before (L1608-L1653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L1608-L1653)

```diff
-       const {
-         t: ZZ
-       } = (0, pZ.J)();
-       return (0, CZ.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: ZZ("achievements:unverifiedHint"),
-         children: ZZ("achievements:unverified")
-       })
-     }
- 
-     function vZ(ZZ) {
-       let {
-         snapshot: fZ
-       } = ZZ;
-       const {
-         t: QZ,
- ... (30 more removed lines; see GitHub link above)
+       var hh;
+       if (void 0 === (null === (hh = dh) || void 0 === hh ? void 0 : hh.mbh) || (0, nh.k)()) return !1;
+       const bh = ah("labImageLevels");
+       return "on" === bh || "off" === bh ? "on" === bh : (0, Wh.c)()
+     }
+     let gh = !1;
+     async function Fh(hh, bh, Bh) {
+       if (!Nh()) return null;
+       const xh = gh ? null : new Zh.d,
+         Rh = await (0, kh.m)(hh, "flipY" === bh, Bh.bleed, xh).catch((hh => (console.warn("[shellImages] an image's levels couldn't be asked for; it loads as a bitmap", hh), "not_sent")));
+       return "string" === typeof Rh ? (function(hh, bh) {
+         gh || null === bh || (gh = !0, console.warn(`[shellImages] an image loads without its mip levels, which the GPU draws: ${hh} (said once a page)`), (0, Vh.logClientLineFromEveryPage)("image_levels_missing", {
+           ...(0, Oh.d)(),
+           why: hh,
+           site: vh.siteUsed,
+           ...bh.report((0, kh.j)())
+ ... (2 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1674-L1712` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L302) · [Before (L1674-L1712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L1674-L1712)

```diff
-       let {
-         view: fZ
-       } = ZZ;
-       const {
-         t: QZ,
-         selectedLanguage: aZ
-       } = (0, pZ.J)(), sZ = null === fZ.unlockedAt;
-       return (0, CZ.jsxs)(yZ.d, {
-         level: 2,
-         surface: sZ ? "panel" : "card",
-         className: GZ()("AchievementRow", {
-           Locked: sZ
-         }),
-         children: [(0, CZ.jsx)(rZ.d, {
-           className: "AchievementRowIcon",
-           scope: fZ.scope,
- ... (23 more removed lines; see GitHub link above)
+       return Nh() ? qh(hh()) : null
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1729-L1731` → after: `L308-L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L308-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L308-L310) · [Before (L1729-L1731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L1729-L1731)

```diff
-         level: fZ,
-         totalXp: QZ,
-         wide: aZ = !1
+         width: Bh,
+         height: xh,
+         texels: Vh
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1733-L1806` → after: `L312-L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L312-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L312-L317) · [Before (L1733-L1806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L1733-L1806)

```diff
-       const {
-         t: gZ,
-         selectedLanguage: IZ
-       } = (0, pZ.J)();
-       if (!GZ.c) return null;
-       const CZ = IZ.code,
-         KZ = (0, rZ.R)(gZ, CZ, fZ);
-       let vZ;
-       return aZ ? vZ = KZ : void 0 !== QZ && (vZ = gZ("achievements:xp", {
-         xp: QZ.toLocaleString(CZ)
-       })), (0, NZ.jsxs)("div", {
-         className: sZ()("AchievementLevelChip", {
-           Wide: aZ
-         }),
-         title: KZ,
-         children: [(0, NZ.jsxs)("span", {
- ... (58 more removed lines; see GitHub link above)
+       if (void 0 === (null === (bh = dh) || void 0 === bh ? void 0 : bh.mbh)) return null;
+       const kh = Jh++;
+       return dh.mbh(kh, Bh, xh, Vh), {
+         id: kh,
+         width: Bh,
+         height: xh
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1810-L1821` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L320-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L320-L322) · [Before (L1810-L1821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L1810-L1821)

```diff
-   },
-   45049: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => IZ,
-       f: () => gZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(1957),
-       GZ = QZ(1428),
-       pZ = QZ(42612);
-     let yZ = 0;
-     const rZ = new Set;
+     const zh = new Map,
+       ch = new Map;
+     let Dh = null;
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1824-L1825` → after: `L325-L330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L325-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L325-L330) · [Before (L1824-L1825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L1824-L1825)

```diff
-       yZ = ZZ;
-       for (const fZ of rZ) fZ()
+       var bh;
+       if (dh = hh, null !== hh) {
+         null === (bh = hh.TE) || void 0 === bh || bh.call(hh, yh), Nh() && (0, kh.w)();
+         for (const [bh, Bh] of Ih) eh(hh, bh, Bh);
+         Ih.clear()
+       }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1828-L1851` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L333-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L333-L334) · [Before (L1828-L1851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L1828-L1851)

```diff
-     function gZ() {
-       const [ZZ, fZ] = (0, aZ.useState)(yZ > 0);
-       return (0, aZ.useEffect)((() => {
-         const ZZ = () => {
-           fZ(yZ > 0)
-         };
-         return ZZ(), rZ.add(ZZ), () => {
-           rZ.delete(ZZ)
-         }
-       }), []), ZZ
-     }
-     async function IZ(ZZ) {
-       NZ(yZ + 1);
-       try {
-         const fZ = {
-             achKeys: [...ZZ]
- ... (8 more removed lines; see GitHub link above)
+     function eh(hh, bh, Bh) {
+       Sh.has(bh) && void 0 !== hh.yE ? hh.yE(bh, Bh) : hh.XE(bh, Bh)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1862-L1867` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L338) · [Before (L1862-L1867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L1862-L1867)

```diff
-       let QZ = 0;
-       for (const GZ in ZZ.unlocks) {
-         var sZ;
-         (null === (sZ = (0, aZ.i)(GZ)) || void 0 === sZ ? void 0 : sZ.scope) === fZ && QZ++
-       }
-       return QZ
+       dh ? eh(dh, hh, bh) : Ih.set(hh, bh)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1871-L1912` → after: `L342-L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L342-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L342-L343) · [Before (L1871-L1912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L1871-L1912)

```diff
-       const {
-         creatorSet: fZ
-       } = ZZ, QZ = [];
-       if (fZ) {
-         const {
-           scope: GZ,
-           name: pZ
-         } = fZ.game, yZ = fZ.achievements.map((fZ => {
-           const QZ = (0, aZ.e)(GZ, fZ.id),
-             sZ = Object.hasOwn(ZZ.unlocks, QZ) ? ZZ.unlocks[QZ] : null,
-             pZ = Object.hasOwn(ZZ.counters, QZ) ? ZZ.counters[QZ] : 0;
-           return {
-             key: QZ,
-             scope: GZ,
-             id: fZ.id,
-             title: fZ.title,
- ... (26 more removed lines; see GitHub link above)
+       const bh = Sh.get(hh);
+       void 0 !== bh && (bh.wanted = !0, Ph(hh, bh))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1916-L1922` → after: `L347-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L347-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L347-L385) · [Before (L1916-L1922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L1916-L1922)

```diff
-       const QZ = (0, aZ.i)(fZ);
-       if (!QZ || !(0, aZ.f)(QZ.scope)) return null;
-       const [sZ] = GZ(ZZ), pZ = null !== sZ && void 0 !== sZ && sZ.current && sZ.scope === QZ.scope ? sZ.achievements.find((ZZ => ZZ.key === fZ)) : void 0;
-       return pZ ? {
-         ...pZ,
-         gameName: sZ.name
-       } : null
+       if (bh.trying || !bh.wanted || Sh.get(hh) !== bh) return;
+       const Bh = function(hh) {
+         const bh = null === hh.rederive && "function" === typeof Image && "undefined" !== typeof URL && "function" === typeof URL.createObjectURL,
+           Bh = bh && hh.failures >= wh && hh.failures % 2 === 0 ? "image" : "blob";
+         if (hh.unsettled[Bh] < Kh) return Bh;
+         const xh = "image" === Bh ? "blob" : "image";
+         return ("blob" === xh || bh) && hh.unsettled[xh] < Kh ? xh : null
+       }(bh);
+       null !== Bh ? (bh.trying = !0, (0, oh.o)((xh => {
+         Sh.get(hh) === bh && bh.wanted ? function(hh, bh, Bh, xh) {
+           bh.unsettled[Bh]++;
+           let Vh = !1;
+           const kh = setTimeout((() => {
+               vh(new Error(`unsettled after ${Xh} ms`))
+             }), Xh),
+             Oh = () => !Vh && (Vh = !0, clearTimeout(kh), bh.trying = !1, xh(), !0),
+ ... (23 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1937-L1964` → after: `L389-L390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L389-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L389-L390) · [Before (L1937-L1964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L1937-L1964)

```diff
-       const {
-         userContext: ZZ,
-         isUserContextUpdating: fZ
-       } = (0, GZ.d)(), [QZ, rZ] = (0, aZ.useState)(null);
-       return (0, aZ.useEffect)((() => {
-         if (fZ) return;
-         let QZ = !0;
-         return rZ(null),
-           function(ZZ, fZ) {
-             var QZ;
-             if ((null === (QZ = yZ) || void 0 === QZ ? void 0 : QZ.userContext) === ZZ && fZ - yZ.requestedAtMs < pZ) return yZ.response;
-             const aZ = sZ.c.makeSocialApiRequest("/social/get-friends-achievements", ZZ, {}),
-               GZ = {
-                 userContext: ZZ,
-                 response: aZ,
-                 requestedAtMs: fZ
- ... (12 more removed lines; see GitHub link above)
+       var hh;
+       return "function" === typeof(null === (hh = dh) || void 0 === hh ? void 0 : hh.wbh)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1968-L1973` → after: `L393-L397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L393-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L393-L397) · [Before (L1968-L1973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L1968-L1973)

```diff
-     function gZ(ZZ, fZ) {
-       if (NZ) return NZ(fZ);
-       const QZ = {
-         achKey: fZ
-       };
-       return sZ.c.makeSocialApiRequest("/social/get-achievement-friends", ZZ, QZ).then((ZZ => ZZ.achFriends))
+     function Uh(hh, bh, Bh) {
+       const xh = dh;
+       if (void 0 === (null === xh || void 0 === xh ? void 0 : xh.wbh)) return null;
+       const Vh = Jh++;
+       return xh.wbh(Vh, bh, Bh, hh), Vh
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1997-L2010` → after: `L400-L437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L400-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L400-L437) · [Before (L1997-L2010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L1997-L2010)

```diff
-     function CZ(ZZ, fZ) {
-       const [QZ, pZ] = (0, aZ.useState)(null), yZ = (0, aZ.useRef)(ZZ);
-       (0, aZ.useEffect)((() => {
-         yZ.current = ZZ
-       }), [ZZ]);
-       const gZ = (0, NZ.c)(),
-         IZ = (0, aZ.useMemo)((() => {
-           var fZ;
-           if (null === ZZ || void 0 === ZZ || !ZZ.achView || !ZZ.achAll) return null;
-           const aZ = (null === QZ || void 0 === QZ ? void 0 : QZ.over) === ZZ ? QZ : null,
-             pZ = null === (fZ = ZZ.achOwnClaimable) || void 0 === fZ ? void 0 : fZ.filter((ZZ => !(null !== aZ && void 0 !== aZ && aZ.claimed.includes(ZZ))));
-           let yZ;
-           if (pZ && ZZ.achOwnAll) yZ = function(ZZ, fZ, QZ, aZ) {
-             var pZ;
+     function Ah(hh, bh, Bh, xh) {
+       const Vh = Jh++;
+       if ((0, nh.k)()) {
+         const kh = hh.width * hh.height * 4;
+         Sh.set(Vh, {
+           bytes: bh,
+           rederive: Bh,
+           decodedBytes: kh,
+           url: xh,
+           orientation: "none",
+           wanted: !1,
+           trying: !1,
+           unsettled: {
+             blob: 0,
+             image: 0
+           },
+ ... (22 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L2012` → after: `L439-L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L439-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L439-L441) · [Before (L2012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L2012)

```diff
-               ...fZ.achClaims
+               key: Vh,
+               holders: new Set([xh]),
+               loaded: Eh(hh, bh, Bh, !0)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L2014-L2071` → after: `L443-L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L443-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L443-L447) · [Before (L2014-L2071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L2014-L2071)

```diff
-             for (const sZ of Object.keys(fZ.achUnlocks)) Object.hasOwn(yZ, sZ) || QZ.includes(sZ) || (yZ[sZ] = 0);
-             return (0, GZ.d)({
-               hasRecord: (null !== (pZ = ZZ.achView.achXp) && void 0 !== pZ ? pZ : 0) > 0 || Object.keys(fZ.achUnlocks).length > 0,
-               releasedScopes: ZZ.achReleasedScopes,
-               scopes: [],
-               rewardScopes: [],
-               unlocks: fZ.achUnlocks,
-               claims: yZ,
-               counters: fZ.achCounters,
-               showcase: ZZ.achView.achShowcase,
-               creatorGames: [],
-               creatorSet: null,
-               companions: {}
-             }, sZ.e, aZ)
-           }(ZZ, ZZ.achOwnAll, pZ, gZ);
-           else {
- ... (42 more removed lines; see GitHub link above)
+             return zh.set(Vh, kh), kh.loaded.then((hh => {
+               ch.set(hh.id, kh)
+             }), (() => {
+               zh.get(Vh) === kh && zh.delete(Vh)
+             })), kh.loaded
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L2073-L2089` → after: `L449-L490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L449-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L449-L490) · [Before (L2073-L2089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L2073-L2089)

```diff
-         };
-       return {
-         snapshot: IZ,
-         saveShowcase: async ZZ => {
-           const QZ = await fZ.saveShowcase(ZZ);
-           CZ((ZZ => ({
-             ...ZZ,
-             showcase: QZ
-           })))
-         },
-         claims: {
-           claim: KZ,
-           claimAll: () => {
-             var ZZ;
-             return KZ(null !== (ZZ = null === IZ || void 0 === IZ ? void 0 : IZ.claimable) && void 0 !== ZZ ? ZZ : [])
-           }
- ... (1 more removed lines; see GitHub link above)
+           if (kh.holders.has(xh)) return null;
+           return kh.holders.add(xh), kh.loaded.catch((() => Eh(hh, bh, Bh, !0)))
+         }(bh, Bh, Vh, hh);
+         if (null !== xh) return xh
+       }
+       return Eh(bh, Bh, Vh, kh, Oh)
+     }
+     async function Eh(hh, bh, Bh, xh) {
+       let Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+       const kh = "string" === typeof hh ? hh : null,
+         Oh = await ih(hh, bh),
+         vh = null === Vh ? null : await Fh(Oh, Bh, Vh);
+       if (null !== vh) return vh;
+       const Zh = await Lh(Oh, kh, Bh),
+         {
+           width: Wh,
+ ... (26 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L2101-L2105` → after: `L494-L496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L494-L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L494-L496) · [Before (L2101-L2105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L2101-L2105)

```diff
-     function pZ() {
-       const [ZZ, fZ] = (0, aZ.useState)(GZ.x);
-       return (0, aZ.useEffect)((() => (0, sZ.d)((() => {
-         fZ((0, GZ.x)())
-       }))), []), ZZ
+     function uh(hh, bh) {
+       const Bh = ch.get(bh);
+       void 0 !== Bh && (!Bh.holders.delete(hh) || Bh.holders.size > 0) || bb(bh)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L2115-L2202` → after: `L500-L514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L500-L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/349.js#L500-L514) · [Before (L2115-L2202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/349.js#L2115-L2202)

```diff
-       let {
-         pages: fZ,
-         bodyRef: QZ,
-         innerRef: sZ,
-         tabsRef: GZ,
-         mountedCount: pZ,
-         lastMounted: yZ,
-         placeFocused: rZ
-       } = ZZ;
-       const NZ = (0, aZ.useRef)(new Map),
-         [gZ, IZ] = (0, aZ.useState)(null),
-         CZ = (0, aZ.useRef)(gZ),
-         KZ = (0, aZ.useRef)(0),
-         [vZ, uZ] = (0, aZ.useState)(fZ[0]),
-         qZ = null !== gZ && void 0 !== gZ ? gZ : fZ.includes(vZ) ? vZ : fZ[0],
-         zZ = (0, aZ.useRef)(rZ);
- ... (72 more removed lines; see GitHub link above)
+       const bh = ch.get(hh);
+       void 0 !== bh && bh.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${hh} is shared: releaseHeldImage releases it once its last holder does`) : bb(hh)
+     }
+ 
+     function bb(hh) {
+       var bh;
+       const Bh = ch.get(hh);
+       void 0 !== Bh && (ch.delete(hh), zh.get(Bh.key) === Bh && zh.delete(Bh.key)),
+         function(hh) {
+           const bh = Sh.get(hh);
+           void 0 !== bh && (Sh.delete(hh), (0, oh.n)(bh.bytes.byteLength, bh.decodedBytes, -1))
+         }(hh);
+       const xh = Ih.get(hh);
+       if (xh) return xh.close(), void Ih.delete(hh);
+       null === (bh = dh) || void 0 === bh || bh.f6(hh)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/350.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/350.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L4` → after: `L4-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L4-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/350.js#L4-L146) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/350.js#L4)

```diff
-   45105: (ZZ, fZ, QZ) => {
+   44799: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => Wh,
+       f: () => Zh,
+       h: () => nh
+     });
+     var xh = Bh(2647),
+       Vh = Bh(1587),
+       kh = Bh(44411),
+       Oh = Bh(44414),
+       vh = Bh(44431);
+     const Zh = new class {
+       constructor() {
+         this.members = new Map
+       }
+       apply(hh) {
+ ... (127 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L6-L9` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/350.js#L148) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/350.js#L6-L9)

```diff
-       AchievementsMenuBody: () => SZ,
-       AchievementsTabLabel: () => nZ,
-       AchievementsTabShown: () => AZ,
-       default: () => cZ
+       packetTapSource: () => Wh
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L11-L204` → after: `L150-L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L150-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/350.js#L150-L274) · [Before (L11-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/350.js#L11-L204)

```diff
-     QZ(42554);
-     var aZ = QZ(74),
-       sZ = QZ(481),
-       GZ = QZ(1364),
-       pZ = QZ(1509),
-       yZ = QZ(1937),
-       rZ = QZ(44959),
-       NZ = QZ(44955),
-       gZ = QZ(45062),
-       IZ = QZ(45078),
-       CZ = QZ(45036),
-       KZ = QZ(45087),
-       vZ = QZ(45046),
-       uZ = QZ(42612),
-       qZ = QZ(45114),
-       zZ = QZ(39620),
- ... (178 more removed lines; see GitHub link above)
+     var xh = Bh(2678),
+       Vh = Bh(44382),
+       kh = Bh(8378),
+       Oh = Bh(44799),
+       vh = Bh(42390),
+       Zh = Bh(19),
+       Rh = (Bh(1748), Bh(42815), Bh(8389));
+ 
+     function nh(hh) {
+       const bh = hh.host(),
+         Bh = [],
+         xh = [NaN, NaN, NaN];
+       let kh = Number.MAX_SAFE_INTEGER,
+         Oh = !1;
+       if (null !== bh && void 0 !== bh && bh.isCoreRunning)
+         if (bh.api.readPosition(bh.api.localId, xh)) {
+ ... (109 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/351.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/351.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/351.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/351.js#L4)

```diff
-   45122: (ZZ, fZ, QZ) => {
+   44847: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/351.js#L6-L9) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/351.js#L6)

```diff
-       BloxdInformation: () => vZ
+       iconPackKib: () => Wh,
+       loadIconPack: () => Zh,
+       packedBlockTexture: () => nh,
+       packedItemSprite: () => oh
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L8-L17` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L11-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/351.js#L11-L15) · [Before (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/351.js#L8-L17)

```diff
-     var aZ = QZ(7695),
-       sZ = QZ(1509),
-       GZ = QZ(74),
-       pZ = QZ(116),
-       yZ = QZ(1909),
-       rZ = QZ(826),
-       NZ = QZ(1829),
-       gZ = QZ(1395);
-     const IZ = (0, GZ.lazy)((() => Promise.all([QZ.e(191), QZ.e(708)]).then((() => QZ(10754))))),
-       CZ = (0, GZ.lazy)((() => QZ.e(194).then((() => QZ(10769)))));
+     let xh = null,
+       Vh = null,
+       kh = null;
+     const Oh = new Map,
+       vh = new Set;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L20-L81` → after: `L18-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L18-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/351.js#L18-L63) · [Before (L20-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/351.js#L20-L81)

```diff
-       return (0, gZ.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, gZ.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: "Security Exploit Bounty Program"
-         }), (0, gZ.jsx)("p", {
-           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
-         }), (0, gZ.jsx)("h3", {
-           children: "1. How to Report"
-         }), (0, gZ.jsxs)("p", {
-           children: ["Please follow the instructions on", " ", (0, gZ.jsx)("a", {
-             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "this form"
-           }), " ", "to report the exploit."]
- ... (46 more removed lines; see GitHub link above)
+       const hh = "static/media/iconpack.edc28d1e9c454a49.bin";
+       return kh ??= (async () => {
+         const bh = await fetch(`${Bh.p}${hh}`, {
+           priority: "low"
+         });
+         if (!bh.ok) throw new Error(`HTTP ${bh.status}`);
+         const kh = await bh.blob(),
+           Oh = new DataView(await kh.slice(0, 4).arrayBuffer()).getUint32(0, !0),
+           vh = JSON.parse(await kh.slice(4, 4 + Oh).text());
+         let Zh = 4 + Oh;
+         const Rh = hh => {
+             const bh = new Map;
+             for (const [Bh, xh] of hh) bh.set(Bh, {
+               start: Zh,
+               end: Zh + xh
+             }), Zh += xh;
+ ... (30 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L85-L152` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/351.js#L67) · [Before (L85-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/351.js#L85-L152)

```diff
-       const {
-         t: ZZ
-       } = (0, sZ.J)(), [fZ, QZ] = (0, GZ.useState)("partnersAndCredits"), vZ = {
-         partnersAndCredits: {
-           title: pZ.featureFlags.usePartnerLinks ? ZZ("homePage:partnersAndCredits") : ZZ("homePage:credits"),
-           content: (0, gZ.jsxs)(gZ.Fragment, {
-             children: [(0, gZ.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: pZ.featureFlags.usePartnerLinks ? ZZ("homePage:partnersAndCredits") : ZZ("homePage:credits")
-             }), pZ.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
-           })
-         },
-         bloxdIngameRules: {
-           title: ZZ("homePage:bloxdIngameRules"),
-           content: (0, gZ.jsxs)(gZ.Fragment, {
-             children: [(0, gZ.jsx)("div", {
- ... (52 more removed lines; see GitHub link above)
+       return null === xh ? 0 : Math.round(xh.size / 1024)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/352.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/352.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/352.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/352.js#L4-L7)

```diff
-   45128: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       blankPhotoCode: () => rZ,
-       reportBlankPhoto: () => NZ
+   44978: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => zb
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L9-L13` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L8-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/352.js#L8-L26) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/352.js#L9-L13)

```diff
-     var aZ = QZ(2379),
-       sZ = QZ(1614),
-       GZ = QZ(116),
-       pZ = QZ(977),
-       yZ = QZ(7320);
+     var xh = Bh(52),
+       Vh = Bh(66),
+       kh = Bh(1326),
+       Oh = Bh.n(kh),
+       vh = Bh(5052),
+       Zh = Bh(42566),
+       Rh = Bh(1467),
+       nh = Bh(39557),
+       oh = Bh(2260),
+       Wh = Bh(44987),
+       Th = Bh(44920),
+       Hh = Bh(1924),
+       th = Bh(1815),
+       fh = Bh(1835),
+       Xh = Bh(44996),
+       Kh = Bh(44911),
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L15-L16` → after: `L28-L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L28-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/352.js#L28-L113) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/352.js#L15-L16)

```diff
-     function rZ(ZZ, fZ, QZ, aZ, sZ) {
-       return `${ZZ}-${fZ}-${null===QZ?"noloss":QZ>=aZ?"loss_photo":`loss_${(0,yZ.g)(aZ-QZ)}`}-${sZ}`
+     function Ch(hh, bh) {
+       return null !== bh && hh.achName.toLowerCase() === bh.toLowerCase()
+     }
+     var ih = Bh(3812),
+       Yh = Bh(3651),
+       Qh = Bh(1388),
+       Lh = Bh(2150),
+       ph = Bh(45002),
+       dh = Bh(1364);
+ 
+     function Ih(hh) {
+       let {
+         friends: bh,
+         achievementKey: Bh,
+         companion: Vh
+       } = hh;
+ ... (70 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L20-L24` → after: `L117-L2202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L117-L2202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/352.js#L117-L2202) · [Before (L20-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/352.js#L20-L24)

```diff
-       var NZ, gZ;
-       const IZ = (0, GZ.getOperatingSystem)(),
-         CZ = "ios" === IZ ? `ios_${(0,pZ.e)()}` : IZ,
-         KZ = rZ(null !== (NZ = null === (gZ = (0, sZ.ub)().gameRender()) || void 0 === gZ ? void 0 : gZ.renderer) && void 0 !== NZ ? NZ : "unknown", CZ, yZ, QZ, fZ);
-       (0, aZ.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${ZZ} times on ${(0,GZ.getBrowserName)()}, then ${fZ}`), KZ)
+       return xh ? Bh ? hh("achievements:otherFriendsHaveOne") : hh("achievements:otherFriendsHaveMany", {
+         count: bh
+       }) : Bh ? hh("achievements:friendsHaveOne") : hh("achievements:friendsHaveMany", {
+         count: bh
+       })
+     }
+ 
+     function Sh(hh) {
+       let {
+         friend: bh
+       } = hh;
+       const Bh = (0, xh.useRef)(null);
+       return (0, xh.useEffect)((() => () => {
+         Yh.e.release(Bh)
+       }), []), (0, dh.jsx)("button", {
+         ref: Bh,
+ ... (2070 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/353.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/353.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575)

#### 1. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/353.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/353.js#L4)

```diff
-   45787: (ZZ, fZ, QZ) => {
+   45020: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L6-L12` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/353.js#L6-L9) · [Before (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/353.js#L6-L12)

```diff
-       RESET_AFTER_PICK_MS: () => cZ,
-       WEBGPU_OFF_RESET_SKIP_VALUES: () => uZ,
-       chromiumMajorOf: () => hZ,
-       pageGpuClass: () => oZ,
-       resetStaleWebGpuOff: () => JZ,
-       scheduleWebGpuOffReset: () => AZ,
-       webGpuOffResetSkip: () => zZ
+       AchievementsMenuBody: () => ph,
+       AchievementsTabCount: () => lh,
+       AchievementsTabShown: () => Qh,
+       default: () => ih
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L14-L25` → after: `L11-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L11-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/353.js#L11-L47) · [Before (L14-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/353.js#L14-L25)

```diff
-     var aZ = QZ(481),
-       sZ = QZ(2232),
-       GZ = QZ(957),
-       pZ = QZ(116),
-       yZ = QZ(826),
-       rZ = QZ(796),
-       NZ = QZ(801),
-       gZ = QZ(34),
-       IZ = QZ(781),
-       CZ = QZ(1053),
-       KZ = QZ(1045),
-       vZ = QZ(42254);
+     Bh(42515);
+     var xh = Bh(52),
+       Vh = Bh(429),
+       kh = Bh(1334),
+       Oh = Bh(1467),
+       vh = Bh(1950),
+       Zh = Bh(44890),
+       Rh = Bh(44888),
+       nh = Bh(44978),
+       oh = Bh(44996),
+       Wh = Bh(44951),
+       Th = Bh(45002),
+       Hh = Bh(44958),
+       th = Bh(42568),
+       fh = Bh(45023),
+       Xh = Bh(39554),
+ ... (21 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L27-L39` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L49-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/353.js#L49-L51) · [Before (L27-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/353.js#L27-L39)

```diff
-         override: "skip:override",
-         webgl_holdback: "skip:webgl_holdback",
-         ios: "skip:ios",
-         win_old_chromium: "skip:win_old_chromium",
-         intel_gen9: "skip:intel_gen9",
-         old_intel: "skip:old_intel",
-         gpu_class_verdict: "skip:gpu_class_verdict",
-         webgl_family: "skip:webgl_family",
-         vN: "skip:gpu_class",
-         windows_intel_unprobed: "skip:windows_intel_unprobed",
-         windows_qualcomm: "skip:windows_qualcomm",
-         vega_igpu: "skip:vega_igpu",
-         unread: "skip:unread"
+       claim: async hh => {
+         if (!Zh.achievementClientState.claim(hh)) throw new Error("The claim request wasn't sent");
+         (0, th.invalidatePlayerAchievements)()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L41` → after: `L53-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L53-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/353.js#L53-L57) · [Before (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/353.js#L41)

```diff
-       qZ = 134;
+       claimAll: async () => {
+         if (!Zh.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
+         (0, th.invalidatePlayerAchievements)()
+       }
+     };
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L43-L85` → after: `L59-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L59-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/353.js#L59-L82) · [Before (L43-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/353.js#L43-L85)

```diff
-     function zZ(ZZ) {
-       if (ZZ.override()) return "override";
-       if (ZZ.heldBack()) return "webgl_holdback";
-       const fZ = ZZ.os();
-       if ("ios" === fZ) return "ios";
-       if ("windows" === fZ) {
-         const fZ = ZZ.chromiumMajor();
-         if (null !== fZ && fZ <= qZ) return "win_old_chromium"
-       }
-       if (!0 === ZZ.stored(IZ.K)) return "intel_gen9";
-       const QZ = ZZ.stored(IZ.N);
-       if (!0 === QZ || ZZ.oldIntelSeen()) return "old_intel";
-       const aZ = ZZ.stored(IZ.I);
-       if ("string" === typeof aZ || !0 === aZ) return "gpu_class_verdict";
-       if (!0 === ZZ.stored(IZ.Q)) return "webgl_family";
-       const sZ = ZZ.gpuClass();
- ... (27 more removed lines; see GitHub link above)
+     function ih() {
+       const hh = (0, Rh.d)(),
+         bh = !0 === hh.hidden;
+       (0, xh.useEffect)((() => {
+         bh && kh.f.openPage(Vh.o.SETTINGS)
+       }), [bh]);
+       const Bh = (0, Rh.g)(),
+         Oh = (0, Th.f)(),
+         [Zh] = (0, xh.useState)(fh.g);
+       (0, xh.useEffect)((() => {
+         (0, vh.reportAnalyticsClick)({
+           id: "achievements.open_menu"
+         }), (0, fh.e)()
+       }), []);
+       const nh = (0, th.usePlayerAchievements)(Bh ? null : Hh.d),
+         oh = (0, Hh.g)("loaded" === nh.status ? nh.response : null, Hh.b);
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L89-L91` → after: `L86-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L86-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/353.js#L86-L101) · [Before (L89-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/353.js#L89-L91)

```diff
-       var ZZ;
-       const fZ = (0, rZ.n)();
-       return "windows" === (0, pZ.getOperatingSystem)() ? null === fZ ? null : (0, GZ.m)(fZ) : (0, GZ.k)(null !== (ZZ = null === fZ || void 0 === fZ ? void 0 : fZ.vendor) && void 0 !== ZZ ? ZZ : "")
+       const {
+         t: hh
+       } = (0, Oh.D)();
+       return (0, mh.jsx)(Xh.d, {
+         className: "AchievementsMenu",
+         children: (0, mh.jsx)("div", {
+           className: "AchievementsMenuInner",
+           children: (0, mh.jsx)("div", {
+             className: "AchievementsMenuHeader",
+             children: (0, mh.jsx)("span", {
+               className: "AchievementsMenuNotice",
+               children: hh("achievements:loadFailed")
+             })
+           })
+         })
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L93` → after: `L103-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L103-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/353.js#L103-L182) · [Before (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/353.js#L93)

```diff
-     const nZ = 2592e6;
+ 
+     function Qh(hh) {
+       let {
+         children: bh
+       } = hh;
+       const {
+         hidden: Bh
+       } = (0, Rh.d)();
+       return !0 === Bh ? null : (0, mh.jsx)(mh.Fragment, {
+         children: bh
+       })
+     }
+     async function Lh(hh) {
+       if (!Zh.achievementClientState.setShowcase(hh)) throw new Error("The showcase request wasn't sent")
+     }
+ 
+ ... (64 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L96-L138` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/353.js#L185) · [Before (L96-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/353.js#L96-L138)

```diff
-       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           override: () => null !== (0, vZ.X)(),
-           heldBack: () => CZ.g,
-           os: pZ.getOperatingSystem,
-           chromiumMajor: () => {
-             var ZZ;
-             const fZ = null === (ZZ = navigator.userAgentData) || void 0 === ZZ ? void 0 : ZZ.brands;
-             return hZ(navigator.userAgent, fZ)
-           },
-           stored: ZZ => gZ.j.getItem(ZZ),
-           oldIntelSeen: NZ.n,
-           gpuClass: oZ,
-           androidApp: () => "mobileAndroid" === yZ.siteUsed,
-           gpuNames: rZ.n
-         },
-         fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
- ... (27 more removed lines; see GitHub link above)
+       return Vh && performance.now() - Vh.atMs < xh ? Vh.key : null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L144-L154` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/353.js#L189) · [Before (L144-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/353.js#L144-L154)

```diff
-       bZ || (bZ = !0, setTimeout((() => {
-         try {
-           const ZZ = JZ();
-           null !== ZZ && (0, sZ.g)({
-             id: "device.webgpu_off_reset",
-             value: ZZ
-           })
-         } catch (ZZ) {
-           console.error("The WebGPU setting's off reset failed", ZZ)
-         }
-       }), cZ))
+       Vh = null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/354.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/354.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/354.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/354.js#L4-L6)

```diff
-   45857: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       reportOffGameLoss: () => KZ
+   45031: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       BloxdInformation: () => Hh
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L8-L21` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/354.js#L8-L17) · [Before (L8-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/354.js#L8-L21)

```diff
-     var aZ = QZ(2409),
-       sZ = QZ(7333),
-       GZ = QZ(7320),
-       pZ = QZ(34),
-       yZ = QZ(1230),
-       rZ = QZ(2379),
-       NZ = QZ(965);
-     const gZ = 5,
-       IZ = "offGameLosses";
-     const CZ = {
-       rust_webgpu: "WebGPU",
-       rust_webgl2: "WebGL",
-       rust_webgl1: "older WebGL"
-     };
+     var xh = Bh(7724),
+       Vh = Bh(1467),
+       kh = Bh(52),
+       Oh = Bh(87),
+       vh = Bh(1924),
+       Zh = Bh(810),
+       Rh = Bh(1835),
+       nh = Bh(1364);
+     const oh = (0, kh.lazy)((() => Promise.all([Bh.e(192), Bh.e(712)]).then((() => Bh(10785))))),
+       Wh = (0, kh.lazy)((() => Bh.e(195).then((() => Bh(10803)))));
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L23-L58` → after: `L19-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L19-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/354.js#L19-L81) · [Before (L23-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/354.js#L23-L58)

```diff
-     function KZ(ZZ) {
-       var fZ;
-       const QZ = (0, yZ.peekVisitSessionId)(),
-         GZ = function() {
-           const ZZ = pZ.m.getItem(IZ);
-           return "string" === typeof(null === ZZ || void 0 === ZZ ? void 0 : ZZ.visit) && "number" === typeof ZZ.losses ? {
-             visit: ZZ.visit,
-             losses: ZZ.losses
-           } : null
-         }(),
-         KZ = "lost" === ZZ.what,
-         uZ = KZ ? QZ : null !== (fZ = null === GZ || void 0 === GZ ? void 0 : GZ.visit) && void 0 !== fZ ? fZ : null;
-       if (null === uZ) return;
-       const qZ = ((null === GZ || void 0 === GZ ? void 0 : GZ.visit) === uZ ? GZ.losses : 0) + (KZ ? 1 : 0);
-       if (KZ && pZ.m.setItem(IZ, {
-           visit: uZ,
- ... (20 more removed lines; see GitHub link above)
+     function Th() {
+       return (0, nh.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, nh.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: "Security Exploit Bounty Program"
+         }), (0, nh.jsx)("p", {
+           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
+         }), (0, nh.jsx)("h3", {
+           children: "1. How to Report"
+         }), (0, nh.jsxs)("p", {
+           children: ["Please follow the instructions on", " ", (0, nh.jsx)("a", {
+             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
+             target: "_blank",
+             rel: "noreferrer",
+             children: "this form"
+ ... (47 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L61-L62` → after: `L84-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L84-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/354.js#L84-L152) · [Before (L61-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/354.js#L61-L62)

```diff
-     function vZ(ZZ) {
-       return "lost" === ZZ.what && void 0 !== ZZ.browserMessage ? (0, GZ.o)(!1, ZZ.browserMessage, "destroyed" === ZZ.reason) : ""
+     function Hh() {
+       const {
+         t: hh
+       } = (0, Vh.D)(), [bh, Bh] = (0, kh.useState)("partnersAndCredits"), Hh = {
+         partnersAndCredits: {
+           title: Oh.featureFlags.usePartnerLinks ? hh("homePage:partnersAndCredits") : hh("homePage:credits"),
+           content: (0, nh.jsxs)(nh.Fragment, {
+             children: [(0, nh.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: Oh.featureFlags.usePartnerLinks ? hh("homePage:partnersAndCredits") : hh("homePage:credits")
+             }), Oh.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
+           })
+         },
+         bloxdIngameRules: {
+           title: hh("homePage:bloxdIngameRules"),
+           content: (0, nh.jsxs)(nh.Fragment, {
+ ... (53 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/355.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/355.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/355.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/355.js#L4)

```diff
-   54719: (ZZ, fZ, QZ) => {
+   45035: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/355.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/355.js#L6)

```diff
-       default: () => aZ
+       blankPhotoCode: () => Zh,
+       reportBlankPhoto: () => Rh
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L8-L63` → after: `L9-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L9-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/355.js#L9-L24) · [Before (L8-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/355.js#L8-L63)

```diff
-     const aZ = {
-       welcome: QZ.p + "static/media/welcome.be414805a7c783d387a7.svg",
-       games_10: QZ.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
-       games_25: QZ.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
-       games_100: QZ.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
-       games_1000: QZ.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
-       play_hour: QZ.p + "static/media/play_hour.e5c21282e59766955a85.svg",
-       play_3_hours: QZ.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
-       play_10_hours: QZ.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
-       first_win: QZ.p + "static/media/first_win.61235402b633372c130b.svg",
-       wins_25: QZ.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
-       wins_250: QZ.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
-       try_again: QZ.p + "static/media/try_again.cc21320de2af593b8f51.svg",
-       losses_100: QZ.p + "static/media/losses_100.f8513593a160579d325e.svg",
-       losses_1000: QZ.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
-       blocks_placed_100: QZ.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
- ... (40 more removed lines; see GitHub link above)
+     var xh = Bh(2419),
+       Vh = Bh(1594),
+       kh = Bh(87),
+       Oh = Bh(944),
+       vh = Bh(7361);
+ 
+     function Zh(hh, bh, Bh, xh, Vh) {
+       return `${hh}-${bh}-${null===Bh?"noloss":Bh>=xh?"loss_photo":`loss_${(0,vh.g)(xh-Bh)}`}-${Vh}`
+     }
+ 
+     function Rh(hh, bh, Bh, vh) {
+       var Rh, nh;
+       const oh = (0, kh.getOperatingSystem)(),
+         Wh = "ios" === oh ? `ios_${(0,Oh.e)()}` : oh,
+         Th = Zh(null !== (Rh = null === (nh = (0, Vh.Jb)().gameRender()) || void 0 === nh ? void 0 : nh.renderer) && void 0 !== Rh ? Rh : "unknown", Wh, vh, Bh, bh);
+       (0, xh.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${hh} times on ${(0,kh.getBrowserName)()}, then ${bh}`), Th)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/356.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/356.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/356.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/356.js#L4)

```diff
-   55035: (ZZ, fZ, QZ) => {
+   45694: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L6-L7` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/356.js#L6-L12) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/356.js#L6-L7)

```diff
-       harnessPackFiles: () => pZ,
-       harnessPresetPack: () => yZ
+       RESET_AFTER_PICK_MS: () => ih,
+       WEBGPU_OFF_RESET_SKIP_VALUES: () => fh,
+       chromiumMajorOf: () => mh,
+       pageGpuClass: () => wh,
+       resetStaleWebGpuOff: () => Ch,
+       scheduleWebGpuOffReset: () => Qh,
+       webGpuOffResetSkip: () => Kh
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L9-L15` → after: `L14-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L14-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/356.js#L14-L26) · [Before (L9-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/356.js#L9-L15)

```diff
-     const aZ = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
-     async function sZ(ZZ) {
-       return [{
-         path: "pack.wgsl",
-         source: (await ZZ).default
-       }]
-     }
+     var xh = Bh(429),
+       Vh = Bh(2218),
+       kh = Bh(925),
+       Oh = Bh(87),
+       vh = Bh(810),
+       Zh = Bh(777),
+       Rh = Bh(785),
+       nh = Bh(34),
+       oh = Bh(765),
+       Wh = Bh(6528),
+       Th = Bh(1020),
+       Hh = Bh(1018),
+       th = Bh(42209);
```
