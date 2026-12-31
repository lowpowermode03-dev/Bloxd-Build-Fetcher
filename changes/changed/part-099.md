# Changed — Bundle Modifications Report (Part 099 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `99 / 210` (**242** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 098](part-098.md) · [Part 100 →](part-100.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/main.js` (1363 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 245. `bundles/bloxd.io/main.js` (Changed code · before: `L5629-L5640` → after: `L10304-L10310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10304-L10310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10304-L10310) · [Before (L5629-L5640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L5629-L5640)

```diff
-               null === uD && (sD = yD), kD.baseState = sD, kD.firstBaseUpdate = ID, kD.lastBaseUpdate = uD, ss |= vD, DD.lanes = vD, DD.memoizedState = yD
-             }
-           }
- 
-           function tT(DD, ED, aD) {
-             if (DD = ED.effects, ED.effects = null, null !== DD)
-               for (ED = 0; ED < DD.length; ED++) {
-                 var cD = DD[ED],
-                   mD = cD.callback;
-                 if (null !== mD) {
-                   if (cD.callback = null, cD = aD, "function" !== typeof mD) throw Error(TD(191, mD));
-                   mD.call(cD)
+             }, {
+               test: [/bada/i],
+               describe: function(UU) {
+                 var pU = cU.default.getFirstMatch(/bada\/(\d+(\.\d+)*)/i, UU);
+                 return {
+                   name: XU.OS_MAP.Bada,
+                   version: pU
```

#### 246. `bundles/bloxd.io/main.js` (Changed code · before: `L5643-L5665` → after: `L10313-L10351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10313-L10351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10313-L10351) · [Before (L5643-L5665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L5643-L5665)

```diff
-           }
-           var KT = (new cD.Component).refs;
- 
-           function HT(DD, ED, aD, cD) {
-             aD = null === (aD = aD(cD, ED = DD.memoizedState)) || void 0 === aD ? ED : mD({}, ED, aD), DD.memoizedState = aD, 0 === DD.lanes && (DD.updateQueue.baseState = aD)
-           }
-           var QT = {
-             isMounted: function(DD) {
-               return !!(DD = DD._reactInternals) && Da(DD) === DD
-             },
-             enqueueSetState: function(DD, ED, aD) {
-               DD = DD._reactInternals;
-               var cD = Xs(),
-                 mD = os(DD),
-                 kD = AT(cD, mD);
-               kD.payload = ED, void 0 !== aD && null !== aD && (kD.callback = aD), PT(DD, kD), Ls(DD, mD, cD)
- ... (7 more removed lines; see GitHub link above)
+             }, {
+               test: [/tizen/i],
+               describe: function(UU) {
+                 var pU = cU.default.getFirstMatch(/tizen[/\s](\d+(\.\d+)*)/i, UU);
+                 return {
+                   name: XU.OS_MAP.Tizen,
+                   version: pU
+                 }
+               }
+             }, {
+               test: [/linux/i],
+               describe: function() {
+                 return {
+                   name: XU.OS_MAP.Linux
+                 }
+               }
+ ... (23 more added lines; see GitHub link above)
```

#### 247. `bundles/bloxd.io/main.js` (Changed code · before: `L5667-L5704` → after: `L10353-L10359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10353-L10359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10353-L10359) · [Before (L5667-L5704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L5667-L5704)

```diff
-             enqueueForceUpdate: function(DD, ED) {
-               DD = DD._reactInternals;
-               var aD = Xs(),
-                 cD = os(DD),
-                 mD = AT(aD, cD);
-               mD.tag = 2, void 0 !== ED && null !== ED && (mD.callback = ED), PT(DD, mD), Ls(DD, cD, aD)
-             }
-           };
- 
-           function rT(DD, ED, aD, cD, mD, kD, TD) {
-             return "function" === typeof(DD = DD.stateNode).shouldComponentUpdate ? DD.shouldComponentUpdate(cD, kD, TD) : !ED.prototype || !ED.prototype.isPureReactComponent || (!Wm(aD, cD) || !Wm(mD, kD))
-           }
- 
-           function qT(DD, ED, aD) {
-             var cD = !1,
-               mD = Mk,
- ... (22 more removed lines; see GitHub link above)
+             XU = aU(18),
+             dU = [{
+               test: [/googlebot/i],
+               describe: function() {
+                 return {
+                   type: "bot",
+                   vendor: "Google"
```

#### 248. `bundles/bloxd.io/main.js` (Changed code · before: `L5713-L5727` → after: `L10362-L10370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10362-L10370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10362-L10370) · [Before (L5713-L5727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L5713-L5727)

```diff
-               if ("string" !== typeof DD) throw Error(TD(284));
-               if (!aD._owner) throw Error(TD(290, DD))
-             }
-             return DD
-           }
- 
-           function oT(DD, ED) {
-             if ("textarea" !== DD.type) throw Error(TD(31, "[object Object]" === Object.prototype.toString.call(ED) ? "object with keys {" + Object.keys(ED).join(", ") + "}" : ED))
-           }
- 
-           function LT(DD) {
-             function ED(ED, aD) {
-               if (DD) {
-                 var cD = ED.lastEffect;
-                 null !== cD ? (cD.nextEffect = aD, ED.lastEffect = aD) : ED.firstEffect = ED.lastEffect = aD, aD.nextEffect = null, aD.flags = 8
+             }, {
+               test: [/huawei/i],
+               describe: function(UU) {
+                 var pU = cU.default.getFirstMatch(/(can-l01)/i, UU) && "Nova",
+                   aU = {
+                     type: XU.PLATFORMS_MAP.mobile,
+                     vendor: "Huawei"
+                   };
+                 return pU && (aU.model = pU), aU
```

#### 249. `bundles/bloxd.io/main.js` (Changed code · before: `L5729-L5777` → after: `L10372-L10377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10372-L10377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10372-L10377) · [Before (L5729-L5777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L5729-L5777)

```diff
-             }
- 
-             function aD(aD, cD) {
-               if (!DD) return null;
-               for (; null !== cD;) ED(aD, cD), cD = cD.sibling;
-               return null
-             }
- 
-             function cD(DD, ED) {
-               for (DD = new Map; null !== ED;) null !== ED.key ? DD.set(ED.key, ED) : DD.set(ED.index, ED), ED = ED.sibling;
-               return DD
-             }
- 
-             function mD(DD, ED) {
-               return (DD = bI(DD, ED)).index = 0, DD.sibling = null, DD
-             }
- ... (33 more removed lines; see GitHub link above)
+             }, {
+               test: [/nexus\s*(?:7|8|9|10).*/i],
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.tablet,
+                   vendor: "Nexus"
```

#### 250. `bundles/bloxd.io/main.js` (Changed code · before: `L5782-L5793` → after: `L10380-L10386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10380-L10386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10380-L10386) · [Before (L5782-L5793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L5782-L5793)

```diff
-               return null
-             }
- 
-             function SD(DD, ED, aD, cD) {
-               var mD = null !== ED ? ED.key : null;
-               if ("string" === typeof aD || "number" === typeof aD) return null !== mD ? null : nD(DD, ED, "" + aD, cD);
-               if ("object" === typeof aD && null !== aD) {
-                 switch (aD.$$typeof) {
-                   case MD:
-                     return aD.key === mD ? aD.type === PD ? uD(DD, ED, aD.props.children, cD, mD) : sD(DD, ED, aD, cD) : null;
-                   case AD:
-                     return aD.key === mD ? ID(DD, ED, aD, cD) : null
+             }, {
+               test: [/ipad/i],
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.tablet,
+                   vendor: "Apple",
+                   model: "iPad"
```

#### 251. `bundles/bloxd.io/main.js` (Changed code · before: `L5798-L5808` → after: `L10389-L10395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10389-L10395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10389-L10395) · [Before (L5798-L5808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L5798-L5808)

```diff
-               return null
-             }
- 
-             function CD(DD, ED, aD, cD, mD) {
-               if ("string" === typeof cD || "number" === typeof cD) return nD(ED, DD = DD.get(aD) || null, "" + cD, mD);
-               if ("object" === typeof cD && null !== cD) {
-                 switch (cD.$$typeof) {
-                   case MD:
-                     return DD = DD.get(null === cD.key ? aD : cD.key) || null, cD.type === PD ? uD(ED, DD, cD.props.children, mD, cD.key) : sD(ED, DD, cD, mD);
-                   case AD:
-                     return ID(ED, DD = DD.get(null === cD.key ? aD : cD.key) || null, cD, mD)
+             }, {
+               test: [/Macintosh(.*?) FxiOS(.*?)\//],
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.tablet,
+                   vendor: "Apple",
+                   model: "iPad"
```

#### 252. `bundles/bloxd.io/main.js` (Changed code · before: `L5813-L5822` → after: `L10398-L10404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10398-L10404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10398-L10404) · [Before (L5813-L5822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L5813-L5822)

```diff
-               return null
-             }
- 
-             function FD(mD, TD, vD, nD) {
-               for (var sD = null, ID = null, uD = TD, FD = TD = 0, jD = null; null !== uD && FD < vD.length; FD++) {
-                 uD.index > FD ? (jD = uD, uD = null) : jD = uD.sibling;
-                 var VD = SD(mD, uD, vD[FD], nD);
-                 if (null === VD) {
-                   null === uD && (uD = jD);
-                   break
+             }, {
+               test: [/kftt build/i],
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.tablet,
+                   vendor: "Amazon",
+                   model: "Kindle Fire HD 7"
```

#### 253. `bundles/bloxd.io/main.js` (Changed code · before: `L5826-L5829` → after: `L10407-L10413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10407-L10413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10407-L10413) · [Before (L5826-L5829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L5826-L5829)

```diff
-               if (FD === vD.length) return aD(mD, uD), sD;
-               if (null === uD) {
-                 for (; FD < vD.length; FD++) null !== (uD = yD(mD, vD[FD], nD)) && (TD = kD(uD, TD, FD), null === ID ? sD = uD : ID.sibling = uD, ID = uD);
-                 return sD
+             }, {
+               test: [/silk/i],
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.tablet,
+                   vendor: "Amazon"
+                 }
```

#### 254. `bundles/bloxd.io/main.js` (Changed code · before: `L5831-L5846` → after: `L10415-L10419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10415-L10419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10415-L10419) · [Before (L5831-L5846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L5831-L5846)

```diff
-               for (uD = cD(mD, uD); FD < vD.length; FD++) null !== (jD = CD(uD, mD, FD, vD[FD], nD)) && (DD && null !== jD.alternate && uD.delete(null === jD.key ? FD : jD.key), TD = kD(jD, TD, FD), null === ID ? sD = jD : ID.sibling = jD, ID = jD);
-               return DD && uD.forEach((function(DD) {
-                 return ED(mD, DD)
-               })), sD
-             }
- 
-             function jD(mD, vD, nD, sD) {
-               var ID = fD(nD);
-               if ("function" !== typeof ID) throw Error(TD(150));
-               if (null == (nD = ID.call(nD))) throw Error(TD(151));
-               for (var uD = ID = null, FD = vD, jD = vD = 0, VD = null, eD = nD.next(); null !== FD && !eD.done; jD++, eD = nD.next()) {
-                 FD.index > jD ? (VD = FD, FD = null) : VD = FD.sibling;
-                 var bD = SD(mD, FD, eD.value, sD);
-                 if (null === bD) {
-                   null === FD && (FD = VD);
-                   break
+             }, {
+               test: [/tablet(?! pc)/i],
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.tablet
```

#### 255. `bundles/bloxd.io/main.js` (Changed code · before: `L5850-L5853` → after: `L10422-L10434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10422-L10434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10422-L10434) · [Before (L5850-L5853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L5850-L5853)

```diff
-               if (eD.done) return aD(mD, FD), ID;
-               if (null === FD) {
-                 for (; !eD.done; jD++, eD = nD.next()) null !== (eD = yD(mD, eD.value, sD)) && (vD = kD(eD, vD, jD), null === uD ? ID = eD : uD.sibling = eD, uD = eD);
-                 return ID
+             }, {
+               test: function(UU) {
+                 var pU = UU.test(/ipod|iphone/i),
+                   aU = UU.test(/like (ipod|iphone)/i);
+                 return pU && !aU
+               },
+               describe: function(UU) {
+                 var pU = cU.default.getFirstMatch(/(ipod|iphone)/i, UU);
+                 return {
+                   type: XU.PLATFORMS_MAP.mobile,
+                   vendor: "Apple",
+                   model: pU
+                 }
```

#### 256. `bundles/bloxd.io/main.js` (Changed code · before: `L5855-L5901` → after: `L10436-L10442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10436-L10442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10436-L10442) · [Before (L5855-L5901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L5855-L5901)

```diff
-               for (FD = cD(mD, FD); !eD.done; jD++, eD = nD.next()) null !== (eD = CD(FD, mD, jD, eD.value, sD)) && (DD && null !== eD.alternate && FD.delete(null === eD.key ? jD : eD.key), vD = kD(eD, vD, jD), null === uD ? ID = eD : uD.sibling = eD, uD = eD);
-               return DD && FD.forEach((function(DD) {
-                 return ED(mD, DD)
-               })), ID
-             }
-             return function(DD, cD, kD, nD) {
-               var sD = "object" === typeof kD && null !== kD && kD.type === PD && null === kD.key;
-               sD && (kD = kD.props.children);
-               var ID = "object" === typeof kD && null !== kD;
-               if (ID) switch (kD.$$typeof) {
-                 case MD:
-                   DD: {
-                     for (ID = kD.key, sD = cD; null !== sD;) {
-                       if (sD.key === ID) {
-                         if (7 === sD.tag) {
-                           if (kD.type === PD) {
- ... (31 more removed lines; see GitHub link above)
+             }, {
+               test: [/nexus\s*[0-6].*/i, /galaxy nexus/i],
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.mobile,
+                   vendor: "Nexus"
+                 }
```

#### 257. `bundles/bloxd.io/main.js` (Changed code · before: `L5903-L5912` → after: `L10444-L10449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10444-L10449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10444-L10449) · [Before (L5903-L5912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L5903-L5912)

```diff
-               if ("string" === typeof kD || "number" === typeof kD) return kD = "" + kD, null !== cD && 6 === cD.tag ? (aD(DD, cD.sibling), (cD = mD(cD, kD)).return = DD, DD = cD) : (aD(DD, cD), (cD = AI(kD, DD.mode, nD)).return = DD, DD = cD), vD(DD);
-               if (RT(kD)) return FD(DD, cD, kD, nD);
-               if (fD(kD)) return jD(DD, cD, kD, nD);
-               if (ID && oT(DD, kD), "undefined" === typeof kD && !sD) switch (DD.tag) {
-                 case 1:
-                 case 22:
-                 case 0:
-                 case 11:
-                 case 15:
-                   throw Error(TD(152, pD(DD.type) || "Component"))
+             }, {
+               test: [/[^-]mobi/i],
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.mobile
+                 }
```

#### 258. `bundles/bloxd.io/main.js` (Changed code · before: `L5914` → after: `L10451-L10699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10451-L10699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10451-L10699) · [Before (L5914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L5914)

```diff
-               return aD(DD, cD)
+             }, {
+               test: function(UU) {
+                 return "blackberry" === UU.getBrowserName(!0)
+               },
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.mobile,
+                   vendor: "BlackBerry"
+                 }
+               }
+             }, {
+               test: function(UU) {
+                 return "bada" === UU.getBrowserName(!0)
+               },
+               describe: function() {
+                 return {
+ ... (233 more added lines; see GitHub link above)
```

#### 259. `bundles/bloxd.io/main.js` (Changed code · before: `L5916-L5922` → after: `L10701-L10705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10701-L10705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10701-L10705) · [Before (L5916-L5922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L5916-L5922)

```diff
-           }
-           var xT = LT(!0),
-             iT = LT(!1),
-             zT = {},
-             fT = bk(zT),
-             lT = bk(zT),
-             hT = bk(zT);
+             const XU = pU + aU[0],
+               dU = UU[XU];
+             return dU ? cU = dU : (cU = hU.TgIWQA(cU), UU[XU] = cU), cU
+           }, hU(UU, pU)
+         }
```

#### 260. `bundles/bloxd.io/main.js` (Changed code · before: `L5924-L5925` → after: `L10707-L10709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10707-L10709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10707-L10709) · [Before (L5924-L5925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L5924-L5925)

```diff
-           function YT(DD) {
-             if (DD === zT) throw Error(TD(174));
+         function DU() {
+           const UU = ["mJbUrLPlDMO", "oxz4EK5sEq", "odrRuxfsENu", "nhLfCfzcAG", "mtC2ntm2ywnOCfLs", "nJeXndyZD3fxA3jr", "nZuZnty0z3Dzwuvs", "odmYmdLUq0PkBKO", "mtyXoti3n1z1ENziDG", "nhjOCvn2ta", "mtC4nZq5q0v2DvLI", "ntG1mZC1sfnOBMjh"];
+           return (DU = function() {
```

#### 261. `bundles/bloxd.io/main.js` (Changed code · before: `L5927-L5936` → after: `L10711-L10724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10711-L10724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10711-L10724) · [Before (L5927-L5936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L5927-L5936)

```diff
-           }
- 
-           function UT(DD, ED) {
-             switch (wk(hT, ED), wk(lT, DD), wk(fT, zT), DD = ED.nodeType) {
-               case 9:
-               case 11:
-                 ED = (ED = ED.documentElement) ? ED.namespaceURI : jE(null, "");
-                 break;
-               default:
-                 ED = jE(ED = (DD = 8 === DD ? ED.parentNode : ED).namespaceURI || null, DD = DD.tagName)
+           })()
+         }
+         window.addEventListener("message", (function(UU) {
+             var pU, aU;
+             "string" === typeof(null === (pU = UU.data) || void 0 === pU ? void 0 : pU.type) && "updateSearchParam" === (null === (aU = UU.data) || void 0 === aU ? void 0 : aU.type) && (console.log(`Adding search param ${UU.data.name} with value ${UU.data.value}`), sU.setSearchPa … [truncated]
+           })),
+           function(UU) {
+             const pU = hU,
+               aU = UU();
+             for (;;) try {
+               if (183486 === parseInt(pU(393)) / 1 * (parseInt(pU(398)) / 2) + parseInt(pU(388)) / 3 * (-parseInt(pU(392)) / 4) + parseInt(pU(394)) / 5 + parseInt(pU(397)) / 6 * (parseInt(pU(390)) / 7) + parseInt(pU(399)) / 8 * (-parseInt(pU(396)) / 9) + parseInt(pU(395)) / 10 *  … [truncated]
+               aU.push(aU.shift())
+             } catch (EU) {
+               aU.push(aU.shift())
```

#### 262. `bundles/bloxd.io/main.js` (Changed code · before: `L5938-L5966` → after: `L10726-L10732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10726-L10732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10726-L10732) · [Before (L5938-L5966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L5938-L5966)

```diff
-             Wk(fT), wk(fT, ED)
-           }
- 
-           function pT() {
-             Wk(fT), Wk(lT), Wk(hT)
-           }
- 
-           function gT(DD) {
-             YT(hT.current);
-             var ED = YT(fT.current),
-               aD = jE(ED, DD.type);
-             ED !== aD && (wk(lT, DD), wk(fT, aD))
-           }
- 
-           function ZT(DD) {
-             lT.current === DD && (Wk(fT), Wk(lT))
- ... (13 more removed lines; see GitHub link above)
+           }(DU), (() => {
+             let UU = Object.prototype.__defineGetter__,
+               pU = Object.prototype.__defineSetter__;
+             Object.defineProperty(Object.prototype, "__defineGetter__", {
+               get: () => (sU.c = "10", UU),
+               set: pU => {
+                 sU.c = "11", UU = pU
```

#### 263. `bundles/bloxd.io/main.js` (Changed code · before: `L5968-L5971` → after: `L10734-L10737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10734-L10737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10734-L10737) · [Before (L5968-L5971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L5968-L5971)

```diff
-               if (ED === DD) break;
-               for (; null === ED.sibling;) {
-                 if (null === ED.return || ED.return === DD) return null;
-                 ED = ED.return
+             }), Object.defineProperty(Object.prototype, "__defineSetter__", {
+               get: () => (sU.c = "12", pU),
+               set: UU => {
+                 sU.c = "13", pU = UU
```

#### 264. `bundles/bloxd.io/main.js` (Changed code · before: `L5973-L5995` → after: `L10739-L11605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10739-L11605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10739-L11605) · [Before (L5973-L5995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L5973-L5995)

```diff
-               ED.sibling.return = ED.return, ED = ED.sibling
-             }
-             return null
-           }
-           var Dv = null,
-             Ev = null,
-             av = !1;
- 
-           function cv(DD, ED) {
-             var aD = VI(5, null, null, 0);
-             aD.elementType = "DELETED", aD.type = "DELETED", aD.stateNode = ED, aD.return = DD, aD.flags = 8, null !== DD.lastEffect ? (DD.lastEffect.nextEffect = aD, DD.lastEffect = aD) : DD.firstEffect = DD.lastEffect = aD
-           }
- 
-           function mv(DD, ED) {
-             switch (DD.tag) {
-               case 5:
- ... (7 more removed lines; see GitHub link above)
+             })
+           })()
+       }
+     }, , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => DU,
+         i: () => nU,
+         k: () => hU,
+         n: () => CU,
+         p: () => vU,
+         s: () => AU
+       });
+       var EU = aU(125),
+         cU = aU(768),
+         XU = aU(793),
+         dU = aU(153),
+ ... (851 more added lines; see GitHub link above)
```

#### 265. `bundles/bloxd.io/main.js` (Changed code · before: `L5997-L6009` → after: `L11607-L11622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11607-L11622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L11607-L11622) · [Before (L5997-L6009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L5997-L6009)

```diff
- 
-           function kv(DD) {
-             if (av) {
-               var ED = Ev;
-               if (ED) {
-                 var aD = ED;
-                 if (!mv(DD, ED)) {
-                   if (!(ED = mk(aD.nextSibling)) || !mv(DD, ED)) return DD.flags = -1025 & DD.flags | 2, av = !1, void(Dv = DD);
-                   cv(Dv, aD)
-                 }
-                 Dv = DD, Ev = mk(ED.firstChild)
-               } else DD.flags = -1025 & DD.flags | 2, av = !1, Dv = DD
-             }
+         },
+         Hp = {
+           brainrotBedwars: {
+             type: "Arena",
+             title: "Brainrot BedWars",
+             description: "Collect Brainrots, defend your bed and break enemy beds. Last team standing wins!",
+             smallPicture: "brainrot_bedwars_thumbnail_small",
+             largePicture: "brainrot_bedwars_thumbnail_large",
+             urlGameNameWithoutVariation: "brainrot-bedwars",
+             thumbnailUseLongRatio: !0,
+             badges: [],
+             useRejoinLastLobbyButton: !1,
+             canCreateCustomLobbies: !1,
+             disableActiveUserAnalytics: !0,
+             canCreatePublicRequestedLobbyName: !1,
+             additionalMetaTags: []
```

#### 266. `bundles/bloxd.io/main.js` (Changed code · before: `L6011-L6014` → after: `L11624-L12023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11624-L12023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L11624-L12023) · [Before (L6011-L6014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L6011-L6014)

```diff
- 
-           function Tv(DD) {
-             for (DD = DD.return; null !== DD && 5 !== DD.tag && 3 !== DD.tag && 13 !== DD.tag;) DD = DD.return;
-             Dv = DD
+         };
+ 
+       function sp() {
+         return Object.entries({
+           ...dp,
+           ...Hp
+         })
+       }((0, EU.e)() || (0, EU.i)()) && Object.assign(dp, Hp);
+       for (const Mp in dp) dp[Mp].firebaseConfig && (dp[Mp].firebaseConfig.authDomain = "bloxd-ee1aa.firebaseapp.com");
+       Ep.c.localGameName && void 0 === dp[Ep.c.localGameName] && (dp[Ep.c.localGameName] = {
+         ...hU.c,
+         title: Ep.c.localGameName
+       });
+       const hp = {
+         "PBIhIlqvK-D1VhspOCUNZ": {
+           title: "\ud83c\udf3eGrow & Farm",
+ ... (384 more added lines; see GitHub link above)
```

#### 267. `bundles/bloxd.io/main.js` (Changed code · before: `L6017-L6039` → after: `L12284-L15138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12284-L15138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L12284-L15138) · [Before (L6017-L6039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L6017-L6039)

```diff
-           function vv(DD) {
-             if (DD !== Dv) return !1;
-             if (!av) return Tv(DD), av = !0, !1;
-             var ED = DD.type;
-             if (5 !== DD.tag || "head" !== ED && "body" !== ED && !Dk(ED, DD.memoizedProps))
-               for (ED = Ev; ED;) cv(DD, ED), ED = mk(ED.nextSibling);
-             if (Tv(DD), 13 === DD.tag) {
-               if (!(DD = null !== (DD = DD.memoizedState) ? DD.dehydrated : null)) throw Error(TD(317));
-               DD: {
-                 for (DD = DD.nextSibling, ED = 0; DD;) {
-                   if (8 === DD.nodeType) {
-                     var aD = DD.data;
-                     if ("/$" === aD) {
-                       if (0 === ED) {
-                         Ev = mk(DD.nextSibling);
-                         break DD
- ... (7 more removed lines; see GitHub link above)
+         function cU(UU, pU) {
+           return UU > 0 && UU < pU ? UU : (UU % pU + pU) % pU
+         }
+ 
+         function XU(UU) {
+           return HU(0, UU.length, "excludeMax")
+         }
+ 
+         function dU(UU) {
+           return UU.min + Math.random() * (UU.max - UU.min)
+         }
+ 
+         function HU(UU, pU, aU) {
+           EU.min = UU, EU.max = "excludeMax" === aU ? pU : pU + 1;
+           const cU = dU(EU);
+           return Math.floor(cU)
+ ... (2839 more added lines; see GitHub link above)
```

#### 268. `bundles/bloxd.io/main.js` (Changed code · before: `L6044-L6046` → after: `L15141-L15758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15141-L15758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L15141-L15758) · [Before (L6044-L6046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L6044-L6046)

```diff
- 
-           function nv() {
-             Ev = Dv = null, av = !1
+         }
+         for (const EU of Object.values(pU)) aU(EU)
+       }
+ 
+       function uU(UU) {
+         return UU.replace(/\u2591/g, "")
+       }
+ 
+       function YU(UU, pU) {
+         let aU = pU;
+         for (const EU of UU) aU = Math.max(aU, EU);
+         return aU
+       }
+ 
+       function NU(UU) {
+         return ArrayBuffer.isView(UU) && !(UU instanceof DataView)
+ ... (602 more added lines; see GitHub link above)
```

#### 269. `bundles/bloxd.io/main.js` (Changed code · before: `L6048-L6052` → after: `L15760-L15901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15760-L15901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L15760-L15901) · [Before (L6048-L6052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L6048-L6052)

```diff
-           var sv = [];
- 
-           function Iv() {
-             for (var DD = 0; DD < sv.length; DD++) sv[DD]._workInProgressVersionPrimary = null;
-             sv.length = 0
+         },
+         dU = function() {};
+       EU.addEventListener && EU.addEventListener("p", dU, XU), EU.removeEventListener && EU.removeEventListener("p", dU, !1);
+       var HU = "ontouchstart" in EU,
+         sU = HU || "TouchEvent" in EU && cU("(any-pointer: coarse)").matches,
+         hU = (EU.navigator.maxTouchPoints || 0) > 0 || sU,
+         DU = EU.navigator.userAgent || "",
+         vU = cU("(pointer: coarse)").matches && /iPad|Macintosh/.test(DU) && Math.min(EU.screen.width || 0, EU.screen.height || 0) >= 768,
+         AU = (cU("(pointer: coarse)").matches || !cU("(pointer: fine)").matches && HU) && !/Windows.*Firefox/.test(DU),
+         nU = cU("(any-pointer: fine)").matches || cU("(any-hover: hover)").matches || vU || !HU,
+         MU = !hU || !nU && AU ? hU ? "touchOnly" : "mouseOnly" : "hybrid";
+ 
+       function KU() {
+         return MU
+       }
+     }, , , , , , (UU, pU, aU) => {
+ ... (126 more added lines; see GitHub link above)
```

#### 270. `bundles/bloxd.io/main.js` (Changed code · before: `L6054-L6092` → after: `L15903-L16057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15903-L16057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L15903-L16057) · [Before (L6054-L6092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L6054-L6092)

```diff
-           var uv = wD.ReactCurrentDispatcher,
-             yv = wD.ReactCurrentBatchConfig,
-             Sv = 0,
-             Cv = null,
-             Fv = null,
-             jv = null,
-             Vv = !1,
-             ev = !1;
- 
-           function bv() {
-             throw Error(TD(321))
-           }
- 
-           function Wv(DD, ED) {
-             if (null === ED) return !1;
-             for (var aD = 0; aD < ED.length && aD < DD.length; aD++)
- ... (23 more removed lines; see GitHub link above)
+         }
+         if (!hU) return "no_adapter";
+         if (await XU(hU), sU(hU)) return "software_adapter";
+         const DU = hU !== cU;
+         if (pU) {
+           const {
+             vendor: UU,
+             architecture: pU
+           } = dU(hU);
+           (0, EU.C)(UU, pU, DU)
+         }
+         return {
+           adapter: hU,
+           compatibility: DU
+         }
+       }
+ ... (139 more added lines; see GitHub link above)
```

#### 271. `bundles/bloxd.io/main.js` (Changed code · before: `L6094-L6132` → after: `L16059-L16332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16059-L16332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16059-L16332) · [Before (L6094-L6132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L6094-L6132)

```diff
-             return null === jv ? Cv.memoizedState = jv = DD : jv = jv.next = DD, jv
-           }
- 
-           function Av() {
-             if (null === Fv) {
-               var DD = Cv.alternate;
-               DD = null !== DD ? DD.memoizedState : null
-             } else DD = Fv.next;
-             var ED = null === jv ? Cv.memoizedState : jv.next;
-             if (null !== ED) jv = ED, Fv = DD;
-             else {
-               if (null === DD) throw Error(TD(310));
-               DD = {
-                 memoizedState: (Fv = DD).memoizedState,
-                 baseState: Fv.baseState,
-                 baseQueue: Fv.baseQueue,
- ... (23 more removed lines; see GitHub link above)
+           return cU.webGl2 && WU(UU), hU
+         } catch (hU) {
+           return console.error(hU), null === UU ? null : {
+             vendor: "",
+             renderer: "",
+             majorPerformanceCaveat: pU
+           }
+         } finally {
+           try {
+             var cU, sU;
+             null === (cU = UU) || void 0 === cU || null === (sU = cU.getExtension("WEBGL_lose_context")) || void 0 === sU || sU.loseContext()
+           } catch (hU) {
+             console.error(hU)
+           }
+         }
+       }
+ ... (258 more added lines; see GitHub link above)
```

#### 272. `bundles/bloxd.io/main.js` (Changed code · before: `L6134-L6224` → after: `L16334-L16356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16334-L16356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16334-L16356) · [Before (L6134-L6224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L6134-L6224)

```diff
-               cD.baseQueue = mD = kD, aD.pending = null
-             }
-             if (null !== mD) {
-               mD = mD.next, cD = cD.baseState;
-               var nD = vD = kD = null,
-                 sD = mD;
-               do {
-                 var ID = sD.lane;
-                 if ((Sv & ID) === ID) null !== nD && (nD = nD.next = {
-                   lane: 0,
-                   action: sD.action,
-                   eagerReducer: sD.eagerReducer,
-                   eagerState: sD.eagerState,
-                   next: null
-                 }), cD = sD.eagerReducer === DD ? sD.eagerState : DD(cD, sD.action);
-                 else {
- ... (75 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               lite_default: 95,
+               webgl_default: 5
+             },
+             recordCcuAnalytics: !0,
+             extraLabelValues: [cU]
+           },
+           intel_gen9_lite_v1: {
+             name: "WebGPU on older Intel Windows PCs",
+             summary: "On Windows PCs with Intel HD or UHD 500-600 series graphics (about 2015 to 2020), which renderer each client defaults to.",
+             arms: {
+               lite_default: {
+                 label: "WebGPU on both clients",
+                 description: "The old JS client and the new wasm client both default to WebGPU."
+               },
+ ... (7 more added lines; see GitHub link above)
```

#### 273. `bundles/bloxd.io/main.js` (Changed code · before: `L6226-L6350` → after: `L16358-L16377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16358-L16377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16358-L16377) · [Before (L6226-L6350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L6226-L6350)

```diff
-             }), [aD, ED, cD]), nD.useEffect((function() {
-               return cD(ED._source, (function() {
-                 var DD = SD.getSnapshot,
-                   aD = SD.setSnapshot;
-                 try {
-                   aD(DD(ED._source));
-                   var cD = os(jD);
-                   mD.mutableReadLanes |= cD & mD.pendingLanes
-                 } catch (kD) {
-                   aD((function() {
-                     throw kD
-                   }))
-                 }
-               }))
-             }), [ED, cD]), em(CD, aD) && em(FD, ED) && em(yD, cD) || ((DD = {
-               pending: null,
- ... (109 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               lite_default: 10,
+               wasm_webgpu_default: 80,
+               webgl_default: 10
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["nv", "Hv"]
+           },
+           gpu_class_webgl_v1: {
+             name: "WebGPU on GPUs that default to WebGL2",
+             summary: "On GPUs where the new client defaults to WebGL2, and Windows PCs without full WebGPU, whether some keep WebGPU.",
+             arms: {
+               webgpu_default: {
+                 label: "WebGPU",
+                 description: "WebGPU stays the default on these GPUs."
+ ... (4 more added lines; see GitHub link above)
```

#### 274. `bundles/bloxd.io/main.js` (Changed code · before: `L6352-L6363` → after: `L16379-L16393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16379-L16393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16379-L16393) · [Before (L6352-L6363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L6352-L6363)

```diff
-             }))
-           }
- 
-           function Yv(DD, ED, aD) {
-             var cD = Xs(),
-               mD = os(DD),
-               kD = {
-                 lane: mD,
-                 action: aD,
-                 eagerReducer: null,
-                 eagerState: null,
-                 next: null
+             },
+             bucketWeights: {
+               webgpu_default: 10,
+               webgl_default: 90
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["nv", "Hv"]
+           },
+           gpu_class_webgl_v2_bifrost: {
+             name: "WebGPU on older Mali Android phones",
+             summary: "On Android phones with Mali-G31 to G76 graphics, whether players come back more with WebGPU as the default than with WebGL2.",
+             arms: {
+               bifrost_webgpu: {
+                 label: "WebGPU",
+                 description: "WebGPU is the default on these phones, where they fully support it."
```

#### 275. `bundles/bloxd.io/main.js` (Changed code · before: `L6365-L6392` → after: `L16395-L16398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16395-L16398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16395-L16398) · [Before (L6365-L6392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L6365-L6392)

```diff
-               TD = ED.pending;
-             if (null === TD ? kD.next = kD : (kD.next = TD.next, TD.next = kD), ED.pending = kD, TD = DD.alternate, DD === Cv || null !== TD && TD === Cv) ev = Vv = !0;
-             else {
-               if (0 === DD.lanes && (null === TD || 0 === TD.lanes) && null !== (TD = ED.lastRenderedReducer)) try {
-                 var vD = ED.lastRenderedState,
-                   nD = TD(vD, aD);
-                 if (kD.eagerReducer = TD, kD.eagerState = nD, em(nD, vD)) return
-               } catch (sD) {}
-               Ls(DD, mD, cD)
-             }
-           }
-           var Uv = {
-               readContext: bT,
-               useCallback: bv,
-               useContext: bv,
-               useEffect: bv,
- ... (12 more removed lines; see GitHub link above)
+               bifrost_webgl2: {
+                 label: "WebGL2 (current)",
+                 description: "WebGL2 is the default on these phones."
+               }
```

#### 276. `bundles/bloxd.io/main.js` (Changed code · before: `L6394-L6451` → after: `L16400-L16414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16400-L16414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16400-L16414) · [Before (L6394-L6451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L6394-L6451)

```diff
-             pv = {
-               readContext: bT,
-               useCallback: function(DD, ED) {
-                 return Mv().memoizedState = [DD, void 0 === ED ? null : ED], DD
-               },
-               useContext: bT,
-               useEffect: Xv,
-               useImperativeHandle: function(DD, ED, aD) {
-                 return aD = null !== aD && void 0 !== aD ? aD.concat([DD]) : null, Jv(4, 2, xv.bind(null, ED, DD), aD)
-               },
-               useLayoutEffect: function(DD, ED) {
-                 return Jv(4, 2, DD, ED)
-               },
-               useMemo: function(DD, ED) {
-                 var aD = Mv();
-                 return ED = void 0 === ED ? null : ED, DD = DD(), aD.memoizedState = [DD, ED], DD
- ... (42 more removed lines; see GitHub link above)
+             bucketWeights: {
+               bifrost_webgpu: 50,
+               bifrost_webgl2: 50
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["nv", "Hv"],
+             primaryMetric: "visit_play_minutes"
+           },
+           gpu_class_webgl_v3_adreno6_app: {
+             name: "WebGL2 on Adreno 6 Android app phones",
+             summary: "On Android app phones with Adreno 6xx graphics, whether the game does better with WebGL2 as the default than with WebGPU.",
+             arms: {
+               adreno6_webgpu: {
+                 label: "WebGPU (current)",
+                 description: "WebGPU is the default on these phones."
```

#### 277. `bundles/bloxd.io/main.js` (Changed code · before: `L6453-L6470` → after: `L16416-L16435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16416-L16435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16416-L16435) · [Before (L6453-L6470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L6453-L6470)

```diff
-               useOpaqueIdentifier: function() {
-                 if (av) {
-                   var DD = !1,
-                     ED = function(DD) {
-                       return {
-                         $$typeof: RD,
-                         toString: DD,
-                         valueOf: DD
-                       }
-                     }((function() {
-                       throw DD || (DD = !0, aD("r:" + (Tk++).toString(36))), Error(TD(355))
-                     })),
-                     aD = Qv(ED)[1];
-                   return 0 === (2 & Cv.mode) && (Cv.flags |= 516, rv(5, (function() {
-                     aD("r:" + (Tk++).toString(36))
-                   }), void 0, null)), ED
- ... (2 more removed lines; see GitHub link above)
+               adreno6_webgl2: {
+                 label: "WebGL2",
+                 description: "WebGL2 is the default on these phones."
+               }
+             },
+             bucketWeights: {
+               adreno6_webgpu: 50,
+               adreno6_webgl2: 50
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["nv", "Hv"],
+             primaryMetric: "visit_play_minutes"
+           },
+           gpu_class_webgl_v4_gen11_low: {
+             name: "WebGPU on Jasper Lake and Elkhart Lake Windows PCs",
+             summary: "On Windows PCs with Intel Jasper Lake, Elkhart Lake or Lakefield graphics, whether the game defaults to WebGPU or WebGL2.",
+ ... (4 more added lines; see GitHub link above)
```

#### 278. `bundles/bloxd.io/main.js` (Changed code · before: `L6472` → after: `L16437-L16440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16437-L16440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16437-L16440) · [Before (L6472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L6472)

```diff
-               unstable_isNewReconciler: !1
+               gen11_low_webgl2: {
+                 label: "WebGL2",
+                 description: "WebGL2 stays the default on these PCs."
+               }
```

#### 279. `bundles/bloxd.io/main.js` (Changed code · before: `L6474-L6485` → after: `L16442-L16456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16442-L16456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16442-L16456) · [Before (L6474-L6485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L6474-L6485)

```diff
-             gv = {
-               readContext: bT,
-               useCallback: fv,
-               useContext: bT,
-               useEffect: ov,
-               useImperativeHandle: iv,
-               useLayoutEffect: Lv,
-               useMemo: lv,
-               useReducer: Nv,
-               useRef: Bv,
-               useState: function() {
-                 return Nv(Pv)
+             bucketWeights: {
+               gen11_low_webgpu: 100,
+               gen11_low_webgl2: 0
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["nv", "Hv"],
+             primaryMetric: "visit_play_minutes"
+           },
+           gpu_class_webgl_v5_n100: {
+             name: "WebGPU on Intel N100 Windows PCs",
+             summary: "Rolled back 12-13. On Windows PCs with Intel N100-class graphics (Alder Lake-N, Twin Lake), WebGPU or WebGL2 by default.",
+             arms: {
+               n100_webgpu: {
+                 label: "WebGPU",
+                 description: "WebGPU is the default on these PCs."
```

#### 280. `bundles/bloxd.io/main.js` (Changed code · before: `L6487-L6500` → after: `L16458-L16477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16458-L16477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16458-L16477) · [Before (L6487-L6500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L6487-L6500)

```diff
-               useDebugValue: zv,
-               useDeferredValue: function(DD) {
-                 var ED = Nv(Pv),
-                   aD = ED[0],
-                   cD = ED[1];
-                 return ov((function() {
-                   var ED = yv.transition;
-                   yv.transition = 1;
-                   try {
-                     cD(DD)
-                   } finally {
-                     yv.transition = ED
-                   }
-                 }), [DD]), aD
+               n100_webgl2: {
+                 label: "WebGL2 (current)",
+                 description: "WebGL2 stays the default on these PCs."
+               }
+             },
+             bucketWeights: {
+               n100_webgpu: 0,
+               n100_webgl2: 100
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["nv", "Hv"],
+             primaryMetric: "visit_play_minutes"
+           },
+           gpu_class_webgl_v6_cros_intel: {
+             name: "WebGPU on Intel Chromebooks",
+             summary: "On Chromebooks with Intel graphics, whether the game defaults to WebGPU or WebGL2.",
+ ... (4 more added lines; see GitHub link above)
```

#### 281. `bundles/bloxd.io/main.js` (Changed code · before: `L6502-L6504` → after: `L16479-L16498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16479-L16498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16479-L16498) · [Before (L6502-L6504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L6502-L6504)

```diff
-               useTransition: function() {
-                 var DD = Nv(Pv)[0];
-                 return [Bv().current, DD]
+               cros_intel_webgl2: {
+                 label: "WebGL2 (current)",
+                 description: "WebGL2 stays the default on these Chromebooks."
+               }
+             },
+             bucketWeights: {
+               cros_intel_webgpu: 50,
+               cros_intel_webgl2: 50
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["nv", "Hv"],
+             primaryMetric: "visit_play_minutes"
+           },
+           vega_igpu_webgpu_v1: {
+             name: "WebGPU on AMD Ryzen integrated graphics",
+             summary: "On Windows PCs with AMD Ryzen 4000 or 5000 built-in graphics, whether the game uses WebGPU with one of two hang fixes, or WebGL2.",
+ ... (4 more added lines; see GitHub link above)
```

#### 282. `bundles/bloxd.io/main.js` (Changed code · before: `L6506-L6508` → after: `L16500-L16502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16500-L16502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16500-L16502) · [Before (L6506-L6508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L6506-L6508)

```diff
-               useMutableSource: Hv,
-               useOpaqueIdentifier: function() {
-                 return Nv(Pv)[0]
+               vega_webgpu_no_indirect: {
+                 label: "WebGPU, no indirect draws",
+                 description: "WebGPU is the default, drawing nothing indirectly."
```

#### 283. `bundles/bloxd.io/main.js` (Changed code · before: `L6510` → after: `L16504-L16507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16504-L16507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16504-L16507) · [Before (L6510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L6510)

```diff
-               unstable_isNewReconciler: !1
+               vega_webgl2: {
+                 label: "WebGL2 (current)",
+                 description: "WebGL2 stays the default on these PCs."
+               }
```

#### 284. `bundles/bloxd.io/main.js` (Changed code · before: `L6512-L6523` → after: `L16509-L16524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16509-L16524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16509-L16524) · [Before (L6512-L6523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L6512-L6523)

```diff
-             Zv = {
-               readContext: bT,
-               useCallback: fv,
-               useContext: bT,
-               useEffect: ov,
-               useImperativeHandle: iv,
-               useLayoutEffect: Lv,
-               useMemo: lv,
-               useReducer: Gv,
-               useRef: Bv,
-               useState: function() {
-                 return Gv(Pv)
+             bucketWeights: {
+               vega_webgpu_pacing: 25,
+               vega_webgpu_no_indirect: 25,
+               vega_webgl2: 50
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["nv", "Hv"],
+             primaryMetric: "visit_play_minutes"
+           },
+           vega_msaa_v1: {
+             name: "Antialiasing on AMD Ryzen integrated graphics",
+             summary: "On Windows PCs with AMD Ryzen 4000 or 5000 built-in graphics, whether WebGPU without antialiasing hangs less.",
+             arms: {
+               msaa_off: {
+                 label: "No antialiasing",
+                 description: "WebGPU draws without antialiasing where the player hasn't chosen it, so edges look rougher."
```

#### 285. `bundles/bloxd.io/main.js` (Changed code · before: `L6525-L6538` → after: `L16526-L16546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16526-L16546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16526-L16546) · [Before (L6525-L6538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L6525-L6538)

```diff
-               useDebugValue: zv,
-               useDeferredValue: function(DD) {
-                 var ED = Gv(Pv),
-                   aD = ED[0],
-                   cD = ED[1];
-                 return ov((function() {
-                   var ED = yv.transition;
-                   yv.transition = 1;
-                   try {
-                     cD(DD)
-                   } finally {
-                     yv.transition = ED
-                   }
-                 }), [DD]), aD
+               control: {
+                 label: "As before (current)",
+                 description: "Antialiasing stays on by default."
+               }
+             },
+             bucketWeights: {
+               msaa_off: 0,
+               control: 100
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["nv", "Hv"],
+             extraLabelValues: [vU],
+             primaryMetric: "visit_play_minutes"
+           },
+           old_intel_webgpu_v1: {
+             name: "WebGPU on older Intel HD graphics drivers",
+ ... (5 more added lines; see GitHub link above)
```

#### 286. `bundles/bloxd.io/main.js` (Changed code · before: `L6540-L6542` → after: `L16548-L16568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16548-L16568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16548-L16568) · [Before (L6540-L6542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L6540-L6542)

```diff
-               useTransition: function() {
-                 var DD = Gv(Pv)[0];
-                 return [Bv().current, DD]
+               control: {
+                 label: "WebGL2 (current)",
+                 description: "WebGL2 stays the default on these PCs."
+               }
+             },
+             bucketWeights: {
+               old_intel_webgpu: 10,
+               control: 90
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["nv", "Hv"],
+             extraLabelValues: [sU],
+             primaryMetric: "visit_play_minutes"
+           },
+           win_old_chromium_webgl_v1: {
+             name: "WebGL2 on older Chrome and Edge on Windows",
+ ... (5 more added lines; see GitHub link above)
```

#### 287. `bundles/bloxd.io/main.js` (Changed code · before: `L6544-L6546` → after: `L16570-L16590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16570-L16590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16570-L16590) · [Before (L6544-L6546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L6544-L6546)

```diff
-               useMutableSource: Hv,
-               useOpaqueIdentifier: function() {
-                 return Gv(Pv)[0]
+               control: {
+                 label: "WebGPU (old default)",
+                 description: "WebGPU stays the default in these browsers, kept to see a fix."
+               }
+             },
+             bucketWeights: {
+               old_chromium_webgl2: 95,
+               control: 5
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["nv", "Hv"],
+             extraLabelValues: [hU],
+             primaryMetric: "visit_play_minutes"
+           },
+           loss_light_start_v1: {
+             name: "Lighter start after GPU losses",
+ ... (5 more added lines; see GitHub link above)
```

#### 288. `bundles/bloxd.io/main.js` (Changed code · before: `L6548` → after: `L16592-L16595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16592-L16595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16592-L16595) · [Before (L6548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L6548)

```diff
-               unstable_isNewReconciler: !1
+               control: {
+                 label: "As before (current)",
+                 description: "Loads draw as they do today, crashes or not."
+               }
```

#### 289. `bundles/bloxd.io/main.js` (Changed code · before: `L6550-L6593` → after: `L16597-L16624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16597-L16624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16597-L16624) · [Before (L6550-L6593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L6550-L6593)

```diff
-             Ov = wD.ReactCurrentOwner,
-             dv = !1;
- 
-           function Dn(DD, ED, aD, cD) {
-             ED.child = null === DD ? iT(ED, null, aD, cD) : xT(ED, DD.child, aD, cD)
-           }
- 
-           function En(DD, ED, aD, cD, mD) {
-             aD = aD.render;
-             var kD = ED.ref;
-             return eT(ED, mD), cD = wv(DD, ED, aD, cD, kD, mD), null === DD || dv ? (ED.flags |= 1, Dn(DD, ED, cD, mD), ED.child) : (ED.updateQueue = DD.updateQueue, ED.flags &= -517, DD.lanes &= ~mD, Mn(DD, ED, mD))
-           }
- 
-           function an(DD, ED, aD, cD, mD, kD) {
-             if (null === DD) {
-               var TD = aD.type;
- ... (28 more removed lines; see GitHub link above)
+             bucketWeights: {
+               light: 50,
+               control: 50
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["nv"],
+             extraLabelValues: [DU],
+             primaryMetric: "visit_play_minutes"
+           },
+           hotbar_scale_kbm_v1: {
+             name: "Mouse and keyboard hotbar size for new players",
+             summary: "How big the hotbar and the bars over it are by default for new mouse and keyboard players.",
+             arms: {
+               scale_85: {
+                 label: "Smaller",
+                 description: "The hotbar and its bars are 85% of today's size by default."
+ ... (12 more added lines; see GitHub link above)
```

#### 290. `bundles/bloxd.io/main.js` (Changed code · before: `L6595-L6738` → after: `L16626-L16648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16626-L16648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16626-L16648) · [Before (L6595-L6738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L6595-L6738)

```diff
-             else null !== kD ? (cD = kD.baseLanes | aD, ED.memoizedState = null) : cD = aD, ps(ED, cD);
-             return Dn(DD, ED, mD, aD), ED.child
-           }
- 
-           function kn(DD, ED) {
-             var aD = ED.ref;
-             (null === DD && null !== aD || null !== DD && DD.ref !== aD) && (ED.flags |= 128)
-           }
- 
-           function Tn(DD, ED, aD, cD, mD) {
-             var kD = tk(aD) ? Nk : Ak.current;
-             return kD = Gk(ED, kD), eT(ED, mD), aD = wv(DD, ED, aD, cD, kD, mD), null === DD || dv ? (ED.flags |= 1, Dn(DD, ED, aD, mD), ED.child) : (ED.updateQueue = DD.updateQueue, ED.flags &= -517, DD.lanes &= ~mD, Mn(DD, ED, mD))
-           }
- 
-           function vn(DD, ED, aD, cD, mD) {
-             if (tk(aD)) {
- ... (128 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               scale_85: 0,
+               scale_115: 0,
+               scale_130: 0,
+               control: 1
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["Xv"],
+             extraLabelValues: [dU],
+             primaryMetric: "return_day_1"
+           },
+           ios_icon_worker_v1: {
+             name: "Block icon drawing and iOS crashes",
+             summary: "Stopped 12-18: on Safari and iOS, whether drawing block icons in a background worker made pages crash more; it didn't, so worker.",
+             arms: {
+ ... (7 more added lines; see GitHub link above)
```

#### 291. `bundles/bloxd.io/main.js` (Changed code · before: `L6740-L6772` → after: `L16650-L16668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16650-L16668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16650-L16668) · [Before (L6740-L6772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L6740-L6772)

```diff
-               cD &= 1
-             }
-             if (wk(OT, cD), 0 === (2 & ED.mode)) ED.memoizedState = null;
-             else switch (mD) {
-               case "forwards":
-                 for (aD = ED.child, mD = null; null !== aD;) null !== (DD = aD.alternate) && null === dT(DD) && (mD = aD), aD = aD.sibling;
-                 null === (aD = mD) ? (mD = ED.child, ED.child = null) : (mD = aD.sibling, aD.sibling = null), Wn(ED, !1, mD, aD, kD, ED.lastEffect);
-                 break;
-               case "backwards":
-                 for (aD = null, mD = ED.child, ED.child = null; null !== mD;) {
-                   if (null !== (DD = mD.alternate) && null === dT(DD)) {
-                     ED.child = mD;
-                     break
-                   }
-                   DD = mD.sibling, mD.sibling = aD, aD = mD, mD = DD
-                 }
- ... (17 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               worker: 1,
+               page: 0
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["hv"]
+           },
+           first_world_setup_v1: {
+             name: "First My World setup (round 1)",
+             summary: "Stopped 11-16: whether a player's first My World starts with picking its gamemode and map; too many left before Play.",
+             arms: {
+               setup: {
+                 label: "Setup first",
+                 description: "Players pick their world's gamemode and map before it opens."
+               },
+ ... (3 more added lines; see GitHub link above)
```

#### 292. `bundles/bloxd.io/main.js` (Changed code · before: `L6774-L7053` → after: `L16670-L16689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16670-L16689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16670-L16689) · [Before (L6774-L7053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L6774-L7053)

```diff
-               return ED.child
-             }
-             return null
-           }
- 
-           function An(DD, ED) {
-             if (!av) switch (DD.tailMode) {
-               case "hidden":
-                 ED = DD.tail;
-                 for (var aD = null; null !== ED;) null !== ED.alternate && (aD = ED), ED = ED.sibling;
-                 null === aD ? DD.tail = null : aD.sibling = null;
-                 break;
-               case "collapsed":
-                 aD = DD.tail;
-                 for (var cD = null; null !== aD;) null !== aD.alternate && (cD = aD), aD = aD.sibling;
-                 null === cD ? ED || null === DD.tail ? DD.tail = null : DD.tail.sibling = null : cD.sibling = null
- ... (264 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               setup: 0,
+               control: 1
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["vv", "site_used"],
+             primaryMetric: "return_day_1"
+           },
+           first_world_setup_v2: {
+             name: "First My World setup (round 2)",
+             summary: "Stopped: whether a player's first My World starts with picking its gamemode, map and basic rules.",
+             arms: {
+               setup: {
+                 label: "Setup first",
+                 description: "Players pick gamemode, map, day and night, fall damage and guns before the world opens."
+ ... (4 more added lines; see GitHub link above)
```

#### 293. `bundles/bloxd.io/main.js` (Changed code · before: `L7055-L7058` → after: `L16691-L16710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16691-L16710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16691-L16710) · [Before (L7055-L7058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L7055-L7058)

```diff
-               if (aD === ED) break;
-               for (; null === aD.sibling;) {
-                 if (null === aD.return || aD.return === ED) return;
-                 aD = aD.return
+             },
+             bucketWeights: {
+               setup: 0,
+               control: 1
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["vv", "site_used"],
+             primaryMetric: "return_days_1_to_7"
+           },
+           loading_bar_v1: {
+             name: "Loading screen progress",
+             summary: "Ended 12-07: how the loading screen shows progress; every player's screen now shows the bar.",
+             arms: {
+               ring: {
+                 label: "Logo ring",
+                 description: "A ring around the logo fills as the game loads."
+ ... (4 more added lines; see GitHub link above)
```

#### 294. `bundles/bloxd.io/main.js` (Changed code · before: `L7060-L7085` → after: `L16712-L16731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16712-L16731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16712-L16731) · [Before (L7060-L7085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L7060-L7085)

```diff
-               aD.sibling.return = aD.return, aD = aD.sibling
-             }
-           }, un = function() {}, yn = function(DD, ED, aD, cD) {
-             var kD = DD.memoizedProps;
-             if (kD !== cD) {
-               DD = ED.stateNode, YT(fT.current);
-               var TD, vD = null;
-               switch (aD) {
-                 case "input":
-                   kD = EE(DD, kD), cD = EE(DD, cD), vD = [];
-                   break;
-                 case "option":
-                   kD = vE(DD, kD), cD = vE(DD, cD), vD = [];
-                   break;
-                 case "select":
-                   kD = mD({}, kD, {
- ... (10 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               ring: 0,
+               bar: 1
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["site_used"],
+             primaryMetric: "visit_play_minutes"
+           },
+           intel_gen78_wasm_v1: {
+             name: "New client on old Intel GPUs",
+             summary: "On Intel gen 7-8 graphics (about 2012 to 2015): new wasm client vs old JS client; all now get the new one.",
+             arms: {
+               wasm_webgl: {
+                 label: "New client",
+                 description: "The game runs on the new wasm client with WebGL2."
+ ... (4 more added lines; see GitHub link above)
```

#### 295. `bundles/bloxd.io/main.js` (Changed code · before: `L7087-L7128` → after: `L16733-L16859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16733-L16859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16733-L16859) · [Before (L7087-L7128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L7087-L7128)

```diff
-               for (uD in GE(aD, cD), aD = null, kD)
-                 if (!cD.hasOwnProperty(uD) && kD.hasOwnProperty(uD) && null != kD[uD])
-                   if ("style" === uD) {
-                     var sD = kD[uD];
-                     for (TD in sD) sD.hasOwnProperty(TD) && (aD || (aD = {}), aD[TD] = "")
-                   } else "dangerouslySetInnerHTML" !== uD && "children" !== uD && "suppressContentEditableWarning" !== uD && "suppressHydrationWarning" !== uD && "autoFocus" !== uD && (nD.hasOwnProperty(uD) ? vD || (vD = []) : (vD = vD || []).push(uD, null));
-               for (uD in cD) {
-                 var ID = cD[uD];
-                 if (sD = null != kD ? kD[uD] : void 0, cD.hasOwnProperty(uD) && ID !== sD && (null != ID || null != sD))
-                   if ("style" === uD)
-                     if (sD) {
-                       for (TD in sD) !sD.hasOwnProperty(TD) || ID && ID.hasOwnProperty(TD) || (aD || (aD = {}), aD[TD] = "");
-                       for (TD in ID) ID.hasOwnProperty(TD) && sD[TD] !== ID[TD] && (aD || (aD = {}), aD[TD] = ID[TD])
-                     } else aD || (vD || (vD = []), vD.push(uD, aD)), aD = ID;
-                 else "dangerouslySetInnerHTML" === uD ? (ID = ID ? ID.__html : void 0, sD = sD ? sD.__html : void 0, null != ID && sD !== ID && (vD = vD || []).push(uD, ID)) : "children" === uD ? "string" !== typeof ID && "number" !== typeof ID || (vD = vD || []).push(uD, "" + ID … [truncated]
-               }
- ... (26 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               wasm_webgl: 100,
+               js_client: 0
+             },
+             recordCcuAnalytics: !0,
+             extraLabelValues: [jU],
+             primaryMetric: "visit_play_minutes"
+           },
+           daily_drop_ingame_v1: {
+             name: "Daily chest ready, in the game",
+             summary: "Players are told in the game when their Lucky Skin Block is ready.",
+             arms: {
+               toast: {
+                 label: "Card in the game",
+                 description: "A card at 3 minutes of play, once per chest, opening the Store over the game."
+ ... (111 more added lines; see GitHub link above)
```

#### 296. `bundles/bloxd.io/main.js` (Changed code · before: `L7131-L7243` → after: `L16862-L16873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16862-L16873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16862-L16873) · [Before (L7131-L7243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L7131-L7243)

```diff
-             var kD = DD.stateNode;
-             return null !== kD && "function" === typeof kD.componentDidCatch && (aD.callback = function() {
-               "function" !== typeof cD && (null === ws ? ws = new Set([this]) : ws.add(this), tn(0, ED));
-               var DD = ED.stack;
-               this.componentDidCatch(ED.value, {
-                 componentStack: null !== DD ? DD : ""
-               })
-             }), aD
-           }
-           var rn = "function" === typeof WeakSet ? WeakSet : Set;
- 
-           function qn(DD) {
-             var ED = DD.ref;
-             if (null !== ED)
-               if ("function" === typeof ED) try {
-                 ED(null)
- ... (97 more removed lines; see GitHub link above)
+           },
+           new_player_games_v1: {
+             name: "Great First Games row for new players",
+             summary: "New players on bloxd.io and the apps: does a first-week row of the player-made games new players return to bring more back?",
+             arms: {
+               row: {
+                 label: "Great First Games row",
+                 description: "A row below Top Games of player-made games new players come back from most."
+               },
+               control: {
+                 label: "No row (current)",
+                 description: "The homepage stays as it is."
```

#### 297. `bundles/bloxd.io/main.js` (Changed code · before: `L7245-L7248` → after: `L16875-L16904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16875-L16904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16875-L16904) · [Before (L7245-L7248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L7245-L7248)

```diff
-               if (aD === DD) break;
-               for (; null === aD.sibling;) {
-                 if (null === aD.return || aD.return === DD) return;
-                 aD = aD.return
+             },
+             bucketWeights: {
+               row: 0,
+               control: 1
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["site_used", "Xv"],
+             ccuFromExposure: !0,
+             primaryMetric: "return_days_1_to_7"
+           },
+           smp2_first_goal_v1: {
+             name: "SMP first goal",
+             summary: "For players new to the Bloxd SMP: today's one-step tutorial, a five-step Starter Path card, or the portal first.",
+             bucketWeights: {
+               starter_path: 0,
+               portal_first: 0,
+ ... (14 more added lines; see GitHub link above)
```

#### 298. `bundles/bloxd.io/main.js` (Changed code · before: `L7250-L7309` → after: `L16906-L16925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16906-L16925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16906-L16925) · [Before (L7250-L7309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L7250-L7309)

```diff
-               aD.sibling.return = aD.return, aD = aD.sibling
-             }
-           }
- 
-           function Xn(DD, ED) {
-             if (Jk && "function" === typeof Jk.onCommitFiberUnmount) try {
-               Jk.onCommitFiberUnmount(Bk, ED)
-             } catch (kD) {}
-             switch (ED.tag) {
-               case 0:
-               case 11:
-               case 14:
-               case 15:
-               case 22:
-                 if (null !== (DD = ED.updateQueue) && null !== (DD = DD.lastEffect)) {
-                   var aD = DD = DD.next;
- ... (44 more removed lines; see GitHub link above)
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["game_name_with_variation"],
+             primaryMetric: "return_day_1"
+           },
+           smp2_landing_v1: {
+             name: "SMP safe first landings",
+             summary: "For players new to the Bloxd SMP: where the portal drops them on their first three trips.",
+             bucketWeights: {
+               safe: 0,
+               control: 1
+             },
+             arms: {
+               safe: {
+                 label: "Safe landings",
+                 description: "The first three portal trips land in a forest at least 150 blocks from any protected base."
+ ... (4 more added lines; see GitHub link above)
```

#### 299. `bundles/bloxd.io/main.js` (Changed code · before: `L7311-L7331` → after: `L16927-L16946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16927-L16946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16927-L16946) · [Before (L7311-L7331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L7311-L7331)

```diff
-               throw Error(TD(160))
-             }
-             var aD = ED;
-             switch (ED = aD.stateNode, aD.tag) {
-               case 5:
-                 var cD = !1;
-                 break;
-               case 3:
-               case 4:
-                 ED = ED.containerInfo, cD = !0;
-                 break;
-               default:
-                 throw Error(TD(161))
-             }
-             16 & aD.flags && (WE(ED, ""), aD.flags &= -17);DD: ED: for (aD = DD;;) {
-               for (; null === aD.sibling;) {
- ... (5 more removed lines; see GitHub link above)
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["game_name_with_variation"],
+             primaryMetric: "return_day_1"
+           },
+           smp2_starter_kit_v1: {
+             name: "SMP starter kit",
+             summary: "For players new to the Bloxd SMP: tools and food on their first portal landing.",
+             bucketWeights: {
+               kit: 0,
+               control: 1
+             },
+             arms: {
+               kit: {
+                 label: "Starter kit",
+                 description: "A wood pickaxe, a wood axe and 3 bread on the first landing."
+ ... (4 more added lines; see GitHub link above)
```

#### 300. `bundles/bloxd.io/main.js` (Changed code · before: `L7333-L7336` → after: `L16948-L16967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16948-L16967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16948-L16967) · [Before (L7333-L7336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L7333-L7336)

```diff
-               for (aD.sibling.return = aD.return, aD = aD.sibling; 5 !== aD.tag && 6 !== aD.tag && 18 !== aD.tag;) {
-                 if (2 & aD.flags) continue ED;
-                 if (null === aD.child || 4 === aD.tag) continue ED;
-                 aD.child.return = aD, aD = aD.child
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["game_name_with_variation"],
+             primaryMetric: "return_day_1"
+           },
+           smp2_return_gift_v1: {
+             name: "SMP come-back gift",
+             summary: "For players new to the Bloxd SMP: an Iron Pickaxe promised for coming back the next day.",
+             bucketWeights: {
+               tomorrow_gift: 0,
+               control: 1
+             },
+             arms: {
+               tomorrow_gift: {
+                 label: "Come-back gift",
+                 description: "A minute in, a card promises an Iron Pickaxe; a visit at least 12 hours later gives it."
+ ... (4 more added lines; see GitHub link above)
```

#### 301. `bundles/bloxd.io/main.js` (Changed code · before: `L7338-L7340` → after: `L16969-L16984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16969-L16984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16969-L16984) · [Before (L7338-L7340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L7338-L7340)

```diff
-               if (!(2 & aD.flags)) {
-                 aD = aD.stateNode;
-                 break DD
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["game_name_with_variation"],
+             primaryMetric: "return_days_1_to_7"
+           },
+           ios_model_workers_v1: {
+             name: "One model worker on the iPad app",
+             summary: "Stopped 12-16: whether one 3D model worker, not two, cuts crashes on A-chip iPads in the iOS app; it read more, so two.",
+             arms: {
+               one: {
+                 label: "One model worker",
+                 description: "3D models build on one background worker, to save memory."
+               },
+               control: {
+                 label: "Two model workers (current)",
+                 description: "3D models build on two background workers, as before."
```

#### 302. `bundles/bloxd.io/main.js` (Changed code · before: `L7342-L7379` → after: `L16986-L17006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16986-L17006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16986-L17006) · [Before (L7342-L7379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L7342-L7379)

```diff
-             }
-             cD ? fn(DD, aD, ED) : hn(DD, aD, ED)
-           }
- 
-           function fn(DD, ED, aD) {
-             var cD = DD.tag,
-               mD = 5 === cD || 6 === cD;
-             if (mD) DD = mD ? DD.stateNode : DD.stateNode.instance, ED ? 8 === aD.nodeType ? aD.parentNode.insertBefore(DD, ED) : aD.insertBefore(DD, ED) : (8 === aD.nodeType ? (ED = aD.parentNode).insertBefore(DD, aD) : (ED = aD).appendChild(DD), null !== (aD = aD._reactRootCont … [truncated]
-             else if (4 !== cD && null !== (DD = DD.child))
-               for (fn(DD, ED, aD), DD = DD.sibling; null !== DD;) fn(DD, ED, aD), DD = DD.sibling
-           }
- 
-           function hn(DD, ED, aD) {
-             var cD = DD.tag,
-               mD = 5 === cD || 6 === cD;
-             if (mD) DD = mD ? DD.stateNode : DD.stateNode.instance, ED ? aD.insertBefore(DD, ED) : aD.appendChild(DD);
- ... (22 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               one: 0,
+               control: 1
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["Lv"],
+             extraLabelValues: [rU],
+             primaryMetric: "visit_play_minutes"
+           },
+           ios_oldramp_v1: {
+             name: "First-play ramp on old small iOS",
+             summary: "Stopped 12-12: whether a first-play ramp on 2-3 GB iOS 16 and older devices cuts crashes; it didn't, so no ramp.",
+             arms: {
+               ramp: {
+                 label: "First-play ramp",
+ ... (5 more added lines; see GitHub link above)
```

#### 303. `bundles/bloxd.io/main.js` (Changed code · before: `L7381-L7391` → after: `L17008-L17028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17008-L17028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17008-L17028) · [Before (L7381-L7391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L7381-L7391)

```diff
-               if (5 === mD.tag || 6 === mD.tag) {
-                 DD: for (var vD = DD, nD = mD, sD = nD;;)
-                   if (Xn(vD, sD), null !== sD.child && 4 !== sD.tag) sD.child.return = sD, sD = sD.child;
-                   else {
-                     if (sD === nD) break DD;
-                     for (; null === sD.sibling;) {
-                       if (null === sD.return || sD.return === nD) break DD;
-                       sD = sD.return
-                     }
-                     sD.sibling.return = sD.return, sD = sD.sibling
-                   }cD ? (vD = aD, nD = mD.stateNode, 8 === vD.nodeType ? vD.parentNode.removeChild(nD) : vD.removeChild(nD)) : aD.removeChild(mD.stateNode)
+             },
+             bucketWeights: {
+               ramp: 0,
+               control: 100
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["Lv"],
+             extraLabelValues: [TU],
+             primaryMetric: "visit_play_minutes"
+           },
+           gifting_system_v1: {
+             name: "Gifting system",
+             summary: "Gift senders: wraps, messages and gift openings, against today's gifts (accounts, split by the server).",
+             arms: {
+               gifting: {
+                 label: "Wraps and messages",
+ ... (5 more added lines; see GitHub link above)
```

#### 304. `bundles/bloxd.io/main.js` (Changed code · before: `L7393-L7400` → after: `L17030-L17050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17030-L17050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17030-L17050) · [Before (L7393-L7400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L7393-L7400)

```diff
-               else if (4 === mD.tag) {
-                 if (null !== mD.child) {
-                   aD = mD.stateNode.containerInfo, cD = !0, mD.child.return = mD, mD = mD.child;
-                   continue
-                 }
-               } else if (Xn(DD, mD), null !== mD.child) {
-                 mD.child.return = mD, mD = mD.child;
-                 continue
+             },
+             bucketWeights: {
+               gifting: 1,
+               control: 1
+             },
+             recordCcuAnalytics: !0,
+             extraLabelValues: [GU],
+             ccuFromExposure: !0,
+             primaryMetric: "visit_play_minutes"
+           },
+           nps_ask_v1: {
+             name: "Monthly recommend question",
+             summary: "Whether asking players once a month how likely they are to recommend Bloxd costs any play (accounts, split by the server).",
+             arms: {
+               ask: {
+                 label: "Asked",
+ ... (5 more added lines; see GitHub link above)
```

#### 305. `bundles/bloxd.io/main.js` (Changed code · before: `L7402-L7405` → after: `L17052-L17071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17052-L17071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17052-L17071) · [Before (L7402-L7405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L7402-L7405)

```diff
-               if (mD === ED) break;
-               for (; null === mD.sibling;) {
-                 if (null === mD.return || mD.return === ED) return;
-                 4 === (mD = mD.return).tag && (kD = !1)
+             },
+             bucketWeights: {
+               ask: 1,
+               control: 1
+             },
+             recordCcuAnalytics: !0,
+             extraLabelValues: [SU],
+             primaryMetric: "visit_play_minutes"
+           },
+           post_match_screen_v1: {
+             name: "Match results screen",
+             summary: "After a session-mode match, whether players see a results screen or today's text line.",
+             arms: {
+               results: {
+                 label: "Results screen",
+                 description: "Victory or Defeat, the winners, every player's stats with Advanced stats, MVP and SVPs, and Play Again."
+ ... (4 more added lines; see GitHub link above)
```

#### 306. `bundles/bloxd.io/main.js` (Changed code · before: `L7407-L7550` → after: `L17073-L17100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17073-L17100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17073-L17100) · [Before (L7407-L7550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L7407-L7550)

```diff
-               mD.sibling.return = mD.return, mD = mD.sibling
-             }
-           }
- 
-           function Un(DD, ED) {
-             switch (ED.tag) {
-               case 0:
-               case 11:
-               case 14:
-               case 15:
-               case 22:
-                 var aD = ED.updateQueue;
-                 if (null !== (aD = null !== aD ? aD.lastEffect : null)) {
-                   var cD = aD = aD.next;
-                   do {
-                     3 === (3 & cD.tag) && (DD = cD.destroy, cD.destroy = void 0, void 0 !== DD && DD()), cD = cD.next
- ... (128 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               results: 1,
+               control: 1
+             },
+             recordCcuAnalytics: !1,
+             ccuFromExposure: !0,
+             primaryMetric: "visit_play_minutes"
+           },
+           cg_first_screen_v1: {
+             name: "CrazyGames first screen",
+             summary: "What a new CrazyGames player's first home page shows.",
+             arms: {
+               control: {
+                 label: "Current page",
+                 description: "Today's home page."
+ ... (12 more added lines; see GitHub link above)
```

#### 307. `bundles/bloxd.io/main.js` (Changed code · before: `L7552-L7588` → after: `L17102-L17124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17102-L17124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17102-L17124) · [Before (L7552-L7588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L7552-L7588)

```diff
-             }(DD), rs), DD
-           }
- 
-           function Ls(DD, ED, aD) {
-             if (50 < Ks) throw Ks = 0, Hs = null, Error(TD(185));
-             if (null === (DD = xs(DD, ED))) return null;
-             pa(DD, ED, aD), DD === Es && (Is |= ED, 4 === Ts && ls(DD, cs));
-             var cD = cT();
-             1 === ED ? 0 !== (8 & Ds) && 0 === (48 & Ds) ? hs(DD) : (zs(DD, aD), 0 === Ds && (Fs(), vT())) : (0 === (4 & Ds) || 98 !== cD && 99 !== cD || (null === ts ? ts = new Set([DD]) : ts.add(DD)), zs(DD, aD)), ys = DD
-           }
- 
-           function xs(DD, ED) {
-             DD.lanes |= ED;
-             var aD = DD.alternate;
-             for (null !== aD && (aD.lanes |= ED), aD = DD, DD = DD.return; null !== DD;) DD.childLanes |= ED, null !== (aD = DD.alternate) && (aD.childLanes |= ED), aD = DD, DD = DD.return;
-             return 3 === aD.tag ? aD.stateNode : null
- ... (21 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               control: 1,
+               hero_bedwars: 0,
+               hero_factory: 0,
+               eight_tiles: 0
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["Xv"],
+             ccuFromExposure: !0,
+             primaryMetric: "return_days_1_to_7"
+           },
+           classic_home_v1: {
+             name: "Old home page for new players",
+             summary: "Whether new players do better on the home page from before September's redesign.",
+             arms: {
+ ... (7 more added lines; see GitHub link above)
```

#### 308. `bundles/bloxd.io/main.js` (Changed code · before: `L7590-L7672` → after: `L17126-L17162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17126-L17162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17126-L17162) · [Before (L7590-L7672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L7590-L7672)

```diff
-               15 === ED ? (aD = hs.bind(null, DD), null === Ok ? (Ok = [aD], dk = Xk(lk, nT)) : Ok.push(aD), aD = gk) : 14 === ED ? aD = TT(99, hs.bind(null, DD)) : (aD = function(DD) {
-                 switch (DD) {
-                   case 15:
-                   case 14:
-                     return 99;
-                   case 13:
-                   case 12:
-                   case 11:
-                   case 10:
-                     return 98;
-                   case 9:
-                   case 8:
-                   case 7:
-                   case 6:
-                   case 4:
-                   case 5:
- ... (67 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               control: 1,
+               classic: 0
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["game_name_with_variation"],
+             ccuFromExposure: !0,
+             primaryMetric: "return_days_1_to_7"
+           },
+           interest_picker_v1: {
+             name: "Ask new players what they like to play",
+             summary: "New players on bloxd.io and the apps: does asking what they like to play, and showing those games first, bring more back?",
+             arms: {
+               strip_reorder: {
+                 label: "Strip, picks first",
+ ... (21 more added lines; see GitHub link above)
```

#### 309. `bundles/bloxd.io/main.js` (Changed code · before: `L7674-L7755` → after: `L17164-L17188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17164-L17188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17164-L17188) · [Before (L7674-L7755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L7674-L7755)

```diff
-             }
-             return zs(DD, aT()), DD.callbackNode === ED ? fs.bind(null, DD) : null
-           }
- 
-           function ls(DD, ED) {
-             for (ED &= ~us, ED &= ~Is, DD.suspendedLanes |= ED, DD.pingedLanes &= ~ED, DD = DD.expirationTimes; 0 < ED;) {
-               var aD = 31 - ga(ED),
-                 cD = 1 << aD;
-               DD[aD] = -1, ED &= ~cD
-             }
-           }
- 
-           function hs(DD) {
-             if (0 !== (48 & Ds)) throw Error(TD(327));
-             if (nI(), DD === Es && 0 !== (DD.expiredLanes & cs)) {
-               var ED = cs,
- ... (66 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               strip_reorder: 1,
+               strip_ask: 1,
+               strip_row: 0,
+               popup_reorder: 0,
+               inferred: 0,
+               control: 1
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["site_used", "Xv"],
+             ccuFromExposure: !0,
+             primaryMetric: "return_days_1_to_7"
+           },
+           khr_warm_links_v1: {
+             name: "Intel Windows WebGL2 shader link pacing",
+ ... (9 more added lines; see GitHub link above)
```

#### 310. `bundles/bloxd.io/main.js` (Changed code · before: `L7757-L7849` → after: `L17190-L17209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17190-L17209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17190-L17209) · [Before (L7757-L7849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L7757-L7849)

```diff
-             Es = DD, as = bI(DD.current, null), cs = ms = ns = ED, Ts = 0, vs = null, us = Is = ss = 0
-           }
- 
-           function Os(DD, ED) {
-             for (;;) {
-               var aD = as;
-               try {
-                 if (FT(), uv.current = Uv, Vv) {
-                   for (var cD = Cv.memoizedState; null !== cD;) {
-                     var mD = cD.queue;
-                     null !== mD && (mD.pending = null), cD = cD.next
-                   }
-                   Vv = !1
-                 }
-                 if (Sv = 0, jv = Fv = Cv = null, ev = !1, dn.current = null, null === aD || null === aD.return) {
-                   Ts = 1, vs = ED, as = null;
- ... (77 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               capped: 90,
+               control: 10
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["nv", "Hv"],
+             primaryMetric: "visit_play_minutes"
+           },
+           khr_later_links_v1: {
+             name: "Intel Windows WebGL2 shaders on later joins",
+             summary: "Whether joining another game loads faster on newer Intel Windows PCs' WebGL2 when its shaders compile side by side.",
+             arms: {
+               side_by_side: {
+                 label: "Side by side",
+                 description: "Shaders a later game needs compile side by side behind its loading screen."
+ ... (4 more added lines; see GitHub link above)
```

#### 311. `bundles/bloxd.io/main.js` (Changed code · before: `L7851-L7900` → after: `L17211-L17229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17211-L17229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17211-L17229) · [Before (L7851-L7900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L7851-L7900)

```diff
-               break
-             }
-           }
- 
-           function ds() {
-             var DD = On.current;
-             return On.current = Uv, null === DD ? Uv : DD
-           }
- 
-           function DI(DD, ED) {
-             var aD = Ds;
-             Ds |= 16;
-             var cD = ds();
-             for (Es === DD && cs === ED || Zs(DD, ED);;) try {
-               EI();
-               break
- ... (34 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               side_by_side: 0,
+               one_by_one: 1
+             },
+             recordCcuAnalytics: !1,
+             primaryMetric: "visit_play_minutes"
+           },
+           khr_warm_gate_v1: {
+             name: "Intel Windows WebGL2 idle shader warm-up",
+             summary: "Ended 12-26: compiling warm-up shaders only while idle did not clearly cut freezes on Intel Windows PCs, so any time.",
+             arms: {
+               gate_on: {
+                 label: "While idle",
+                 description: "Warm-up shaders after the world first shows compile only while the player is idle."
+               },
+ ... (3 more added lines; see GitHub link above)
```

#### 312. `bundles/bloxd.io/main.js` (Changed code · before: `L7902-L8030` → after: `L17231-L17250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17231-L17250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17231-L17250) · [Before (L7902-L8030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L7902-L8030)

```diff
-               if (null !== (ED = ED.sibling)) return void(as = ED);
-               as = ED = DD
-             } while (null !== ED);
-             0 === Ts && (Ts = 5)
-           }
- 
-           function kI(DD) {
-             var ED = cT();
-             return kT(99, TI.bind(null, DD, ED)), null
-           }
- 
-           function TI(DD, ED) {
-             do {
-               nI()
-             } while (null !== As);
-             if (0 !== (48 & Ds)) throw Error(TD(327));
- ... (113 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               gate_on: 0,
+               gate_off: 1
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["nv", "Hv"],
+             primaryMetric: "visit_play_minutes"
+           },
+           firefox_check_on_page_v1: {
+             name: "Firefox browser check on the page",
+             summary: "In Firefox, whether running the browser check unseen on the page, not in a hidden popup, asks fewer players to click.",
+             arms: {
+               on_page: {
+                 label: "Unseen on the page",
+                 description: "The browser check runs on the page, unseen; its popup shows only if Cloudflare asks for a click."
+ ... (4 more added lines; see GitHub link above)
```

#### 313. `bundles/bloxd.io/main.js` (Changed code · before: `L8032-L8111` → after: `L17252-L17272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17252-L17272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17252-L17272) · [Before (L8032-L8111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L8032-L8111)

```diff
-               Ec = !!Zm, Om = Zm = null, DD.current = aD, es = cD;
-               do {
-                 try {
-                   for (bD = DD; null !== es;) {
-                     var AD = es.flags;
-                     if (36 & AD && Jn(bD, es.alternate, es), 128 & AD) {
-                       WD = void 0;
-                       var PD = es.ref;
-                       if (null !== PD) {
-                         var ND = es.stateNode;
-                         es.tag, WD = ND, "function" === typeof PD ? PD(WD) : PD.current = WD
-                       }
-                     }
-                     es = es.nextEffect
-                   }
-                 } catch (GD) {
- ... (64 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               on_page: 0,
+               control: 1
+             },
+             recordCcuAnalytics: !0,
+             ccuFromExposure: !0,
+             extraLabelValues: [iU],
+             primaryMetric: "visit_play_minutes"
+           },
+           login_ask_v2: {
+             name: "Login popup for guests with 40+ minutes",
+             summary: "Whether guests with 40+ minutes of account play get a popup on the home page asking them to log in.",
+             arms: {
+               popup: {
+                 label: "Popup",
+ ... (5 more added lines; see GitHub link above)
```

#### 314. `bundles/bloxd.io/main.js` (Changed code · before: `L8113-L8121` → after: `L17274-L17294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17274-L17294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17274-L17294) · [Before (L8113-L8121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L8113-L8121)

```diff
-             }
-             for (aD = Ns, Ns = [], cD = 0; cD < aD.length; cD += 2) {
-               mD = aD[cD], kD = aD[cD + 1];
-               try {
-                 var nD = mD.create;
-                 mD.destroy = nD()
-               } catch (sD) {
-                 if (null === kD) throw Error(TD(330));
-                 SI(kD, sD)
+             },
+             bucketWeights: {
+               popup: 1,
+               control: 1
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["site_used", "Xv"],
+             ccuFromExposure: !0,
+             primaryMetric: "return_days_1_to_7"
+           },
+           ios_jsfloor_v1: {
+             name: "iOS memory budget counts JS",
+             summary: "Stopped 12-18: whether an iOS Safari memory budget that counts JavaScript memory cuts crashes; it didn't, so usual budget.",
+             arms: {
+               floor: {
+                 label: "Budget counts JS",
+ ... (5 more added lines; see GitHub link above)
```

#### 315. `bundles/bloxd.io/main.js` (Changed code · before: `L8123-L8151` → after: `L17296-L17320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17296-L17320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17296-L17320) · [Before (L8123-L8151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L8123-L8151)

```diff
-             }
-             for (nD = DD.current.firstEffect; null !== nD;) DD = nD.nextEffect, nD.nextEffect = null, 8 & nD.flags && (nD.sibling = null, nD.stateNode = null), nD = DD;
-             return Ds = ED, vT(), !0
-           }
- 
-           function yI(DD, ED, aD) {
-             PT(DD, ED = Hn(0, ED = Gn(aD, ED), 1)), ED = Xs(), null !== (DD = xs(DD, 1)) && (pa(DD, 1, ED), zs(DD, ED))
-           }
- 
-           function SI(DD, ED) {
-             if (3 === DD.tag) yI(DD, DD, ED);
-             else
-               for (var aD = DD.return; null !== aD;) {
-                 if (3 === aD.tag) {
-                   yI(aD, DD, ED);
-                   break
- ... (13 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               floor: 0,
+               control: 1
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["Lv"],
+             extraLabelValues: [WU],
+             primaryMetric: "visit_play_minutes"
+           },
+           android_held_frames_v1: {
+             name: "Frozen frames on Android browsers",
+             summary: "On Android browsers playing the new client, two ways to stop the picture freezing for seconds while the graphics chip catches up.",
+             arms: {
+               flush: {
+                 label: "Send frames on at once",
+ ... (9 more added lines; see GitHub link above)
```

#### 316. `bundles/bloxd.io/main.js` (Changed code · before: `L8153-L8278` → after: `L17322-L17342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17322-L17342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17322-L17342) · [Before (L8153-L8278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L8153-L8278)

```diff
-           }
- 
-           function CI(DD, ED, aD) {
-             var cD = DD.pingCache;
-             null !== cD && cD.delete(ED), ED = Xs(), DD.pingedLanes |= DD.suspendedLanes & aD, Es === DD && (cs & aD) === aD && (4 === Ts || 3 === Ts && (62914560 & cs) === cs && 500 > aT() - Ss ? Zs(DD, 0) : us |= aD), zs(DD, ED)
-           }
- 
-           function FI(DD, ED) {
-             var aD = DD.stateNode;
-             null !== aD && aD.delete(ED), 0 === (ED = 0) && (0 === (2 & (ED = DD.mode)) ? ED = 1 : 0 === (4 & ED) ? ED = 99 === cT() ? 1 : 2 : (0 === rs && (rs = ns), 0 === (ED = Ya(62914560 & ~rs)) && (ED = 4194304))), aD = Xs(), null !== (DD = xs(DD, ED)) && (pa(DD, ED, aD), zs … [truncated]
-           }
- 
-           function jI(DD, ED, aD, cD) {
-             this.tag = DD, this.key = aD, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = ED, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null … [truncated]
-           }
- 
- ... (110 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               flush: 1,
+               pause_compiles: 1,
+               control: 1
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["nv", "Hv"],
+             primaryMetric: "visit_play_minutes"
+           },
+           shader_pack_preset_v1: {
+             name: "Shader pack on by default",
+             summary: "Whether players who can run shader packs and have none get the Low preset by default.",
+             arms: {
+               low: {
+                 label: "Low preset",
+ ... (5 more added lines; see GitHub link above)
```

#### 317. `bundles/bloxd.io/main.js` (Changed code · before: `L8280-L8285` → after: `L17344-L17365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17344-L17365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17344-L17365) · [Before (L8280-L8285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L8280-L8285)

```diff
-               if (1 === aD.tag) {
-                 var sD = aD.type;
-                 if (tk(sD)) {
-                   aD = Qk(aD, sD, nD);
-                   break DD
-                 }
+             },
+             bucketWeights: {
+               low: 1,
+               control: 1
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["Xv"],
+             ccuFromExposure: !0,
+             extraLabelValues: [eU],
+             primaryMetric: "return_days_1_to_7"
+           },
+           shader_pack_preset_v2: {
+             name: "Built-in Low as the default look",
+             summary: "Whether players who can run the built-in Low shader preset and have no pack get it as their default look.",
+             arms: {
+               low: {
+ ... (6 more added lines; see GitHub link above)
```

#### 318. `bundles/bloxd.io/main.js` (Changed code · before: `L8287-L8315` → after: `L17367-L17392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17367-L17392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17367-L17392) · [Before (L8287-L8315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L8287-L8315)

```diff
-               aD = nD
-             }
-             else aD = Mk;
-             return null === ED.context ? ED.context = aD : ED.pendingContext = aD, (ED = AT(kD, vD)).payload = {
-               element: DD
-             }, null !== (cD = void 0 === cD ? null : cD) && (ED.callback = cD), PT(mD, ED), Ls(mD, vD, kD), vD
-           }
- 
-           function tI(DD) {
-             return (DD = DD.current).child ? (DD.child.tag, DD.child.stateNode) : null
-           }
- 
-           function KI(DD, ED) {
-             if (null !== (DD = DD.memoizedState) && null !== DD.dehydrated) {
-               var aD = DD.retryLane;
-               DD.retryLane = 0 !== aD && aD < ED ? aD : ED
- ... (13 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               low: 1,
+               control: 1
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["Xv"],
+             ccuFromExposure: !0,
+             extraLabelValues: [eU],
+             primaryMetric: "return_days_1_to_7"
+           },
+           containment_breach_tutorial_v1: {
+             name: "Containment Breach tutorial",
+             summary: "Ended 12-28: every player new to Containment Breach goes straight into a Normal run, without the tutorial first.",
+             bucketWeights: {
+               control: 0,
+ ... (10 more added lines; see GitHub link above)
```

#### 319. `bundles/bloxd.io/main.js` (Changed code · before: `L8317-L8333` → after: `L17394-L17413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17394-L17413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17394-L17413) · [Before (L8317-L8333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L8317-L8333)

```diff
-             this._internalRoot = aD
-           }
- 
-           function rI(DD) {
-             return !(!DD || 1 !== DD.nodeType && 9 !== DD.nodeType && 11 !== DD.nodeType && (8 !== DD.nodeType || " react-mount-point-unstable " !== DD.nodeValue))
-           }
- 
-           function qI(DD, ED, aD, cD, mD) {
-             var kD = aD._reactRootContainer;
-             if (kD) {
-               var TD = kD._internalRoot;
-               if ("function" === typeof mD) {
-                 var vD = mD;
-                 mD = function() {
-                   var DD = tI(TD);
-                   vD.call(DD)
- ... (1 more removed lines; see GitHub link above)
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["game_name_with_variation"],
+             primaryMetric: "return_days_1_to_7"
+           },
+           ios26_app_webgpu_hold_v1: {
+             name: "WebGL2 in the iOS app on iOS 26",
+             summary: "Ended 12-28: in the iOS app on iOS 26, shader packs and the WebGPU setting work as before for every player.",
+             arms: {
+               webgl_hold: {
+                 label: "WebGL2, packs paused",
+                 description: "The game draws with WebGL2; shader packs and the WebGPU setting are paused on the device."
+               },
+               webgpu_packs_paused: {
+                 label: "Packs paused",
+                 description: "Shader packs are paused on the device; the WebGPU setting works as before."
+ ... (4 more added lines; see GitHub link above)
```

#### 320. `bundles/bloxd.io/main.js` (Changed code · before: `L8335-L8348` → after: `L17415-L17439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17415-L17439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17415-L17439) · [Before (L8335-L8348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L8335-L8348)

```diff
-               GI(ED, TD, DD, mD)
-             } else {
-               if (kD = aD._reactRootContainer = function(DD, ED) {
-                   if (ED || (ED = !(!(ED = DD ? 9 === DD.nodeType ? DD.documentElement : DD.firstChild : null) || 1 !== ED.nodeType || !ED.hasAttribute("data-reactroot"))), !ED)
-                     for (var aD; aD = DD.lastChild;) DD.removeChild(aD);
-                   return new QI(DD, 0, ED ? {
-                     hydrate: !0
-                   } : void 0)
-                 }(aD, cD), TD = kD._internalRoot, "function" === typeof mD) {
-                 var nD = mD;
-                 mD = function() {
-                   var DD = tI(TD);
-                   nD.call(DD)
-                 }
+             },
+             bucketWeights: {
+               webgl_hold: 0,
+               webgpu_packs_paused: 0,
+               control: 1
+             },
+             recordCcuAnalytics: !0,
+             extraLabelValues: [RU],
+             primaryMetric: "visit_play_minutes"
+           },
+           pvr_app_picture_v1: {
+             name: "Picture sharpness in the Android app on PowerVR",
+             summary: "In the Android app on PowerVR graphics chips, whether a coarser picture, or one that stays the same, makes players play longer.",
+             arms: {
+               coarser: {
+                 label: "Coarser pixels",
+ ... (9 more added lines; see GitHub link above)
```

#### 321. `bundles/bloxd.io/main.js` (Changed code · before: `L8350-L8367` → after: `L17441-L17462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17441-L17462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17441-L17462) · [Before (L8350-L8367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L8350-L8367)

```diff
-               Us((function() {
-                 GI(ED, TD, DD, mD)
-               }))
-             }
-             return tI(TD)
-           }
- 
-           function BI(DD, ED) {
-             var aD = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
-             if (!rI(ED)) throw Error(TD(200));
-             return function(DD, ED, aD) {
-               var cD = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
-               return {
-                 $$typeof: AD,
-                 key: null == cD ? null : "" + cD,
-                 children: DD,
- ... (2 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               coarser: 1,
+               steady: 1,
+               control: 1
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["Hv"],
+             extraLabelValues: [LU],
+             primaryMetric: "visit_play_minutes"
+           },
+           pvr_app_fps_cap_v1: {
+             name: "30 fps cap in the Android app on PowerVR",
+             summary: "In the Android app on PowerVR graphics chips, whether capping the game at 30 frames a second stops the app freezing.",
+             arms: {
+               cap30: {
+ ... (6 more added lines; see GitHub link above)
```

#### 322. `bundles/bloxd.io/main.js` (Changed code · before: `L8369-L8412` → after: `L17464-L17484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17464-L17484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17464-L17484) · [Before (L8369-L8412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L8369-L8412)

```diff
-             }(DD, ED, null, aD)
-           }
-           Vs = function(DD, ED, aD) {
-             var cD = ED.lanes;
-             if (null !== DD)
-               if (DD.memoizedProps !== ED.pendingProps || Pk.current) dv = !0;
-               else {
-                 if (0 === (aD & cD)) {
-                   switch (dv = !1, ED.tag) {
-                     case 3:
-                       sn(ED), nv();
-                       break;
-                     case 5:
-                       gT(ED);
-                       break;
-                     case 1:
- ... (28 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               cap30: 0,
+               control: 1
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["Hv"],
+             extraLabelValues: [LU],
+             primaryMetric: "visit_play_minutes"
+           },
+           ipad_no970_v1: {
+             name: "No 970-wide in-game banners on iPad",
+             summary: "On bloxd.io in iPad Safari, whether in-game banners no wider than 728 px cut crashes.",
+             arms: {
+               no970: {
+                 label: "No 970-wide in-game banners",
+ ... (5 more added lines; see GitHub link above)
```

#### 323. `bundles/bloxd.io/main.js` (Changed code · before: `L8414-L8600` → after: `L17486-L17506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17486-L17506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17486-L17506) · [Before (L8414-L8600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L8414-L8600)

```diff
-             else dv = !1;
-             switch (ED.lanes = 0, ED.tag) {
-               case 2:
-                 if (cD = ED.type, null !== DD && (DD.alternate = null, ED.alternate = null, ED.flags |= 2), DD = ED.pendingProps, mD = Gk(ED, Ak.current), eT(ED, aD), mD = wv(null, ED, cD, DD, mD, aD), ED.flags |= 1, "object" === typeof mD && null !== mD && "function" === typeof  … [truncated]
-                   if (ED.tag = 1, ED.memoizedState = null, ED.updateQueue = null, tk(cD)) {
-                     var kD = !0;
-                     rk(ED)
-                   } else kD = !1;
-                   ED.memoizedState = null !== mD.state && void 0 !== mD.state ? mD.state : null, wT(ED);
-                   var vD = cD.getDerivedStateFromProps;
-                   "function" === typeof vD && HT(ED, cD, vD, DD), mD.updater = QT, ED.stateNode = mD, mD._reactInternals = ED, JT(ED, cD, DD, aD), ED = nn(null, ED, cD, !0, kD, aD)
-                 } else ED.tag = 0, Dn(null, ED, mD, aD), ED = ED.child;
-                 return ED;
-               case 16:
-                 mD = ED.elementType;
-                 DD: {
- ... (171 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               no970: 0,
+               control: 1
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["Xv"],
+             extraLabelValues: [KU],
+             primaryMetric: "visit_play_minutes"
+           },
+           cpu_warm_links_v1: {
+             name: "Shader prep on software-drawn Windows PCs",
+             summary: "Ended 12-10, switched back 12-27: Windows PCs drawing without a graphics chip prepare shaders all at once, not one at a time.",
+             arms: {
+               capped: {
+                 label: "One at a time",
+ ... (5 more added lines; see GitHub link above)
```

#### 324. `bundles/bloxd.io/main.js` (Changed code · before: `L8618-L8622` → after: `L17509-L17511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17509-L17511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17509-L17511) · [Before (L8618-L8622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L8618-L8622)

```diff
-             RI = {
-               findFiberByHostInstance: yk,
-               bundleType: 0,
-               version: "17.0.2",
-               rendererPackageName: "react-dom"
+             bucketWeights: {
+               capped: 0,
+               uncapped: 1
```

#### 325. `bundles/bloxd.io/main.js` (Changed code · before: `L8624-L8642` → after: `L17513-L17522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17513-L17522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17513-L17522) · [Before (L8624-L8642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L8624-L8642)

```diff
-             XI = {
-               bundleType: RI.bundleType,
-               version: RI.version,
-               rendererPackageName: RI.rendererPackageName,
-               rendererConfig: RI.rendererConfig,
-               overrideHookState: null,
-               overrideHookStateDeletePath: null,
-               overrideHookStateRenamePath: null,
-               overrideProps: null,
-               overridePropsDeletePath: null,
-               overridePropsRenamePath: null,
-               setSuspenseHandler: null,
-               scheduleUpdate: null,
-               currentDispatcherRef: wD.ReactCurrentDispatcher,
-               findHostInstanceByFiber: function(DD) {
-                 return null === (DD = ca(DD)) ? null : DD.stateNode
- ... (3 more removed lines; see GitHub link above)
+             recordCcuAnalytics: !1,
+             primaryMetric: "visit_play_minutes"
+           },
+           ios_old_joincut_v1: {
+             name: "Lighter join on old iOS",
+             summary: "On iOS 16 and older iPhones and iPads with little memory, whether a join that holds less at once cuts crashes.",
+             arms: {
+               cut: {
+                 label: "Lighter join",
+                 description: "Game code downloads as a larger file the page compiles directly, without a decoding step."
```

#### 326. `bundles/bloxd.io/main.js` (Changed code · before: `L8644-L8801` → after: `L17524-L17526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17524-L17526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17524-L17526) · [Before (L8644-L8801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L8644-L8801)

```diff
-               findHostInstancesForRefresh: null,
-               scheduleRefresh: null,
-               scheduleRoot: null,
-               setRefreshHandler: null,
-               getCurrentFiber: null
-             };
-           if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
-             var oI = __REACT_DEVTOOLS_GLOBAL_HOOK__;
-             if (!oI.isDisabled && oI.supportsFiber) try {
-               Bk = oI.inject(XI), Jk = oI
-             } catch (eE) {}
-           }
-           ED.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = JI, ED.createPortal = BI, ED.findDOMNode = function(DD) {
-             if (null == DD) return null;
-             if (1 === DD.nodeType) return DD;
-             var ED = DD._reactInternals;
- ... (142 more removed lines; see GitHub link above)
+               control: {
+                 label: "Usual join (current)",
+                 description: "The join loads as before."
```

#### 327. `bundles/bloxd.io/main.js` (Changed code · before: `L8803-L8826` → after: `L17528-L17548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17528-L17548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17528-L17548) · [Before (L8803-L8826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L8803-L8826)

```diff
-               return ED
-             }
-             return null
-           }
- 
-           function ND(DD, ED) {
-             var aD = DD.sortIndex - ED.sortIndex;
-             return 0 !== aD ? aD : DD.id - ED.id
-           }
-           var GD = [],
-             tD = [],
-             KD = 1,
-             HD = null,
-             QD = 3,
-             rD = !1,
-             qD = !1,
- ... (8 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               cut: 0,
+               control: 100
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["Lv"],
+             extraLabelValues: [qU],
+             primaryMetric: "visit_play_minutes"
+           },
+           ios15_serial_links_v1: {
+             name: "iOS 15 shader links one at a time",
+             summary: "Stopped 12-23: whether linking shaders one at a time gets more iOS 15 players into the world; it didn't, so as before.",
+             arms: {
+               serial: {
+                 label: "One at a time",
+ ... (5 more added lines; see GitHub link above)
```

#### 328. `bundles/bloxd.io/main.js` (Changed code · before: `L8828-L8837` → after: `L17550-L17569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17550-L17569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17550-L17569) · [Before (L8828-L8837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L8828-L8837)

```diff
-               ED = AD(tD)
-             }
-           }
- 
-           function RD(DD) {
-             if (BD = !1, JD(DD), !qD)
-               if (null !== AD(GD)) qD = !0, aD(XD);
-               else {
-                 var ED = AD(tD);
-                 null !== ED && cD(RD, ED.startTime - DD)
+             },
+             bucketWeights: {
+               serial: 0,
+               parallel: 1
+             },
+             recordCcuAnalytics: !1,
+             extraLabelValues: [CU],
+             primaryMetric: "visit_play_minutes"
+           },
+           ios15app_tier_v1: {
+             name: "Lighter iOS 15 app",
+             summary: "In the iOS app on iOS 15, whether freeing memory players can't see cuts crashes.",
+             arms: {
+               tier: {
+                 label: "Lighter",
+                 description: "Model building, a few images and a timing probe hold less memory; the game looks the same."
+ ... (4 more added lines; see GitHub link above)
```

#### 329. `bundles/bloxd.io/main.js` (Changed code · before: `L8839-L8852` → after: `L17571-L17591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17571-L17591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17571-L17591) · [Before (L8839-L8852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L8839-L8852)

```diff
-           }
- 
-           function XD(DD, aD) {
-             qD = !1, BD && (BD = !1, mD()), rD = !0;
-             var kD = QD;
-             try {
-               for (JD(aD), HD = AD(GD); null !== HD && (!(HD.expirationTime > aD) || DD && !ED.unstable_shouldYield());) {
-                 var TD = HD.callback;
-                 if ("function" === typeof TD) {
-                   HD.callback = null, QD = HD.priorityLevel;
-                   var vD = TD(HD.expirationTime <= aD);
-                   aD = ED.unstable_now(), "function" === typeof vD ? HD.callback = vD : HD === AD(GD) && PD(GD), JD(aD)
-                 } else PD(GD);
-                 HD = AD(GD)
+             },
+             bucketWeights: {
+               tier: 0,
+               control: 100
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["Lv"],
+             extraLabelValues: [bU],
+             primaryMetric: "visit_play_minutes"
+           },
+           store_featured_v1: {
+             name: "Featured characters in the Store",
+             summary: "Whether the Store's front page sells more with HyperRank at half width beside featured characters and a mix of characters below.",
+             arms: {
+               control: {
+                 label: "Today's Store (current)",
+ ... (5 more added lines; see GitHub link above)
```

#### 330. `bundles/bloxd.io/main.js` (Changed code · before: `L8854-L8857` → after: `L17593-L17612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17593-L17612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17593-L17612) · [Before (L8854-L8857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L8854-L8857)

```diff
-               if (null !== HD) var nD = !0;
-               else {
-                 var sD = AD(tD);
-                 null !== sD && cD(RD, sD.startTime - aD), nD = !1
+             },
+             bucketWeights: {
+               control: 1,
+               featured: 1
+             },
+             recordCcuAnalytics: !1,
+             ccuFromExposure: !0,
+             primaryMetric: "visit_play_minutes"
+           },
+           wasm_fill_any_cores_v1: {
+             name: "Game code kept for returning players (new client)",
+             summary: "On the new client, whether keeping the game's code in the browser cache on every device cuts load work for returning players.",
+             arms: {
+               any_cores: {
+                 label: "Kept on every device",
+                 description: "The game's code is kept in the browser cache on any device with a known, non-cellular link."
+ ... (4 more added lines; see GitHub link above)
```

#### 331. `bundles/bloxd.io/main.js` (Changed code · before: `L8859-L8942` → after: `L17614-L17632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17614-L17632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17614-L17632) · [Before (L8859-L8942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L8859-L8942)

```diff
-               return nD
-             } finally {
-               HD = null, QD = kD, rD = !1
-             }
-           }
-           var oD = kD;
-           ED.unstable_IdlePriority = 5, ED.unstable_ImmediatePriority = 1, ED.unstable_LowPriority = 4, ED.unstable_NormalPriority = 3, ED.unstable_Profiling = null, ED.unstable_UserBlockingPriority = 2, ED.unstable_cancelCallback = function(DD) {
-             DD.callback = null
-           }, ED.unstable_continueExecution = function() {
-             qD || rD || (qD = !0, aD(XD))
-           }, ED.unstable_getCurrentPriorityLevel = function() {
-             return QD
-           }, ED.unstable_getFirstCallbackNode = function() {
-             return AD(GD)
-           }, ED.unstable_next = function(DD) {
-             switch (QD) {
- ... (68 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               any_cores: 1,
+               control: 1
+             },
+             recordCcuAnalytics: !1,
+             primaryMetric: "visit_play_minutes"
+           },
+           party_home_v1: {
+             name: "Party UI before the Play With Friends redesign",
+             summary: "Whether players make and fill more parties, and play longer, with the Play With Friends party UI or the one before it.",
+             arms: {
+               old_party: {
+                 label: "Old party UI",
+                 description: "The Party box (code, Join, Create Party) in the sidebar and Social menu; no party strip or Play With Friends."
+               },
+ ... (3 more added lines; see GitHub link above)
```

#### 332. `bundles/bloxd.io/main.js` (Changed code · before: `L8944-L9013` → after: `L17634-L18375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17634-L18375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17634-L18375) · [Before (L8944-L9013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L8944-L9013)

```diff
-             }
-           }
-         }, , , , , , (DD, ED, aD) => {
-           aD.r(ED), aD.d(ED, {
-             canSearchBrowserSettings: () => ND,
-             compliance: () => fD,
-             featureFlags: () => zD,
-             getBrowserDebugInfo: () => bD,
-             getBrowserFamily: () => EE,
-             getBrowserName: () => WD,
-             getBrowserVersion: () => wD,
-             getDeviceDefaultPixelScale: () => UD,
-             getGamePlatformScope: () => KD,
-             getGpuVendor: () => aE,
-             getOperatingSystem: () => HD,
-             getOperatingSystemVersion: () => AD,
- ... (54 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               old_party: 1,
+               control: 1
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["Xv"],
+             extraLabelValues: [VU],
+             primaryMetric: "visit_play_minutes"
+           },
+           ios_jsheap_cut_v1: {
+             name: "Less JS memory on iOS",
+             summary: "On iPhones and iPads, whether holding less JavaScript in game (no inlined default icons, no kept home page) cuts crashes.",
+             arms: {
+               cut: {
+                 label: "Less JS held",
+ ... (726 more added lines; see GitHub link above)
```

#### 333. `bundles/bloxd.io/main.js` (Changed code · before: `L9015-L9017` → after: `L18377-L18507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18377-L18507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L18377-L18507) · [Before (L9015-L9017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L9015-L9017)

```diff
- 
-           function MD() {
-             return eD().getResult()
+           if ("bloxd" === UU) {
+             const UU = ["miniplay.com", "minijuegos.com", "minijuegos.mx", "minigiochi.com", "minijogos.com.br", "minispelletjes.com", "grymini.pl"];
+             for (const pU of UU)
+               if (DU().includes(pU)) return "minijuegos";
+             if ("playground123" === dU.currentUrl.getSearchParam("utm_source")) return "playground123";
+             if (dU.currentUrl.hasSearchParam("nggPlayUrl") || DU().includes("now.gg")) return "nowgg";
+             if (DU().includes("viverse.app")) return "viverse"
+           }
+           return UU
+         }(WU),
+         lU = function() {
+           const UU = DU();
+           return !(AU(UU) || -1 !== UU.indexOf("localhost:") || -1 !== UU.indexOf("https://bloxdhop") || -1 !== UU.indexOf("https://www.bloxdhop") || -1 !== UU.indexOf("bloxd.io") || -1 !== UU.indexOf("192.168") || !(0, sU.h)() && (0, EU.n)(nU(UU)))
+         }();
+ 
+       function RU() {
+ ... (115 more added lines; see GitHub link above)
```

#### 334. `bundles/bloxd.io/main.js` (Changed code · before: `L9020-L9023` → after: `L18513-L18863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18513-L18863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L18513-L18863) · [Before (L9020-L9023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L9020-L9023)

```diff
-           function AD() {
-             const DD = HD(),
-               ED = eD().getOSName(!0).replaceAll(" ", "_");
-             return "macos" !== DD && "ios" !== DD && ED === DD ? eD().getOSVersion() : void 0
+         function dU(UU) {
+           var pU;
+           const cU = aU?.Parent ? new XU : this;
+           EU(cU, UU), (pU = cU._zod).deferred ?? (pU.deferred = []);
+           for (const aU of cU._zod.deferred) aU();
+           return cU
+         }
+         return Object.defineProperty(XU, "name", {
+           value: UU
+         }), Object.defineProperty(dU, "init", {
+           value: EU
+         }), Object.defineProperty(dU, Symbol.hasInstance, {
+           value: pU => !!(aU?.Parent && pU instanceof aU.Parent) || pU?._zod?.traits?.has(UU)
+         }), Object.defineProperty(dU, "name", {
+           value: UU
+         }), dU
+ ... (335 more added lines; see GitHub link above)
```

#### 335. `bundles/bloxd.io/main.js` (Changed code · before: `L9025-L9029` → after: `L18865-L18886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18865-L18886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L18865-L18886) · [Before (L9025-L9029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L9025-L9029)

```diff
-           const PD = 125;
- 
-           function ND() {
-             var DD;
-             return (null !== (DD = navigator.languages) && void 0 !== DD && DD.length ? navigator.languages : [navigator.language]).every((DD => DD.toLowerCase().startsWith("en"))) && parseInt(wD(), 10) >= PD
+         })),
+         gU = EU("$ZodCheckMinLength", ((UU, pU) => {
+           var aU;
+           kU.init(UU, pU), (aU = UU._zod.def).when ?? (aU.when = UU => {
+             const pU = UU.value;
+             return !vU(pU) && void 0 !== pU.length
+           }), UU._zod.onattach.push((UU => {
+             const aU = UU._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
+             pU.minimum > aU && (UU._zod.bag.minimum = pU.minimum)
+           })), UU._zod.check = aU => {
+             const EU = aU.value;
+             if (EU.length >= pU.minimum) return;
+             const cU = ZU(EU);
+             aU.issues.push({
+               origin: cU,
+               code: "too_small",
+ ... (6 more added lines; see GitHub link above)
```

#### 336. `bundles/bloxd.io/main.js` (Changed code · before: `L9031-L9033` → after: `L18888-L18918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18888-L18918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L18888-L18918) · [Before (L9031-L9033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L9031-L9033)

```diff
- 
-           function GD() {
-             return eD().getPlatformType() || ("touchOnly" === (0, sD.d)() ? "tablet" : "desktop")
+         })),
+         mU = EU("$ZodCheckStringFormat", ((UU, pU) => {
+           var aU, EU;
+           kU.init(UU, pU), UU._zod.onattach.push((UU => {
+             const aU = UU._zod.bag;
+             aU.format = pU.format, pU.pattern && (aU.patterns ?? (aU.patterns = new Set), aU.patterns.add(pU.pattern))
+           })), pU.pattern ? (aU = UU._zod).check ?? (aU.check = aU => {
+             pU.pattern.lastIndex = 0, pU.pattern.test(aU.value) || aU.issues.push({
+               origin: "string",
+               code: "invalid_format",
+               format: pU.format,
+               input: aU.value,
+               ...pU.pattern ? {
+                 pattern: pU.pattern.toString()
+               } : {},
+               inst: UU,
+ ... (15 more added lines; see GitHub link above)
```

#### 337. `bundles/bloxd.io/main.js` (Changed code · before: `L9035-L9040` → after: `L18920-L18983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18920-L18983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L18920-L18983) · [Before (L9035-L9040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L9035-L9040)

```diff
- 
-           function tD() {
-             const DD = GD();
-             if ("desktop" === DD) {
-               const DD = HD();
-               if ("ios" === DD || "android" === DD) return "tablet"
+         }));
+       const OU = {
+           major: 4,
+           minor: 3,
+           patch: 6
+         },
+         Up = EU("$ZodType", ((UU, pU) => {
+           var aU;
+           UU ?? (UU = {}), UU._zod.def = pU, UU._zod.bag = UU._zod.bag || {}, UU._zod.version = OU;
+           const EU = [...UU._zod.def.checks ?? []];
+           UU._zod.traits.has("$ZodCheck") && EU.unshift(UU);
+           for (const cU of EU)
+             for (const pU of cU._zod.onattach) pU(UU);
+           if (0 === EU.length)(aU = UU._zod).deferred ?? (aU.deferred = []), UU._zod.deferred?.push((() => {
+             UU._zod.run = UU._zod.parse
+           }));
+ ... (48 more added lines; see GitHub link above)
```

#### 338. `bundles/bloxd.io/main.js` (Changed code · before: `L9053-L9094` → after: `L18986-L19018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18986-L19018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L18986-L19018) · [Before (L9053-L9094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L9053-L9094)

```diff
- 
-           function QD() {
-             try {
-               return HD()
-             } catch {
-               return null
-             }
-           }
- 
-           function rD() {
-             const DD = nD.currentUrl.getSearchParam("trafficSource");
-             return mD.O.includes(DD) ? DD : "other"
-           }
- 
-           function qD() {
-             const DD = GD();
- ... (26 more removed lines; see GitHub link above)
+           MU(UU, "~standard", (() => ({
+             validate: pU => {
+               try {
+                 const aU = eU(UU, pU);
+                 return aU.success ? {
+                   value: aU.data
+                 } : {
+                   issues: aU.error?.issues
+                 }
+               } catch (aU) {
+                 return tU(UU, pU).then((UU => UU.success ? {
+                   value: UU.data
+                 } : {
+                   issues: UU.error?.issues
+                 }))
+               }
+ ... (17 more added lines; see GitHub link above)
```

#### 339. `bundles/bloxd.io/main.js` (Changed code · before: `L9096-L9131` → after: `L19020-L19037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19020-L19037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L19020-L19037) · [Before (L9096-L9131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L9096-L9131)

```diff
-           const xD = "bloxd" === SD.siteUsed && "bloxd" === SD.subsiteUsed && !nD.currentUrl.hasSearchParam("portal"),
-             iD = xD && !SD.isIframed,
-             zD = {
-               useControllerSupport: !0,
-               useSocialFeatures: "coolmathgames" !== SD.siteUsed,
-               useDiscord: "coolmathgames" !== SD.siteUsed,
-               usePartnerLinks: xD,
-               useForceRotateForceFullscreenOverlay: "crazygames" !== SD.siteUsed && "minijuegos" !== SD.subsiteUsed && "coolmathgames" !== SD.siteUsed && "msnPlay" !== SD.siteUsed && "desktopMicrosoftStore" !== SD.siteUsed && !(0, SD.isDiscordClient)(),
-               useLogin: "coolmathgames" !== SD.siteUsed && (0, SD.isFirebaseEnabled)(),
-               useRecaptcha: !kD.f.recaptchaDisabled && !(0, SD.isDiscordClient)(),
-               useTurnstile: !kD.f.turnstileDisabled && !(0, SD.isDiscordClient)() && "mobileIos" !== SD.siteUsed && !CD.c,
-               canChangeName: "coolmathgames" !== SD.siteUsed,
-               canUseInviteLinks: ("bloxd" === SD.siteUsed || "crazygames" === SD.siteUsed) && !(0, SD.isDiscordClient)(),
-               canUseFriendLinks: "bloxd" === SD.siteUsed && "bloxd" === SD.subsiteUsed && !(0, SD.isDiscordClient)(),
-               canUsePartyLinks: ("bloxd" === SD.siteUsed && "bloxd" === SD.subsiteUsed || RD() || "crazygames" === SD.siteUsed) && !(0, SD.isDiscordClient)(),
-               canSeePlayerWrittenText: "coolmathgames" !== SD.siteUsed,
- ... (20 more removed lines; see GitHub link above)
+         }));
+       const ap = EU("$ZodNumber", ((UU, pU) => {
+           Up.init(UU, pU), UU._zod.pattern = UU._zod.bag.pattern ?? JU, UU._zod.parse = (aU, EU) => {
+             if (pU.coerce) try {
+               aU.value = Number(aU.value)
+             } catch (dU) {}
+             const cU = aU.value;
+             if ("number" === typeof cU && !Number.isNaN(cU) && Number.isFinite(cU)) return aU;
+             const XU = "number" === typeof cU ? Number.isNaN(cU) ? "NaN" : Number.isFinite(cU) ? void 0 : "Infinity" : void 0;
+             return aU.issues.push({
+               expected: "number",
+               code: "invalid_type",
+               input: cU,
+               inst: UU,
+               ...XU ? {
+                 received: XU
+ ... (2 more added lines; see GitHub link above)
```

#### 340. `bundles/bloxd.io/main.js` (Changed code · before: `L9133-L9135` → after: `L19039-L19051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19039-L19051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L19039-L19051) · [Before (L9133-L9135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L9133-L9135)

```diff
- 
-           function UD() {
-             return "mobile" !== tD() && "arm" === aE() ? 2 : 1
+         })),
+         Ep = EU("$ZodBoolean", ((UU, pU) => {
+           Up.init(UU, pU), UU._zod.pattern = yU, UU._zod.parse = (aU, EU) => {
+             if (pU.coerce) try {
+               aU.value = Boolean(aU.value)
+             } catch (XU) {}
+             const cU = aU.value;
+             return "boolean" === typeof cU || aU.issues.push({
+               expected: "boolean",
+               code: "invalid_type",
+               input: cU,
+               inst: UU
+             }), aU
```

#### 341. `bundles/bloxd.io/main.js` (Changed code · before: `L9137-L9142` → after: `L19053-L19152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19053-L19152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L19053-L19152) · [Before (L9137-L9142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L9137-L9142)

```diff
-           let pD = null;
- 
-           function gD() {
-             if (JD()) {
-               const DD = (0, jD.n)();
-               return void 0 === DD ? "not_probed" : (0, FD.b)(DD)
+         })),
+         cp = EU("$ZodUnknown", ((UU, pU) => {
+           Up.init(UU, pU), UU._zod.parse = UU => UU
+         })),
+         Xp = EU("$ZodNever", ((UU, pU) => {
+           Up.init(UU, pU), UU._zod.parse = (pU, aU) => (pU.issues.push({
+             expected: "never",
+             code: "invalid_type",
+             input: pU.value,
+             inst: UU
+           }), pU)
+         }));
+ 
+       function dp(UU, pU, aU) {
+         UU.issues.length && pU.issues.push(...FU(aU, UU.issues)), pU.value[aU] = UU.value
+       }
+ ... (84 more added lines; see GitHub link above)
```

#### 342. `bundles/bloxd.io/main.js` (Changed code · before: `L9144-L9182` → after: `L19154-L19231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19154-L19231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L19154-L19231) · [Before (L9144-L9182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L9144-L9182)

```diff
-             return pD ??= (0, FD.b)((0, jD.t)()), pD
-           }
- 
-           function ZD() {
-             return !0 === navigator.webdriver
-           }
- 
-           function OD() {
-             return navigator.userAgent.includes("Windows NT 10")
-           }
- 
-           function dD() {
-             return "Blink" === eD().getEngineName()
-           }
- 
-           function DE() {
- ... (23 more removed lines; see GitHub link above)
+           })
+         }
+         const EU = DU((() => hp(pU)));
+         MU(UU._zod, "propValues", (() => {
+           const UU = pU.shape,
+             aU = {};
+           for (const pU in UU) {
+             const EU = UU[pU]._zod;
+             if (EU.values) {
+               aU[pU] ?? (aU[pU] = new Set);
+               for (const UU of EU.values) aU[pU].add(UU)
+             }
+           }
+           return aU
+         }));
+         const cU = CU,
+ ... (62 more added lines; see GitHub link above)
```

#### 343. `bundles/bloxd.io/main.js` (Changed code · before: `L9186-L9194` → after: `L19234-L19298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19234-L19298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L19234-L19298) · [Before (L9186-L9194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L9186-L9194)

```diff
- 
-           function mE(DD) {
-             let ED = DD;
-             const aD = [...ED.matchAll(/\(([^)]+)\)/g)];
-             if (aD.length > 0) {
-               ED = aD[aD.length - 1][1].trim()
-             }
-             ED = ED.toLowerCase();
-             const cD = ["inc.", "open source technology center", "electronics co., ltd.", "/x.org", "technologies inc.", "corporation"];
+           return dU ? Promise.all(HU).then((pU => Ap(pU, cU, UU, XU))) : Ap(HU, cU, UU, XU)
+         }
+       }));
+       const Mp = EU("$ZodDiscriminatedUnion", ((UU, pU) => {
+         pU.inclusive = !1, np.init(UU, pU);
+         const aU = UU._zod.parse;
+         MU(UU._zod, "propValues", (() => {
+           const UU = {};
+           for (const aU of pU.options) {
+             const EU = aU._zod.propValues;
+             if (!EU || 0 === Object.keys(EU).length) throw new Error(`Invalid discriminated union option at index "${pU.options.indexOf(aU)}"`);
+             for (const [pU, aU] of Object.entries(EU)) {
+               UU[pU] || (UU[pU] = new Set);
+               for (const EU of aU) UU[pU].add(EU)
+             }
+           }
+ ... (49 more added lines; see GitHub link above)
```

#### 344. `bundles/bloxd.io/main.js` (Changed code · before: `L9196-L9199` → after: `L19300-L19352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19300-L19352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L19300-L19352) · [Before (L9196-L9199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L9196-L9199)

```diff
-               if (ED.endsWith(mD)) {
-                 ED = ED.slice(0, -mD.length).trimEnd();
-                 break
-               } return "imagination technologies" !== ED && "imagination" !== ED && "img-tec" !== ED || (ED = "powervr"), "nouveau" === ED && (ED = "nvidia"), "ati" !== ED && "ati technologies" !== ED || (ED = "amd"), "freedreno" === ED && (ED = "qualcomm"), "0x344c5250" === ED & … [truncated]
+               if ("string" === typeof UU || "number" === typeof UU || "symbol" === typeof UU) {
+                 HU.add("number" === typeof UU ? UU.toString() : UU);
+                 const dU = pU.valueType._zod.run({
+                   value: cU[UU],
+                   issues: []
+                 }, EU);
+                 dU instanceof Promise ? XU.push(dU.then((pU => {
+                   pU.issues.length && aU.issues.push(...FU(UU, pU.issues)), aU.value[UU] = pU.value
+                 }))) : (dU.issues.length && aU.issues.push(...FU(UU, dU.issues)), aU.value[UU] = dU.value)
+               } let sU;
+             for (const UU in cU) HU.has(UU) || (sU = sU ?? [], sU.push(UU));
+             sU && sU.length > 0 && aU.issues.push({
+               code: "unrecognized_keys",
+               input: cU,
+               inst: UU,
+               keys: sU
+ ... (37 more added lines; see GitHub link above)
```

#### 345. `bundles/bloxd.io/main.js` (Changed code · before: `L9201-L9203` → after: `L19354-L19368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19354-L19368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L19354-L19368) · [Before (L9201-L9203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L9201-L9203)

```diff
- 
-           function kE() {
-             return "gpu" in navigator
+           return XU.length ? Promise.all(XU).then((() => aU)) : aU
+         }
+       }));
+       const Vp = EU("$ZodEnum", ((UU, pU) => {
+           Up.init(UU, pU);
+           const aU = sU(pU.entries),
+             EU = new Set(aU);
+           UU._zod.values = EU, UU._zod.pattern = new RegExp(`^(${aU.filter((UU=>TU.has(typeof UU))).map((UU=>"string"===typeof UU?fU(UU):UU.toString())).join("|")})$`), UU._zod.parse = (pU, cU) => {
+             const XU = pU.value;
+             return EU.has(XU) || pU.issues.push({
+               code: "invalid_value",
+               values: aU,
+               input: XU,
+               inst: UU
+             }), pU
```

#### 346. `bundles/bloxd.io/main.js` (Changed code · before: `L9205-L9264` → after: `L19370-L19445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19370-L19445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L19370-L19445) · [Before (L9205-L9264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L9205-L9264)

```diff
-           let TE = null;
- 
-           function vE() {
-             return TE ??= async function() {
-               const DD = navigator.gpu;
-               if (!DD) return "no_webgpu_api";
-               const ED = await (0, ID.v)(DD);
-               if ("string" === typeof ED) return ED;
-               const {
-                 adapter: aD
-               } = ED, cD = (0, ID.f)(aD);
-               return uD.h.setItem(ID.H, cD), (0, yD.c)(cD), uD.h.setItem(ID.D, (0, ID.o)(aD)), "usable"
-             }().catch((DD => (console.error("WebGPU adapter request failed.", DD), "adapter_error"))).then((DD => ("usable" !== DD && (TE = null), DD))), TE
-           }
-           async function nE() {
-             return "usable" === await vE()
- ... (44 more removed lines; see GitHub link above)
+         })),
+         bp = EU("$ZodLiteral", ((UU, pU) => {
+           if (Up.init(UU, pU), 0 === pU.values.length) throw new Error("Cannot create literal schema with no valid values");
+           const aU = new Set(pU.values);
+           UU._zod.values = aU, UU._zod.pattern = new RegExp(`^(${pU.values.map((UU=>"string"===typeof UU?fU(UU):UU?fU(UU.toString()):String(UU))).join("|")})$`), UU._zod.parse = (EU, cU) => {
+             const XU = EU.value;
+             return aU.has(XU) || EU.issues.push({
+               code: "invalid_value",
+               values: pU.values,
+               input: XU,
+               inst: UU
+             }), EU
+           }
+         })),
+         Cp = EU("$ZodTransform", ((UU, pU) => {
+           Up.init(UU, pU), UU._zod.parse = (aU, EU) => {
+ ... (60 more added lines; see GitHub link above)
```

#### 347. `bundles/bloxd.io/main.js` (Changed code · before: `L9266-L9267` → after: `L19447-L19800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19447-L19800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L19447-L19800) · [Before (L9266-L9267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L9266-L9267)

```diff
-               yE = aD(887).shouldUseUkPrivacyPolicy;
-             fD = uE(SD.siteUsed) + "_" + uE(SD.subsiteUsed) + "_" + (yE() ? "eu-gdpr" : "non-eu") + "_secure=" + window.isSecureContext
+               input: UU.value
+             }), UU.issues = []), UU)
+           }
+         })),
+         Rp = EU("$ZodPipe", ((UU, pU) => {
+           Up.init(UU, pU), MU(UU._zod, "values", (() => pU.in._zod.values)), MU(UU._zod, "optin", (() => pU.in._zod.optin)), MU(UU._zod, "optout", (() => pU.out._zod.optout)), MU(UU._zod, "propValues", (() => pU.in._zod.propValues)), UU._zod.parse = (UU, aU) => {
+             if ("backward" === aU.direction) {
+               const EU = pU.out._zod.run(UU, aU);
+               return EU instanceof Promise ? EU.then((UU => Fp(UU, pU.in, aU))) : Fp(EU, pU.in, aU)
+             }
+             const EU = pU.in._zod.run(UU, aU);
+             return EU instanceof Promise ? EU.then((UU => Fp(UU, pU.out, aU))) : Fp(EU, pU.out, aU)
+           }
+         }));
+ 
+       function Fp(UU, pU, aU) {
+ ... (338 more added lines; see GitHub link above)
```

#### 348. `bundles/bloxd.io/main.js` (Changed code · before: `L9269-L9280` → after: `L19802-L21105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19802-L21105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L19802-L21105) · [Before (L9269-L9280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L9269-L9280)

```diff
-         }, , , , , , , function(DD) {
-           DD.exports = function(DD) {
-             var ED = {};
- 
-             function aD(cD) {
-               if (ED[cD]) return ED[cD].exports;
-               var mD = ED[cD] = {
-                 i: cD,
-                 l: !1,
-                 exports: {}
-               };
-               return DD[cD].call(mD.exports, mD, mD.exports, aD), mD.l = !0, mD.exports
+         })
+       }
+       const Ra = EU("ZodMiniCatch", ((UU, pU) => {
+         lp.init(UU, pU), ep.init(UU, pU)
+       }));
+ 
+       function Fa(UU, pU) {
+         return new Ra({
+           type: "catch",
+           innerType: UU,
+           catchValue: "function" === typeof pU ? pU : () => pU
+         })
+       }
+       const Pa = EU("ZodMiniPipe", ((UU, pU) => {
+         Rp.init(UU, pU), ep.init(UU, pU)
+       }));
+ ... (1288 more added lines; see GitHub link above)
```

#### 349. `bundles/bloxd.io/main.js` (Changed code · before: `L9282-L9303` → after: `L21107-L21148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21107-L21148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L21107-L21148) · [Before (L9282-L9303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L9282-L9303)

```diff
-             return aD.m = DD, aD.c = ED, aD.d = function(DD, ED, cD) {
-               aD.o(DD, ED) || Object.defineProperty(DD, ED, {
-                 enumerable: !0,
-                 get: cD
-               })
-             }, aD.r = function(DD) {
-               "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(DD, Symbol.toStringTag, {
-                 value: "Module"
-               }), Object.defineProperty(DD, "__esModule", {
-                 value: !0
-               })
-             }, aD.t = function(DD, ED) {
-               if (1 & ED && (DD = aD(DD)), 8 & ED) return DD;
-               if (4 & ED && "object" == typeof DD && DD && DD.__esModule) return DD;
-               var cD = Object.create(null);
-               if (aD.r(cD), Object.defineProperty(cD, "default", {
- ... (6 more removed lines; see GitHub link above)
+             return !EU && cU && (rU = cU), cU || !EU && rU
+           },
+           lU = function(UU, pU) {
+             if (WU(UU)) return UU.clone();
+             var aU = "object" == typeof pU ? pU : {};
+             return aU.date = UU, aU.args = arguments, new FU(aU)
+           },
+           RU = CU;
+         RU.l = qU, RU.i = WU, RU.w = function(UU, pU) {
+           return lU(UU, {
+             locale: pU.$L,
+             utc: pU.$u,
+             x: pU.$x,
+             $offset: pU.$offset
+           })
+         };
+ ... (26 more added lines; see GitHub link above)
```

#### 350. `bundles/bloxd.io/main.js` (Changed code · before: `L9305-L9552` → after: `L21150-L21171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21150-L21171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L21150-L21171) · [Before (L9305-L9552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L9305-L9552)

```diff
-             }, aD.n = function(DD) {
-               var ED = DD && DD.__esModule ? function() {
-                 return DD.default
-               } : function() {
-                 return DD
-               };
-               return aD.d(ED, "a", ED), ED
-             }, aD.o = function(DD, ED) {
-               return Object.prototype.hasOwnProperty.call(DD, ED)
-             }, aD.p = "", aD(aD.s = 90)
-           }({
-             17: function(DD, ED, aD) {
-               ED.__esModule = !0, ED.default = void 0;
-               var cD = aD(18),
-                 mD = function() {
-                   function DD() {}
- ... (232 more removed lines; see GitHub link above)
+             }, bU.isValid = function() {
+               return !(this.$d.toString() === nU)
+             }, bU.isSame = function(UU, pU) {
+               var aU = lU(UU);
+               return this.startOf(pU) <= aU && aU <= this.endOf(pU)
+             }, bU.isAfter = function(UU, pU) {
+               return lU(UU) < this.startOf(pU)
+             }, bU.isBefore = function(UU, pU) {
+               return this.endOf(pU) < lU(UU)
+             }, bU.$g = function(UU, pU, aU) {
+               return RU.u(UU) ? this[pU] : this.set(aU, UU)
+             }, bU.unix = function() {
+               return Math.floor(this.valueOf() / 1e3)
+             }, bU.valueOf = function() {
+               return this.$d.getTime()
+             }, bU.startOf = function(UU, pU) {
+ ... (6 more added lines; see GitHub link above)
```

#### 351. `bundles/bloxd.io/main.js` (Changed code · before: `L9554-L9605` → after: `L21173-L21199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21173-L21199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L21173-L21199) · [Before (L9554-L9605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L9554-L9605)

```diff
-                 kD = aD(18);
- 
-               function TD(DD, ED) {
-                 for (var aD = 0; aD < ED.length; aD++) {
-                   var cD = ED[aD];
-                   cD.enumerable = cD.enumerable || !1, cD.configurable = !0, "value" in cD && (cD.writable = !0), Object.defineProperty(DD, cD.key, cD)
-                 }
-               }
-               var vD = function() {
-                 function DD() {}
-                 var ED, aD, cD;
-                 return DD.getParser = function(DD, ED) {
-                   if (void 0 === ED && (ED = !1), "string" != typeof DD) throw new Error("UserAgent should be a string");
-                   return new mD.default(DD, ED)
-                 }, DD.parse = function(DD) {
-                   return new mD.default(DD).getResult()
- ... (36 more removed lines; see GitHub link above)
+                 MU = function(UU, pU) {
+                   return RU.w(aU.toDate()[UU].apply(aU.toDate("s"), (EU ? [0, 0, 0, 0] : [23, 59, 59, 999]).slice(pU)), aU)
+                 },
+                 KU = this.$W,
+                 VU = this.$M,
+                 bU = this.$D,
+                 CU = "set" + (this.$u ? "UTC" : "");
+               switch (DU) {
+                 case vU:
+                   return EU ? nU(1, 0) : nU(31, 11);
+                 case hU:
+                   return EU ? nU(1, VU) : nU(0, VU + 1);
+                 case sU:
+                   var rU = this.$locale().weekStart || 0,
+                     TU = (KU < rU ? KU + 7 : KU) - rU;
+                   return nU(EU ? bU - TU : bU + (6 - TU), VU);
+ ... (11 more added lines; see GitHub link above)
```

#### 352. `bundles/bloxd.io/main.js` (Changed code · before: `L9607-L9753` → after: `L21201-L21247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21201-L21247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L21201-L21247) · [Before (L9607-L9753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L9607-L9753)

```diff
-               var sD = function() {
-                 function DD(DD, ED) {
-                   if (void 0 === ED && (ED = !1), null == DD || "" === DD) throw new Error("UserAgent parameter can't be empty");
-                   this._ua = DD, this.parsedResult = {}, !0 !== ED && this.parse()
-                 }
-                 var ED = DD.prototype;
-                 return ED.getUA = function() {
-                   return this._ua
-                 }, ED.test = function(DD) {
-                   return DD.test(this._ua)
-                 }, ED.parseBrowser = function() {
-                   var DD = this;
-                   this.parsedResult.browser = {};
-                   var ED = vD.default.find(cD.default, (function(ED) {
-                     if ("function" == typeof ED.test) return ED.test(DD);
-                     if (ED.test instanceof Array) return ED.test.some((function(ED) {
- ... (131 more removed lines; see GitHub link above)
+             }, bU.endOf = function(UU) {
+               return this.startOf(UU, !1)
+             }, bU.$set = function(UU, pU) {
+               var aU, sU = RU.p(UU),
+                 DU = "set" + (this.$u ? "UTC" : ""),
+                 nU = (aU = {}, aU[HU] = DU + "Date", aU[AU] = DU + "Date", aU[hU] = DU + "Month", aU[vU] = DU + "FullYear", aU[dU] = DU + "Hours", aU[XU] = DU + "Minutes", aU[cU] = DU + "Seconds", aU[EU] = DU + "Milliseconds", aU)[sU],
+                 MU = sU === HU ? this.$D + (pU - this.$W) : pU;
+               if (sU === hU || sU === vU) {
+                 var KU = this.clone().set(AU, 1);
+                 KU.$d[nU](MU), KU.init(), this.$d = KU.set(AU, Math.min(this.$D, KU.daysInMonth())).$d
+               } else nU && this.$d[nU](MU);
+               return this.init(), this
+             }, bU.set = function(UU, pU) {
+               return this.clone().$set(UU, pU)
+             }, bU.get = function(UU) {
+               return this[RU.p(UU)]()
+ ... (31 more added lines; see GitHub link above)
```

#### 353. `bundles/bloxd.io/main.js` (Changed code · before: `L9755-L10153` → after: `L21249-L21250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21249-L21250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L21249-L21250) · [Before (L9755-L10153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L9755-L10153)

```diff
-                 kD = /version\/(\d+(\.?_?\d+)+)/i,
-                 TD = [{
-                   test: [/googlebot/i],
-                   describe: function(DD) {
-                     var ED = {
-                         name: "Googlebot"
-                       },
-                       aD = mD.default.getFirstMatch(/googlebot\/(\d+(\.\d+))/i, DD) || mD.default.getFirstMatch(kD, DD);
-                     return aD && (ED.version = aD), ED
-                   }
-                 }, {
-                   test: [/opera/i],
-                   describe: function(DD) {
-                     var ED = {
-                         name: "Opera"
-                       },
- ... (383 more removed lines; see GitHub link above)
+                 AU = function(UU) {
+                   return RU.s(XU % 12 || 12, UU, "0")
```

#### 354. `bundles/bloxd.io/main.js` (Changed code · before: `L10155-L10286` → after: `L21252-L21306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21252-L21306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L21252-L21306) · [Before (L10155-L10286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L10155-L10286)

```diff
-                 kD = aD(18),
-                 TD = [{
-                   test: [/Roku\/DVP/],
-                   describe: function(DD) {
-                     var ED = mD.default.getFirstMatch(/Roku\/DVP-(\d+\.\d+)/i, DD);
-                     return {
-                       name: kD.OS_MAP.Roku,
-                       version: ED
-                     }
-                   }
-                 }, {
-                   test: [/windows phone/i],
-                   describe: function(DD) {
-                     var ED = mD.default.getFirstMatch(/windows phone (?:os)?\s?(\d+(\.\d+)*)/i, DD);
-                     return {
-                       name: kD.OS_MAP.WindowsPhone,
- ... (116 more removed lines; see GitHub link above)
+                 MU = DU || function(UU, pU, aU) {
+                   var EU = UU < 12 ? "AM" : "PM";
+                   return aU ? EU.toLowerCase() : EU
+                 };
+               return EU.replace(KU, (function(UU, EU) {
+                 return EU || function(UU) {
+                   switch (UU) {
+                     case "YY":
+                       return String(pU.$y).slice(-2);
+                     case "YYYY":
+                       return RU.s(pU.$y, 4, "0");
+                     case "M":
+                       return HU + 1;
+                     case "MM":
+                       return RU.s(HU + 1, 2, "0");
+                     case "MMM":
+ ... (39 more added lines; see GitHub link above)
```

#### 355. `bundles/bloxd.io/main.js` (Changed code · before: `L10288-L10289` → after: `L21308-L21509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21308-L21509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L21308-L21509) · [Before (L10288-L10289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L10288-L10289)

```diff
-                 }];
-               ED.default = TD, DD.exports = ED.default
+                   return null
+                 }(UU) || cU.replace(":", "")
+               }))
+             }, bU.utcOffset = function() {
+               return 15 * -Math.round(this.$d.getTimezoneOffset() / 15)
+             }, bU.diff = function(EU, AU, nU) {
+               var MU, KU = this,
+                 VU = RU.p(AU),
+                 bU = lU(EU),
+                 CU = (bU.utcOffset() - this.utcOffset()) * pU,
+                 rU = this - bU,
+                 TU = function() {
+                   return RU.m(KU, bU)
+                 };
+               switch (VU) {
+                 case vU:
+ ... (186 more added lines; see GitHub link above)
```

#### 356. `bundles/bloxd.io/main.js` (Changed code · before: `L10291-L10489` → after: `L21511-L21523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21511-L21523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L21511-L21523) · [Before (L10291-L10489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L10291-L10489)

```diff
-             94: function(DD, ED, aD) {
-               ED.__esModule = !0, ED.default = void 0;
-               var cD, mD = (cD = aD(17)) && cD.__esModule ? cD : {
-                   default: cD
-                 },
-                 kD = aD(18),
-                 TD = [{
-                   test: [/googlebot/i],
-                   describe: function() {
-                     return {
-                       type: "bot",
-                       vendor: "Google"
-                     }
-                   }
-                 }, {
-                   test: [/huawei/i],
- ... (183 more removed lines; see GitHub link above)
+             HU = function(pU, aU) {
+               for (var EU = dU(pU, aU), XU = [], HU = 0; HU < EU.length; HU += 1) {
+                 var sU = EU[HU],
+                   hU = sU.type,
+                   DU = sU.value,
+                   vU = UU[hU];
+                 vU >= 0 && (XU[vU] = parseInt(DU, 10))
+               }
+               var AU = XU[3],
+                 nU = 24 === AU ? 0 : AU,
+                 MU = XU[0] + "-" + XU[1] + "-" + XU[2] + " " + nU + ":" + XU[4] + ":" + XU[5] + ":000",
+                 KU = +pU;
+               return (cU.utc(MU).valueOf() - (KU -= KU % 1e3)) / 6e4
```

#### 357. `bundles/bloxd.io/main.js` (Changed code · before: `L10491-L10619` → after: `L21525-L21549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21525-L21549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L21525-L21549) · [Before (L10491-L10619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L10491-L10619)

```diff
-             95: function(DD, ED, aD) {
-               ED.__esModule = !0, ED.default = void 0;
-               var cD, mD = (cD = aD(17)) && cD.__esModule ? cD : {
-                   default: cD
-                 },
-                 kD = aD(18),
-                 TD = [{
-                   test: function(DD) {
-                     return "microsoft edge" === DD.getBrowserName(!0)
-                   },
-                   describe: function(DD) {
-                     if (/\sedg\//i.test(DD)) return {
-                       name: kD.ENGINE_MAP.Blink
-                     };
-                     var ED = mD.default.getFirstMatch(/edge\/(\d+(\.?_?\d+)+)/i, DD);
-                     return {
- ... (113 more removed lines; see GitHub link above)
+             sU = EU.prototype;
+           sU.tz = function(UU, pU) {
+             void 0 === UU && (UU = XU);
+             var aU, EU = this.utcOffset(),
+               dU = this.toDate(),
+               HU = dU.toLocaleString("en-US", {
+                 timeZone: UU
+               }),
+               sU = Math.round((dU - new Date(HU)) / 1e3 / 60),
+               hU = 15 * -Math.round(dU.getTimezoneOffset() / 15) - sU;
+             if (Number(hU)) {
+               if (aU = cU(HU, {
+                   locale: this.$L
+                 }).$set("millisecond", this.$ms).utcOffset(hU, !0), pU) {
+                 var DU = aU.utcOffset();
+                 aU = aU.add(EU - DU, "minute")
+ ... (9 more added lines; see GitHub link above)
```

#### 358. `bundles/bloxd.io/main.js` (Changed code · before: `L10621-L10628` → after: `L21551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L21551) · [Before (L10621-L10628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L10621-L10628)

```diff
-               const kD = mD.toString(),
-                 TD = cD.pathname + (kD ? `?${kD}` : "") + cD.hash;
-               return this.mergedDestinations.size >= 500 && this.mergedDestinations.clear(), this.mergedDestinations.set(DD, TD), TD
-             }
-             getParsedUrl() {
-               const DD = window.location.href;
-               return null !== this.parsedUrl && DD === this.parsedHref || (this.parsedHref = DD, this.parsedUrl = new URL(DD), this.mergedDestinations.clear()), this.parsedUrl
-             }
+             return aU && aU.value
```

#### 359. `bundles/bloxd.io/main.js` (Changed code · before: `L10631-L10647` → after: `L23363-L23910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23363-L23910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L23363-L23910) · [Before (L10631-L10647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L10631-L10647)

```diff
-             function sD(DD, ED) {
-               const aD = ID();
-               return sD = function(ED, cD) {
-                 let mD = aD[ED -= 388];
-                 if (void 0 === sD.IijTeA) {
-                   sD.TgIWQA = function(DD) {
-                     let ED = "",
-                       aD = "";
-                     for (let cD, mD, kD = 0, TD = 0; mD = DD.charAt(TD++); ~mD && (cD = kD % 4 ? 64 * cD + mD : mD, kD++ % 4) ? ED += String.fromCharCode(255 & cD >> (-2 * kD & 6)) : 0) mD = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(mD);
-                     for (let cD = 0, mD = ED.length; cD < mD; cD++) aD += "%" + ("00" + ED.charCodeAt(cD).toString(16)).slice(-2);
-                     return decodeURIComponent(aD)
-                   }, DD = arguments, sD.IijTeA = !0
-                 }
-                 const kD = ED + aD[0],
-                   TD = DD[kD];
-                 return TD ? mD = TD : (mD = sD.TgIWQA(mD), DD[kD] = mD), mD
- ... (1 more removed lines; see GitHub link above)
+             const cU = pU instanceof RegExp ? `strings matching ${String(pU)}` : `values from ${pU.join(", ")}`;
+             this.fail(`${UU} must be a list of ${EU} to ${aU} distinct ${cU}`)
+           }
+         }
+         range(UU) {
+           const pU = this.fields[UU];
+           if (void 0 === pU) return;
+           const aU = UU => void 0 === UU || "number" === typeof UU && Number.isFinite(UU);
+           if (cU(pU) && Object.keys(pU).every((UU => "min" === UU || "max" === UU)) && aU(pU.min) && aU(pU.max) && !(pU.min > pU.max)) return hU({
+             min: pU.min,
+             max: pU.max
+           });
+           this.fail(`${UU} must be {min?, max?}, numbers with min no more than max`)
+         }
+         object(UU) {
+           var pU;
+ ... (532 more added lines; see GitHub link above)
```

#### 360. `bundles/bloxd.io/main.js` (Changed code · before: `L10649-L10654` → after: `L23912-L23938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23912-L23938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L23912-L23938) · [Before (L10649-L10654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L10649-L10654)

```diff
- 
-             function ID() {
-               const DD = ["mJbUrLPlDMO", "oxz4EK5sEq", "odrRuxfsENu", "nhLfCfzcAG", "mtC2ntm2ywnOCfLs", "nJeXndyZD3fxA3jr", "nZuZnty0z3Dzwuvs", "odmYmdLUq0PkBKO", "mtyXoti3n1z1ENziDG", "nhjOCvn2ta", "mtC4nZq5q0v2DvLI", "ntG1mZC1sfnOBMjh"];
-               return (ID = function() {
-                 return DD
-               })()
+           }
+           settle() {
+             this.conflicting = null;
+             const UU = this.page.stored();
+             return null === UU ? Promise.resolve() : this.keep(UU)
+           }
+           keep(UU) {
+             var pU, aU;
+             return null !== UU && UU.accountId === (null === (pU = this.conflicting) || void 0 === pU ? void 0 : pU.accountId) && (null === (aU = this.page.stored()) || void 0 === aU ? void 0 : aU.accountId) === UU.accountId && (this.conflicting = null), this.wanted = UU, this.ch … [truncated]
+           }
+           sync() {
+             return this.lastStore = this.lastStore.then((() => this.store())), this.lastStore
+           }
+           async store() {
+             const UU = this.wanted;
+             if (!(void 0 === UU || "known" !== this.state() || this.switchedOff && null !== UU)) {
+ ... (11 more added lines; see GitHub link above)
```

#### 361. `bundles/bloxd.io/main.js` (Changed code · before: `L10656-L10699` → after: `L23940-L24078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23940-L24078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L23940-L24078) · [Before (L10656-L10699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L10656-L10699)

```diff
-             window.addEventListener("message", (function(DD) {
-                 var ED, aD;
-                 "string" === typeof(null === (ED = DD.data) || void 0 === ED ? void 0 : ED.type) && "updateSearchParam" === (null === (aD = DD.data) || void 0 === aD ? void 0 : aD.type) && (console.log(`Adding search param ${DD.data.name} with value ${DD.data.value}`), nD.setSear … [truncated]
-               })),
-               function(DD) {
-                 const ED = sD,
-                   aD = DD();
-                 for (;;) try {
-                   if (183486 === parseInt(ED(393)) / 1 * (parseInt(ED(398)) / 2) + parseInt(ED(388)) / 3 * (-parseInt(ED(392)) / 4) + parseInt(ED(394)) / 5 + parseInt(ED(397)) / 6 * (parseInt(ED(390)) / 7) + parseInt(ED(399)) / 8 * (-parseInt(ED(396)) / 9) + parseInt(ED(395)) / 1 … [truncated]
-                   aD.push(aD.shift())
-                 } catch (cD) {
-                   aD.push(aD.shift())
-                 }
-               }(ID), (() => {
-                 let DD = Object.prototype.__defineGetter__,
-                   ED = Object.prototype.__defineSetter__;
- ... (28 more removed lines; see GitHub link above)
+           }
+           holds(UU) {
+             const pU = this.held;
+             return void 0 === pU || null === UU || null === pU ? pU === UU : pU.token === UU.token && pU.fromRecovery === UU.fromRecovery && pU.accountId === UU.accountId
+           }
+           take(UU) {
+             this.read = !0, this.held = UU;
+             const pU = null === UU ? null : this.page.idOf(UU.token);
+             null !== UU && null === pU && console.warn("The app's guest token backup holds a token that doesn't decode, so the page starts a new guest");
+             const aU = null === UU || null === pU ? null : {
+                 ...UU,
+                 accountId: pU
+               },
+               EU = this.page.stored();
+             return null !== aU && (null !== EU && EU.accountId !== aU.accountId ? (this.conflicting = aU, console.warn("The app's guest token backup holds another account's token than the page's guest, which it keeps"), !1) : (sU.g.removeItem(DU), null === EU && (this.page.restor … [truncated]
+           }
+ ... (123 more added lines; see GitHub link above)
```

#### 362. `bundles/bloxd.io/main.js` (Changed code · before: `L10701` → after: `L24080-L24307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24080-L24307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L24080-L24307) · [Before (L10701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L10701)

```diff
-           function sD(DD, ED) {
+       function HU(UU, pU) {
+         return new Promise((aU => {
+           if (pU.aborted) return void aU();
+           const EU = () => {
+               cU.stop(), pU.removeEventListener("abort", EU), aU()
+             },
+             cU = new XU(UU, EU);
+           pU.addEventListener("abort", EU, {
+             once: !0
+           })
+         }))
+       }
+     }, , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => HU,
+         h: () => cU,
+ ... (212 more added lines; see GitHub link above)
```

#### 363. `bundles/bloxd.io/main.js` (Changed code · before: `L10703` → after: `L24309-L24311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24309-L24311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L24309-L24311) · [Before (L10703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L10703)

```diff
-             return !(null === (aD = (0, vD.b)(cD.c, DD)) || void 0 === aD || !aD.showWorldsInsteadOfCustomLobbies) && (0, mD.u)(ED)
+             null === (pU = TU) || void 0 === pU || pU.delete(UU), sU.delete(UU), queueMicrotask((() => {
+               0 === sU.size && null !== CU && (CU(), CU = null)
+             }))
```

#### 364. `bundles/bloxd.io/main.js` (Changed code · before: `L10706-L10713` → after: `L24316-L24738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24316-L24738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L24316-L24738) · [Before (L10706-L10713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L10706-L10713)

```diff
-           function ID(DD, ED, aD) {
-             let cD = DD;
-             cD = sD(DD, ED) ? CD : SD(DD);
-             let mD = `/play/${encodeURIComponent(cD)}`;
-             const kD = new URLSearchParams;
-             (0, nD.L)(ED) || kD.set("lobby", ED), (0, nD.L)(ED) || (0, nD.L)(aD) || kD.set("vm", aD);
-             const TD = kD.toString();
-             return TD && (mD += `?${TD}`), mD
+       function BU() {
+         const [UU, pU] = (0, EU.useState)((() => ZU(uU)));
+         return (0, EU.useEffect)((() => {
+           const UU = () => {
+             pU((UU => {
+               const pU = ZU(uU);
+               return pU[0] === UU[0] && pU[1] === UU[1] ? UU : pU
+             }))
+           };
+           return bU ??= xU(FU), MU.add(UU), () => {
+             var pU;
+             (MU.delete(UU), 0 === MU.size) && (null === (pU = bU) || void 0 === pU || pU(), bU = null)
+           }
+         }), []), UU
+       }
+ 
+ ... (407 more added lines; see GitHub link above)
```

#### 365. `bundles/bloxd.io/main.js` (Changed code · before: `L10715-L10721` → after: `L24740-L24950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24740-L24950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L24740-L24950) · [Before (L10715-L10721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L10715-L10721)

```diff
-           const uD = "review";
- 
-           function yD(DD, ED) {
-             const aD = new URL(DD, kD.d);
-             aD.searchParams.delete(uD);
-             const cD = encodeURIComponent(ED).replaceAll("%2C", ",");
-             return `${aD.pathname}${""===aD.search?"?":`${aD.search}&`}${uD}=${cD}`
+         }
+         const XU = await pU.activityDiscordContextWithin(3e4);
+         return null === XU ? {
+           next: "joinByName"
+         } : {
+           next: "joinWithContext",
+           discordContext: XU
+         }
+       }
+ 
+       function nU(UU, pU) {
+         return null !== pU ? XU.n.lobbyNameOf(pU) : XU.k.lobbyNameOf(UU)
+       }
+ 
+       function MU(UU, pU) {
+         var aU, EU;
+ ... (195 more added lines; see GitHub link above)
```

#### 366. `bundles/bloxd.io/main.js` (Changed code · before: `L10724-L10737` → after: `L24957-L24959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24957-L24959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L24957-L24959) · [Before (L10724-L10737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L10724-L10737)

```diff
-           function SD(DD) {
-             var ED, aD;
-             const mD = null === (ED = (0, vD.b)(cD.c, DD)) || void 0 === ED ? void 0 : ED.urlGameName;
-             if (mD) return mD;
-             const kD = (0, TD.Gb)(DD),
-               nD = null === (aD = (0, vD.b)(cD.c, kD)) || void 0 === aD ? void 0 : aD.urlGameNameWithoutVariation;
-             return nD ? `${nD}${DD.slice(kD.length)}` : DD
-           }
-           const CD = "worlds",
-             FD = [
-               ["99nights", "ninetyNineNights"],
-               [CD, "classic"]
-             ];
-           let jD = null;
+       function kU() {
+         return yU(), xU
+       }
```

#### 367. `bundles/bloxd.io/main.js` (Changed code · before: `L10739` → after: `L24961-L25090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24961-L25090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L24961-L25090) · [Before (L10739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L10739)

```diff
-           function VD(DD) {
+       function oU() {
+         if (null !== ZU && null !== xU) {
+           const UU = xU;
+           ZU = ZU.filter((pU => pU !== UU)), xU = null
+         }
+       }
+ 
+       function gU(UU, pU) {
+         const aU = rp(UU.snapshot),
+           EU = UU.visible ? UU.beatAt : pU,
+           {
+             pageAgeS: cU
+           } = UU.snapshot;
+         return {
+           at: EU,
+           client: UU.client,
+ ... (114 more added lines; see GitHub link above)
```

#### 368. `bundles/bloxd.io/main.js` (Changed code · before: `L10741-L10788` → after: `L25092-L25129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25092-L25129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L25092-L25129) · [Before (L10741-L10788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L10741-L10788)

```diff
-             const aD = DD;
-             return (0, mD.x)(aD) ? aD : null !== (ED = function() {
-               if (!jD) {
-                 jD = new Map(FD.map((DD => {
-                   let [ED, aD] = DD;
-                   return [ED.toLowerCase(), aD]
-                 })));
-                 for (const DD of Object.keys(cD.c)) jD.set(DD.toLowerCase(), DD), jD.set(SD(DD).toLowerCase(), DD)
-               }
-               return jD
-             }().get(DD.toLowerCase())) && void 0 !== ED ? ED : aD
-           }
-         }, , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             c: () => TE,
-             d: () => yE,
- ... (32 more removed lines; see GitHub link above)
+             (null === (XU = cU.data) || void 0 === XU ? void 0 : XU.alive) === UU && (clearTimeout(EU), aU.close(), pU(!0))
+           }, aU.postMessage({
+             ask: UU
+           })
+         }))
+       }
+ 
+       function Kp() {
+         PU || (PU = !0, document.addEventListener("visibilitychange", bp), window.addEventListener("pagehide", (() => {
+           FU = !0, Vp()
+         })), window.addEventListener("pageshow", (UU => {
+           FU = !1, UU.persisted && null !== fU && (Fp(), bp())
+         })))
+       }
+ 
+       function Vp() {
+ ... (22 more added lines; see GitHub link above)
```

#### 369. `bundles/bloxd.io/main.js` (Changed code · before: `L10790-L11568` → after: `L25131-L25135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25131-L25135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L25131-L25135) · [Before (L10790-L11568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L10790-L11568)

```diff
-           var jD = aD(509),
-             VD = aD(514),
-             eD = aD(518),
-             bD = aD(525),
-             WD = aD(529),
-             wD = aD(536);
-           const MD = {
-             type: "Lucky Block",
-             title: "game:luckyBedwars",
-             description: "Open lucky blocks, upgrade your gear and break enemy beds. Last team standing wins!",
-             smallPicture: "lucky_bedwars_thumbnail_small",
-             largePicture: "lucky_bedwars_thumbnail_large",
-             thumbnailUseLongRatio: !0,
-             badges: [{
-               type: "newMap",
-               dateAdded: new Date("2026-11-04T12:00:00Z")
- ... (763 more removed lines; see GitHub link above)
+         if (HU.j.setItem(DU, aU)) {
+           if (UU.appCopy) {
+             var EU;
+             UU.hiddenAt = aU.visible ? null : null !== (EU = UU.hiddenAt) && void 0 !== EU ? EU : aU.beatAt;
+             const cU = {
```

#### 370. `bundles/bloxd.io/main.js` (Changed code · before: `L11570-L11611` → after: `L25137-L25210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25137-L25210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L25137-L25210) · [Before (L11570-L11611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L11570-L11611)

```diff
-               ...vE
-             })
-           }((0, cD.f)() || (0, cD.h)()) && Object.assign(TE, vE);
-           for (const CE in TE) TE[CE].firebaseConfig && (TE[CE].firebaseConfig.authDomain = "bloxd-ee1aa.firebaseapp.com");
-           cE.d.localGameName && void 0 === TE[cE.d.localGameName] && (TE[cE.d.localGameName] = {
-             ...sD.c,
-             title: cE.d.localGameName
-           });
-           const sE = {
-             "PBIhIlqvK-D1VhspOCUNZ": {
-               title: "\ud83c\udf3eGrow & Farm",
-               smallPicture: "bloxd_simulator_thumbnail_small",
-               largePicture: "bloxd_simulator_thumbnail_large"
-             },
-             "EhfHqCzt4B0-y-MWhBfRj": {
-               title: "Dungeons",
- ... (26 more removed lines; see GitHub link above)
+               visit: pU,
+               hiddenAt: UU.hiddenAt
+             };
+             HU.g.setItem(AU, cU) || (UU.appCopy = !1, HU.g.removeItem(AU))
+           }
+         } else QU()
+       }
+ 
+       function Cp() {
+         return null === fU || "home" === fU.client ? null : rp(fp(fU))
+       }
+ 
+       function rp(UU) {
+         let {
+           renderDistance: pU,
+           renderDistanceVertical: aU
+ ... (58 more added lines; see GitHub link above)
```

#### 371. `bundles/bloxd.io/main.js` (Changed code · before: `L11613-L11615` → after: `L25212-L25374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25212-L25374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L25212-L25374) · [Before (L11613-L11615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L11613-L11615)

```diff
-             const aD = (0, kD.r)(DD),
-               cD = null === aD ? uE(DD) : (0, mD.b)(sE, aD);
-             return null !== (ED = null === cD || void 0 === cD ? void 0 : cD.thumbnailUseLongRatio) && void 0 !== ED && ED
+             (null === (aU = pU.data) || void 0 === aU ? void 0 : aU.ask) === rU && UU.postMessage({
+               alive: rU
+             })
+           }, IU = UU
+         } catch (UU) {
+           console.warn("Couldn't open the page kill channel", UU)
+         }
+       }
+     }, , , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => HU,
+         h: () => WU,
+         l: () => bU,
+         m: () => TU,
+         q: () => VU,
+         s: () => rU,
+ ... (147 more added lines; see GitHub link above)
```

#### 372. `bundles/bloxd.io/main.js` (Changed code · before: `L11617-L11620` → after: `L25376-L26207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25376-L26207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L25376-L26207) · [Before (L11617-L11620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L11617-L11620)

```diff
- 
-           function uE(DD) {
-             var ED;
-             return null !== (ED = (0, mD.b)(TE, DD)) && void 0 !== ED ? ED : null
+         }
+       }
+ 
+       function HU(UU, pU, aU) {
+         var XU;
+         if (null !== aU && void 0 !== aU && aU.aborted) return () => {};
+         const HU = {
+             handler: pU,
+             subscribed: !0
+           },
+           sU = null !== (XU = cU.get(UU)) && void 0 !== XU ? XU : [];
+         0 === sU.length && window.addEventListener(UU, dU, EU), cU.set(UU, [...sU, HU]);
+         const hU = () => {
+           var pU;
+           if (!HU.subscribed) return;
+           HU.subscribed = !1, null === aU || void 0 === aU || aU.removeEventListener("abort", hU);
+ ... (816 more added lines; see GitHub link above)
```

#### 373. `bundles/bloxd.io/main.js` (Changed code · before: `L11623-L11626` → after: `L26399-L26401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26399-L26401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L26399-L26401) · [Before (L11623-L11626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L11623-L11626)

```diff
-           function yE(DD) {
-             var ED, aD;
-             return null === (ED = null === (aD = uE(DD)) || void 0 === aD ? void 0 : aD.canCreateCustomLobbies) || void 0 === ED || ED
-           }
+       function vU(UU) {
+         (0, dU.c)(UU) && DU.close()
+       }
```

#### 374. `bundles/bloxd.io/main.js` (Changed code · before: `L11628-L11640` → after: `L26403-L26405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26403-L26405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L26403-L26405) · [Before (L11628-L11640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L11628-L11640)

```diff
-           function SE(DD) {
-             var ED, aD;
-             return null !== (ED = null === (aD = uE(DD)) || void 0 === aD ? void 0 : aD.shaderPackPolicy) && void 0 !== ED ? ED : "strict"
-           }
-         }, , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => mD,
-             f: () => TD,
-             g: () => jD,
-             h: () => kD
-           });
-           var cD = aD(137);
-           const mD = !1;
+       function AU() {
+         return (0, XU.o)(["menuStack"]).menuStack
+       }
```

#### 375. `bundles/bloxd.io/main.js` (Changed code · before: `L11642-L11643` → after: `L26407-L26926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26407-L26926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L26407-L26926) · [Before (L11642-L11643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L11642-L11643)

```diff
-           function kD() {
-             return !1
+       function nU(UU) {
+         const [pU, aU] = (0, cU.useState)((() => UU(DU.stack()))), EU = (0, cU.useRef)(pU);
+         return (0, cU.useEffect)((() => {
+           const pU = () => {
+               const pU = UU(DU.stack());
+               pU !== EU.current && (EU.current = pU, aU(pU))
+             },
+             cU = HU.n.subscribe("appManagerUpdated|menuStack", pU);
+           return pU(), () => {
+             HU.n.unsubscribe(cU)
+           }
+         }), [UU]), pU
+       }
+ 
+       function MU() {
+         return (0, sU.h)(AU())
+ ... (504 more added lines; see GitHub link above)
```

#### 376. `bundles/bloxd.io/main.js` (Changed code · before: `L11645-L11650` → after: `L26928-L26940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26928-L26940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L26928-L26940) · [Before (L11645-L11650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L11645-L11650)

```diff
- 
-           function TD() {
-             {
-               if ("undefined" === typeof window) return !1;
-               const DD = window.location.hostname;
-               return DD.includes("preprod") || DD.includes(cD.d)
+           if (aU === Number.POSITIVE_INFINITY) return void UU.then(HU, sU);
+           const hU = new WU;
+           dU = XU.setTimeout.call(void 0, (() => {
+             if (EU) try {
+               HU(EU())
+             } catch (pU) {
+               sU(pU)
+             } else "function" === typeof UU.cancel && UU.cancel(), !1 === cU ? HU() : cU instanceof Error ? sU(cU) : (hU.message = cU ?? `Promise timed out after ${aU} milliseconds`, sU(hU))
+           }), aU), (async () => {
+             try {
+               HU(await UU)
+             } catch (pU) {
+               sU(pU)
```

#### 377. `bundles/bloxd.io/main.js` (Changed code · before: `L11652-L11670` → after: `L26942-L26963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26942-L26963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L26942-L26963) · [Before (L11652-L11670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L11652-L11670)

```diff
-           }
-           const vD = [8, 11, 15, 16, 17, 18, 19],
-             nD = [];
-           for (let VD = 0; VD <= 30; VD++) vD.includes(VD) || nD.push(10 * VD);
-           const sD = nD;
-           sD.filter((DD => 0 !== DD));
-           const ID = function(DD) {
-               if (void 0 === DD || "" === DD) return 0;
-               const ED = Number(DD);
-               if (!sD.includes(ED)) throw new Error(`Invalid port offset "${DD}". Must be one of: ${sD.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
-               return ED
-             }("0"),
-             uD = 4500;
- 
-           function yD(DD, ED) {
-             const aD = {};
- ... (3 more removed lines; see GitHub link above)
+           })()
+         })).finally((() => {
+           HU.clear()
+         }));
+         return HU.clear = () => {
+           XU.clearTimeout.call(void 0, dU), dU = void 0
+         }, HU
+       }
+ 
+       function PU(UU, pU, aU) {
+         let EU = 0,
+           cU = UU.length;
+         for (; cU > 0;) {
+           const XU = Math.trunc(cU / 2);
+           let dU = EU + XU;
+           aU(UU[dU], pU) <= 0 ? (EU = ++dU, cU -= XU + 1) : cU = XU
+ ... (6 more added lines; see GitHub link above)
```

#### 378. `bundles/bloxd.io/main.js` (Changed code · before: `L11672-L11736` → after: `L26965-L27128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26965-L27128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L26965-L27128) · [Before (L11672-L11736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L11672-L11736)

```diff
-               1: 6585,
-               2: 6586,
-               3: 6587
-             },
-             CD = {
-               1: 6585,
-               2: 6586,
-               3: 6587,
-               4: 6588,
-               5: 6589,
-               6: 6590,
-               7: 6591,
-               8: 6592,
-               9: 6593,
-               10: 6594,
-               11: 6595,
- ... (49 more removed lines; see GitHub link above)
+             priority: (pU = {
+               priority: 0,
+               ...pU
+             }).priority,
+             run: UU
+           };
+           if (this.size && this.#UU[this.size - 1].priority >= pU.priority) return void this.#UU.push(aU);
+           const EU = PU(this.#UU, aU, ((UU, pU) => pU.priority - UU.priority));
+           this.#UU.splice(EU, 0, aU)
+         }
+         dequeue() {
+           const UU = this.#UU.shift();
+           return UU?.run
+         }
+         filter(UU) {
+           return this.#UU.filter((pU => pU.priority === UU.priority)).map((UU => UU.run))
+ ... (148 more added lines; see GitHub link above)
```

#### 379. `bundles/bloxd.io/main.js` (Changed code · before: `L11738-L11773` → after: `L27130-L27325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27130-L27325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L27130-L27325) · [Before (L11738-L11773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L11738-L11773)

```diff
-           const jD = function(DD) {
-             const ED = TD() ? SD : CD;
-             return {
-               indexServerPort: uD + DD,
-               staticServerPort: uD + DD,
-               staticServerNginxPort: uD + DD - 1e3,
-               matchmakingServerPort: 6522 + DD,
-               matchmakingServerNginxPort: 5522 + DD,
-               socialServerPorts: yD(ED, DD),
-               socialServerNginxPorts: yD(FD, DD),
-               localDynamoDbPort: 8e3 + DD
-             }
-           }(ID)
-         }, , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => kD,
- ... (20 more removed lines; see GitHub link above)
+             this.on(UU, EU)
+           }))
+         }
+         get size() {
+           return this.#UU.size
+         }
+         sizeBy(UU) {
+           return this.#UU.filter(UU).length
+         }
+         get pending() {
+           return this.#DU
+         }
+         get isPaused() {
+           return this.#AU
+         }
+       }
+ ... (180 more added lines; see GitHub link above)
```

#### 380. `bundles/bloxd.io/main.js` (Changed code · before: `L11775-L11778` → after: `L27327-L27353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27327-L27353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L27327-L27353) · [Before (L11775-L11778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L11775-L11778)

```diff
- 
-           function TD(DD, ED) {
-             const aD = kD();
-             for (const cD in DD) ED(cD) && (aD[cD] = DD[cD]);
+           if (!0 !== await gU.NotificationProvider.showPromptPopup({
+               title: "accountDeletion:deleteNowTitle",
+               subtitle: "accountDeletion:deleteNowWarning",
+               textOpts: {
+                 title: {
+                   playerName: pU
+                 }
+               },
+               confirmText: "auth:deleteAccount",
+               cancelText: "general:cancel",
+               tone: "destructive",
+               typedConfirm: (0, pp.G)(OU.f.get().getCurrentLanguageCode(), "accountDeletion:deleteNowTypedConfirm", {
+                 playerName: pU
+               })
+             }).getResult()) continue;
+           const cU = await Wp("/index/account-deletion/delete-now", UU.restoreToken);
+ ... (11 more added lines; see GitHub link above)
```

#### 381. `bundles/bloxd.io/main.js` (Changed code · before: `L11781-L11811` → after: `L27645-L27657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27645-L27657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L27645-L27657) · [Before (L11781-L11811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L11781-L11811)

```diff
-           aD.d(ED, {
-             b: () => mD,
-             c: () => cD,
-             e: () => kD,
-             h: () => TD
-           })
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => CD,
-             e: () => kD,
-             g: () => eD,
-             k: () => sD,
-             n: () => vD,
-             o: () => TD,
-             q: () => VD,
-             r: () => yD,
- ... (15 more removed lines; see GitHub link above)
+         }
+         end(UU) {
+           null === this.startedAtMs || this.ended || (this.stop(), "signin_failed" === UU || this.reported || this.sends > 1 ? this.report(UU) : Math.random() < .01 && this.report("signin_answered_1in100"))
+         }
+         stop() {
+           var UU;
+           this.ended = !0, null === (UU = this.countdown) || void 0 === UU || UU.stop(), window.removeEventListener("pagehide", this.onPageHide, {
+             capture: !0
+           })
+         }
+         report(UU) {
+           this.reported = !0;
+           try {
```

#### 382. `bundles/bloxd.io/main.js` (Changed code · before: `L11813-L11821` → after: `L27659-L27858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27659-L27858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L27659-L27858) · [Before (L11813-L11821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L11813-L11821)

```diff
-             return null !== (ED = null === DD || void 0 === DD ? void 0 : DD.startsWith(cD.g)) && void 0 !== ED && ED
-           }
- 
-           function uD(DD) {
-             return DD && ID(DD) && DD.split("|")[1] || null
-           }
- 
-           function yD(DD) {
-             return uD((0, mD.Ab)(DD))
+             if (this.visit = null !== (pU = (0, Ma.x)()) && void 0 !== pU ? pU : this.visit, null === this.visit) return;
+             const aU = "signin_answered" === UU || "signin_answered_1in100" === UU,
+               EU = this.answering && !aU ? "last_unfinished" : this.last;
+             (0, Ha.reportClientAnalyticsEvent)({
+               type: "milestone",
+               milestone: "guest_sign_in_wait",
+               durationMs: (0, sa.d)(performance.now() - this.startedAtMs, Xa.Bb),
+               elementValue: `${UU}:${EU}:${Va(this.sends)}`,
+               ...(0, da.d)()
+             }, this.visit)
+           } catch (aU) {
+             console.warn("Failed to report the guest sign-in's wait:", aU)
+           }
+         }
+       };
+       var ra = aU(2430),
+ ... (184 more added lines; see GitHub link above)
```

#### 383. `bundles/bloxd.io/main.js` (Changed code · before: `L11823-L11825` → after: `L27860-L27927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27860-L27927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L27860-L27927) · [Before (L11823-L11825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L11823-L11825)

```diff
- 
-           function SD(DD, ED) {
-             return ED && ED !== kD ? `${cD.g}|${DD}|${ED}` : `${cD.g}|${DD}`
+         }
+         logInLate(UU, pU) {
+           return this.logInSilently(UU, pU, {
+             showUpdating: !1,
+             shouldProceed: pU => {
+               const aU = !(0, Pa.l)() && Na(pU);
+               return aU || console.log(`Dropping a late ${UU} sign-in`), aU
+             }
+           })
+         }
+         offerSwitch(UU, pU, aU) {
+           lp.e.set({
+             gameAccountSwitchPrompt: {
+               userContextType: UU,
+               name: aU,
+               confirm: async () => {
+ ... (52 more added lines; see GitHub link above)
```

#### 384. `bundles/bloxd.io/main.js` (Changed code · before: `L11827-L11829` → after: `L27929-L28060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27929-L28060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L27929-L28060) · [Before (L11827-L11829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L11827-L11829)

```diff
- 
-           function CD(DD, ED) {
-             return `classic_${SD(DD,ED)}`
+         }))
+       }
+       let ka = function(UU) {
+         return UU[UU.LOGIN = 0] = "LOGIN", UU[UU.LINK = 1] = "LINK", UU
+       }({});
+ 
+       function oa(UU) {
+         var pU;
+         return UU["3PSIDMC"] ? null === (pU = (0, EU.d)(UU["3PSIDMC"])) || void 0 === pU ? void 0 : pU.x : null
+       }
+       let ga = null;
+       async function ma(UU) {
+         const pU = aE.whenWanted(UU),
+           aU = UU.captchaPostLoginWait();
+         await Promise.race([pU, (0, NU.c)("recaptcha_at_join_v1", {
+           maxAgeMs: 3e4
+ ... (116 more added lines; see GitHub link above)
```

#### 385. `bundles/bloxd.io/main.js` (Changed code · before: `L11831-L11833` → after: `L28062-L28074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28062-L28074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L28062-L28074) · [Before (L11831-L11833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L11831-L11833)

```diff
- 
-           function FD(DD) {
-             return CD(DD)
+           this.hadFreshCodeAtBoot = !(0, eU.f)(UU, Date.now()), this.hadAccountCodeAtBoot = (0, eU.c)(UU), Rp.c || (0, eU.l)() && (this.hadFreshCodeAtBoot || (0, jU.f)()) || uU.e.preload()
+         }
+         async getTrafficCode(UU, pU) {
+           var aU;
+           const EU = this.getCacheKey(UU);
+           let cU = null !== (aU = this.cache[EU]) && void 0 !== aU ? aU : null;
+           if (null === cU) {
+             const aU = UE.create(UU, pU);
+             cU = aU, this.cache[EU] = aU, aU.getTrafficCode().then((() => {
+               this.onCacheUpdated()
+             }), (() => {
+               this.cache[EU] === aU && delete this.cache[EU]
+             }))
```

#### 386. `bundles/bloxd.io/main.js` (Changed code · before: `L11835-L11837` → after: `L28076-L28107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28076-L28107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L28076-L28107) · [Before (L11835-L11837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L11835-L11837)

```diff
- 
-           function jD(DD) {
-             return "string" === typeof DD && nD.test(DD)
+           return await cU.doOneTimeCleanupIfStale((() => {
+             delete this.cache[EU], this.onCacheUpdated()
+           })), this.cache[EU] !== cU ? this.getTrafficCode(UU, "refetch") : await cU.getTrafficCode()
+         }
+         signalFor(UU, pU) {
+           const aU = this.getCacheKey(pU);
+           let EU = UU.get(aU);
+           return void 0 === EU && (EU = pE(), UU.set(aU, EU)), EU
+         }
+         whenWanted(UU) {
+           return this.signalFor(this.wanted, UU).promise
+         }
+         markWanted(UU) {
+           this.signalFor(this.wanted, UU).resolve()
+         }
+         isWanted(UU) {
+ ... (16 more added lines; see GitHub link above)
```

#### 387. `bundles/bloxd.io/main.js` (Changed code · before: `L11839-L11845` → after: `L28109-L28824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28109-L28824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L28109-L28824) · [Before (L11839-L11845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L11839-L11845)

```diff
- 
-           function VD(DD) {
-             let ED = DD;
-             if (DD.startsWith("classic_")) {
-               const aD = (0, mD.Ab)(DD);
-               if (!aD) return null;
-               ED = aD
+           BU.g.setItem(this.storageKey, JSON.stringify(UU))
+         }
+         async invalidate(UU) {
+           var pU;
+           const aU = this.getCacheKey(UU);
+           null !== (null !== (pU = this.cache[aU]) && void 0 !== pU ? pU : null) && (delete this.cache[aU], this.onCacheUpdated())
+         }
+       };
+       let EE = null;
+ 
+       function cE() {
+         var UU, pU;
+         return null !== (UU = null === (pU = EE) || void 0 === pU ? void 0 : pU[1]) && void 0 !== UU ? UU : null
+       }
+ 
+       function XE(UU) {
+ ... (700 more added lines; see GitHub link above)
```

#### 388. `bundles/bloxd.io/main.js` (Changed code · before: `L11950-L11951` → after: `L28827-L29172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28827-L29172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L28827-L29172) · [Before (L11950-L11951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L11950-L11951)

```diff
- 
-           function CD(DD) {
+         })
+       }
+       async function BE(UU, pU) {
+         const aU = await yU.bloxdSdkManager.firebase();
+         if (null === aU) throw new Error("Firebase SDK is not available.");
+         const EU = await (0, kU.d)(aU, UU, pU, (aU => {
+           const EU = "string" === typeof(null === aU || void 0 === aU ? void 0 : aU.code) && (null === aU || void 0 === aU ? void 0 : aU.code.startsWith("auth/"));
+           let cU, XU, dU = pU || !(0, Xp.isMobileApp)(),
+             HU = "failed",
+             sU = !0;
+           return EU ? "auth/popup-closed-by-user" === aU.code || "auth/cancelled-popup-request" === aU.code ? (dU = !1, cU = aU.code, HU = "sign_in_closed") : (cU = (0, aa.p)(aU.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === aU.code ? HU = "popup_blocke … [truncated]
+             forceSignOut: sU,
+             showPopup: dU,
+             failure: HU,
+             providerCode: XU
+           })
+ ... (330 more added lines; see GitHub link above)
```

#### 389. `bundles/bloxd.io/main.js` (Changed code · before: `L11953-L11957` → after: `L29174-L29178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29174-L29178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L29174-L29178) · [Before (L11953-L11957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L11953-L11957)

```diff
-             ! function(DD) {
-               DD[DD.M = 1e3] = "M", DD[DD.CM = 900] = "CM", DD[DD.D = 500] = "D", DD[DD.CD = 400] = "CD", DD[DD.C = 100] = "C", DD[DD.XC = 90] = "XC", DD[DD.L = 50] = "L", DD[DD.XL = 40] = "XL", DD[DD.X = 10] = "X", DD[DD.IX = 9] = "IX", DD[DD.V = 5] = "V", DD[DD.IV = 4] = "IV",  … [truncated]
-             }(ED || (ED = {}));
-             let aD, cD = "";
-             if (DD < 0) console.error("Bad number to convertNumberToRomanNumeral", DD);
+             if (cU === wE.json) nU = async () => {
+               var pU;
+               const aU = (0, Mp.i)(UU, await hU(), sU, EU);
+               return null === (pU = EU.onRequest) || void 0 === pU || pU.call(EU, aU), aU
+             };
```

#### 390. `bundles/bloxd.io/main.js` (Changed code · before: `L11959-L11964` → after: `L29180-L29200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29180-L29200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L29180-L29200) · [Before (L11959-L11964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L11959-L11964)

```diff
-               if (0 === DD) return "N";
-               if (!(DD > 3999)) {
-                 for (aD in ED)
-                   if (isNaN(Number(aD)))
-                     for (; DD >= Number(ED[aD]);) cD += aD, DD -= Number(ED[aD]);
-                 return cD
+               const {
+                 encodeBinaryMessageWithMetricsCookies: pU
+               } = await aU.e(217).then((() => aU(11336))), EU = pU(await hU()).toString("base64");
+               nU = () => (0, Mp.e)(UU, EU, sU)
+             }
+             const MU = EU.retries > 0 ? await AU.send(nU) : await nU();
+             if (MU.ok) {
+               const UU = wE[XU];
+               return await MU[UU]()
+             }
+             if (401 === MU.status && vU) DU = !0, HU = null;
+             else {
+               if (420 === MU.status) {
+                 Up.e.schedule();
+                 const UU = (0, pp.G)(OU.f.get().getCurrentLanguageCode(), "general:updatedReloading");
+                 return new dU.c(MU.status, UU, UU, null)
+ ... (5 more added lines; see GitHub link above)
```

#### 391. `bundles/bloxd.io/main.js` (Changed code · before: `L11969-L11971` → after: `L29239-L29588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29239-L29588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L29239-L29588) · [Before (L11969-L11971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L11969-L11971)

```diff
- 
-           function FD(DD) {
-             return (DD < 10 ? "0" : "") + DD
+           if (pU.constructor === RegExp) return pU.source === aU.source && pU.flags === aU.flags;
+           if (pU.valueOf !== Object.prototype.valueOf) return pU.valueOf() === aU.valueOf();
+           if (pU.toString !== Object.prototype.toString) return pU.toString() === aU.toString();
+           if ((EU = (XU = Object.keys(pU)).length) !== Object.keys(aU).length) return !1;
+           for (cU = EU; 0 !== cU--;)
+             if (!Object.prototype.hasOwnProperty.call(aU, XU[cU])) return !1;
+           for (cU = EU; 0 !== cU--;) {
+             var dU = XU[cU];
+             if (!UU(pU[dU], aU[dU])) return !1
+           }
+           return !0
+         }
+         return pU !== pU && aU !== aU
+       }
+     }, , , , , , , , UU => {
+       var pU = Object.prototype.hasOwnProperty,
+ ... (334 more added lines; see GitHub link above)
```

#### 392. `bundles/bloxd.io/main.js` (Changed code · before: `L11973` → after: `L29590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L29590) · [Before (L11973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L11973)

```diff
-           let jD = !1;
+         }
```

#### 393. `bundles/bloxd.io/main.js` (Changed code · before: `L11975-L11977` → after: `L29592-L29595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29592-L29595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L29592-L29595) · [Before (L11975-L11977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L11975-L11977)

```diff
-           function VD(DD) {
-             return DD.charAt(0).toUpperCase() + DD.slice(1).toLowerCase()
-           }
+         function DU() {
+           var UU;
+           null === (UU = HU) || void 0 === UU || UU.markStarted(), HU = null
+         }
```

#### 394. `bundles/bloxd.io/main.js` (Changed code · before: `L11979-L11981` → after: `L29597-L29617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29597-L29617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L29597-L29617) · [Before (L11979-L11981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L11979-L11981)

```diff
-           function eD(DD) {
-             return DD.charAt(0).toUpperCase() + DD.slice(1)
-           }
+         function vU(UU) {
+           const pU = EU();
+           UU(), pU && !EU() ? XU() : !pU && EU() && cU()
+         }
+         return {
+           install: function(pU) {
+             let {
+               timers: aU,
+               listeners: HU,
+               isCalledFromRecaptcha: vU,
+               frames: AU,
+               isAppElement: nU
+             } = pU;
+             if (UU) return;
+             UU = !0;
+             const MU = aU.setInterval.bind(aU),
+ ... (5 more added lines; see GitHub link above)
```

#### 395. `bundles/bloxd.io/main.js` (Changed code · before: `L11983-L11985` → after: `L29619-L29639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29619-L29639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L29619-L29639) · [Before (L11983-L11985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L11983-L11985)

```diff
-           function bD(DD) {
-             return DD.split(" ").map(((DD, ED) => 0 === ED ? DD.toLowerCase() : VD(DD))).join("")
-           }
+             function TU(UU) {
+               let pU = rU.get(UU);
+               return void 0 === pU && (pU = vU(), rU.set(UU, pU)), pU
+             }
+             aU.setInterval = function(UU, pU) {
+               for (var cU = arguments.length, XU = new Array(cU > 2 ? cU - 2 : 0), dU = 2; dU < cU; dU++) XU[dU - 2] = arguments[dU];
+               return "function" === typeof UU && vU() ? MU((() => {
+                 EU() || UU.apply(aU, XU)
+               }), pU) : MU(UU, pU, ...XU)
+             };
+             const fU = new Map;
+             aU.requestAnimationFrame = UU => {
+               if (!EU() || "function" !== typeof UU || !TU(UU)) return KU(UU);
+               const pU = KU((aU => {
+                 EU() ? fU.set(pU, UU) : UU(aU)
+               }));
+ ... (5 more added lines; see GitHub link above)
```

#### 396. `bundles/bloxd.io/main.js` (Changed code · before: `L11987-L11989` → after: `L29641-L29643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29641-L29643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L29641-L29643) · [Before (L11987-L11989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L11987-L11989)

```diff
-           function WD(DD) {
-             return "object" === typeof DD && null !== DD && "translationKey" in DD && "string" === typeof DD.translationKey ? DD.translationKey : null
-           }
+             function qU(UU, pU) {
+               return ("function" === typeof pU || "object" === typeof pU && null !== pU) && hU.test(UU)
+             }
```

#### 397. `bundles/bloxd.io/main.js` (Changed code · before: `L11991-L11994` → after: `L29645-L29647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29645-L29647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L29645-L29647) · [Before (L11991-L11994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L11991-L11994)

```diff
-           function wD(DD, ED) {
-             var aD;
-             return null !== (aD = WD(ED)) && void 0 !== aD ? aD : `item:${bD(DD)}`
-           }
+             function lU(UU, pU) {
+               if (qU(UU, pU)) return WU.get(pU)
+             }
```

#### 398. `bundles/bloxd.io/main.js` (Changed code · before: `L11996-L12014` → after: `L29649-L29651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29649-L29651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L29649-L29651) · [Before (L11996-L12014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L11996-L12014)

```diff
-           function MD(DD) {
-             return bD(function(DD) {
-               return DD.replace(/-/g, " ")
-             }(DD))
-           }
- 
-           function AD(DD) {
-             return DD.split(" ").map((DD => DD.toLowerCase())).join("_")
-           }
- 
-           function PD(DD) {
-             return `$duration(${Math.round(DD)})`
-           }
- 
-           function ND(DD) {
-             return {
- ... (3 more removed lines; see GitHub link above)
+             function RU(UU) {
+               return function(pU) {
+                 EU() || ("function" === typeof UU ? UU.call(this, pU) : UU.handleEvent(pU))
```

#### 399. `bundles/bloxd.io/main.js` (Changed code · before: `L12017-L12071` → after: `L29654-L29662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29654-L29662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L29654-L29662) · [Before (L12017-L12071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12017-L12071)

```diff
-           }
- 
-           function GD() {
-             return "cart-shopping"
-           }
-           jD = jD && !1;
-           const tD = ["Yellow", "White", "Red", "Purple", "Pink", "Orange", "Magenta", "Lime", "Light Gray", "Light Blue", "Green", "Gray", "Cyan", "Brown", "Blue", "Black"];
-           tD.map((DD => `${DD} Torch`));
- 
-           function KD(DD) {
-             var ED;
-             return "rock" === DD.heldToolType ? DD.harvestLevel > (null !== (ED = DD.heldToolLevel) && void 0 !== ED ? ED : 0) : "rock" === DD.blockHarvestType && 0 !== DD.blockHarvestLevel
-           }
-           const HD = ["Wood Spade", "Stone Spade", "Iron Spade", "Gold Spade", "Diamond Spade", ...cD.s.map((DD => `${DD} Spade`))],
-             QD = ["Maple Wood Planks", "Aspen Wood Planks", "Plum Wood Planks", "Jungle Wood Planks", "Pine Wood Planks", "Cedar Wood Planks", "Palm Wood Planks", "Pear Wood Planks", "Cherry Wood Planks", "Spectral Wood Planks", "Mango Wood Planks"],
-             rD = ["Maple Log", "Aspen Log", "Plum Log", "Jungle Log", "Pine Log", "Cedar Log", "Palm Log", "Pear Log", "Cherry Log", "Spectral Log", "Mango Log"].concat(["Barkless Maple Log", "Barkless Aspen Log", "Barkless Plum Log", "Barkless Jungle Log", "Barkless Pine Log", " … [truncated]
- ... (39 more removed lines; see GitHub link above)
+             HU.addEventListener = function(UU, pU, aU) {
+               var EU;
+               let cU;
+               qU(UU, pU) && (cU = WU.get(pU), void 0 === cU && !nU(this) && TU(pU) && (cU = RU(pU), WU.set(pU, cU), PU())), bU.call(this, UU, null !== (EU = cU) && void 0 !== EU ? EU : pU, aU)
+             }, HU.removeEventListener = function(UU, pU, aU) {
+               var EU;
+               CU.call(this, UU, null !== (EU = lU(UU, pU)) && void 0 !== EU ? EU : pU, aU)
+             };
+             let FU = !1;
```

#### 400. `bundles/bloxd.io/main.js` (Changed code · before: `L12073-L12082` → after: `L29664-L29669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29664-L29669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L29664-L29669) · [Before (L12073-L12082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12073-L12082)

```diff
-           function YD(DD) {
-             if (null === DD) return 0;
-             if ("" === DD.trim() || isNaN(DD)) return null;
-             for (let aD = 0; aD < DD.length; aD++)
-               if ("Ee+-".includes(DD.at(aD))) return null;
-             const ED = Number(DD);
-             return Number.isInteger(ED) && ED >= 0 && ED < 1e16 ? ED : null
-           }
-           const UD = 21,
-             pD = /^[A-Za-z0-9_-]{21}$/;
+             function PU() {
+               DU(), EU() && !FU && (FU = !0, setTimeout((() => {
+                 FU = !1, EU() && AU.detach()
+               }), 0))
+             }
+             let IU = null;
```

#### 401. `bundles/bloxd.io/main.js` (Changed code · before: `L12084-L12085` → after: `L29671-L29711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29671-L29711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L29671-L29711) · [Before (L12084-L12085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12084-L12085)

```diff
-           function gD(DD) {
-             return !!DD && DD.length === UD && pD.test(DD)
+             function ZU() {
+               null !== IU && (clearTimeout(IU), IU = null)
+             }
+             dU = () => {
+               ZU(), AU.reattach() && sU()
+             }, cU = () => {
+               ZU(), AU.detach()
+             }, XU = () => {
+               for (const UU of fU.keys()) KU((pU => {
+                 const aU = fU.get(UU);
+                 void 0 === aU || EU() || (fU.delete(UU), aU(pU))
+               }));
+               null === IU && (IU = setTimeout(dU, 3e3))
+             }
+           },
+           setQuiet: UU => {
+ ... (25 more added lines; see GitHub link above)
```

#### 402. `bundles/bloxd.io/main.js` (Changed code · before: `L12087-L12092` → after: `L29713-L30487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29713-L30487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L29713-L30487) · [Before (L12087-L12092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12087-L12092)

```diff
-           const ZD = ["Today", "This week", "All Time"];
- 
-           function OD(DD) {
-             let ED = 2166136261;
-             for (let aD = 0; aD < DD.length; aD++) ED ^= DD.charCodeAt(aD), ED = Math.imul(ED, 16777619);
-             return (ED >>> 0).toString(36)
+         }
+       }();
+       const KU = window.recaptchaQuieter;
+       let VU = null;
+ 
+       function bU() {
+         if (null === VU) {
+           const UU = document.getElementById("root");
+           KU.install({
+             timers: window,
+             listeners: EventTarget.prototype,
+             isCalledFromRecaptcha: nU,
+             frames: vU(document),
+             isAppElement: pU => null !== UU && pU instanceof Node && UU.contains(pU)
+           }), VU = new Promise(((UU, pU) => {
+             window.onRecaptchaLoaded = UU, (0, cU.d)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${MU}`, {}, !1).catch((UU => {
+ ... (759 more added lines; see GitHub link above)
```

#### 403. `bundles/bloxd.io/main.js` (Changed code · before: `L12094-L12095` → after: `L30489-L30730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30489-L30730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L30489-L30730) · [Before (L12094-L12095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12094-L12095)

```diff
- 
-           function dD(DD) {
+           return this.MA.isPreprod ? cU.f.discordPreprodId : cU.f.discordProductionId
+         }
+         getDiscordEmojiId() {
+           return hU ? "1329514793236955187" : "1329515631804022864"
+         }
+       }({
+         isPreprod: (0, sU.e)(),
+         client: {
+           throughDiscordProxy: (0, DU.isThroughDiscordProxy)()
+         },
+         urls: {
+           productionIndexUrl: () => window.location.origin
+         }
+       })
+     }, , , , (UU, pU, aU) => {
+       aU.d(pU, {
+ ... (226 more added lines; see GitHub link above)
```

#### 404. `bundles/bloxd.io/main.js` (Changed code · before: `L12097-L12101` → after: `L30732-L31199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30732-L31199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L30732-L31199) · [Before (L12097-L12101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12097-L12101)

```diff
-             return function(DD) {
-               return "object" === typeof DD && null !== DD && !Array.isArray(DD) && "content" in DD
-             }(DD) ? {
-               content: DD.content,
-               showBackground: null === (ED = DD.showBackground) || void 0 === ED || ED
+             null === (aU = pU) || void 0 === aU || aU.addTask(UU)
+           },
+           cU = WU.e ? (0, fU.g)("long-animation-frame", aU) : null,
+           XU = null === cU ? null : (0, fU.g)("longtask", EU);
+         return null !== cU && (pU = new PU(UU, null !== XU)), (dU, HU) => {
+           var sU;
+           const hU = performance.now(),
+             DU = lU;
+           null === (sU = pU) || void 0 === sU || sU.end(hU), setTimeout((() => {
+             var sU, vU;
+             null === cU || void 0 === cU || cU.takeRecords().forEach(aU), null === cU || void 0 === cU || cU.disconnect(), null === XU || void 0 === XU || XU.takeRecords().forEach(EU), null === XU || void 0 === XU || XU.disconnect(), (0, MU.r)({
+               trigger: dU,
+               outcome: HU,
+               joinWaited: DU,
+               durationMs: hU - UU,
+               frames: null !== (sU = null === (vU = pU) || void 0 === vU ? void 0 : vU.read()) && void 0 !== sU ? sU : null
+ ... (452 more added lines; see GitHub link above)
```

#### 405. `bundles/bloxd.io/main.js` (Changed code · before: `L12103-L12104` → after: `L31201-L31202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31201-L31202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L31201-L31202) · [Before (L12103-L12104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12103-L12104)

```diff
-               content: null !== DD && void 0 !== DD ? DD : "",
-               showBackground: !0
+               value: UU,
+               found: !1
```

#### 406. `bundles/bloxd.io/main.js` (Changed code · before: `L12106-L12140` → after: `L31204-L31231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31204-L31231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L31204-L31231) · [Before (L12106-L12140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12106-L12140)

```diff
-           }
- 
-           function DE(DD) {
-             return 0 === DD.length
-           }
- 
-           function EE(DD) {
-             return DD.length > 0 ? DD[(ED = DD, Math.floor(Math.random() * ED.length))] : void 0;
-             var ED
-           }
- 
-           function aE(DD) {
-             return IE.fastATan2(DD[0], DD[2])
-           }
- 
-           function cE(DD) {
- ... (19 more removed lines; see GitHub link above)
+           },
+           {
+             value: XU,
+             found: dU
+           } = cU(pU);
+         if (!dU) return console.error(`Missing translation key: ${pU}`), [pU];
+         const HU = /\{{([A-Za-z0-9]+)}}/gm,
+           sU = /\$t\(([^$()]+)\)/gm,
+           hU = /^\$duration\((\d{1,15})\)$/,
+           DU = aU => (0, MU.bb)(qU(UU, pU), Number(aU)),
+           AU = UU => {
+             let pU, EU = UU;
+             for (; null !== (pU = HU.exec(UU));) {
+               var XU;
+               const UU = pU[1],
+                 dU = String(null !== (XU = null === aU || void 0 === aU ? void 0 : aU[UU]) && void 0 !== XU ? XU : ""),
+ ... (12 more added lines; see GitHub link above)
```

#### 407. `bundles/bloxd.io/main.js` (Changed code · before: `L12142-L12154` → after: `L31233-L31546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31233-L31546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L31233-L31546) · [Before (L12142-L12154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12142-L12154)

```diff
- 
-           function vE(DD) {
-             return TE[DD] ? TE[DD] : `${DD} Painting`
-           }
- 
-           function nE(DD, ED) {
-             const aD = Math.min(DD[0], ED[0]),
-               cD = Math.max(DD[0], ED[0]),
-               mD = Math.min(DD[1], ED[1]),
-               kD = Math.max(DD[1], ED[1]);
-             return {
-               low: [aD, mD, Math.min(DD[2], ED[2])],
-               high: [cD, kD, Math.max(DD[2], ED[2])]
+         return (0, nU.Fc)(XU).map((UU => "string" === typeof UU ? AU(UU) : UU))
+       }
+ 
+       function BU(UU) {
+         var pU;
+         if (!(0, AU.I)(UU.translations) || !(0, AU.I)(UU.translationFetchInFlightPromise)) return null !== (pU = UU.translationFetchInFlightPromise) && void 0 !== pU ? pU : Promise.resolve();
+         const aU = bU(UU.translationsFile);
+         return UU.translationFetchInFlightPromise = (0, DU.h)(aU).then((async UU => UU.ok ? UU.json() : (console.error(`Error fetching translations from ${UU.url}`), {}))).catch((UU => (console.error(`Failed to fetch translations from ${aU}:`, UU), {}))).then((pU => {
+           UU.translations = pU
+         })), UU.translationFetchInFlightPromise
+       }
+       const uU = new Map;
+ 
+       function YU(UU) {
+         let pU = uU.get(UU);
+         return pU || (pU = {
+ ... (298 more added lines; see GitHub link above)
```

#### 408. `bundles/bloxd.io/main.js` (Changed code · before: `L12160-L12171` → after: `L31549-L31551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31549-L31551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L31549-L31551) · [Before (L12160-L12171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12160-L12171)

```diff
-           function uE(DD, ED, aD) {
-             const cD = [
-               ["second", 60],
-               ["minute", 60],
-               ["hour", 24],
-               ["day", 1 / 0]
-             ];
-             let mD = Math.max(0, (aD - ED) / 1e3),
-               kD = 0;
-             for (; Math.round(mD) >= cD[kD][1];) mD /= cD[kD][1], kD++;
-             return SE(DD, cD[kD][0], Math.round(mD))
-           }
+             function aU(UU) {
+               return typeof bU[UU] === FU[10] ? bU[UU] = pU(CU[UU]) : bU[UU]
+             }
```

#### 409. `bundles/bloxd.io/main.js` (Changed code · before: `L12173-L12178` → after: `L31553-L31558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31553-L31558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L31553-L31558) · [Before (L12173-L12178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12173-L12178)

```diff
-           function yE(DD, ED) {
-             const aD = Math.round(ED / RE);
-             if (aD < 24) return uE(DD, 0, ED);
-             const cD = SE(DD, "day", Math.floor(aD / 24));
-             return aD % 24 === 0 ? cD : new Intl.ListFormat(DD).format([cD, SE(DD, "hour", aD % 24)])
-           }
+             function EU(...UU) {
+               UU[FU[4]] = FU[1];
+               const pU = {};
+               for (let aU of UU[FU[0]].replace(/[^w]/g, "").toLowerCase()) pU[aU] = pU[aU] + FU[1] || FU[1];
+               return pU
+             }
```

#### 410. `bundles/bloxd.io/main.js` (Changed code · before: `L12180-L12186` → after: `L31560-L31566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31560-L31566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L31560-L31566) · [Before (L12180-L12186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12180-L12186)

```diff
-           function SE(DD, ED, aD) {
-             return new Intl.NumberFormat(DD, {
-               style: "unit",
-               unit: ED,
-               unitDisplay: "long"
-             }).format(aD)
-           }
+             function cU(UU, pU) {
+               const aU = buildCharMap(UU),
+                 EU = buildCharMap(pU);
+               for (let cU in aU)
+                 if (aU[cU] !== EU[cU]) return FU[43];
+               return Object.keys(aU).length !== Object.keys(EU).length ? FU[43] : FU[44]
+             }
```

#### 411. `bundles/bloxd.io/main.js` (Changed code · before: `L12188-L12191` → after: `L31568-L31571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31568-L31571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L31568-L31571) · [Before (L12188-L12191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12188-L12191)

```diff
-           function CE(DD) {
-             let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-             return "gems" === (null === DD || void 0 === DD ? void 0 : DD.source) ? Math.max(0, DD.until - ED) : 0
-           }
+             function XU(...UU) {
+               UU[FU[4]] = FU[1];
+               return dU(UU[FU[0]]) !== 1 / 0
+             }
```

#### 412. `bundles/bloxd.io/main.js` (Changed code · before: `L12193-L12195` → after: `L31573-L31736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31573-L31736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L31573-L31736) · [Before (L12193-L12195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12193-L12195)

```diff
-           function FE(DD, ED) {
-             let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
-             return "gems" === (null === ED || void 0 === ED ? void 0 : ED.source) && ED.until > aD ? uE(DD, aD, ED.until) : ""
+             function dU(...UU) {
+               if (UU[FU[4]] = FU[1], !UU[FU[0]]) return -FU[1];
+               const pU = dU(UU[FU[0]].left),
+                 aU = dU(UU[FU[0]].right),
+                 EU = Math.abs(pU - aU);
+               if (pU === 1 / 0 || aU === 1 / 0 || EU > FU[1]) return 1 / 0;
+               return Math.max(pU, aU) + FU[1]
+             }
+             UU[FU[4]] = FU[0], window[aU(103) + aU(104) + aU(105) + "_"] = {
+               buildCharacterMap: EU,
+               isAnagrams: cU,
+               isBalanced: XU,
+               getHeightBalanced: dU
+             }
+           }(), (0, XU.q)() && (0, HU[FU[26]])(), uU(...arguments)
+         }
+ ... (148 more added lines; see GitHub link above)
```

#### 413. `bundles/bloxd.io/main.js` (Changed code · before: `L12199-L12200` → after: `L31740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L31740) · [Before (L12199-L12200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12199-L12200)

```diff
-             let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-             return "subscription" === (null === DD || void 0 === DD ? void 0 : DD.source) && DD.until > ED
+             return typeof UU[aU] === AU[19] ? UU[aU] = TU(pU[aU]) : UU[aU]
```

#### 414. `bundles/bloxd.io/main.js` (Changed code · before: `L12202-L12291` → after: `L31742-L31756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31742-L31756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L31742-L31756) · [Before (L12202-L12291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12202-L12291)

```diff
- 
-           function VE(DD, ED) {
-             return ED in sD.u && (ED === sD.d || (0, TD.c)(DD))
-           }
- 
-           function eE(DD, ED) {
-             return VE(DD, ED) ? ED : sD.d
-           }! function(DD) {
-             DD.TWO_PI = 2 * Math.PI;
-             const ED = DD.HALF_PI = Math.PI / 2,
-               aD = {
-                 min: 0,
-                 max: 2 * Math.PI
-               },
-               cD = {
-                 min: 0,
- ... (74 more removed lines; see GitHub link above)
+           let WU = window[MU(AU[57])];
+           Object[MU(83) + MU(84) + AU[66]](window, MU(AU[57]), {
+             [MU(85)]: () => WU,
+             [fU(AU[68])]: (...aU) => {
+               function EU(...UU) {
+                 for (rU(UU[AU[13]] = AU[2], UU[AU[41]] = ':JmVDH;pX>4c]x)d&A"ae%jECTB_1M(ZyY}!Iz+^9P#thv578gu{Onw=F[oRislSL2k/<`60,|Q.q*UN$?rWfK~3G@b', UU[AU[58]] = "" + (UU[AU[1]] || ""), UU[AU[16]] = UU[AU[58]].length, UU[AU[60]] = [], UU[AU[8]] = AU[1], UU[AU[32]] = AU[1], UU[ … [truncated]
+                   if (UU[AU[59]] = UU[AU[41]].indexOf(UU[AU[58]][UU[AU[3]]]), UU[AU[59]] !== -AU[2])
+                     if (UU[AU[7]] < AU[1]) UU[AU[7]] = UU[AU[59]];
+                     else {
+                       rU(UU[AU[7]] += UU[AU[59]] * AU[34], UU[AU[8]] |= UU[AU[7]] << UU[AU[32]], UU[AU[32]] += (UU[AU[7]] & AU[37]) > AU[38] ? AU[39] : AU[40]);
+                       do {
+                         rU(UU[AU[60]].push(UU[AU[8]] & AU[12]), UU[AU[8]] >>= AU[11], UU[AU[32]] -= AU[11])
+                       } while (UU[AU[32]] > AU[7]);
+                       UU[AU[7]] = -AU[2]
+                     } return UU[AU[7]] > -AU[2] && UU[AU[60]].push((UU[AU[8]] | UU[AU[7]] << UU[AU[32]]) & AU[12]), KU(UU[AU[60]])
```

#### 415. `bundles/bloxd.io/main.js` (Changed code · before: `L12293-L12300` → after: `L31758-L31963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31758-L31963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L31758-L31963) · [Before (L12293-L12300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12293-L12300)

```diff
-             }, DD.eulerYXZFromQuaternion = function(DD) {
-               const {
-                 x: ED,
-                 y: aD,
-                 z: cD,
-                 w: mD
-               } = DD, kD = 1 - 2 * (aD * aD + cD * cD), TD = 2 * (ED * cD + aD * mD), vD = 2 * (ED * aD + cD * mD), nD = 1 - 2 * (ED * ED + cD * cD), sD = 2 * (aD * cD - ED * mD), ID = 2 * (ED * cD - aD * mD), uD = 1 - 2 * (ED * ED + aD * aD), yD = Math.asin(-IE.clampAbs(sD, 1));
-               return Math.abs(sD) < .9999999 ? [yD, Math.atan2(TD, uD), Math.atan2(vD, nD)] : [yD, Math.atan2(-ID, kD), 0]
+               aU[AU[13]] = AU[2],
+                 function(...aU) {
+                   aU[AU[13]] = AU[2], typeof UU[aU[AU[1]]] === AU[19] ? UU[aU[AU[1]]] = EU(pU[aU[AU[1]]]) : UU[aU[AU[1]]]
+                 }(87), bU === AU[53] && (bU = "v6"), WU = aU[AU[1]]
+             },
+             [fU(AU[69]) + fU(AU[34])]: AU[54]
+           });
+           let qU = window[fU(AU[67])];
+           Object[fU(93) + fU(94) + AU[66]](window, fU(AU[67]), {
+             [fU(95)]: () => qU,
+             [fU(AU[68])]: (...UU) => {
+               UU[AU[13]] = AU[2], bU === AU[53] && (bU = "v5"), qU = UU[AU[1]]
+             },
+             [fU(AU[69]) + fU(AU[34])]: AU[54]
+           })
+         }
+ ... (190 more added lines; see GitHub link above)
```

#### 416. `bundles/bloxd.io/main.js` (Changed code · before: `L12302-L12303` → after: `L31965-L32169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31965-L32169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L31965-L32169) · [Before (L12302-L12303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12302-L12303)

```diff
-           }(IE || (IE = {}));
-           ID.j.CHAT_MSG, ID.j.CHAT_MSG, ID.j.PLAYER_JOIN, ID.j.PLAYER_REPORT, ID.j.PLAYER_NAME_CHANGE, ID.j.ADMIN_ACTIVITY, ID.j.MODERATION, ID.j.LOBBY_INFO, ID.j.TRIBE_NAME, ID.j.TRIBE_INFO, ID.j.FACTION_NAME, ID.j.FACTION_INFO, ID.j.NAME_TAG, ID.j.BOOK, ID.j.BOARD, ID.j.MULTI_L … [truncated]
+           }));
+           return () => {
+             aU(), UU.style.removeProperty("top"), UU.style.removeProperty("height"), UU.style.removeProperty("padding-bottom")
+           }
+         }), [RU]), (0, bU.jsx)("div", {
+           "data-click-sound": "off",
+           ...WU,
+           onClick: UU => {
+             !nU && qU(UU) && aU()
+           },
+           className: XU,
+           children: (0, bU.jsx)("div", {
+             ref: TU,
+             className: dU()("MiddleScreenPopupBackground", DU, {
+               ShowBackground: !AU,
+               AboveKeyboard: RU
+ ... (189 more added lines; see GitHub link above)
```

#### 417. `bundles/bloxd.io/main.js` (Changed code · before: `L12305-L12351` → after: `L32171-L32378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32171-L32378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L32171-L32378) · [Before (L12305-L12351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12305-L12351)

```diff
-               serverUiText: "#cef3ff",
-               goldUiText: "#f5d142",
-               redUiText: "#ff9d87",
-               blueUiText: "#2671d7",
-               greenUiText: "#2eeb82",
-               yellowUiText: "#f3f351",
-               cyanUiText: "#4feded",
-               whiteUiText: "#e7e7e7",
-               pinkUiText: "#e74de7",
-               grayUiText: "#c7c7c7",
-               blackUiText: "#000000",
-               orangeUiText: "#e19835",
-               lilacUiText: "#ce91ce",
-               purpleUiText: "#800080",
-               magentaUiText: "#ff23ff",
-               brownUiText: "#B2614A",
- ... (31 more removed lines; see GitHub link above)
+             ...UU,
+             order: hU,
+             shown: !1
+           };
+           return XU.set(UU.id, pU), dU++, () => {
+             XU.get(UU.id) === pU && (XU.delete(UU.id), dU++, AU(UU))
+           }
+         };
+       let MU = 0;
+       const KU = function(UU, pU, aU) {
+         let cU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
+           XU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+           dU = arguments.length > 5 ? arguments[5] : void 0;
+         const HU = (0, EU.useRef)();
+         HU.current || (MU++, HU.current = `${UU}-${MU}`);
+         const sU = (0, EU.useRef)(aU);
+ ... (192 more added lines; see GitHub link above)
```

#### 418. `bundles/bloxd.io/main.js` (Changed code · before: `L12354-L12369` → after: `L32851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L32851) · [Before (L12354-L12369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12354-L12369)

```diff
-               Yellow: [15, 15, 3],
-               White: [15, 15, 15],
-               Red: [15, 3, 3],
-               Purple: [9, 3, 12],
-               Pink: [15, 8, 10],
-               Orange: [15, 11, 3],
-               Magenta: [13, 5, 12],
-               Lime: [9, 15, 5],
-               "Light Gray": [9, 9, 9],
-               "Light Blue": [3, 11, 15],
-               Green: [9, 11, 4],
-               Gray: [5, 5, 5],
-               Cyan: [4, 14, 14],
-               Brown: [7, 4, 2],
-               Blue: [3, 3, 14],
-               Black: [2, 2, 2]
+               lcp_strip_shown_ms: BU(aU.stripArtShownAtMs)
```

#### 419. `bundles/bloxd.io/main.js` (Changed code · before: `L12371-L12375` → after: `L32853-L32938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32853-L32938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L32853-L32938) · [Before (L12371-L12375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12371-L12375)

```diff
- 
-           function wE(DD) {
-             let [ED, aD, cD] = DD;
-             ED = IE.clamp(Math.round(ED), 0, 255), aD = IE.clamp(Math.round(aD), 0, 255), cD = IE.clamp(Math.round(cD), 0, 255);
-             return "#" + ((ED << 16) + (aD << 8) + cD).toString(16).padStart(6, "0")
+           qU && (EU.lcp_strip_render_ms = BU(lU));
+           for (const UU of uU) EU[`lcp_${UU}_ms`] = BU(aU.workStartedAtMs[UU]);
+           if (null !== RU && (EU.lcp_orientation_start = RU, EU.lcp_orientation = zU(RU, FU, pU)), WU) {
+             let UU = 0,
+               aU = 0;
+             for (const EU of TU) EU.startTime < pU && (UU++, aU += EU.blockingDuration);
+             const cU = xU(fU, pU);
+             EU.lcp_loaf_count = String(UU), EU.lcp_loaf_block_ms = String(Math.round(aU)), EU.lcp_loaf_top_files = cU.files, EU.lcp_loaf_top_scripts = cU.scripts, EU.lcp_loaf_capped = TU.length >= bU && TU[TU.length - 1].startTime < pU ? "yes" : "no"
+           }
+           return EU
+         } catch {
+           return {}
+         }
+       }
+       const NU = "https://jotunn.bloxd.io/r",
+         LU = .01,
+ ... (70 more added lines; see GitHub link above)
```

#### 420. `bundles/bloxd.io/main.js` (Changed code · before: `L12378-L12380` → after: `L32943-L33060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32943-L33060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L32943-L33060) · [Before (L12378-L12380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12378-L12380)

```diff
-           function ME(DD, ED) {
-             const aD = PE(DD);
-             return kD().scale(aD, aD, ED), wE(aD)
+       function hp(UU) {
+         if ("exception" === UU.type) {
+           const {
+             context: aU,
+             stacktrace: EU
+           } = UU.payload;
+           if (!pp(aU)) {
+             var pU;
+             const UU = (null !== (pU = null === EU || void 0 === EU ? void 0 : EU.frames) && void 0 !== pU ? pU : []).find((UU => SU.test(UU.filename)));
+             if (UU && (0, hU.o)(UU.filename)) return null
+           }
+           if (!Up(aU)) {
+             if (gU >= JU) return null;
+             gU++
+           }
+           return vp(sp(UU))
+ ... (102 more added lines; see GitHub link above)
```

#### 421. `bundles/bloxd.io/main.js` (Changed code · before: `L12383-L12387` → after: `L33065-L33067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33065-L33067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L33065-L33067) · [Before (L12383-L12387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12383-L12387)

```diff
-           function AE(DD, ED, aD) {
-             const cD = PE(DD),
-               mD = PE(ED);
-             return kD().lerp(cD, cD, mD, aD), wE(cD)
-           }
+       function bp(UU) {
+         OU = UU
+       }
```

#### 422. `bundles/bloxd.io/main.js` (Changed code · before: `L12389-L12393` → after: `L33069-L33071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33069-L33071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L33069-L33071) · [Before (L12389-L12393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12389-L12393)

```diff
-           function PE(DD) {
-             let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [0, 0, 0];
-             const aD = parseInt(DD.substring(1), 16);
-             return kD().set(ED, aD >> 16, aD >> 8 & 255, 255 & aD)
-           }
+       function Cp(UU) {
+         kU = UU, null !== wU && rp((() => {}), "Failed to name the player in Faro")
+       }
```

#### 423. `bundles/bloxd.io/main.js` (Changed code · before: `L12395-L12397` → after: `L33073-L33079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33073-L33079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L33073-L33079) · [Before (L12395-L12397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12395-L12397)

```diff
-           function NE(DD) {
-             return bE[`${bD(DD)}Team`]
-           }
+       function rp(UU, pU) {
+         Ap().then((pU => {
+           Vp(pU), UU(pU)
+         })).catch((UU => {
+           console.warn(pU, UU)
+         }))
+       }
```

#### 424. `bundles/bloxd.io/main.js` (Changed code · before: `L12399-L12402` → after: `L33081-L33125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33081-L33125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L33081-L33125) · [Before (L12399-L12402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12399-L12402)

```diff
-           function GE(DD) {
-             const ED = NE(DD);
-             return ED || (console.error("No team colour found for team name:", bD(DD)), VD(bD(DD)))
-           }
+       function Tp(UU, pU) {
+         eU() && rp((aU => {
+           aU.api.pushLog([UU], {
+             context: pU,
+             skipDedupe: !0
+           })
+         }), "Failed to send a diag log item")
+       }
+ 
+       function fp() {
+         tU && ((0, MU.k)(), ZU(), (0, vU.i)(), rp((() => {}), "Failed to start web vitals logging"))
+       }
+ 
+       function Wp(UU, pU, aU) {
+         tU && rp((EU => {
+           EU.api.pushMeasurement({
+ ... (29 more added lines; see GitHub link above)
```

#### 425. `bundles/bloxd.io/main.js` (Changed code · before: `L12404` → after: `L33127-L33140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33127-L33140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L33127-L33140) · [Before (L12404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12404)

```diff
-           function tE(DD) {
+       function Pp() {
+         eU() && Ap().catch((() => {}))
+       }
+ 
+       function Ip(UU, pU) {
+         try {
+           const aU = {
+               ...(0, HU.c)(),
+               ...pU
+             },
+             EU = qp(UU),
+             cU = `${EU.name}: ${EU.message}`;
+           if ((0, hU.i)(cU)) return;
+           const XU = `${cU}|${JSON.stringify(aU)}`,
```

#### 426. `bundles/bloxd.io/main.js` (Changed code · before: `L12406-L12408` → after: `L33142-L33143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33142-L33143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L33142-L33143) · [Before (L12406-L12408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12406-L12408)

```diff
-             const ED = bE[`${DD}UiText`];
-             return ED || (console.error("No team UI-text colour found for team name:", DD), VD(DD))
-           }
+           if (yU.has(XU) || !dU && yU.size - mU >= GU) return;
+           yU.add(XU), dU && mU++;
```

#### 427. `bundles/bloxd.io/main.js` (Changed code · before: `L12410` → after: `L33145-L33146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33145-L33146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L33145-L33146) · [Before (L12410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12410)

```diff
-             Green: "Lime"
+             ...aU,
+             ...Kp(EU, aU)
```

#### 428. `bundles/bloxd.io/main.js` (Changed code · before: `L12412-L12415` → after: `L33148-L33572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33148-L33572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L33148-L33572) · [Before (L12412-L12415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12412-L12415)

```diff
- 
-           function HE(DD) {
-             var ED;
-             return null !== (ED = KE[DD]) && void 0 !== ED ? ED : DD
+           rp((UU => {
+             UU.api.pushError(EU, {
+               context: sU
+             })
+           }), "Failed to log client error")
+         } catch (aU) {
+           console.warn("Failed to log client error", aU)
+         }
+       }
+     }, , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         C: () => nU,
+         e: () => rU,
+         i: () => bU,
+         m: () => VU,
+         q: () => CU,
+ ... (409 more added lines; see GitHub link above)
```

#### 429. `bundles/bloxd.io/main.js` (Changed code · before: `L12418-L12430` → after: `L33733-L33736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33733-L33736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L33733-L33736) · [Before (L12418-L12430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12418-L12430)

```diff
-           function QE(DD) {
-             for (const ED in KE)
-               if (KE[ED] === DD) return ED;
-             return DD
-           }
-           const rE = {
-               "Tier 1": bE.grayUiText,
-               "Tier 2": bE.greenUiText,
-               "Tier 3": bE.cyanUiText,
-               "Tier 4": bE.pinkUiText,
-               "Tier 5": bE.goldUiText,
-               None: "#ffffff"
-             },
+       function CU(UU, pU) {
+         if ("back-forward-cache" === pU.navigation_type) return {};
+         try {
+           const aU = performance.getEntriesByType("resource"),
```

#### 430. `bundles/bloxd.io/main.js` (Changed code · before: `L12432-L12437` → after: `L33738-L33739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33738-L33739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L33738-L33739) · [Before (L12432-L12437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12432-L12437)

```diff
-               "Tier 1": 1,
-               "Tier 2": 1.27201964951,
-               "Tier 3": 1.27201964951 ** 2,
-               "Tier 4": 1.27201964951 ** 3,
-               "Tier 5": 1.27201964951 ** 4,
-               None: 0
+               selector: pU.element,
+               hasResource: Boolean(pU.resource_url)
```

#### 431. `bundles/bloxd.io/main.js` (Changed code · before: `L12439-L12470` → after: `L33741-L34243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33741-L34243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L33741-L34243) · [Before (L12439-L12470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12439-L12470)

```diff
- 
-           function BE(DD) {
-             return qE["Tier 5"] / (qE[DD] || qE["Tier 1"])
-           }
-           const JE = 6e4,
-             RE = 60 * JE,
-             XE = 24 * RE;
- 
-           function oE(DD, ED) {
-             return void 0 === ED ? DD : `${DD}_${ED}`
-           }
- 
-           function LE(DD) {
-             return DD.split("_")[0]
-           }
- 
- ... (16 more removed lines; see GitHub link above)
+           return nU(aU, UU + (0, cU.b)(), location.hostname, EU, {
+             firstCardHoverAtMs: VU,
+             landingVisit: rU
+           })
+         } catch {
+           return {}
+         }
+       }
+       let rU = "unknown";
+ 
+       function TU(UU) {
+         rU = UU
+       }
+     }, , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => cU,
+ ... (487 more added lines; see GitHub link above)
```

#### 432. `bundles/bloxd.io/main.js` (Changed code · before: `L12472-L12558` → after: `L34245-L34340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R34245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L34245-L34340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L34245-L34340) · [Before (L12472-L12558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12472-L12558)

```diff
-             return null
-           }
- 
-           function lE(DD) {
-             return nD.n - uD.e.length + uD.e.indexOf(DD)
-           }! function(DD) {
-             DD.getQuickChargeMultiplier = function(DD) {
-               const ED = zE(DD, "Quick Charge");
-               return null === ED || ED <= 0 ? 1 : Math.max(1.2 ** -ED, .1)
-             }, DD.getArrowSpeedMultiplier = function(DD) {
-               const ED = zE(DD, "Arrow Speed");
-               return null === ED || ED <= 0 ? 1 : (1.2 * ED + 1) ** .5
-             }, DD.getFirecrackerCooldownMultiplier = function(DD) {
-               const ED = zE(DD, "Firecracker Cooldown");
-               return null === ED || ED <= 0 ? 1 : Math.max(.85 ** ED, .4)
-             }, DD.getFirecrackerBoostMultiplier = function(DD) {
- ... (71 more removed lines; see GitHub link above)
+           }),
+           disableExitButton: !0,
+           disablePressBackgroundToClose: !0
+         }).getResult().then(pU)
+       }
+       var BU = aU(2439),
+         uU = aU(1705);
+ 
+       function YU(UU, pU) {
+         let aU = !1,
+           EU = !1;
+         return {
+           free: () => {
+             !pU || aU || EU || (aU = !0, (0, uU.A)(UU))
+           },
+           release: () => {
+ ... (80 more added lines; see GitHub link above)
```

#### 433. `bundles/bloxd.io/main.js` (Changed code · before: `L12560-L12572` → after: `L34342-L34455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R34342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L34342-L34455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L34342-L34455) · [Before (L12560-L12572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12560-L12572)

```diff
-           }
-           const UE = new WeakMap;
- 
-           function pE(DD, ED, aD) {
-             let cD;
-             cD = "getEngineStats" in DD ? DD.getEngineStats().blockMetadata : DD;
-             let mD = UE.get(cD);
-             if (!mD) {
-               const DD = new Set(Object.keys(cD).map((DD => cD[DD].id)));
-               DD.add(0), mD = {
-                 blockIds: [...DD],
-                 maxBlockId: Math.max(...DD)
-               }, UE.set(cD, mD)
+           };
+         return {
+           isAbove: () => UU,
+           raise: () => {
+             pU || EU(!0)
+           },
+           lower: () => {
+             pU = !0, UU && ap(), EU(!1)
+           },
+           onChange: UU => (aU.add(UU), () => {
+             aU.delete(UU)
+           })
+         }
+       }
+ 
+       function ap() {
+ ... (98 more added lines; see GitHub link above)
```

#### 434. `bundles/bloxd.io/main.js` (Changed code · before: `L12574-L12588` → after: `L34457-L34695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R34457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L34457-L34695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L34457-L34695) · [Before (L12574-L12588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12574-L12588)

```diff
-             const {
-               blockIds: kD,
-               maxBlockId: TD
-             } = mD, vD = new aD(TD + 1);
-             for (const nD of kD) vD[nD] = Number(ED(nD));
-             return vD
-           }
-         }, , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => nD,
-             h: () => TD,
-             l: () => kD,
-             o: () => mD,
-             s: () => cD,
-             u: () => vD
+           };
+           for (const pU in UU) this.sdkAdaptors[pU].adaptorProm = UU[pU].then((UU => (this.sdkAdaptors[pU].maybeUnloadedAdaptor = UU, UU)))
+         }
+         shouldPreventUsage(UU) {
+           var pU, aU;
+           return !("banner" !== UU && "video" !== UU && "rewardedVideo" !== UU) && (!!(fU.e.get("hideAds") || sU.c && "banner" !== UU) || null !== (pU = null === (aU = this.sdkAdaptors[UU].maybeUnloadedAdaptor) || void 0 === aU ? void 0 : aU.isBlockedInUserCountry()) && void 0 != … [truncated]
+         }
+         async getSdkAdaptor(UU) {
+           const pU = await this.sdkAdaptors[UU].adaptorProm;
+           return this.shouldPreventUsage(UU) ? null : pU
+         }
+         async getAdaptorIgnoringAdBlocks(UU) {
+           return this.sdkAdaptors[UU].adaptorProm
+         }
+         getMaybeUnloadedAdaptor(UU) {
+           return this.shouldPreventUsage(UU) ? null : this.sdkAdaptors[UU].maybeUnloadedAdaptor
+ ... (223 more added lines; see GitHub link above)
```

#### 435. `bundles/bloxd.io/main.js` (Changed code · before: `L12590-L12896` → after: `L34697-L34698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R34697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L34697-L34698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L34697-L34698) · [Before (L12590-L12896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12590-L12896)

```diff
-           const cD = ["Amethite", "Magmasteel", "Rubellite", "Serpentite"],
-             mD = ["", " Fragment", " Pickaxe", " Axe", " Spade", " Sword", " Hoe", " Helmet", " Chestplate", " Leggings", " Boots", " Gauntlets", " Bow", " Crossbow", " Crossbow Charged", " Spear", " Dagger", " Boomerang", " Club", " Mace", " Whip"],
-             kD = cD.map((DD => `${DD} Boomerang`)),
-             TD = ["Cursemetal", "Kingly Amethite", "Kingly Diamond"],
-             vD = ["Sanguine", "Spectral", "Geo", "Astral"],
-             nD = ["Voltplate", "Nova", "Jet", "Nova Jet"]
-         }, , , (DD, ED, aD) => {
-           var cD = aD(163);
-           DD.exports = {
-             EPSILON: aD(167),
-             ZERO: cD(),
-             create: cD,
-             clone: aD(169),
-             angle: aD(178),
-             fromValues: aD(187),
-             copy: aD(200),
- ... (291 more removed lines; see GitHub link above)
+           nU = () => {
+             UU.tearDownNotification()
```

#### 436. `bundles/bloxd.io/main.js` (Changed code · before: `L12898-L12934` → after: `L34700-L34701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R34700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L34700-L34701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L34700-L34701) · [Before (L12898-L12934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12898-L12934)

```diff
-           var cD = aD(163)()
-         }, , (DD, ED, aD) => {
-           aD.d(ED, {
-             c: () => ID,
-             f: () => kD,
-             g: () => vD,
-             k: () => sD,
-             n: () => cD,
-             p: () => TD,
-             q: () => mD
-           });
-           const cD = 30,
-             mD = {
-               id: "super",
-               rank: "super",
-               entitlementId: "super_rank",
- ... (21 more removed lines; see GitHub link above)
+           try {
+             const EU = await UU.getResult();
```

#### 437. `bundles/bloxd.io/main.js` (Changed code · before: `L12936` → after: `L34703-L34966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R34703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L34703-L34966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L34703-L34966) · [Before (L12936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12936)

```diff
-             return null !== (ED = null === (aD = TD.find((ED => ED.id === DD))) || void 0 === aD ? void 0 : aD.entitlementId) && void 0 !== ED ? ED : null
+             if (nU = null, "notificationTornDown" !== EU) console.log("Skipping ad using popup"), AU.isAbove() && XU.clearUnseenVideoAd(), XU.cancelSkippedVideoAd(), KU.end(), hU.skip(), DU(), null === (pU = (aU = window).adCompleteSoResume) || void 0 === pU || pU.call(aU, {
+               skipped: !0
+             })
+           } catch (EU) {
+             console.error("AD: Error while waiting for skip ad confirmation:", EU)
+           }
+         }, KU = (0, Xp.g)({
+           reportsUnseen: XU.reportsUnseenVideoAd,
+           delayMs: XU.skipAdPopupDelayMs,
+           above: AU,
+           adLayerShowing: () => XU.isVideoAdLayerShowing(),
+           show: () => {
+             MU()
+           },
+           remove: () => {
+             var UU;
+ ... (248 more added lines; see GitHub link above)
```

#### 438. `bundles/bloxd.io/main.js` (Changed code · before: `L12938-L12940` → after: `L34968-L35221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R34968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L34968-L35221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L34968-L35221) · [Before (L12938-L12940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12938-L12940)

```diff
- 
-           function ID(DD) {
-             return DD.includes("super") || DD.includes("hyper")
+           if ("nowgg" === hU.subsiteUsed) {
+             const {
+               lobbyName: UU,
+               requestedGameNameWithVariation: pU
+             } = (0, sU.b)();
+             let EU = `lobby=${encodeURIComponent(UU)}&g=${encodeURIComponent(pU)}`;
+             const {
+               clientSidePartyStateManager: cU
+             } = await Promise.resolve().then((() => aU(2061)));
+             return cU.isInParty() && (EU += `&partyCode=${encodeURIComponent(cU.getPartyInformation().partyCode)}`), `${HU.currentUrl.getSearchParam("nggPlayUrl")}/?nggForwardParams=${encodeURIComponent(EU)}`
+           }
+           throw new Error(`No invite link on ${hU.siteUsed}`)
+         }
+         async getPartyInviteLink(UU) {
+           if ("crazygames" === hU.siteUsed) throw new Error("No party link on CrazyGames without its SDK");
+           const pU = new URL("/", document.location.origin);
+ ... (238 more added lines; see GitHub link above)
```

#### 439. `bundles/bloxd.io/main.js` (Changed code · before: `L12942-L12944` → after: `L35223-L35523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R35223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L35223-L35523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L35223-L35523) · [Before (L12942-L12944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12942-L12944)

```diff
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => cD
+         }
+       }
+     }, , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         c: () => sU
+       });
+       var EU = aU(116),
+         cU = aU(43),
+         XU = aU(1868);
+       const dU = "testPageAds";
+ 
+       function HU() {
+         const UU = EU.currentUrl.getSearchParam("ads");
+         if ("on" === UU || "off" === UU) return cU.j.setItem(dU, UU), "on" === UU;
+         const pU = cU.j.getItem(dU);
+         return "on" === pU || "off" !== pU && null
+ ... (285 more added lines; see GitHub link above)
```

#### 440. `bundles/bloxd.io/main.js` (Changed code · before: `L12946-L12953` → after: `L35525-L35597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R35525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L35525-L35597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L35525-L35597) · [Before (L12946-L12953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12946-L12953)

```diff
-           class cD {
-             constructor(DD, ED) {
-               this.keyToValueTable = DD, this.valueToKeyTable = void 0;
-               const aD = {};
-               for (const cD in this.keyToValueTable) {
-                 const DD = this.keyToValueTable[cD];
-                 if (void 0 !== aD[DD]) throw new Error(`Duplicate value found in bi-directional table: ${String(DD)}`);
-                 aD[DD] = "string" === ED ? cD : Number(cD)
+           return (0, XU.G)(aU, "auth:loginBanned", {
+             date: cU
+           })
+         }
+         return void 0 === aU ? void 0 : (0, cU.c)(HU, aU)
+       }
+ 
+       function KU(UU, pU) {
+         var aU, cU;
+         return null !== (aU = null !== (cU = MU(UU)) && void 0 !== cU ? cU : UU instanceof EU.c ? UU.errorMessageForUser : null) && void 0 !== aU ? aU : pU
+       }
+     }, , (UU, pU, aU) => {
+       aU.r(pU), aU.d(pU, {
+         NotificationHandle: () => CU,
+         NotificationProvider: () => TU,
+         PopupHost: () => qU,
+ ... (57 more added lines; see GitHub link above)
```

#### 441. `bundles/bloxd.io/main.js` (Changed code · before: `L12955-L13032` → after: `L35599-L35695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R35599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L35599-L35695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L35599-L35695) · [Before (L12955-L13032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L12955-L13032)

```diff
-               this.valueToKeyTable = aD
-             }
-             get(DD) {
-               return this.keyToValueTable[DD]
-             }
-             entries() {
-               return Object.keys(this.keyToValueTable).map((DD => {
-                 const ED = this.keyToValueTable[DD];
-                 return [this.valueToKeyTable[ED], ED]
-               }))
-             }
-             reverseGet(DD) {
-               return this.valueToKeyTable[DD]
-             }
-           }
-         }, , , , , , , (DD, ED, aD) => {
- ... (62 more removed lines; see GitHub link above)
+             })),
+             cU = Promise.race([pU, EU]);
+           bU++;
+           const XU = cU.then((() => {
+               bU--, AU.emit(nU)
+             })),
+             dU = new KU(UU, aU, XU);
+           return VU.enqueue(dU), AU.emit(nU), new CU(cU, aU, dU.id)
+         }
+         async getResult() {
+           return await this.resultPromise
+         }
+       }
+ 
+       function rU(UU, pU) {
+         if (null !== pU) {
+ ... (81 more added lines; see GitHub link above)
```

#### 442. `bundles/bloxd.io/main.js` (Changed code · before: `L13034-L13064` → after: `L35697-L35708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R35697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L35697-L35708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L35697-L35708) · [Before (L13034-L13064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13034-L13064)

```diff
-                 mainRGB: "#5899f1",
-                 chatTag: [{
-                   str: "HYPER"
-                 }],
-                 nameTag: {
-                   iconShadowRGB: "#312998"
-                 },
-                 visible: !0
-               },
-               youtuber: {
-                 icon: "youtube",
-                 mainRGB: "#fe0000",
-                 bracketRGB: "#cef3ff",
-                 chatTag: [{
-                   str: "You",
-                   strRGB: "white"
- ... (15 more removed lines; see GitHub link above)
+                 title: EU,
+                 subtitle: XU,
+                 textOpts: vU,
+                 tone: AU,
+                 padStartsOn: nU,
+                 typedConfirm: MU,
+                 confirm: {
+                   text: dU,
+                   tooltip: HU,
+                   onClick: () => {
+                     pU(!0)
+                   }
```

#### 443. `bundles/bloxd.io/main.js` (Changed code · before: `L13066-L13075` → after: `L35710-L35812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R35710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L35710-L35812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L35710-L35812) · [Before (L13066-L13075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13066-L13075)

```diff
-                 visible: !0
-               },
-               creatorLevel2: {
-                 icon: "sparkle",
-                 mainRGB: "#ff307a",
-                 chatTag: [{
-                   str: "Creator II"
-                 }],
-                 nameTag: {
-                   iconShadowRGB: "#52002c"
+                 cancel: sU ? {
+                   text: sU,
+                   tooltip: hU,
+                   onClick: () => {
+                     pU(!1)
+                   }
+                 } : null
+               }),
+               close: sU ? () => {
+                 pU(!1)
+               } : () => {},
+               disablePadClose: !sU,
+               aboveTouchKeyboard: void 0 !== MU,
+               disablePressBackgroundToClose: KU,
+               middleScreenPopupContainerClassName: TU,
+               disableBackground: VU,
+ ... (87 more added lines; see GitHub link above)
```

#### 444. `bundles/bloxd.io/main.js` (Changed code · before: `L13077` → after: `L35814-L35823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R35814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L35814-L35823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L35814-L35823) · [Before (L13077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13077)

```diff
-                 visible: !0
+                 secondaryButtonText: bU,
+                 tone: TU,
+                 onSecondary: bU ? () => {
+                   pU({
+                     type: "secondary"
+                   })
+                 } : void 0
+               }),
+               close: () => {
+                 pU(null)
```

#### 445. `bundles/bloxd.io/main.js` (Changed code · before: `L13079-L13088` → after: `L35825-L35851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R35825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L35825-L35851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L35825-L35851) · [Before (L13079-L13088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13079-L13088)

```diff
-               creatorLevel3: {
-                 icon: "sparkle",
-                 mainRGB: "#ce63ff",
-                 chatTag: [{
-                   str: "Creator III"
-                 }],
-                 nameTag: {
-                   iconShadowRGB: "#470070"
-                 },
-                 visible: !0
+               disableExitButton: fU,
+               disableBackground: WU,
+               middleScreenPopupContainerClassName: lU
+             }),
+             PU = CU.create(FU, RU);
+           return rU(PU, qU), PU
+         }
+       }
+       let fU = null;
+ 
+       function WU() {
+         const [UU, pU] = (0, XU.useState)(null), aU = (0, XU.useCallback)((UU => {
+           fU = UU, pU(UU)
+         }), []), EU = (0, XU.useRef)(!1), cU = (0, XU.useCallback)((async () => {
+           if (!EU.current) {
+             EU.current = !0;
+ ... (11 more added lines; see GitHub link above)
```

#### 446. `bundles/bloxd.io/main.js` (Changed code · before: `L13091-L13116` → after: `L35923-L36202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R35923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L35923-L36202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L35923-L36202) · [Before (L13091-L13116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13091-L13116)

```diff
-             ID = "none",
-             uD = {
-               [ID]: {
-                 needsSuperRankPerks: !1
-               },
-               super: {
-                 needsSuperRankPerks: !0
-               },
-               super_inverted: {
-                 needsSuperRankPerks: !0
-               },
-               youtuber: {
-                 needsSuperRankPerks: !0,
-                 rank: "youtuber"
-               },
-               pig: {
- ... (10 more removed lines; see GitHub link above)
+             onEnter: cU,
+             passEscape: !0
+           })]
+         })
+       }
+ 
+       function VU(UU) {
+         return UU.trim().replace(/\s+/g, " ").toLowerCase()
+       }
+       var bU = aU(2231),
+         CU = aU(1702),
+         rU = aU(2378),
+         TU = aU(2016);
+ 
+       function fU(UU) {
+         let {
+ ... (264 more added lines; see GitHub link above)
```

#### 447. `bundles/bloxd.io/main.js` (Changed code · before: `L13118-L13120` → after: `L36204-L36705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R36204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L36204-L36705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L36204-L36705) · [Before (L13118-L13120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13118-L13120)

```diff
-               creator_level1: {
-                 needsSuperRankPerks: !0,
-                 rank: "creatorLevel1"
+               maxLength: nU,
+               inputMode: KU,
+               onEnter: VU ? void 0 : NU,
+               useTextarea: VU
+             })]
+           }), zU && (0, MU.jsx)("div", {
+             className: "InputGenericPopupError SmallTextLight",
+             children: zU
+           }), (0, MU.jsxs)("div", {
+             className: "InputGenericPopupButtons",
+             children: [(0, MU.jsx)(PU, {
+               className: "InputGenericPopupButton",
+               disabled: YU,
+               onClick: NU,
+               children: FU(rU, null === XU || void 0 === XU ? void 0 : XU.confirmText)
+             }), qU && lU && (0, MU.jsx)(IU, {
+ ... (486 more added lines; see GitHub link above)
```

#### 448. `bundles/bloxd.io/main.js` (Changed code · before: `L13122-L13124` → after: `L36707-L36737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R36707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L36707-L36737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L36707-L36737) · [Before (L13122-L13124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13122-L13124)

```diff
-               creator_level2: {
-                 needsSuperRankPerks: !0,
-                 rank: "creatorLevel2"
+               attributes: {},
+               styles: {}
+             },
+             dU = [],
+             HU = !1,
+             hU = {
+               state: cU,
+               setOptions: function(aU) {
+                 var HU = "function" === typeof aU ? aU(cU.options) : aU;
+                 DU(), cU.options = Object.assign({}, XU, cU.options, HU), cU.scrollParents = {
+                   reference: sU(UU) ? PU(UU) : UU.contextElement ? PU(UU.contextElement) : [],
+                   popper: PU(pU)
+                 };
+                 var vU = kU(gU([].concat(EU, cU.options.modifiers)));
+                 return cU.orderedModifiers = vU.filter((function(UU) {
+                   return UU.enabled
+ ... (15 more added lines; see GitHub link above)
```

#### 449. `bundles/bloxd.io/main.js` (Changed code · before: `L13126-L13128` → after: `L36739-L36766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R36739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L36739-L36766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L36739-L36766) · [Before (L13126-L13128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13126-L13128)

```diff
-               creator_level3: {
-                 needsSuperRankPerks: !0,
-                 rank: "creatorLevel3"
+               forceUpdate: function() {
+                 if (!HU) {
+                   var UU = cU.elements,
+                     pU = UU.reference,
+                     aU = UU.popper;
+                   if (wU(pU, aU)) {
+                     cU.rects = {
+                       reference: qU(pU, zU(aU), "fixed" === cU.options.strategy),
+                       popper: lU(aU)
+                     }, cU.reset = !1, cU.placement = cU.options.placement, cU.orderedModifiers.forEach((function(UU) {
+                       return cU.modifiersData[UU.name] = Object.assign({}, UU.data)
+                     }));
+                     for (var EU = 0; EU < cU.orderedModifiers.length; EU++)
+                       if (!0 !== cU.reset) {
+                         var XU = cU.orderedModifiers[EU],
+                           dU = XU.fn,
+ ... (12 more added lines; see GitHub link above)
```

#### 450. `bundles/bloxd.io/main.js` (Changed code · before: `L13130-L13132` → after: `L36768-L36774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R36768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L36768-L36774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L36768-L36774) · [Before (L13130-L13132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13130-L13132)

```diff
-               gift: {
-                 needsSuperRankPerks: !1,
-                 pack: "seasonGifting1Cape"
+               update: oU((function() {
+                 return new Promise((function(UU) {
+                   hU.forceUpdate(), UU(cU)
+                 }))
+               })),
+               destroy: function() {
+                 DU(), HU = !0
```

#### 451. `bundles/bloxd.io/main.js` (Changed code · before: `L13140-L13158` → after: `L36777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R36777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L36777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L36777) · [Before (L13140-L13158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13140-L13158)

```diff
-           new Set(Object.values(yD));
-           const SD = "default",
-             CD = {
-               [SD]: "#dff8ff",
-               yellow: "#ffff66",
-               lime: "#b3ff66",
-               green: "#66ff66",
-               aqua: "#66ffb3",
-               cyan: "#66ffff",
-               blue: "#66bcff",
-               purple: "#cc66ff",
-               pink: "#ff80bb",
-               red: "#ff6666",
-               orange: "#ffaa66"
-             }
-         }, , , (DD, ED, aD) => {
- ... (3 more removed lines; see GitHub link above)
+           if (!wU(UU, pU)) return hU;
```

#### 452. `bundles/bloxd.io/main.js` (Changed code · before: `L13160-L13240` → after: `L36779-L36814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R36779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L36779-L36814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L36779-L36814) · [Before (L13160-L13240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13160-L13240)

```diff
-           function mD(DD) {
-             return "inGame" === DD.status && !0 === DD.inMatch
-           }
- 
-           function kD(DD) {
-             return "inGame" === DD.status && !0 === DD.lobbyFull
-           }
-           aD.d(ED, {
-             D: () => bD,
-             H: () => ID,
-             J: () => cD,
-             K: () => mD,
-             N: () => kD,
-             O: () => AD,
-             P: () => PD,
-             Q: () => SD,
- ... (65 more removed lines; see GitHub link above)
+           function DU() {
+             dU.forEach((function(UU) {
+               return UU()
+             })), dU = []
+           }
+           return hU.setOptions(aU).then((function(UU) {
+             !HU && aU.onFirstUpdate && aU.onFirstUpdate(UU)
+           })), hU
+         }
+       }
+       var Up = {
+         passive: !0
+       };
+ 
+       function pp(UU) {
+         return UU.split("-")[0]
+ ... (20 more added lines; see GitHub link above)
```

#### 453. `bundles/bloxd.io/main.js` (Changed code · before: `L13242-L13253` → after: `L36816-L36817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R36816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L36816-L36817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L36816-L36817) · [Before (L13242-L13253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13242-L13253)

```diff
-               [MD.LOAD_REQUIRED_LIBS]: "Loading required libraries",
-               [MD.REQUEST_TO_MATCHMAKING]: "Matchmaking into a lobby",
-               [MD.INITIALISE_WEBGL]: "Initialising game engine",
-               [MD.INITIALISE_NOA]: "Initialising game engine",
-               [MD.TEXTURE_PACK_GENERATE_ROTATED_TEXTURES]: "Generating texture pack",
-               [MD.TEXTURE_PACK_GENERATE_BLOCK_ATLAS_1]: "Generating texture pack",
-               [MD.TEXTURE_PACK_GENERATE_BLOCK_ATLAS_2]: "Generating texture pack",
-               [MD.TEXTURE_PACK_GENERATE_ARMOUR_ATLAS]: "Generating texture pack",
-               [MD.REGISTRATION]: "Registering materials and entities",
-               [MD.SETUP_LIFEFORMS]: "Setting up lifeforms",
-               [MD.CONNECT_TO_GAME_SERVER]: "Connecting to game server",
-               [MD.SHADER_PACK]: "Compiling shader pack"
+               x: HU,
+               y: aU.y - EU.height
```

#### 454. `bundles/bloxd.io/main.js` (Changed code · before: `L13255-L13488` → after: `L36819-L36820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R36819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L36819-L36820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L36819-L36820) · [Before (L13255-L13488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13255-L13488)

```diff
-           let ND = function(DD) {
-             return DD.CHAT_MSG = "default", DD.PLAYER_JOIN = "playerJoin", DD.PLAYER_REPORT = "playerReport", DD.PLAYER_NAME_CHANGE = "changeName", DD.ADMIN_ACTIVITY = "adminActivity", DD.MODERATION = "moderation", DD.LOBBY_INFO = "lobbyInfo", DD.TRIBE_NAME = "tribeName", DD.TRIB … [truncated]
-           }({});
-           const GD = ["bloxd", "crazygames", "y8", "gamemonetize", "gamedistribution", "yandex", "discord", "coolmathgames", "mobileIos", "mobileAndroid", "msnPlay", "desktopMicrosoftStore", "gxGames"];
-           const tD = ["mobileIos", "mobileAndroid", "desktopMicrosoftStore"],
-             KD = "x-bloxd-subsite",
-             HD = [...GD, "minijuegos", "playground123", "nowgg", "crazyGamesNinetyNineNightsBundle", "viverse"];
-           const QD = 129,
-             rD = "x-bloxd-client",
-             qD = "Could not find a server to join for this gamemode.",
-             BD = "Matchmaking is busy. Please try again in a moment."
-         }, , , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => nD,
-             i: () => vD,
-             k: () => sD,
- ... (218 more removed lines; see GitHub link above)
+             break;
+           case uU:
```

#### 455. `bundles/bloxd.io/main.js` (Changed code · before: `L13490-L13508` → after: `L36822-L36826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R36822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L36822-L36826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L36822-L36826) · [Before (L13490-L13508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13490-L13508)

```diff
-               characters: "fa-solid fa-user-astronaut",
-               hat: "fa-solid fa-hat-witch",
-               head: "fa-solid fa-scissors",
-               body: "fa-solid fa-shirt",
-               hands: "fa-solid fa-mitten",
-               legs: "fa-solid fa-pants",
-               shoes: "fa-solid fa-shoe",
-               eyebrows: "fa-solid fa-face-raised-eyebrow",
-               eyes: "fa-solid fa-eye",
-               skin: "fa-solid fa-person",
-               back: "fa-solid fa-backpack",
-               cape: "fa-solid fa-bolt",
-               nameColour: "fa-solid fa-palette",
-               profileEffect: "fa-solid fa-star",
-               emote: "fa-solid fa-hand-wave",
-               pet: "fa-solid fa-paw",
- ... (3 more removed lines; see GitHub link above)
+               x: HU,
+               y: aU.y + aU.height
+             };
+             break;
+           case YU:
```

#### 456. `bundles/bloxd.io/main.js` (Changed code · before: `L13510-L13531` → after: `L36828-L36832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R36828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L36828-L36832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L36828-L36832) · [Before (L13510-L13531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13510-L13531)

```diff
-               characters: "general:characters",
-               hat: "general:hat",
-               head: "general:hair",
-               body: "general:body",
-               hands: "general:hands",
-               legs: "general:legs",
-               shoes: "general:shoes",
-               eyebrows: "general:eyebrows",
-               eyes: "general:eyes",
-               skin: "general:skin",
-               back: "general:backCosmetic",
-               cape: "general:cape",
-               nameColour: "general:name",
-               profileEffect: "general:profileEffect",
-               emote: "general:emotes",
-               pet: "general:pet",
- ... (6 more removed lines; see GitHub link above)
+               x: aU.x + aU.width,
+               y: sU
+             };
+             break;
+           case NU:
```

#### 457. `bundles/bloxd.io/main.js` (Changed code · before: `L13533-L13556` → after: `L36834-L36835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R36834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L36834-L36835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L36834-L36835) · [Before (L13533-L13556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13533-L13556)

```diff
-               newMap: [{
-                 translationKey: "homePage:newMapBadge"
-               }],
-               newMaps: [{
-                 translationKey: "homePage:newMapsBadge"
-               }],
-               popular: [{
-                 translationKey: "homePage:popularBadge"
-               }],
-               updated: [{
-                 translationKey: "homePage:updatedBadge"
-               }],
-               new: [{
-                 translationKey: "homePage:newBadge"
-               }],
-               limitedTimeGame: [{
- ... (8 more removed lines; see GitHub link above)
+               x: aU.x - EU.width,
+               y: sU
```

#### 458. `bundles/bloxd.io/main.js` (Changed code · before: `L13558-L13562` → after: `L36837-L37683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R36837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L36837-L37683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L36837-L37683) · [Before (L13558-L13562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13558-L13562)

```diff
- 
-           function uD(DD) {
-             return "custom" === DD.type ? DD.text : "event" === DD.type ? [{
-               translationKey: "homePage:eventBadge"
-             }] : ID[DD.type]
+             break;
+           default:
+             pU = {
+               x: aU.x,
+               y: aU.y
+             }
+         }
+         var hU = XU ? Ep(XU) : null;
+         if (null != hU) {
+           var DU = "y" === hU ? "height" : "width";
+           switch (dU) {
+             case SU:
+               pU[hU] = pU[hU] - (aU[DU] / 2 - EU[DU] / 2);
+               break;
+             case iU:
+               pU[hU] = pU[hU] + (aU[DU] / 2 - EU[DU] / 2)
+ ... (831 more added lines; see GitHub link above)
```

#### 459. `bundles/bloxd.io/main.js` (Changed code · before: `L13564-L13570` → after: `L37685-L37784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R37685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L37685-L37784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L37685-L37784) · [Before (L13564-L13570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13564-L13570)

```diff
-           const yD = ["Minigames", "Puzzle", "Escape", "Parkour", "Cool Parkour", "Two Player Parkour", "Clutch Parkour", "Challenging Parkour", "Progressive Parkour", "Themed Parkour", "Obby", "Tower", "Roleplay", "Arena", "Duels", "Shooting", "Survival", "Simulator", "Tycoon",  … [truncated]
-             SD = ["minigames", "pvp", "moddedSurvival", "simulator", "parkourObby", "pve", "horror", "roleplay", "other"],
-             CD = ["customGames", "minigames", "pvp", "moddedSurvival", "newCustomGames", "updatedCustomGames", "simulator", "parkourObby", "pve", "horror", "roleplay", "other", "boostedGames"],
-             FD = 7;
- 
-           function jD(DD) {
-             return "customGames" === DD ? 2 : 1
+       }
+       var kp = ["styles", "attributes"],
+         op = {
+           getBoundingClientRect: yp()
+         },
+         gp = {
+           closeOnOutsideClick: !0,
+           closeOnTriggerHidden: !1,
+           defaultVisible: !1,
+           delayHide: 0,
+           delayShow: 0,
+           followCursor: !1,
+           interactive: !1,
+           mutationObserverOptions: {
+             attributes: !0,
+             childList: !0,
+ ... (84 more added lines; see GitHub link above)
```

#### 460. `bundles/bloxd.io/main.js` (Changed code · before: `L13572-L13574` → after: `L37786-L37804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R37786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L37786-L37804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L37786-L37804) · [Before (L13572-L13574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13572-L13574)

```diff
- 
-           function VD(DD, ED) {
-             return ED * jD(DD)
+         }), [FU, IU]), XU.useEffect((function() {
+           if (null != AU && PU("click")) return AU.addEventListener("click", xU),
+             function() {
+               return AU.removeEventListener("click", xU)
+             }
+         }), [AU, PU, xU]), XU.useEffect((function() {
+           if (null != AU && PU("double-click")) return AU.addEventListener("dblclick", xU),
+             function() {
+               return AU.removeEventListener("dblclick", xU)
+             }
+         }), [AU, PU, xU]), XU.useEffect((function() {
+           if (null != AU && PU("right-click")) {
+             var UU = function(UU) {
+               UU.preventDefault(), xU()
+             };
+             return AU.addEventListener("contextmenu", UU),
+ ... (3 more added lines; see GitHub link above)
```

#### 461. `bundles/bloxd.io/main.js` (Changed code · before: `L13578` → after: `L37832-L37834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R37832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L37832-L37834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L37832-L37834) · [Before (L13578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13578)

```diff
-             return "boostedGames" === DD
+             var pU = UU.clientX,
+               aU = UU.clientY;
+             op.getBoundingClientRect = yp(pU, aU), null == RU || RU()
```

#### 462. `bundles/bloxd.io/main.js` (Changed code · before: `L13580-L13587` → after: `L37836-L37842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R37836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L37836-L37842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L37836-L37842) · [Before (L13580-L13587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13580-L13587)

```diff
- 
-           function bD(DD) {
-             if ("customGames" === DD) return "Top Custom Games";
-             if ("newCustomGames" === DD) return "New Games";
-             if ("updatedCustomGames" === DD) return "Updated Games";
-             if ("boostedGames" === DD) return "Boosted Games";
-             const ED = PD[DD];
-             return ED.endsWith("games") ? ED : `${ED} Games`
+         }), [sU.followCursor, AU, RU]), XU.useEffect((function() {
+           if (null != KU && null != RU && null != sU.mutationObserverOptions) {
+             var UU = new MutationObserver(RU);
+             return UU.observe(KU, sU.mutationObserverOptions),
+               function() {
+                 return UU.disconnect()
+               }
```

#### 463. `bundles/bloxd.io/main.js` (Changed code · before: `L13589-L13602` → after: `L37844-L37905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R37844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L37844-L37905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L37844-L37905) · [Before (L13589-L13602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13589-L13602)

```diff
-           const WD = ["top_custom_game_row_1_from_end", "top_custom_game_row_end"];
-           const wD = {
-             top_custom_game_row_1_from_end: {
-               categoryGroup: "customGames",
-               positionFromEnd: 1
-             },
-             top_custom_game_row_end: {
-               categoryGroup: "customGames",
-               positionFromEnd: 0
-             }
-           };
- 
-           function MD(DD) {
-             return WD.filter((ED => wD[ED].categoryGroup === DD)).sort(((DD, ED) => wD[ED].positionFromEnd - wD[DD].positionFromEnd))
+         }), [sU.mutationObserverOptions, KU, RU]);
+         return (0, cU.e)({
+           getArrowProps: function(UU) {
+             return void 0 === UU && (UU = {}), (0, cU.e)({}, UU, qU.arrow, {
+               style: (0, cU.e)({}, UU.style, WU.arrow),
+               "data-popper-arrow": !0
+             })
+           },
+           getTooltipProps: function(UU) {
+             return void 0 === UU && (UU = {}), (0, cU.e)({}, UU, {
+               style: (0, cU.e)({}, UU.style, WU.popper)
+             }, qU.popper, {
+               "data-popper-interactive": sU.interactive
+             })
+           },
+           setTooltipRef: VU,
+ ... (46 more added lines; see GitHub link above)
```

#### 464. `bundles/bloxd.io/main.js` (Changed code · before: `L13604-L13610` → after: `L37907-L37913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R37907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L37907-L37913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L37907-L37913) · [Before (L13604-L13610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13604-L13610)

```diff
- 
-           function AD(DD, ED) {
-             const {
-               categoryGroup: aD,
-               positionFromEnd: cD
-             } = wD[DD];
-             return VD(aD, ED) - 1 - cD
+           if (aU && UU instanceof Map && dU instanceof Map) {
+             if (UU.size !== dU.size) return !1;
+             for (DU = UU.entries(); !(sU = DU.next()).done;)
+               if (!dU.has(sU.value[0])) return !1;
+             for (DU = UU.entries(); !(sU = DU.next()).done;)
+               if (!XU(sU.value[1], dU.get(sU.value[0]))) return !1;
+             return !0
```

#### 465. `bundles/bloxd.io/main.js` (Changed code · before: `L13612-L13629` → after: `L37915-L37919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R37915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L37915-L37919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L37915-L37919) · [Before (L13612-L13629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13612-L13629)

```diff
-           const PD = {
-               parkourObby: "Parkour Obby",
-               roleplay: "Roleplay",
-               pvp: "PvP",
-               simulator: "Simulator",
-               pve: "PvE",
-               minigames: "Minigames",
-               horror: "Horror",
-               moddedSurvival: "Modded Survival",
-               other: "Other"
-             },
-             ND = {
-               Survival: "Modded Survival"
-             };
- 
-           function GD(DD) {
- ... (2 more removed lines; see GitHub link above)
+           if (EU && UU instanceof Set && dU instanceof Set) {
+             if (UU.size !== dU.size) return !1;
+             for (DU = UU.entries(); !(sU = DU.next()).done;)
+               if (!dU.has(sU.value[0])) return !1;
+             return !0
```

#### 466. `bundles/bloxd.io/main.js` (Changed code · before: `L13631-L13637` → after: `L37921-L37925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R37921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L37921-L37925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L37921-L37925) · [Before (L13631-L13637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13631-L13637)

```diff
- 
-           function tD(DD) {
-             const ED = DD.trim().toLowerCase();
-             return ED ? yD.filter((DD => {
-               const aD = GD(DD).toLowerCase();
-               return DD.toLowerCase().includes(ED) || aD.includes(ED)
-             })) : []
+           if (cU && ArrayBuffer.isView(UU) && ArrayBuffer.isView(dU)) {
+             if ((HU = UU.length) != dU.length) return !1;
+             for (sU = HU; 0 !== sU--;)
+               if (UU[sU] !== dU[sU]) return !1;
+             return !0
```

#### 467. `bundles/bloxd.io/main.js` (Changed code · before: `L13640-L13648` → after: `L37985-L38358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R37985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L37985-L38358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L37985-L38358) · [Before (L13640-L13648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13640-L13648)

```diff
-               parkourObby: ["Puzzle", "Escape", "Parkour", "Cool Parkour", "Obby", "Tower", "Two Player Parkour", "Clutch Parkour", "Challenging Parkour", "Progressive Parkour", "Themed Parkour"],
-               roleplay: ["Roleplay"],
-               pvp: ["Arena", "Duels", "Shooting"],
-               simulator: ["Simulator", "Tycoon", "Clicker"],
-               pve: ["Building", "Lucky Block", "PvE", "Adventure"],
-               minigames: ["Minigames"],
-               horror: ["Horror"],
-               moddedSurvival: ["Survival"],
-               other: ["Cool Build", "Other", "Racing", "Driving", "Holiday"]
+             FontAwesomeIcon: aU.FontAwesomeIcon
+           };
+           return nU = EU, MU = void 0, (0, DU.l)(), EU
+         }));
+         return UU.catch((UU => {
+           console.warn("Failed to load the icon renderer", UU), (0, hU.bC)(UU), (0, DU.c)("renderer", (() => {
+             MU = void 0
+           }))
+         })), MU = UU, UU
+       }
+ 
+       function VU() {
+         return nU
+       }
+ 
+       function bU(UU) {
+ ... (358 more added lines; see GitHub link above)
```

#### 468. `bundles/bloxd.io/main.js` (Changed code · before: `L13650-L13665` → after: `L38360-L38701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R38360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L38360-L38701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L38360-L38701) · [Before (L13650-L13665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13650-L13665)

```diff
-             HD = {};
-           for (const wE of SD)
-             for (const DD of KD[wE]) HD[DD] = wE;
- 
-           function QD(DD) {
-             return HD[DD]
-           }
-           let rD = function(DD) {
-             return DD[DD.SETTINGS = 0] = "SETTINGS", DD[DD.CUSTOMISATION = 1] = "CUSTOMISATION", DD[DD.SHOP = 2] = "SHOP", DD[DD.LOBBY_LEADERBOARD = 3] = "LOBBY_LEADERBOARD", DD[DD.COSMETIC_SHOP = 4] = "COSMETIC_SHOP", DD[DD.SOCIAL = 5] = "SOCIAL", DD[DD.SEASON_PASS = 6] = "SEASO … [truncated]
-           }({});
-           const qD = "achievements";
- 
-           function BD(DD) {
-             var ED;
-             return (0, cD.c)(null !== (ED = null === DD || void 0 === DD ? void 0 : DD.color) && void 0 !== ED ? ED : null === DD || void 0 === DD ? void 0 : DD.colour)
-           }
+             connected: aU
+           }), aU && UU.isTrusted && ((0, XU.e)(UU.gamepad) ? VU() : (0, HU.c)(UU.gamepad))
+         },
+         CU = () => {
+           var UU;
+           const pU = null !== (UU = nU) && void 0 !== UU ? UU : [];
+           return nU = null, window.removeEventListener("gamepadconnected", bU), window.removeEventListener("gamepaddisconnected", bU), pU
+         };
+       cU.featureFlags.useControllerSupport && "undefined" !== typeof window && (window.addEventListener("gamepadconnected", bU), window.addEventListener("gamepaddisconnected", bU));
+       const rU = () => {
+           if (!cU.featureFlags.useControllerSupport || "function" !== typeof navigator.getGamepads) return;
+           let UU = [];
+           try {
+             UU = navigator.getGamepads()
+           } catch {
+             return
+ ... (326 more added lines; see GitHub link above)
```

#### 469. `bundles/bloxd.io/main.js` (Changed code · before: `L13667-L13668` → after: `L38703-L38704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R38703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L38703-L38704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L38703-L38704) · [Before (L13667-L13668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13667-L13668)

```diff
-           function JD(DD) {
-             return "object" === typeof DD && "type" in DD && "ProgressBar" === DD.type
+           function sU() {
+             clearTimeout(HU), window.removeEventListener("resize", nU), TU() && DU.off("change", vU)
```

#### 470. `bundles/bloxd.io/main.js` (Changed code · before: `L13671-L13672` → after: `L38707-L38708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R38707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L38707-L38708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L38707-L38708) · [Before (L13671-L13672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13671-L13672)

```diff
-           function RD(DD) {
-             return "object" === typeof DD && "type" in DD && "StyledKeyBinding" === DD.type
+           function vU() {
+             DU.isFullscreen || (sU(), aU || (null === XU ? hU.g.removeItem(cU) : hU.g.setItem(cU, XU), AU()))
```

#### 471. `bundles/bloxd.io/main.js` (Changed code · before: `L13676-L13677` → after: `L38711-L38713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R38711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L38711-L38713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L38711-L38713) · [Before (L13676-L13677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13676-L13677)

```diff
-           function oD(DD) {
-             const ED = [];
+           function AU() {
+             aU = !0, clearTimeout(dU), clearTimeout(EU);
+             const UU = performance.now();
```

#### 472. `bundles/bloxd.io/main.js` (Changed code · before: `L13679-L13682` → after: `L38715-L38718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R38715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L38715-L38718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L38715-L38718) · [Before (L13679-L13682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13679-L13682)

```diff
-             for (const cD of DD.matchAll(XD)) cD.index > aD && ED.push(DD.slice(aD, cD.index)), ED.push({
-               icon: cD[1]
-             }), aD = cD.index + cD[0].length;
-             return aD < DD.length && ED.push(DD.slice(aD)), ED
+             const XU = aU => {
+               cU++, cU >= GU && aU - UU >= LU || cU >= SU ? setTimeout(pU, 0) : requestAnimationFrame(XU)
+             };
+             requestAnimationFrame(XU)
```

#### 473. `bundles/bloxd.io/main.js` (Changed code · before: `L13685-L13697` → after: `L38721-L38806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R38721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L38721-L38806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L38721-L38806) · [Before (L13685-L13697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13685-L13697)

```diff
-           function LD(DD) {
-             return DD.replace(/(\s*)\[\[([^[\]]+)\]\]/g, ((ED, aD, cD, mD) => {
-               const kD = DD.slice(0, mD);
-               return [cD, `${cD}s`, `${cD}es`].some((DD => kD.endsWith(DD))) ? "" : aD + cD
-             }))
-           }
-           const xD = {
-               creative: "Creative",
-               survival: "Survival",
-               peaceful: "Peaceful",
-               survivaladventure: "Survival Adventure",
-               peacefuladventure: "Peaceful Adventure",
-               spectator: "Spectator"
+           function nU() {
+             clearTimeout(EU);
+             const {
+               innerWidth: UU,
+               innerHeight: pU,
+               screen: dU
+             } = window;
+             if (UU <= pU || dU.width <= dU.height) return;
+             const HU = `${UU}x${pU}`,
+               sU = Math.abs(pU - dU.height) <= 1;
+             sU && DU.isFullscreen && hU.g.setItem(cU, HU), aU || (HU === XU || sU && Math.abs(UU - dU.width) <= 1 ? AU() : null === XU && (EU = window.setTimeout(AU, 700)))
+           }
+           window.addEventListener("resize", nU), UU.then((UU => {
+             UU ? (DU.on("change", vU), nU()) : (sU(), AU())
+           }))
+         }))
+ ... (70 more added lines; see GitHub link above)
```

#### 474. `bundles/bloxd.io/main.js` (Changed code · before: `L13699-L13705` → after: `L38808-L38818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R38808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L38808-L38818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L38808-L38818) · [Before (L13699-L13705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13699-L13705)

```diff
-             iD = {
-               creative: "/textures/games/classic_creative/bloxd_creative_thumbnail_small.jpg",
-               survival: "/textures/games/classic_survival/bloxd_survival_thumbnail_small.jpg",
-               peaceful: "/textures/games/classic/bloxd_peaceful_thumbnail_small.jpg",
-               survivaladventure: "/textures/games/classic_survival/bloxd_survival_thumbnail_small.jpg",
-               peacefuladventure: "/textures/games/classic/bloxd_peaceful_thumbnail_small.jpg",
-               spectator: "/textures/games/classic_creative/bloxd_creative_thumbnail_small.jpg"
+             exit: function() {
+               return new Promise(function(UU, aU) {
+                 if (this.isFullscreen) {
+                   var cU = function() {
+                     this.off("change", cU), UU()
+                   }.bind(this);
+                   this.on("change", cU);
+                   var XU = pU[EU.exitFullscreen]();
+                   XU instanceof Promise && XU.then(cU).catch(aU)
+                 } else UU()
+               }.bind(this))
```

#### 475. `bundles/bloxd.io/main.js` (Changed code · before: `L13707-L13710` → after: `L38820-L38821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R38820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L38820-L38821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L38820-L38821) · [Before (L13707-L13710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13707-L13710)

```diff
-             zD = {
-               global: "Per Variation",
-               perLobby: "Per Lobby",
-               none: "None"
+             toggle: function(UU, pU) {
+               return this.isFullscreen ? this.exit() : this.request(UU, pU)
```

#### 476. `bundles/bloxd.io/main.js` (Changed code · before: `L13712-L13717` → after: `L38823-L38824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R38823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L38823-L38824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L38823-L38824) · [Before (L13712-L13717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13712-L13717)

```diff
-             fD = {
-               default: "Default",
-               flat: "Flat",
-               twoDimensions: "One Block Wide",
-               skyGrid: "Sky Grid",
-               customSchematic: "Custom Schematic"
+             onchange: function(UU) {
+               this.on("change", UU)
```

#### 477. `bundles/bloxd.io/main.js` (Changed code · before: `L13720-L13751` → after: `L39123-L39145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R39123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L39123-L39145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L39123-L39145) · [Before (L13720-L13751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13720-L13751)

```diff
-               default: "/textures/games/classic/mapTypes/default.jpg",
-               flat: "/textures/games/classic/mapTypes/flat.jpg",
-               twoDimensions: "/textures/games/classic/mapTypes/2d.jpg",
-               skyGrid: "/textures/games/classic/mapTypes/skygrid.jpg",
-               customSchematic: "/textures/games/classic/mapTypes/customSchematic.jpg"
-             },
-             hD = ["bloxdk12.com", "bloxd.com", "bloxd.dev", "doodlecube.io", "bloxdhop.io", "eviltower.io", "playbloxd.com", "buildminecreate.com", "buildhub.work", "buildhub.club", "skillhub.vip", "classcraft.space", "classcraft.site", "collabspace.space", "creativebuilding.site … [truncated]
-           let YD = function(DD) {
-             return DD.BLOXD_IO = "bloxd.io", DD.BLOXD_COM = "bloxd.com", DD.BLOXD_HOP_IO = "bloxdhop.io", DD.BLOXD_K12_COM = "bloxdk12.com", DD.DOODLE_CUBE_IO = "doodlecube.io", DD.EVIL_TOWER_IO = "eviltower.io", DD.PLAY_BLOXD_COM = "playbloxd.com", DD
-           }({});
-           const UD = 7,
-             pD = 50;
- 
-           function gD(DD) {
-             return DD.flatMap((DD => "customGame" === DD.type ? [DD.preview] : []))
-           }
- ... (16 more removed lines; see GitHub link above)
+               interactive: !0,
+               "data-pad-default-focus": WU || void 0,
+               "data-pad-ignore": qU || void 0,
+               "data-pad-back": lU || void 0,
+               "data-pad-key": RU,
+               "data-pad-destructive": FU || void 0,
+               "data-pad-mouse-only": PU || void 0,
+               "data-pad-tab": void 0 === IU ? void 0 : "",
+               "data-pad-selected": IU ? "true" : void 0,
+               "aria-label": xU,
+               "aria-pressed": zU,
+               "aria-expanded": BU,
+               title: uU,
+               "data-click-sound": YU,
+               ...(0, vU.getAnalyticsClickAttributes)(ZU, EU || XU),
+               className: KU("NewButton", aU, {
+ ... (7 more added lines; see GitHub link above)
```

#### 478. `bundles/bloxd.io/main.js` (Changed code · before: `L13753-L13755` → after: `L39147-L39152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R39147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L39147-L39152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L39147-L39152) · [Before (L13753-L13755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13753-L13755)

```diff
-               appStore: {
-                 color: "#000000",
-                 icon: "apple"
+               onClick: GU ? HU : void 0,
+               onPointerDown: GU ? UU => {
+                 null === iU || void 0 === iU || iU.onPointerDown(UU), null === sU || void 0 === sU || sU(UU)
+               } : void 0,
+               onPointerUp: UU => {
+                 null === iU || void 0 === iU || iU.onPointerUp(UU), null === hU || void 0 === hU || hU(UU)
```

#### 479. `bundles/bloxd.io/main.js` (Changed code · before: `L13757-L13760` → after: `L39154-L39221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R39154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L39154-L39221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L39154-L39221) · [Before (L13757-L13760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13757-L13760)

```diff
-               googlePlay: {
-                 color: "#01875F",
-                 icon: "google-play"
-               }
+               onPointerEnter: AU,
+               onPointerLeave: VU,
+               ref: pU,
+               children: (0, MU.jsxs)(MU.Fragment, {
+                 children: [(0, MU.jsx)("div", {
+                   className: "ButtonClip"
+                 }), (0, MU.jsx)("div", {
+                   className: "ButtonBody",
+                   children: TU
+                 }), XU && (0, MU.jsx)("div", {
+                   className: "ButtonLoadingOverlay",
+                   children: (0, MU.jsx)(dU.c, {})
+                 })]
+               })
+             };
+           return SU ? (0, MU.jsx)(cU.e, {
+ ... (52 more added lines; see GitHub link above)
```

#### 480. `bundles/bloxd.io/main.js` (Changed code · before: `L13762-L13790` → after: `L39223-L39244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R39223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L39223-L39244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L39223-L39244) · [Before (L13762-L13790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13762-L13790)

```diff
-             nE = [{
-               name: "Discord",
-               handle: "discord.gg/playbloxd",
-               url: "https://discord.gg/playbloxd",
-               ...vE.discord,
-               achLink: "discord_visit"
-             }, {
-               name: "YouTube",
-               handle: "@playbloxd",
-               url: "https://www.youtube.com/@playbloxd",
-               color: "#FF0033",
-               icon: "youtube",
-               achLink: "youtube_visit"
-             }, {
-               name: "TikTok",
-               handle: "@playbloxd",
- ... (13 more removed lines; see GitHub link above)
+             children: aU
+           });
+           const xU = TU && !XU ? hU.e : null,
+             zU = fU && !XU ? (0, DU.f)(AU, fU) : null;
+           return (0, MU.jsx)("div", {
+             ...CU({
+               disabled: XU,
+               stopPropagation: RU,
+               focusOnClick: PU
+             }),
+             "data-pad-key": WU,
+             "data-pad-destructive": qU || void 0,
+             "data-pad-secondary": lU,
+             "data-camera-keeper": FU ? "" : void 0,
+             "data-click-sound": IU,
+             "aria-pressed": HU,
+ ... (6 more added lines; see GitHub link above)
```

#### 481. `bundles/bloxd.io/main.js` (Changed code · before: `L13792-L13819` → after: `L39246-L39247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R39246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L39246-L39247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L39246-L39247) · [Before (L13792-L13819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13792-L13819)

```diff
-             IE = "127335251";
- 
-           function uE(DD, ED, aD) {
-             const cD = new URL(sE[DD]);
-             return "googlePlay" === DD ? cD.searchParams.set("referrer", new URLSearchParams({
-               utm_source: "bloxd.io",
-               utm_medium: ED,
-               utm_campaign: `${aD}.${ED}`
-             }).toString()) : (cD.searchParams.set("pt", IE), cD.searchParams.set("ct", ED), cD.searchParams.set("mt", "8")), cD.toString()
-           }
- 
-           function yE(DD, ED) {
-             return {
-               id: "app_link.open",
-               value: `${DD}:${ED}`
-             }
- ... (12 more removed lines; see GitHub link above)
+             onPointerUp: UU => {
+               null === xU || void 0 === xU || xU.onPointerUp(UU), null === zU || void 0 === zU || zU.onPointerUp(UU)
```

#### 482. `bundles/bloxd.io/main.js` (Changed code · before: `L13821-L13833` → after: `L39249-L39561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R39249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L39249-L39561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L39249-L39561) · [Before (L13821-L13833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13821-L13833)

```diff
-             googlePlay: {
-               name: "Google Play",
-               handle: "Bloxd.io for Android"
-             }
-           };
- 
-           function FE(DD, ED, aD) {
-             return {
-               ...CE[DD],
-               url: uE(DD, ED, aD),
-               ...vE[DD],
-               click: yE(ED, DD),
-               store: DD
+             className: ZU,
+             onClick: UU => {
+               RU && UU.stopPropagation(), XU || AU(UU)
+             },
+             ref: pU,
+             children: aU
+           })
+         }));
+ 
+       function zU(UU) {
+         return (0, EU.forwardRef)(((pU, aU) => (0, MU.jsx)(xU, {
+           ...pU,
+           className: KU(UU, pU.className),
+           ref: aU
+         })))
+       }
+ ... (297 more added lines; see GitHub link above)
```

#### 483. `bundles/bloxd.io/main.js` (Changed code · before: `L13835-L13854` → after: `L39563-L40158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R39563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L39563-L40158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L39563-L40158) · [Before (L13835-L13854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13835-L13854)

```diff
-           }
- 
-           function jE(DD, ED) {
-             return [FE("appStore", DD, ED), FE("googlePlay", DD, ED), {
-               name: "Microsoft Store",
-               handle: "Bloxd.io for Windows",
-               url: "https://apps.microsoft.com/detail/9P0RJ8FFRG7H",
-               color: "#0078D4",
-               icon: "windows",
-               click: yE(DD, "microsoftStore")
-             }]
-           }
-           const VE = {
-               next: "sbgSpectateNext",
-               flyFree: "sbgSpectateFlyFree",
-               watch: "sbgSpectateWatch",
- ... (4 more removed lines; see GitHub link above)
+             return (0, hU.jsxs)("div", {
+               className: "LogoLoaderProgressBar",
+               children: [aU >= 0 && aU < 1 && (0, hU.jsx)("div", {
+                 className: "LogoLoaderProgressBarText",
+                 children: (0, hU.jsxs)("span", {
+                   className: "LogoLoaderProgressBarPercent",
+                   children: [Math.round(100 * aU), "%"]
+                 })
+               }), UU]
+             })
+           })(), vU && AU && dU.featureFlags.useChristmasTheme && (0, hU.jsx)(HU.d, {
+             name: "hat-santa",
+             kit: "duotone",
+             className: "LoaderSantaHat"
+           })]
+         })
+ ... (580 more added lines; see GitHub link above)
```

#### 484. `bundles/bloxd.io/main.js` (Changed code · before: `L13856-L14006` → after: `L40160-L40252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R40160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L40160-L40252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L40160-L40252) · [Before (L13856-L14006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L13856-L14006)

```diff
-             eE = 24,
-             bE = 500;
- 
-           function WE(DD, ED, aD) {
-             if (0 === DD.length) return null;
-             const cD = null === ED ? -1 : DD.indexOf(ED);
-             return -1 === cD ? 1 === aD ? DD[0] : DD[DD.length - 1] : DD[(cD + aD + DD.length) % DD.length]
-           }
-         }, , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => kD,
-             c: () => TD
-           });
-           const cD = new RegExp("^(?:[\\s#.,%/+]|[\\w-]+(?![\\w(-])|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color-mix|color|light-dark)\\([\\w\\s#.,%/+-]*\\))*$", "i"),
-             mD = 200;
- 
- ... (135 more removed lines; see GitHub link above)
+             cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+           if (!cU) return this.sendSocialApiRequest(UU, pU, aU, EU);
+           const XU = this.socialApiRequestCache[cU],
+             dU = this.hashSocialApiRequest(UU, aU);
+           if (XU.has(dU)) return XU.get(dU);
+           const HU = this.inFlightCachedRequests.get(dU);
+           if ((null === HU || void 0 === HU ? void 0 : HU.userContext) === pU && performance.now() - HU.sentAt < 1e4) return HU.request;
+           const sU = () => {
+               var UU;
+               return (null === (UU = this.inFlightCachedRequests.get(dU)) || void 0 === UU ? void 0 : UU.request) === hU
+             },
+             hU = this.sendSocialApiRequest(UU, pU, aU, EU).then((UU => (sU() && XU.set(dU, UU), UU))).finally((() => {
+               sU() && this.inFlightCachedRequests.delete(dU)
+             }));
+           return this.inFlightCachedRequests.set(dU, {
+             userContext: pU,
+ ... (77 more added lines; see GitHub link above)
```

#### 485. `bundles/bloxd.io/main.js` (Changed code · before: `L14008-L14036` → after: `L40254-L40276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R40254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L40254-L40276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L40254-L40276) · [Before (L14008-L14036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14008-L14036)

```diff
-             type: "Shooting",
-             title: "game:cubeWarfare",
-             description: "game:cubeWarfareDescription",
-             smallPicture: "bloxd_warfare_thumbnail_small_gun",
-             largePicture: "bloxd_warfare_thumbnail_large_gun",
-             thumbnailUseLongRatio: !1,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2026-05-06T12:00:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             listedVariations: ["shooting_tdm", "shooting_ffa"],
-             variationThumbnailUseBigRatio: !0,
-             customLobbyCustomSchematicLimit: 10,
-             firebaseConfig: {
- ... (13 more removed lines; see GitHub link above)
+             ffSection: pU,
+             ffValue: aU
+           };
+           return this.makeSocialApiRequest("/social/set-friends-feed-privacy", UU, EU, {
+             retries: 0
+           })
+         }
+         async setSocialLink(UU, pU, aU) {
+           return this.makeSocialApiRequest("/social/set-social-link", UU, {
+             platform: pU,
+             handle: aU
+           }, {
+             retries: 0
+           })
+         }
+         async clearSocialLink(UU, pU) {
+ ... (7 more added lines; see GitHub link above)
```

#### 486. `bundles/bloxd.io/main.js` (Changed code · before: `L14038-L14053` → after: `L40278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R40278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L40278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L40278) · [Before (L14038-L14053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14038-L14053)

```diff
-             type: "Tower",
-             title: "game:evilTower",
-             description: "game:evilTowerDescription",
-             smallPicture: "bloxd_eviltower_thumbnail_small",
-             largePicture: "bloxd_eviltower_thumbnail_large",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             firebaseConfig: {
-               apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
-               projectId: "bloxd-ee1aa",
-               storageBucket: "bloxd-ee1aa.appspot.com",
-               messagingSenderId: "758847442742",
-               appId: "1:758847442742:web:8db3066ad00bd376f02d97",
-               measurementId: "G-JQKEJ7MNWN"
+               events: pU
```
