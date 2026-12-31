# Changed — Bundle Modifications Report (Part 205 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `205 / 210` (**231** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 204](part-204.md) · [Part 206 →](part-206.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/main.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/main.js` (1384 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78)

#### 143. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2303-L2312` → after: `L5351-L5521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5351-L5521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L5351-L5521) · [Before (L2303-L2312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L2303-L2312)

```diff
- 
-               function Mx(mm, xm) {
-                 var Qm = this;
-                 mm = em(mm);
-                 var am = Qm.ready().then((function() {
-                   var xm = Qm._dbInfo,
-                     am = localStorage.getItem(xm.keyPrefix + mm);
-                   return am && (am = xm.jV.deserialize(am)), am
-                 }));
-                 return Km(am, xm), am
+             return pU
+           }
+           aU = (UU = aU).parentNode
+         }
+         return null
+       }
+ 
+       function PX(UU) {
+         return !(UU = UU[WX] || UU[lX]) || 5 !== UU.tag && 6 !== UU.tag && 13 !== UU.tag && 3 !== UU.tag ? null : UU
+       }
+ 
+       function IX(UU) {
+         if (5 === UU.tag || 6 === UU.tag) return UU.stateNode;
+         throw Error(dU(33))
+       }
+ 
+ ... (155 more added lines; see GitHub link above)
```

#### 144. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2314-L2323` → after: `L5523-L5695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5523-L5695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L5523-L5695) · [Before (L2314-L2323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L2314-L2323)

```diff
- 
-               function ix(mm, xm) {
-                 var Qm = this,
-                   am = Qm.ready().then((function() {
-                     for (var xm = Qm._dbInfo, am = xm.keyPrefix, Xm = am.length, Om = localStorage.length, nm = 1, gm = 0; gm < Om; gm++) {
-                       var Ym = localStorage.key(gm);
-                       if (0 === Ym.indexOf(am)) {
-                         var cm = localStorage.getItem(Ym);
-                         if (cm && (cm = xm.jV.deserialize(cm)), void 0 !== (cm = mm(cm, Ym.substring(Xm), nm++))) return cm
-                       }
+             })), Ad = null
+           } catch (aU) {
+             throw null !== Ad && (Ad = Ad.slice(UU + 1)), wX(Xd, fd), aU
+           } finally {
+             Md = !1
+           }
+         }
+       }
+       var qd = lU.ReactCurrentBatchConfig;
+ 
+       function ld(UU, pU) {
+         if (UU && UU.defaultProps) {
+           for (var aU in pU = cU({}, pU), UU = UU.defaultProps) void 0 === pU[aU] && (pU[aU] = UU[aU]);
+           return pU
+         }
+         return pU
+ ... (157 more added lines; see GitHub link above)
```

#### 145. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2325-L2326` → after: `L5697-L5707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5697-L5707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L5697-L5707) · [Before (L2325-L2326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L2325-L2326)

```diff
-                   }));
-                 return Km(am, xm), am
+                     AU = MU;
+                     break UU;
+                   case 3:
+                     MU.flags = -4097 & MU.flags | 64;
+                   case 0:
+                     if (null === (sU = "function" === typeof(MU = KU.payload) ? MU.call(nU, AU, sU) : MU) || void 0 === sU) break UU;
+                     AU = cU({}, AU, sU);
+                     break UU;
+                   case 2:
+                     Yd = !0
+                 }
```

#### 146. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2329-L2385` → after: `L5727-L5966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5727-L5966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L5727-L5966) · [Before (L2329-L2385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L2329-L2385)

```diff
-               function Wx(mm, xm) {
-                 var Qm = this,
-                   am = Qm.ready().then((function() {
-                     var xm, am = Qm._dbInfo;
-                     try {
-                       xm = localStorage.key(mm)
-                     } catch (Xm) {
-                       xm = null
-                     }
-                     return xm && (xm = xm.substring(am.keyPrefix.length)), xm
-                   }));
-                 return Km(am, xm), am
-               }
- 
-               function jx(mm) {
-                 var xm = this,
- ... (41 more removed lines; see GitHub link above)
+       function ed(UU, pU, aU) {
+         if (UU = pU.effects, pU.effects = null, null !== UU)
+           for (pU = 0; pU < UU.length; pU++) {
+             var EU = UU[pU],
+               cU = EU.callback;
+             if (null !== cU) {
+               if (EU.callback = null, EU = aU, "function" !== typeof cU) throw Error(dU(191, cU));
+               cU.call(EU)
+             }
+           }
+       }
+       var Qd = (new EU.Component).refs;
+ 
+       function td(UU, pU, aU, EU) {
+         aU = null === (aU = aU(EU, pU = UU.memoizedState)) || void 0 === aU ? pU : cU({}, pU, aU), UU.memoizedState = aU, 0 === UU.lanes && (UU.updateQueue.baseState = aU)
+       }
+ ... (224 more added lines; see GitHub link above)
```

#### 147. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2387-L2428` → after: `L5968-L5973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5968-L5973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L5968-L5973) · [Before (L2387-L2428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L2387-L2428)

```diff
-                     }))
-                   }))
-                 }));
-                 return Km(Xm, Qm), Xm
-               }
- 
-               function Cx(mm, xm) {
-                 if (xm = Fm.apply(this, arguments), !(mm = "function" !== typeof mm && mm || {}).name) {
-                   var Qm = this.config();
-                   mm.name = mm.name || Qm.name, mm.storeName = mm.storeName || Qm.storeName
-                 }
-                 var am, Xm = this;
-                 return am = mm.name ? new cm((function(xm) {
-                   mm.storeName ? xm(Ix(mm, Xm._defaultConfig)) : xm(mm.name + "/")
-                 })).then((function(mm) {
-                   for (var xm = localStorage.length - 1; xm >= 0; xm--) {
- ... (26 more removed lines; see GitHub link above)
+                     } else if (hU.elementType === XU.type) {
+                       aU(UU, hU.sibling), (EU = cU(hU, XU.props)).ref = wd(UU, hU, XU), EU.return = UU, UU = EU;
+                       break UU
+                     }
+                     aU(UU, hU);
+                     break
```

#### 148. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2430-L2459` → after: `L5975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L5975) · [Before (L2430-L2459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L2430-L2459)

```diff
-                   return !1
-                 },
-                 xQ = Array.isArray || function(mm) {
-                   return "[object Array]" === Object.prototype.toString.call(mm)
-                 },
-                 QQ = {},
-                 aQ = {},
-                 XQ = {
-                   INDEXEDDB: Lm,
-                   WEBSQL: Nx,
-                   LOCALSTORAGE: Rx
-                 },
-                 OQ = [XQ.INDEXEDDB._driver, XQ.WEBSQL._driver, XQ.LOCALSTORAGE._driver],
-                 nQ = ["dropInstance"],
-                 gQ = ["clear", "getItem", "iterate", "key", "keys", "length", "removeItem", "setItem"].concat(nQ),
-                 YQ = {
- ... (14 more removed lines; see GitHub link above)
+                   pU(UU, hU), hU = hU.sibling
```

#### 149. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2462-L2585` → after: `L5979-L5986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5979-L5986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L5979-L5986) · [Before (L2462-L2585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L2462-L2585)

```diff
- 
-               function cQ() {
-                 for (var mm = 1; mm < arguments.length; mm++) {
-                   var xm = arguments[mm];
-                   if (xm)
-                     for (var Qm in xm) xm.hasOwnProperty(Qm) && (xQ(xm[Qm]) ? arguments[0][Qm] = xm[Qm].slice() : arguments[0][Qm] = xm[Qm])
-                 }
-                 return arguments[0]
-               }
-               var KQ = function() {
-                   function mm(xm) {
-                     for (var Qm in Xm(this, mm), XQ)
-                       if (XQ.hasOwnProperty(Qm)) {
-                         var am = XQ[Qm],
-                           Om = am._driver;
-                         this[Qm] = Om, QQ[Om] || this.defineDriver(am)
- ... (108 more removed lines; see GitHub link above)
+               return HU(UU);
+             case FU:
+               UU: {
+                 for (hU = XU.key; null !== EU;) {
+                   if (EU.key === hU) {
+                     if (4 === EU.tag && EU.stateNode.containerInfo === XU.containerInfo && EU.stateNode.implementation === XU.implementation) {
+                       aU(UU, EU.sibling), (EU = cU(EU, XU.children || [])).return = UU, UU = EU;
+                       break UU
```

#### 150. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2587-L2653` → after: `L5988-L5989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5988-L5989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L5988-L5989) · [Before (L2587-L2653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L2587-L2653)

```diff
-                     return xm
-                   }, mm.prototype._wrapLibraryMethodsWithReady = function() {
-                     for (var mm = 0, xm = gQ.length; mm < xm; mm++) vQ(this, gQ[mm])
-                   }, mm.prototype.createInstance = function(xm) {
-                     return new mm(xm)
-                   }, mm
-                 }(),
-                 yQ = new KQ;
-               xm.exports = yQ
-             }, {
-               3: 3
-             }]
-           }, {}, [4])(4)
-         }, , , , (mm, xm, Qm) => {
-           var am, Xm;
-           ! function(Om) {
- ... (51 more removed lines; see GitHub link above)
+                     aU(UU, EU);
+                     break
```

#### 151. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2655-L2688` → after: `L5991-L5993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5991-L5993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L5991-L5993) · [Before (L2655-L2688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L2655-L2688)

```diff
-                   return mm ? Xm[mm] : Xm
-                 }
-               }
-               return Xm.set = Om, Xm.get = function(mm) {
-                 return nm(mm, !1)
-               }, Xm.getJSON = function(mm) {
-                 return nm(mm, !0)
-               }, Xm.remove = function(xm, Qm) {
-                 Om(xm, "", mm(Qm, {
-                   expires: -1
-                 }))
-               }, Xm.defaults = {}, Xm.withConverter = Qm, Xm
-             }((function() {}))
-           }))
-         }, , (mm, xm, Qm) => {
-           Qm.d(xm, {
- ... (18 more removed lines; see GitHub link above)
+                   pU(UU, EU), EU = EU.sibling
+                 }(EU = GD(XU, UU.mode, sU)).return = UU,
+                 UU = EU
```

#### 152. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2690-L2694` → after: `L5995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L5995) · [Before (L2690-L2694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L2690-L2694)

```diff
-               if (!(nm < Qm && mm[nm] === am[Ym])) return -1;
-               nm++
-             }
-             var gm;
-             return nm
+               return HU(UU)
```

#### 153. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2696-L2723` → after: `L5997-L6087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5997-L6087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L5997-L6087) · [Before (L2696-L2723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L2696-L2723)

```diff
- 
-           function nm(mm, xm, Qm, am) {
-             const Xm = function(mm, xm, Qm) {
-               let am = xm;
-               for (; am < Qm && (" " === (Xm = mm[am]) || "\t" === Xm);) am++;
-               var Xm;
-               if (am + 3 <= Qm && "a" === mm[am] && "t" === mm[am + 1] && " " === mm[am + 2]) {
-                 for (")" === mm[Qm - 1] && Qm--, am = Qm; am > xm && "(" !== mm[am - 1] && " " !== mm[am - 1];) am--;
-                 return {
-                   at: am,
-                   end: Qm
-                 }
-               }
-               for (; am < Qm && "@" !== mm[am];) am++;
-               return am < Qm ? {
-                 at: am + 1,
- ... (12 more removed lines; see GitHub link above)
+           if ("string" === typeof XU || "number" === typeof XU) return XU = "" + XU, null !== EU && 6 === EU.tag ? (aU(UU, EU.sibling), (EU = cU(EU, XU)).return = UU, UU = EU) : (aU(UU, EU), (EU = LD(XU, UU.mode, sU)).return = UU, UU = EU), HU(UU);
+           if (md(XU)) return KU(UU, EU, XU, sU);
+           if (yU(XU)) return VU(UU, EU, XU, sU);
+           if (DU && Od(UU, XU), "undefined" === typeof XU && !hU) switch (UU.tag) {
+             case 1:
+             case 22:
+             case 0:
+             case 11:
+             case 15:
+               throw Error(dU(152, wU(UU.type) || "Component"))
+           }
+           return aU(UU, EU)
+         }
+       }
+       var pH = UH(!0),
+         aH = UH(!1),
+ ... (75 more added lines; see GitHub link above)
```

#### 154. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2725-L2992` → after: `L6089-L6090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6089-L6090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L6089-L6090) · [Before (L2725-L2992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L2725-L2992)

```diff
-           }
- 
-           function gm(mm, xm, Qm) {
-             let am = "";
-             for (let Xm = xm; Xm < Qm; Xm++) am += mm[Xm];
-             return am
-           }
- 
-           function Ym(mm) {
-             let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : am,
-               Qm = !1,
-               Xm = "",
-               Om = !1,
-               Ym = 0;
-             for (; Ym <= mm.length;) {
-               let am = Ym;
- ... (252 more removed lines; see GitHub link above)
+         }
+       }
```

#### 155. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2994-L3038` → after: `L6092-L6099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6092-L6099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L6092-L6099) · [Before (L2994-L3038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L2994-L3038)

```diff
-           function um() {}
- 
-           function Pm(mm, xm, Qm) {
-             this.props = mm, this.context = xm, this.refs = Vm, this.updater = Qm || bm
-           }
-           Dm.prototype.isReactComponent = {}, Dm.prototype.setState = function(mm, xm) {
-             if ("object" !== typeof mm && "function" !== typeof mm && null != mm) throw Error(Fm(85));
-             this.updater.enqueueSetState(this, mm, xm, "setState")
-           }, Dm.prototype.forceUpdate = function(mm) {
-             this.updater.enqueueForceUpdate(this, mm, "forceUpdate")
-           }, um.prototype = Dm.prototype;
-           var tm = Pm.prototype = new um;
-           tm.constructor = Pm, am(tm, Dm.prototype), tm.isPureReactComponent = !0;
-           var Jm = {
-               current: null
-             },
- ... (29 more removed lines; see GitHub link above)
+       function rH(UU) {
+         if (VH) {
+           var pU = KH;
+           if (pU) {
+             var aU = pU;
+             if (!CH(UU, pU)) {
+               if (!(pU = bX(aU.nextSibling)) || !CH(UU, pU)) return UU.flags = -1025 & UU.flags | 2, VH = !1, void(MH = UU);
+               bH(MH, aU)
```

#### 156. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3040-L3048` → after: `L6101-L6243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6101-L6243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L6101-L6243) · [Before (L3040-L3048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3040-L3048)

```diff
-           }
- 
-           function om(mm) {
-             return "object" === typeof mm && null !== mm && mm.$$typeof === Xm
-           }
-           var Sm = /\/+/g;
- 
-           function Tm(mm, xm) {
-             return "object" === typeof mm && null !== mm && null != mm.key ? function(mm) {
+             MH = UU, KH = bX(pU.firstChild)
+           } else UU.flags = -1025 & UU.flags | 2, VH = !1, MH = UU
+         }
+       }
+ 
+       function TH(UU) {
+         for (UU = UU.return; null !== UU && 5 !== UU.tag && 3 !== UU.tag && 13 !== UU.tag;) UU = UU.return;
+         MH = UU
+       }
+ 
+       function fH(UU) {
+         if (UU !== MH) return !1;
+         if (!VH) return TH(UU), VH = !0, !1;
+         var pU = UU.type;
+         if (5 !== UU.tag || "head" !== pU && "body" !== pU && !nX(pU, UU.memoizedProps))
+           for (pU = KH; pU;) bH(UU, pU), pU = bX(pU.nextSibling);
+ ... (127 more added lines; see GitHub link above)
```

#### 157. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3050-L3051` → after: `L6245-L6249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6245-L6249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L6245-L6249) · [Before (L3050-L3051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3050-L3051)

```diff
-                 "=": "=0",
-                 ":": "=2"
+                 lane: DU,
+                 action: hU.action,
+                 eagerReducer: hU.eagerReducer,
+                 eagerState: hU.eagerState,
+                 next: null
```

#### 158. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3053-L3116` → after: `L6251-L6317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6251-L6317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L6251-L6317) · [Before (L3053-L3116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3053-L3116)

```diff
-               return "$" + mm.replace(/[=:]/g, (function(mm) {
-                 return xm[mm]
-               }))
-             }("" + mm.key) : xm.toString(36)
-           }
- 
-           function rm(mm, xm, Qm, am, nm) {
-             var gm = typeof mm;
-             "undefined" !== gm && "boolean" !== gm || (mm = null);
-             var Ym = !1;
-             if (null === mm) Ym = !0;
-             else switch (gm) {
-               case "string":
-               case "number":
-                 Ym = !0;
-                 break;
- ... (48 more removed lines; see GitHub link above)
+               null === sU ? (HU = sU = vU, XU = EU) : sU = sU.next = vU, IH.lanes |= DU, qh |= DU
+             }
+             hU = hU.next
+           } while (null !== hU && hU !== cU);
+           null === sU ? XU = EU : sU.next = HU, zc(EU, pU.memoizedState) || (ns = !0), pU.memoizedState = EU, pU.baseState = XU, pU.baseQueue = sU, aU.lastRenderedState = EU
+         }
+         return [pU.memoizedState, aU.dispatch]
+       }
+ 
+       function jH(UU) {
+         var pU = GH(),
+           aU = pU.queue;
+         if (null === aU) throw Error(dU(311));
+         aU.lastRenderedReducer = UU;
+         var EU = aU.dispatch,
+           cU = aU.pending,
+ ... (51 more added lines; see GitHub link above)
```

#### 159. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3121-L3251` → after: `L6320-L6323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6320-L6323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L6320-L6323) · [Before (L3121-L3251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3121-L3251)

```diff
-           var Gm = {
-             current: null
-           };
- 
-           function fm() {
-             var mm = Gm.current;
-             if (null === mm) throw Error(Fm(321));
-             return mm
-           }
-           var hm = {
-             ReactCurrentDispatcher: Gm,
-             ReactCurrentBatchConfig: {
-               transition: 0
-             },
-             ReactCurrentOwner: Jm,
-             IsSomeRendererActing: {
- ... (115 more removed lines; see GitHub link above)
+         }), [aU, pU, EU]), sU.useEffect((function() {
+           return EU(pU._source, (function() {
+             var UU = nU.getSnapshot,
+               aU = nU.setSnapshot;
```

#### 160. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3253-L3263` → after: `L6325-L6327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6325-L6327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L6325-L6327) · [Before (L3253-L3263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3253-L3263)

```diff
-               if (!Object.assign) return !1;
-               var mm = new String("abc");
-               if (mm[5] = "de", "5" === Object.getOwnPropertyNames(mm)[0]) return !1;
-               for (var xm = {}, Qm = 0; Qm < 10; Qm++) xm["_" + String.fromCharCode(Qm)] = Qm;
-               if ("0123456789" !== Object.getOwnPropertyNames(xm).map((function(mm) {
-                   return xm[mm]
-                 })).join("")) return !1;
-               var am = {};
-               return "abcdefghijklmnopqrst".split("").forEach((function(mm) {
-                 am[mm] = mm
-               })), "abcdefghijklmnopqrst" === Object.keys(Object.assign({}, am)).join("")
+               aU(UU(pU._source));
+               var EU = mh(VU);
+               cU.mutableReadLanes |= EU & cU.pendingLanes
```

#### 161. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3265` → after: `L6329-L6331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6329-L6331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L6329-L6331) · [Before (L3265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3265)

```diff
-               return !1
+               aU((function() {
+                 throw XU
+               }))
```

#### 162. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3267-L3275` → after: `L6333-L6527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6333-L6527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L6333-L6527) · [Before (L3267-L3275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3267-L3275)

```diff
-           }() ? Object.assign : function(mm, Xm) {
-             for (var Om, nm, gm = function(mm) {
-                 if (null === mm || void 0 === mm) throw new TypeError("Object.assign cannot be called with null or undefined");
-                 return Object(mm)
-               }(mm), Ym = 1; Ym < arguments.length; Ym++) {
-               for (var cm in Om = Object(arguments[Ym])) Qm.call(Om, cm) && (gm[cm] = Om[cm]);
-               if (xm) {
-                 nm = xm(Om);
-                 for (var Km = 0; Km < nm.length; Km++) am.call(Om, nm[Km]) && (gm[nm[Km]] = Om[nm[Km]])
+           }))
+         }), [pU, EU]), zc(MU, aU) && zc(KU, pU) && zc(AU, EU) || ((UU = {
+           pending: null,
+           dispatch: null,
+           lastRenderedReducer: SH,
+           lastRenderedState: vU
+         }).dispatch = DU = Hs.bind(null, IH, UU), hU.queue = UU, hU.baseQueue = null, vU = eH(cU, pU, aU), hU.memoizedState = hU.baseState = vU), vU
+       }
+ 
+       function tH(UU, pU, aU) {
+         return QH(GH(), UU, pU, aU)
+       }
+ 
+       function JH(UU) {
+         var pU = LH();
+         return "function" === typeof UU && (UU = UU()), pU.memoizedState = pU.baseState = UU, UU = (UU = pU.queue = {
+ ... (179 more added lines; see GitHub link above)
```

#### 163. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3277-L3373` → after: `L6529-L6586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6529-L6586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L6529-L6586) · [Before (L3277-L3373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3277-L3373)

```diff
-             }
-             return gm
-           }
-         }, , , , (mm, xm, Qm) => {
-           ! function mm() {
-             if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE) try {
-               __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(mm)
-             } catch (xm) {
-               console.error(xm)
-             }
-           }(), mm.exports = Qm(65)
-         }, , (mm, xm, Qm) => {
-           var am = Qm(54),
-             Xm = Qm(59),
-             Om = Qm(74);
- 
- ... (81 more removed lines; see GitHub link above)
+             }), [UU]), aU
+           },
+           useTransition: function() {
+             var UU = JH(!1),
+               pU = UU[0];
+             return kH(UU = ds.bind(null, UU[1])), [UU, pU]
+           },
+           useMutableSource: function(UU, pU, aU) {
+             var EU = LH();
+             return EU.memoizedState = {
+               refs: {
+                 getSnapshot: pU,
+                 setSnapshot: null
+               },
+               source: UU,
+               subscribe: aU
+ ... (42 more added lines; see GitHub link above)
```

#### 164. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3375-L3427` → after: `L6588-L6824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6588-L6824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L6588-L6824) · [Before (L3375-L3427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3375-L3427)

```diff
-               return !1
-             }(xm, Qm, Xm, am) && (Qm = null), am || null === Xm ? function(mm) {
-               return !!Fm.call(Vm, mm) || !Fm.call(bm, mm) && (em.test(mm) ? Vm[mm] = !0 : (bm[mm] = !0, !1))
-             }(xm) && (null === Qm ? mm.removeAttribute(xm) : mm.setAttribute(xm, "" + Qm)) : Xm.mustUseProperty ? mm[Xm.propertyName] = null === Qm ? 3 !== Xm.type && "" : Qm : (xm = Xm.attributeName, am = Xm.attributeNamespace, null === Qm ? mm.removeAttribute(xm) : (Qm = 3 ===  … [truncated]
-           }
-           "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family fon … [truncated]
-             var xm = mm.replace(Pm, tm);
-             um[xm] = new Dm(xm, 1, !1, mm, null, !1, !1)
-           })), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach((function(mm) {
-             var xm = mm.replace(Pm, tm);
-             um[xm] = new Dm(xm, 1, !1, mm, "http://www.w3.org/1999/xlink", !1, !1)
-           })), ["xml:base", "xml:lang", "xml:space"].forEach((function(mm) {
-             var xm = mm.replace(Pm, tm);
-             um[xm] = new Dm(xm, 1, !1, mm, "http://www.w3.org/XML/1998/namespace", !1, !1)
-           })), ["tabIndex", "crossOrigin"].forEach((function(mm) {
-             um[mm] = new Dm(mm, 1, !1, mm.toLowerCase(), null, !1, !1)
- ... (37 more removed lines; see GitHub link above)
+             }), [UU]), aU
+           },
+           useTransition: function() {
+             var UU = iH(SH)[0];
+             return [oH().current, UU]
+           },
+           useMutableSource: tH,
+           useOpaqueIdentifier: function() {
+             return iH(SH)[0]
+           },
+           unstable_isNewReconciler: !1
+         },
+         vs = {
+           readContext: ud,
+           useCallback: cs,
+           useContext: ud,
+ ... (221 more added lines; see GitHub link above)
```

#### 165. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3429-L3456` → after: `L6826-L7006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6826-L7006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L6826-L7006) · [Before (L3429-L3456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3429-L3456)

```diff
-             return "\n" + lm + mm
-           }
-           var jm = !1;
- 
-           function qm(mm, xm) {
-             if (!mm || jm) return "";
-             jm = !0;
-             var Qm = Error.prepareStackTrace;
-             Error.prepareStackTrace = void 0;
-             try {
-               if (xm)
-                 if (xm = function() {
-                     throw Error()
-                   }, Object.defineProperty(xm.prototype, "props", {
-                     set: function() {
-                       throw Error()
- ... (12 more removed lines; see GitHub link above)
+             UU.sibling.return = UU.return, UU = UU.sibling
+           }
+           EU &= 1
+         }
+         if (NX(AH, EU), 0 === (2 & pU.mode)) pU.memoizedState = null;
+         else switch (cU) {
+           case "forwards":
+             for (aU = pU.child, cU = null; null !== aU;) null !== (UU = aU.alternate) && null === nH(UU) && (cU = aU), aU = aU.sibling;
+             null === (aU = cU) ? (cU = pU.child, pU.child = null) : (cU = aU.sibling, aU.sibling = null), Ys(pU, !1, cU, aU, XU, pU.lastEffect);
+             break;
+           case "backwards":
+             for (aU = null, cU = pU.child, pU.child = null; null !== cU;) {
+               if (null !== (UU = cU.alternate) && null === nH(UU)) {
+                 pU.child = cU;
+                 break
+               }
+ ... (165 more added lines; see GitHub link above)
```

#### 166. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3461-L3465` → after: `L7009-L7029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7009-L7029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L7009-L7029) · [Before (L3461-L3465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3461-L3465)

```diff
-               else {
-                 try {
-                   throw Error()
-                 } catch (Ym) {
-                   am = Ym
+                 zp(aU, XU);
+                 var DU = XU;
+                 for (HU in DU)
+                   if (DU.hasOwnProperty(HU)) {
+                     var vU = DU[HU];
+                     "style" === HU ? Zp(UU, vU) : "dangerouslySetInnerHTML" === HU ? null != (vU = vU ? vU.__html : void 0) && lp(UU, vU) : "children" === HU ? "string" === typeof vU ? ("textarea" !== aU || "" !== vU) && Rp(UU, vU) : "number" === typeof vU && Rp(UU, "" + vU) : "s … [truncated]
+                   } switch (aU) {
+                   case "input":
+                     ap(UU), hp(UU, EU, !1);
+                     break;
+                   case "textarea":
+                     ap(UU), bp(UU);
+                     break;
+                   case "option":
+                     null != EU.value && UU.setAttribute("value", "" + OU(EU.value));
+                     break;
+ ... (5 more added lines; see GitHub link above)
```

#### 167. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3467` → after: `L7031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L7031) · [Before (L3467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3467)

```diff
-                 mm()
+                 AX(aU, EU) && (pU.flags |= 4)
```

#### 168. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3469-L3478` → after: `L7033-L7063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7033-L7063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L7033-L7063) · [Before (L3469-L3478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3469-L3478)

```diff
-             } catch (Ym) {
-               if (Ym && am && "string" === typeof Ym.stack) {
-                 for (var Xm = Ym.stack.split("\n"), Om = am.stack.split("\n"), nm = Xm.length - 1, gm = Om.length - 1; 1 <= nm && 0 <= gm && Xm[nm] !== Om[gm];) gm--;
-                 for (; 1 <= nm && 0 <= gm; nm--, gm--)
-                   if (Xm[nm] !== Om[gm]) {
-                     if (1 !== nm || 1 !== gm)
-                       do {
-                         if (nm--, 0 > --gm || Xm[nm] !== Om[gm]) return "\n" + Xm[nm].replace(" at new ", " at ")
-                       } while (1 <= nm && 0 <= gm);
-                     break
+               null !== pU.ref && (pU.flags |= 128)
+             }
+             return null;
+           case 6:
+             if (UU && null != pU.stateNode) Ps(UU, pU, UU.memoizedProps, EU);
+             else {
+               if ("string" !== typeof EU && null === pU.stateNode) throw Error(dU(166));
+               aU = HH(dH.current), HH(cH.current), fH(pU) ? (EU = pU.stateNode, aU = pU.memoizedProps, EU[WX] = pU, EU.nodeValue !== aU && (pU.flags |= 4)) : ((EU = (9 === aU.nodeType ? aU : aU.ownerDocument).createTextNode(EU))[WX] = pU, pU.stateNode = EU)
+             }
+             return null;
+           case 13:
+             return YX(AH), EU = pU.memoizedState, 0 !== (64 & pU.flags) ? (pU.lanes = aU, pU) : (EU = null !== EU, aU = !1, null === UU ? void 0 !== pU.memoizedProps.fallback && fH(pU) : aU = null !== UU.memoizedState, EU && !aU && 0 !== (2 & pU.mode) && (null === UU && !0 !== pU … [truncated]
+           case 4:
+             return hH(), Rs(pU), null === UU && pX(pU.stateNode.containerInfo), null;
+           case 10:
+             return xd(pU), null;
+ ... (15 more added lines; see GitHub link above)
```

#### 169. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3481-L3547` → after: `L7067-L7104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7067-L7104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L7067-L7104) · [Before (L3481-L3547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3481-L3547)

```diff
-             } finally {
-               jm = !1, Error.prepareStackTrace = Qm
-             }
-             return (mm = mm ? mm.displayName || mm.name : "") ? Wm(mm) : ""
-           }
- 
-           function zm(mm) {
-             switch (mm.tag) {
-               case 5:
-                 return Wm(mm.type);
-               case 16:
-                 return Wm("Lazy");
-               case 13:
-                 return Wm("Suspense");
-               case 19:
-                 return Wm("SuspenseList");
- ... (51 more removed lines; see GitHub link above)
+             else {
+               if (!HU)
+                 if (null !== (UU = nH(hU))) {
+                   if (pU.flags |= 64, HU = !0, null !== (aU = UU.updateQueue) && (pU.updateQueue = aU, pU.flags |= 4), Gs(EU, !0), null === EU.tail && "hidden" === EU.tailMode && !hU.alternate && !VH) return null !== (pU = pU.lastEffect = EU.lastEffect) && (pU.nextEffect = null), … [truncated]
+                 } else 2 * Vd() - EU.renderingStartTime > Ih && 1073741824 !== aU && (pU.flags |= 64, HU = !0, Gs(EU, !1), pU.lanes = 33554432);
+               EU.isBackwards ? (hU.sibling = pU.child, pU.child = hU) : (null !== (aU = EU.last) ? aU.sibling = hU : pU.child = hU, EU.last = hU)
+             }
+             return null !== EU.tail ? (aU = EU.tail, EU.CA = aU, EU.tail = aU.sibling, EU.lastEffect = pU.lastEffect, EU.renderingStartTime = Vd(), aU.sibling = null, pU = AH.current, NX(AH, HU ? 1 & pU | 2 : 1 & pU), aU) : null;
+           case 23:
+           case 24:
+             return sD(), null !== UU && null !== UU.memoizedState !== (null !== pU.memoizedState) && "unstable-defer-without-hiding" !== EU.mode && (pU.flags |= 4), null
+         }
+         throw Error(dU(156, pU.tag))
+       }
+ 
+       function es(UU) {
+ ... (22 more added lines; see GitHub link above)
```

#### 170. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3549-L3562` → after: `L7106-L7107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7106-L7107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L7106-L7107) · [Before (L3549-L3562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3549-L3562)

```diff
-           }
- 
-           function Cm(mm) {
-             switch (typeof mm) {
-               case "boolean":
-               case "number":
-               case "object":
-               case "string":
-               case "undefined":
-                 return mm;
-               default:
-                 return ""
-             }
-           }
+         }
+       }
```

#### 171. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3564-L3566` → after: `L7109-L7189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7109-L7189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L7109-L7189) · [Before (L3564-L3566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3564-L3566)

```diff
-           function Rm(mm) {
-             var xm = mm.type;
-             return (mm = mm.nodeName) && "input" === mm.toLowerCase() && ("checkbox" === xm || "radio" === xm)
+       function Qs(UU, pU) {
+         try {
+           var aU = "",
+             EU = pU;
+           do {
+             aU += mU(EU), EU = EU.return
+           } while (EU);
+           var cU = aU
+         } catch (XU) {
+           cU = "\nError generating stack: " + XU.message + "\n" + XU.stack
+         }
+         return {
+           value: UU,
+           source: pU,
+           stack: cU
+         }
+ ... (65 more added lines; see GitHub link above)
```

#### 172. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3568-L3596` → after: `L7191-L7275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7191-L7275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L7191-L7275) · [Before (L3568-L3596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3568-L3596)

```diff
- 
-           function Hm(mm) {
-             mm._valueTracker || (mm._valueTracker = function(mm) {
-               var xm = Rm(mm) ? "checked" : "value",
-                 Qm = Object.getOwnPropertyDescriptor(mm.constructor.prototype, xm),
-                 am = "" + mm[xm];
-               if (!mm.hasOwnProperty(xm) && "undefined" !== typeof Qm && "function" === typeof Qm.get && "function" === typeof Qm.set) {
-                 var Xm = Qm.get,
-                   Om = Qm.set;
-                 return Object.defineProperty(mm, xm, {
-                   configurable: !0,
-                   get: function() {
-                     return Xm.call(this)
-                   },
-                   set: function(mm) {
-                     am = "" + mm, Om.call(this, mm)
- ... (13 more removed lines; see GitHub link above)
+           aU && (HU = HU || []).push("style", aU);
+           var vU = HU;
+           (pU.updateQueue = vU) && (pU.flags |= 4)
+         }
+       }, Ps = function(UU, pU, aU, EU) {
+         aU !== EU && (pU.flags |= 4)
+       };
+       var ys = "function" === typeof WeakMap ? WeakMap : Map;
+ 
+       function ks(UU, pU, aU) {
+         (aU = Gd(-1, aU)).tag = 3, aU.payload = {
+           element: null
+         };
+         var EU = pU.value;
+         return aU.callback = function() {
+           Bh || (Bh = !0, uh = EU), ts(0, pU)
+ ... (69 more added lines; see GitHub link above)
```

#### 173. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3599-L3616` → after: `L7297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L7297) · [Before (L3599-L3616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3599-L3616)

```diff
-             }(mm))
-           }
- 
-           function mx(mm) {
-             if (!mm) return !1;
-             var xm = mm._valueTracker;
-             if (!xm) return !0;
-             var Qm = xm.getValue(),
-               am = "";
-             return mm && (am = Rm(mm) ? mm.checked ? "true" : "false" : mm.value), (mm = am) !== Qm && (xm.setValue(mm), !0)
-           }
- 
-           function xx(mm) {
-             if ("undefined" === typeof(mm = mm || ("undefined" !== typeof document ? document : void 0))) return null;
-             try {
-               return mm.activeElement || mm.body
- ... (2 more removed lines; see GitHub link above)
+               ed(aU, pU, UU)
```

#### 174. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3618-L3636` → after: `L7299-L7367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7299-L7367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L7299-L7367) · [Before (L3618-L3636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3618-L3636)

```diff
-           }
- 
-           function Qx(mm, xm) {
-             var Qm = xm.checked;
-             return Xm({}, xm, {
-               defaultChecked: void 0,
-               defaultValue: void 0,
-               value: void 0,
-               checked: null != Qm ? Qm : mm._wrapperState.initialChecked
-             })
-           }
- 
-           function ax(mm, xm) {
-             var Qm = null == xm.defaultValue ? "" : xm.defaultValue,
-               am = null != xm.checked ? xm.checked : xm.defaultChecked;
-             Qm = Cm(null != xm.value ? xm.value : Qm), mm._wrapperState = {
- ... (3 more removed lines; see GitHub link above)
+             return;
+           case 5:
+             return UU = aU.stateNode, void(null === pU && 4 & aU.flags && AX(aU.type, aU.memoizedProps) && UU.focus());
+           case 6:
+           case 4:
+           case 12:
+           case 19:
+           case 17:
+           case 20:
+           case 21:
+           case 23:
+           case 24:
+             return;
+           case 13:
+             return void(null === aU.memoizedState && (aU = aU.alternate, null !== aU && (aU = aU.memoizedState, null !== aU && (aU = aU.dehydrated, null !== aU && La(aU)))))
+         }
+ ... (53 more added lines; see GitHub link above)
```

#### 175. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3638-L3657` → after: `L7369-L7374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7369-L7374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L7369-L7374) · [Before (L3638-L3657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3638-L3657)

```diff
-           }
- 
-           function Xx(mm, xm) {
-             null != (xm = xm.checked) && Jm(mm, "checked", xm, !1)
-           }
- 
-           function Ox(mm, xm) {
-             Xx(mm, xm);
-             var Qm = Cm(xm.value),
-               am = xm.type;
-             if (null != Qm) "number" === am ? (0 === Qm && "" === mm.value || mm.value != Qm) && (mm.value = "" + Qm) : mm.value !== "" + Qm && (mm.value = "" + Qm);
-             else if ("submit" === am || "reset" === am) return void mm.removeAttribute("value");
-             xm.hasOwnProperty("value") ? gx(mm, xm.type, Qm) : xm.hasOwnProperty("defaultValue") && gx(mm, xm.type, Cm(xm.defaultValue)), null == xm.checked && null != xm.defaultChecked && (mm.defaultChecked = !!xm.defaultChecked)
-           }
- 
-           function nx(mm, xm, Qm) {
- ... (4 more removed lines; see GitHub link above)
+             break;
+           case 1:
+             if (ms(pU), "function" === typeof(UU = pU.stateNode).componentWillUnmount) try {
+               UU.props = pU.memoizedProps, UU.state = pU.memoizedState, UU.componentWillUnmount()
+             } catch (XU) {
+               RD(pU, XU)
```

#### 176. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3659-L3685` → after: `L7376-L7463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7376-L7463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L7376-L7463) · [Before (L3659-L3685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3659-L3685)

```diff
-             "" !== (Qm = mm.name) && (mm.name = ""), mm.defaultChecked = !!mm._wrapperState.initialChecked, "" !== Qm && (mm.name = Qm)
-           }
- 
-           function gx(mm, xm, Qm) {
-             "number" === xm && xx(mm.ownerDocument) === mm || (null == Qm ? mm.defaultValue = "" + mm._wrapperState.initialValue : mm.defaultValue !== "" + Qm && (mm.defaultValue = "" + Qm))
-           }
- 
-           function Yx(mm, xm) {
-             return mm = Xm({
-               children: void 0
-             }, xm), (xm = function(mm) {
-               var xm = "";
-               return am.Children.forEach(mm, (function(mm) {
-                 null != mm && (xm += mm)
-               })), xm
-             }(xm.children)) && (mm.children = xm), mm
- ... (11 more removed lines; see GitHub link above)
+             break;
+           case 5:
+             ms(pU);
+             break;
+           case 4:
+             Hh(UU, pU)
+         }
+       }
+ 
+       function ah(UU) {
+         UU.alternate = null, UU.child = null, UU.dependencies = null, UU.firstEffect = null, UU.lastEffect = null, UU.memoizedProps = null, UU.memoizedState = null, UU.pendingProps = null, UU.return = null, UU.updateQueue = null
+       }
+ 
+       function Eh(UU) {
+         return 5 === UU.tag || 3 === UU.tag || 4 === UU.tag
+       }
+ ... (72 more added lines; see GitHub link above)
```

#### 177. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3687` → after: `L7465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L7465) · [Before (L3687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3687)

```diff
-               null !== xm && (xm.selected = !0)
+               XU = XU.return
```

#### 178. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3690-L3707` → after: `L7469-L7538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7469-L7538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L7469-L7538) · [Before (L3690-L3707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3690-L3707)

```diff
- 
-           function cx(mm, xm) {
-             if (null != xm.dangerouslySetInnerHTML) throw Error(nm(91));
-             return Xm({}, xm, {
-               value: void 0,
-               defaultValue: void 0,
-               children: "" + mm._wrapperState.initialValue
-             })
-           }
- 
-           function Kx(mm, xm) {
-             var Qm = xm.value;
-             if (null == Qm) {
-               if (Qm = xm.children, xm = xm.defaultValue, null != Qm) {
-                 if (null != xm) throw Error(nm(92));
-                 if (Array.isArray(Qm)) {
- ... (2 more removed lines; see GitHub link above)
+           if (5 === cU.tag || 6 === cU.tag) {
+             UU: for (var HU = UU, sU = cU, hU = sU;;)
+               if (ph(HU, hU), null !== hU.child && 4 !== hU.tag) hU.child.return = hU, hU = hU.child;
+               else {
+                 if (hU === sU) break UU;
+                 for (; null === hU.sibling;) {
+                   if (null === hU.return || hU.return === sU) break UU;
+                   hU = hU.return
+                 }
+                 hU.sibling.return = hU.return, hU = hU.sibling
+               }EU ? (HU = aU, sU = cU.stateNode, 8 === HU.nodeType ? HU.parentNode.removeChild(sU) : HU.removeChild(sU)) : aU.removeChild(cU.stateNode)
+           }
+           else if (4 === cU.tag) {
+             if (null !== cU.child) {
+               aU = cU.stateNode.containerInfo, EU = !0, cU.child.return = cU, cU = cU.child;
+               continue
+ ... (54 more added lines; see GitHub link above)
```

#### 179. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3713-L3714` → after: `L7542-L7811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7542-L7811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L7542-L7811) · [Before (L3713-L3714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3713-L3714)

```diff
-             mm._wrapperState = {
-               initialValue: Cm(Qm)
+             return;
+           case 6:
+             if (null === pU.stateNode) throw Error(dU(162));
+             return void(pU.stateNode.nodeValue = pU.memoizedProps);
+           case 3:
+             return void((aU = pU.stateNode).hydrate && (aU.hydrate = !1, La(aU.containerInfo)));
+           case 13:
+             return null !== pU.memoizedState && (Ph = Vd(), Uh(pU.child, !0)), void hh(pU);
+           case 19:
+             return void hh(pU);
+           case 23:
+           case 24:
+             return void Uh(pU, null !== pU.memoizedState)
+         }
+         throw Error(dU(163))
+       }
+ ... (254 more added lines; see GitHub link above)
```

#### 180. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3718-L3738` → after: `L7818-L7827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7818-L7827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L7818-L7827) · [Before (L3718-L3738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3718-L3738)

```diff
-           function yx(mm, xm) {
-             var Qm = Cm(xm.value),
-               am = Cm(xm.defaultValue);
-             null != Qm && ((Qm = "" + Qm) !== mm.value && (mm.value = Qm), null == xm.defaultValue && mm.defaultValue !== Qm && (mm.defaultValue = Qm)), null != am && (mm.defaultValue = "" + am)
-           }
- 
-           function ex(mm) {
-             var xm = mm.textContent;
-             xm === mm._wrapperState.initialValue && "" !== xm && null !== xm && (mm.value = xm)
-           }
-           var Fx = "http://www.w3.org/1999/xhtml",
-             bx = "http://www.w3.org/2000/svg";
- 
-           function Vx(mm) {
-             switch (mm) {
-               case "svg":
- ... (5 more removed lines; see GitHub link above)
+       function DD(UU, pU) {
+         for (;;) {
+           var aU = Vh;
+           try {
+             if (Zd(), RH.current = ss, zH) {
+               for (var EU = IH.memoizedState; null !== EU;) {
+                 var cU = EU.queue;
+                 null !== cU && (cU.pending = null), EU = EU.next
+               }
+               zH = !1
```

#### 181. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3740-L3749` → after: `L7829-L7831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7829-L7831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L7829-L7831) · [Before (L3740-L3749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3740-L3749)

```diff
-           }
- 
-           function Dx(mm, xm) {
-             return null == mm || "http://www.w3.org/1999/xhtml" === mm ? Vx(xm) : "http://www.w3.org/2000/svg" === mm && "foreignObject" === xm ? "http://www.w3.org/1999/xhtml" : mm
-           }
-           var ux, Px, tx = (Px = function(mm, xm) {
-             if (mm.namespaceURI !== bx || "innerHTML" in mm) mm.innerHTML = xm;
-             else {
-               for ((ux = ux || document.createElement("div")).innerHTML = "<svg>" + xm.valueOf().toString() + "</svg>", xm = ux.firstChild; mm.firstChild;) mm.removeChild(mm.firstChild);
-               for (; xm.firstChild;) mm.appendChild(xm.firstChild)
+             if (PH = 0, xH = ZH = IH = null, BH = !1, nh.current = null, null === aU || null === aU.return) {
+               Th = 1, fh = pU, Vh = null;
+               break
```

#### 182. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3751-L3760` → after: `L7833-L7902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7833-L7902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L7833-L7902) · [Before (L3751-L3760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3751-L3760)

```diff
-           }, "undefined" !== typeof MSApp && MSApp.execUnsafeLocalFunction ? function(mm, xm, Qm, am) {
-             MSApp.execUnsafeLocalFunction((function() {
-               return Px(mm, xm)
-             }))
-           } : Px);
- 
-           function Jx(mm, xm) {
-             if (xm) {
-               var Qm = mm.firstChild;
-               if (Qm && Qm === mm.lastChild && 3 === Qm.nodeType) return void(Qm.nodeValue = xm)
+             UU: {
+               var XU = UU,
+                 dU = aU.return,
+                 HU = aU,
+                 sU = pU;
+               if (pU = bh, HU.flags |= 2048, HU.firstEffect = HU.lastEffect = null, null !== sU && "object" === typeof sU && "function" === typeof sU.then) {
+                 var hU = sU;
+                 if (0 === (2 & HU.mode)) {
+                   var DU = HU.alternate;
+                   DU ? (HU.updateQueue = DU.updateQueue, HU.memoizedState = DU.memoizedState, HU.lanes = DU.lanes) : (HU.updateQueue = null, HU.memoizedState = null)
+                 }
+                 var vU = 0 !== (1 & AH.current),
+                   AU = dU;
+                 do {
+                   var nU;
+                   if (nU = 13 === AU.tag) {
+ ... (54 more added lines; see GitHub link above)
```

#### 183. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3762-L3819` → after: `L7904-L8001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7904-L8001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L7904-L8001) · [Before (L3762-L3819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3762-L3819)

```diff
-             mm.textContent = xm
-           }
-           var Ax = {
-               animationIterationCount: !0,
-               borderImageOutset: !0,
-               borderImageSlice: !0,
-               borderImageWidth: !0,
-               boxFlex: !0,
-               boxFlexGroup: !0,
-               boxOrdinalGroup: !0,
-               columnCount: !0,
-               columns: !0,
-               flex: !0,
-               flexGrow: !0,
-               flexPositive: !0,
-               flexShrink: !0,
- ... (42 more removed lines; see GitHub link above)
+             VD(aU)
+           } catch (qU) {
+             pU = qU, Vh === aU && null !== aU && (Vh = aU = aU.return);
+             continue
+           }
+           break
+         }
+       }
+ 
+       function vD() {
+         var UU = Ah.current;
+         return Ah.current = ss, null === UU ? ss : UU
+       }
+ 
+       function AD(UU, pU) {
+         var aU = Mh;
+ ... (82 more added lines; see GitHub link above)
```

#### 184. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3821-L3852` → after: `L8003-L8021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8003-L8021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L8003-L8021) · [Before (L3821-L3852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3821-L3852)

```diff
-           }
-           Object.keys(Ax).forEach((function(mm) {
-             Zx.forEach((function(xm) {
-               xm = xm + mm.charAt(0).toUpperCase() + mm.substring(1), Ax[xm] = Ax[mm]
-             }))
-           }));
-           var Sx = Xm({
-             menuitem: !0
-           }, {
-             area: !0,
-             base: !0,
-             br: !0,
-             col: !0,
-             embed: !0,
-             hr: !0,
-             img: !0,
- ... (16 more removed lines; see GitHub link above)
+               var vU = 0,
+                 AU = -1,
+                 nU = -1,
+                 MU = 0,
+                 KU = 0,
+                 VU = HU,
+                 bU = null;
+               pU: for (;;) {
+                 for (var CU; VU !== sU || 0 !== XU && 3 !== VU.nodeType || (AU = vU + XU), VU !== hU || 0 !== DU && 3 !== VU.nodeType || (nU = vU + DU), 3 === VU.nodeType && (vU += VU.nodeValue.length), null !== (CU = VU.firstChild);) bU = VU, VU = CU;
+                 for (;;) {
+                   if (VU === HU) break pU;
+                   if (bU === sU && ++MU === XU && (AU = vU), bU === hU && ++KU === DU && (nU = vU), null !== (CU = VU.nextSibling)) break;
+                   bU = (VU = bU).parentNode
+                 }
+                 VU = CU
+               }
+ ... (3 more added lines; see GitHub link above)
```

#### 185. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3854` → after: `L8023-L8038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8023-L8038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L8023-L8038) · [Before (L3854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3854)

```diff
-               if (null != xm.style && "object" !== typeof xm.style) throw Error(nm(62))
+             } else sU = null;
+             sU = sU || {
+               start: 0,
+               end: 0
+             }
+           } else sU = null;
+           vX = {
+             focusedElem: HU,
+             selectionRange: sU
+           }, nE = !1, kh = null, oh = !1, zh = EU;
+           do {
+             try {
+               rD()
+             } catch (FU) {
+               if (null === zh) throw Error(dU(330));
+               RD(zh, FU), zh = zh.nextEffect
```

#### 186. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3856-L3871` → after: `L8040-L8078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8040-L8078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L8040-L8078) · [Before (L3856-L3871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3856-L3871)

```diff
-           }
- 
-           function rx(mm, xm) {
-             if (-1 === mm.indexOf("-")) return "string" === typeof xm.is;
-             switch (mm) {
-               case "annotation-xml":
-               case "color-profile":
-               case "font-face":
-               case "font-face-src":
-               case "font-face-uri":
-               case "font-face-format":
-               case "font-face-name":
-               case "missing-glyph":
-                 return !1;
-               default:
-                 return !0
+           } while (null !== zh);
+           kh = null, zh = EU;
+           do {
+             try {
+               for (HU = UU; null !== zh;) {
+                 var rU = zh.flags;
+                 if (16 & rU && Rp(zh.stateNode, ""), 128 & rU) {
+                   var TU = zh.alternate;
+                   if (null !== TU) {
+                     var fU = TU.ref;
+                     null !== fU && ("function" === typeof fU ? fU(null) : fU.current = null)
+                   }
+                 }
+                 switch (1038 & rU) {
+                   case 2:
+                     ch(zh), zh.flags &= -3;
+ ... (23 more added lines; see GitHub link above)
```

#### 187. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3874-L3884` → after: `L8090-L8198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8090-L8198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L8090-L8198) · [Before (L3874-L3884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3874-L3884)

```diff
- 
-           function dx(mm) {
-             return (mm = mm.target || mm.srcElement || window).correspondingUseElement && (mm = mm.correspondingUseElement), 3 === mm.nodeType ? mm.parentNode : mm
-           }
-           var sx = null,
-             Gx = null,
-             fx = null;
- 
-           function hx(mm) {
-             if (mm = eO(mm)) {
-               if ("function" !== typeof sx) throw Error(nm(280));
+           nE = !!DX, vX = DX = null, UU.current = aU, zh = EU;
+           do {
+             try {
+               for (rU = UU; null !== zh;) {
+                 var qU = zh.flags;
+                 if (36 & qU && Os(rU, zh.alternate, zh), 128 & qU) {
+                   TU = void 0;
+                   var lU = zh.ref;
+                   if (null !== lU) {
+                     var RU = zh.stateNode;
+                     zh.tag, TU = RU, "function" === typeof lU ? lU(TU) : lU.current = TU
+                   }
+                 }
+                 zh = zh.nextEffect
+               }
+             } catch (FU) {
+ ... (93 more added lines; see GitHub link above)
```

#### 188. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3886` → after: `L8200-L8207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8200-L8207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L8200-L8207) · [Before (L3886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3886)

```diff
-               xm && (xm = bO(xm), sx(mm.stateNode, mm.type, xm))
+               if ("function" === typeof aU.type.getDerivedStateFromError || "function" === typeof EU.componentDidCatch && (null === Yh || !Yh.has(EU))) {
+                 var cU = os(aU, UU = Qs(pU, UU), 1);
+                 if (Sd(aU, cU), cU = gh(), null !== (aU = Oh(aU, 1))) HE(aU, 1, cU), UD(aU, cU);
+                 else if ("function" === typeof EU.componentDidCatch && (null === Yh || !Yh.has(EU))) try {
+                   EU.componentDidCatch(pU, UU)
+                 } catch (XU) {}
+                 break
+               }
```

#### 189. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3888-L3938` → after: `L8209-L8278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8209-L8278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L8209-L8278) · [Before (L3888-L3938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3888-L3938)

```diff
-           }
- 
-           function Ux(mm) {
-             Gx ? fx ? fx.push(mm) : fx = [mm] : Gx = mm
-           }
- 
-           function Nx() {
-             if (Gx) {
-               var mm = Gx,
-                 xm = fx;
-               if (fx = Gx = null, hx(mm), xm)
-                 for (mm = 0; mm < xm.length; mm++) hx(xm[mm])
-             }
-           }
- 
-           function wx(mm, xm) {
- ... (35 more removed lines; see GitHub link above)
+             aU = aU.return
+           }
+       }
+ 
+       function FD(UU, pU, aU) {
+         var EU = UU.pingCache;
+         null !== EU && EU.delete(pU), pU = gh(), UU.pingedLanes |= UU.suspendedLanes & aU, Kh === UU && (bh & aU) === aU && (4 === Th || 3 === Th && (62914560 & bh) === bh && 500 > Vd() - Ph ? hD(UU, 0) : Rh |= aU), UD(UU, pU)
+       }
+ 
+       function PD(UU, pU) {
+         var aU = UU.stateNode;
+         null !== aU && aU.delete(pU), 0 === (pU = 0) && (0 === (2 & (pU = UU.mode)) ? pU = 1 : 0 === (4 & pU) ? pU = 99 === bd() ? 1 : 2 : (0 === Jh && (Jh = Wh), 0 === (pU = XE(62914560 & ~Jh)) && (pU = 4194304))), aU = gh(), null !== (UU = Oh(UU, pU)) && (HE(UU, pU, aU), UD(UU, … [truncated]
+       }
+ 
+       function ID(UU, pU, aU, EU) {
+         this.tag = UU, this.key = aU, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = pU, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, th … [truncated]
+ ... (54 more added lines; see GitHub link above)
```

#### 190. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3940-L3941` → after: `L8280-L8294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8280-L8294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L8280-L8294) · [Before (L3940-L3941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3940-L3941)

```diff
-               default:
-                 mm = !1
+               case zU:
+                 HU = 9;
+                 break UU;
+               case BU:
+                 HU = 11;
+                 break UU;
+               case NU:
+                 HU = 14;
+                 break UU;
+               case LU:
+                 HU = 16, EU = null;
+                 break UU;
+               case GU:
+                 HU = 22;
+                 break UU
```

#### 191. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3943-L3952` → after: `L8296-L8352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8296-L8352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L8296-L8352) · [Before (L3943-L3952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3943-L3952)

```diff
-             if (mm) return null;
-             if (Qm && "function" !== typeof Qm) throw Error(nm(231, xm, typeof Qm));
-             return Qm
-           }
-           var Wx = !1;
-           if (ym) try {
-             var jx = {};
-             Object.defineProperty(jx, "passive", {
-               get: function() {
-                 Wx = !0
+             throw Error(dU(130, null == UU ? UU : typeof UU, ""))
+         }
+         return (pU = ZD(HU, aU, pU, cU)).elementType = UU, pU.type = EU, pU.lanes = XU, pU
+       }
+ 
+       function YD(UU, pU, aU, EU) {
+         return (UU = ZD(7, UU, EU, pU)).lanes = aU, UU
+       }
+ 
+       function ND(UU, pU, aU, EU) {
+         return (UU = ZD(23, UU, EU, pU)).elementType = jU, UU.lanes = aU, UU
+       }
+ 
+       function LD(UU, pU, aU) {
+         return (UU = ZD(6, UU, null, pU)).lanes = aU, UU
+       }
+ ... (41 more added lines; see GitHub link above)
```

#### 192. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3954-L3956` → after: `L8354-L8356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8354-L8356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L8354-L8356) · [Before (L3954-L3956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3954-L3956)

```diff
-             }), window.addEventListener("test", jx, jx), window.removeEventListener("test", jx, jx)
-           } catch (Px) {
-             Wx = !1
+               sU = sU.return
+             } while (null !== sU);
+             throw Error(dU(171))
```

#### 193. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3958-L3964` → after: `L8358-L8418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8358-L8418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L8358-L8418) · [Before (L3958-L3964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3958-L3964)

```diff
- 
-           function qx(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
-             var cm = Array.prototype.slice.call(arguments, 3);
-             try {
-               xm.apply(Qm, cm)
-             } catch (Km) {
-               this.onError(Km)
+           if (1 === aU.tag) {
+             var hU = aU.type;
+             if (eX(hU)) {
+               aU = JX(aU, hU, sU);
+               break UU
+             }
+           }
+           aU = sU
+         }
+         else aU = LX;
+         return null === pU.context ? pU.context = aU : pU.pendingContext = aU, (pU = Gd(XU, HU)).payload = {
+           element: UU
+         }, null !== (EU = void 0 === EU ? null : EU) && (pU.callback = EU), Sd(cU, pU), wh(cU, HU, XU), HU
+       }
+ 
+       function eD(UU) {
+ ... (45 more added lines; see GitHub link above)
```

#### 194. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3967-L3990` → after: `L8421-L8427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8421-L8427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L8421-L8427) · [Before (L3967-L3990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3967-L3990)

```diff
-           var zx = !1,
-             Lx = null,
-             Cx = !1,
-             Rx = null,
-             Hx = {
-               onError: function(mm) {
-                 zx = !0, Lx = mm
-               }
-             };
- 
-           function mQ(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
-             zx = !1, Lx = null, qx.apply(Hx, arguments)
-           }
- 
-           function xQ(mm) {
-             var xm = mm,
- ... (8 more removed lines; see GitHub link above)
+           jD(pU, dU, UU, cU)
+         } else {
+           if (XU = aU._reactRootContainer = kD(aU, EU), dU = XU._internalRoot, "function" === typeof cU) {
+             var sU = cU;
+             cU = function() {
+               var UU = eD(dU);
+               sU.call(UU)
```

#### 195. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3994-L3998` → after: `L8430-L8481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8430-L8481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L8430-L8481) · [Before (L3994-L3998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L3994-L3998)

```diff
- 
-           function QQ(mm) {
-             if (13 === mm.tag) {
-               var xm = mm.memoizedState;
-               if (null === xm && (null !== (mm = mm.alternate) && (xm = mm.memoizedState)), null !== xm) return xm.dehydrated
+           dD((function() {
+             jD(pU, dU, UU, cU)
+           }))
+         }
+         return eD(dU)
+       }
+ 
+       function gD(UU, pU) {
+         var aU = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
+         if (!yD(pU)) throw Error(dU(200));
+         return iD(UU, pU, null, aU)
+       }
+       xh = function(UU, pU, aU) {
+         var EU = pU.lanes;
+         if (null !== UU)
+           if (UU.memoizedProps !== pU.pendingProps || SX.current) ns = !0;
+ ... (36 more added lines; see GitHub link above)
```

#### 196. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4000-L4004` → after: `L8483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L8483) · [Before (L4000-L4004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4000-L4004)

```diff
-             return null
-           }
- 
-           function aQ(mm) {
-             if (xQ(mm) !== mm) throw Error(nm(188))
+             ns = 0 !== (16384 & UU.flags)
```

#### 197. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4006-L4031` → after: `L8485-L8560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8485-L8560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L8485-L8560) · [Before (L4006-L4031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4006-L4031)

```diff
- 
-           function XQ(mm) {
-             if (mm = function(mm) {
-                 var xm = mm.alternate;
-                 if (!xm) {
-                   if (null === (xm = xQ(mm))) throw Error(nm(188));
-                   return xm !== mm ? null : mm
-                 }
-                 for (var Qm = mm, am = xm;;) {
-                   var Xm = Qm.return;
-                   if (null === Xm) break;
-                   var Om = Xm.alternate;
-                   if (null === Om) {
-                     if (null !== (am = Xm.return)) {
-                       Qm = am;
-                       continue
- ... (10 more removed lines; see GitHub link above)
+         else ns = !1;
+         switch (pU.lanes = 0, pU.tag) {
+           case 2:
+             if (EU = pU.type, null !== UU && (UU.alternate = null, pU.alternate = null, pU.flags |= 2), UU = pU.pendingProps, cU = jX(pU, GX.current), Bd(pU, aU), cU = NH(null, pU, EU, UU, cU, aU), pU.flags |= 1, "object" === typeof cU && null !== cU && "function" === typeof cU.r … [truncated]
+               if (pU.tag = 1, pU.memoizedState = null, pU.updateQueue = null, eX(EU)) {
+                 var XU = !0;
+                 yX(pU)
+               } else XU = !1;
+               pU.memoizedState = null !== cU.state && void 0 !== cU.state ? cU.state : null, Nd(pU);
+               var HU = EU.getDerivedStateFromProps;
+               "function" === typeof HU && td(pU, EU, HU, UU), cU.updater = Jd, pU.stateNode = cU, cU._reactInternals = pU, gd(pU, EU, UU, aU), pU = Ws(null, pU, EU, !0, XU, aU)
+             } else pU.tag = 0, Ms(null, pU, cU, aU), pU = pU.child;
+             return pU;
+           case 16:
+             cU = pU.elementType;
+             UU: {
+ ... (60 more added lines; see GitHub link above)
```

#### 198. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4033-L4042` → after: `L8562-L8572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8562-L8572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L8562-L8572) · [Before (L4033-L4042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4033-L4042)

```diff
-                   if (Qm.return !== am.return) Qm = Xm, am = Om;
-                   else {
-                     for (var gm = !1, Ym = Xm.child; Ym;) {
-                       if (Ym === Qm) {
-                         gm = !0, Qm = Xm, am = Om;
-                         break
-                       }
-                       if (Ym === am) {
-                         gm = !0, am = Xm, Qm = Om;
-                         break
+                 } else
+                   for (null !== (sU = pU.child) && (sU.return = pU); null !== sU;) {
+                     var hU = sU.dependencies;
+                     if (null !== hU) {
+                       HU = sU.child;
+                       for (var DU = hU.firstContext; null !== DU;) {
+                         if (DU.context === EU && 0 !== (DU.observedBits & XU)) {
+                           1 === sU.tag && ((DU = Gd(-1, aU & -aU)).tag = 2, Sd(sU, DU)), sU.lanes |= aU, null !== (DU = sU.alternate) && (DU.lanes |= aU), zd(sU.return, aU), hU.lanes |= aU;
+                           break
+                         }
+                         DU = DU.next
```

#### 199. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4044-L4047` → after: `L8574-L8577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8574-L8577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L8574-L8577) · [Before (L4044-L4047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4044-L4047)

```diff
-                       Ym = Ym.sibling
-                     }
-                     if (!gm) {
-                       for (Ym = Om.child; Ym;) {
+                     } else HU = 10 === sU.tag && sU.type === pU.type ? null : sU.child;
+                     if (null !== HU) HU.return = sU;
+                     else
+                       for (HU = sU; null !== HU;) {
```

#### 200. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4049` → after: `L8579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L8579) · [Before (L4049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4049)

```diff
-                           gm = !0, Qm = Om, am = Xm;
+                           HU = null;
```

#### 201. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4052-L4053` → after: `L8582-L8583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8582-L8583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L8582-L8583) · [Before (L4052-L4053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4052-L4053)

```diff
-                         if (Ym === am) {
-                           gm = !0, am = Om, Qm = Xm;
+                         if (null !== (sU = HU.sibling)) {
+                           sU.return = HU.return, HU = sU;
```

#### 202. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4056` → after: `L8586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L8586) · [Before (L4056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4056)

```diff
-                         Ym = Ym.sibling
+                         HU = HU.return
```

#### 203. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4058-L4059` → after: `L8588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L8588) · [Before (L4058-L4059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4058-L4059)

```diff
-                       if (!gm) throw Error(nm(189))
-                     }
+                     sU = HU
```

#### 204. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4061-L4073` → after: `L8590-L8639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8590-L8639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L8590-L8639) · [Before (L4061-L4073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4061-L4073)

```diff
-                   if (Qm.alternate !== am) throw Error(nm(190))
-                 }
-                 if (3 !== Qm.tag) throw Error(nm(188));
-                 return Qm.stateNode.current === Qm ? mm : xm
-               }(mm), !mm) return null;
-             for (var xm = mm;;) {
-               if (5 === xm.tag || 6 === xm.tag) return xm;
-               if (xm.child) xm.child.return = xm, xm = xm.child;
-               else {
-                 if (xm === mm) break;
-                 for (; !xm.sibling;) {
-                   if (!xm.return || xm.return === mm) return null;
-                   xm = xm.return
+               Ms(UU, pU, cU.children, aU),
+               pU = pU.child
+             }
+             return pU;
+           case 9:
+             return cU = pU.type, EU = (XU = pU.pendingProps).children, Bd(pU, aU), EU = EU(cU = ud(cU, XU.unstable_observedBits)), pU.flags |= 1, Ms(UU, pU, EU, aU), pU.child;
+           case 14:
+             return XU = ld(cU = pU.type, pU.pendingProps), Vs(UU, pU, cU, XU = ld(cU.type, XU), EU, aU);
+           case 15:
+             return bs(UU, pU, pU.type, pU.pendingProps, EU, aU);
+           case 17:
+             return EU = pU.type, cU = pU.pendingProps, cU = pU.elementType === EU ? cU : ld(EU, cU), null !== UU && (UU.alternate = null, pU.alternate = null, pU.flags |= 2), pU.tag = 1, eX(EU) ? (UU = !0, yX(pU)) : UU = !1, Bd(pU, aU), kd(pU, EU, cU), gd(pU, EU, cU, aU), Ws(null … [truncated]
+           case 19:
+             return Ns(UU, pU, aU);
+           case 23:
+           case 24:
+ ... (34 more added lines; see GitHub link above)
```

#### 205. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4079-L4084` → after: `L8699-L8774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8699-L8774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L8699-L8774) · [Before (L4079-L4084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4079-L4084)

```diff
-           }
- 
-           function OQ(mm, xm) {
-             for (var Qm = mm.alternate; null !== xm;) {
-               if (xm === mm || xm === Qm) return !0;
-               xm = xm.return
+           },
+           findHostInstancesForRefresh: null,
+           scheduleRefresh: null,
+           scheduleRoot: null,
+           setRefreshHandler: null,
+           getCurrentFiber: null
+         };
+       if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
+         var Uv = __REACT_DEVTOOLS_GLOBAL_HOOK__;
+         if (!Uv.isDisabled && Uv.supportsFiber) try {
+           oX = Uv.inject(OD), gX = Uv
+         } catch (qp) {}
+       }
+       pU.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = mD, pU.createPortal = gD, pU.findDOMNode = function(UU) {
+         if (null == UU) return null;
+         if (1 === UU.nodeType) return UU;
+ ... (60 more added lines; see GitHub link above)
```

#### 206. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4086-L4104` → after: `L8776-L8856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8776-L8856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L8776-L8856) · [Before (L4086-L4104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4086-L4104)

```diff
-             return !1
-           }
-           var nQ, gQ, YQ, vQ, cQ = !1,
-             KQ = [],
-             yQ = null,
-             eQ = null,
-             FQ = null,
-             bQ = new Map,
-             VQ = new Map,
-             DQ = [],
-             uQ = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ") … [truncated]
- 
-           function PQ(mm, xm, Qm, am, Xm) {
-             return {
-               blockedOn: mm,
-               domEventName: xm,
- ... (3 more removed lines; see GitHub link above)
+           };
+         aU = function(UU) {
+           null !== hU ? setTimeout(aU, 0, UU) : (hU = UU, setTimeout(vU, 0))
+         }, EU = function(UU, pU) {
+           DU = setTimeout(UU, pU)
+         }, cU = function() {
+           clearTimeout(DU)
+         }, pU.unstable_shouldYield = function() {
+           return !1
+         }, XU = pU.unstable_forceFrameRate = function() {}
+       } else {
+         var AU = window.setTimeout,
+           nU = window.clearTimeout;
+         if ("undefined" !== typeof console) {
+           var MU = window.cancelAnimationFrame;
+           "function" !== typeof window.requestAnimationFrame && console.error("This browser doesn't support requestAnimationFrame. Make sure that you load a polyfill in older browsers. https://reactjs.org/link/react-polyfills"), "function" !== typeof MU && console.error("This bro … [truncated]
+ ... (65 more added lines; see GitHub link above)
```

#### 207. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4107-L4129` → after: `L8859-L8893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8859-L8893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L8859-L8893) · [Before (L4107-L4129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4107-L4129)

```diff
- 
-           function tQ(mm, xm) {
-             switch (mm) {
-               case "focusin":
-               case "focusout":
-                 yQ = null;
-                 break;
-               case "dragenter":
-               case "dragleave":
-                 eQ = null;
-                 break;
-               case "mouseover":
-               case "mouseout":
-                 FQ = null;
-                 break;
-               case "pointerover":
- ... (7 more removed lines; see GitHub link above)
+           return pU
+         }
+         return null
+       }
+ 
+       function RU(UU, pU) {
+         var aU = UU.sortIndex - pU.sortIndex;
+         return 0 !== aU ? aU : UU.id - pU.id
+       }
+       var FU = [],
+         PU = [],
+         IU = 1,
+         ZU = null,
+         xU = 3,
+         zU = !1,
+         BU = !1,
+ ... (19 more added lines; see GitHub link above)
```

#### 208. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4132-L4133` → after: `L8897-L8908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8897-L8908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L8897-L8908) · [Before (L4132-L4133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4132-L4133)

```diff
-           function JQ(mm, xm, Qm, am, Xm, Om) {
-             return null === mm || mm.nativeEvent !== Om ? (mm = PQ(xm, Qm, am, Xm, Om), null !== xm && (null !== (xm = eO(xm)) && gQ(xm)), mm) : (mm.eventSystemFlags |= am, xm = mm.targetContainers, null !== Xm && -1 === xm.indexOf(Xm) && xm.push(Xm), mm)
+       function LU(UU, aU) {
+         BU = !1, uU && (uU = !1, cU()), zU = !0;
+         var XU = xU;
+         try {
+           for (YU(aU), ZU = qU(FU); null !== ZU && (!(ZU.expirationTime > aU) || UU && !pU.unstable_shouldYield());) {
+             var dU = ZU.callback;
+             if ("function" === typeof dU) {
+               ZU.callback = null, xU = ZU.priorityLevel;
+               var HU = dU(ZU.expirationTime <= aU);
+               aU = pU.unstable_now(), "function" === typeof HU ? ZU.callback = HU : ZU === qU(FU) && lU(FU), YU(aU)
+             } else lU(FU);
+             ZU = qU(FU)
```

#### 209. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4135-L4149` → after: `L8910-L8998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8910-L8998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L8910-L8998) · [Before (L4135-L4149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4135-L4149)

```diff
- 
-           function AQ(mm) {
-             var xm = yO(mm.target);
-             if (null !== xm) {
-               var Qm = xQ(xm);
-               if (null !== Qm)
-                 if (13 === (xm = Qm.tag)) {
-                   if (null !== (xm = QQ(Qm))) return mm.blockedOn = xm, void vQ(mm.lanePriority, (function() {
-                     Om.unstable_runWithPriority(mm.priority, (function() {
-                       YQ(Qm)
-                     }))
-                   }))
-                 } else if (3 === xm && Qm.stateNode.hydrate) return void(mm.blockedOn = 3 === Qm.tag ? Qm.stateNode.containerInfo : null)
-             }
-             mm.blockedOn = null
+           if (null !== ZU) var sU = !0;
+           else {
+             var hU = qU(PU);
+             null !== hU && EU(NU, hU.startTime - aU), sU = !1
+           }
+           return sU
+         } finally {
+           ZU = null, xU = XU, zU = !1
+         }
+       }
+       var GU = XU;
+       pU.unstable_IdlePriority = 5, pU.unstable_ImmediatePriority = 1, pU.unstable_LowPriority = 4, pU.unstable_NormalPriority = 3, pU.unstable_Profiling = null, pU.unstable_UserBlockingPriority = 2, pU.unstable_cancelCallback = function(UU) {
+         UU.callback = null
+       }, pU.unstable_continueExecution = function() {
+         BU || zU || (BU = !0, aU(LU))
+       }, pU.unstable_getCurrentPriorityLevel = function() {
+ ... (73 more added lines; see GitHub link above)
```

#### 210. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4151-L4157` → after: `L9000-L9290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R9000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L9000-L9290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L9000-L9290) · [Before (L4151-L4157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4151-L4157)

```diff
- 
-           function ZQ(mm) {
-             if (null !== mm.blockedOn) return !1;
-             for (var xm = mm.targetContainers; 0 < xm.length;) {
-               var Qm = na(mm.domEventName, mm.eventSystemFlags, xm[0], mm.nativeEvent);
-               if (null !== Qm) return null !== (xm = eO(Qm)) && gQ(xm), mm.blockedOn = Qm, !1;
-               xm.shift()
+         }
+       }
+     }, , (UU, pU, aU) => {
+       aU.r(pU), aU.d(pU, {
+         canSearchBrowserSettings: () => RU,
+         compliance: () => QU,
+         featureFlags: () => eU,
+         getBrowserDebugInfo: () => rU,
+         getBrowserFamily: () => pp,
+         getBrowserName: () => TU,
+         getBrowserVersion: () => fU,
+         getDeviceDefaultPixelScale: () => kU,
+         getGamePlatformScope: () => IU,
+         getGpuVendor: () => ap,
+         getOperatingSystem: () => ZU,
+         getOperatingSystemVersion: () => qU,
+ ... (275 more added lines; see GitHub link above)
```

#### 211. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4159-L4160` → after: `L9292-L9296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R9292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L9292-L9296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L9292-L9296) · [Before (L4159-L4160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4159-L4160)

```diff
-             return !0
-           }
+             const XU = pU + aU[0],
+               dU = UU[XU];
+             return dU ? cU = dU : (cU = Dp.kGdYVv(cU), UU[XU] = cU), cU
+           }, Dp(UU, pU)
+         }
```

#### 212. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4162-L4163` → after: `L9298-L9310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R9298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L9298-L9310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L9298-L9310) · [Before (L4162-L4163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4162-L4163)

```diff
-           function kQ(mm, xm, Qm) {
-             ZQ(mm) && Qm.delete(xm)
+         function vp() {
+           const UU = ["ody0u2TSD2PV", "ndeXmZeZwwPcALHO", "ntiYmZa2rNvIvhrN", "ndu0mtK2ne92qKnczG", "mJGZntiWnw54EfjUCW", "ntDuBKz3s20", "mZC5oda4nenxzKPIza", "mtuYExPbsurH", "mJeWnZHpvK5LBLu"];
+           return (vp = function() {
+             return UU
+           })()
+         }! function(UU) {
+           const pU = Dp,
+             aU = UU();
+           for (;;) try {
+             if (827390 === -parseInt(pU(164)) / 1 * (-parseInt(pU(168)) / 2) + parseInt(pU(165)) / 3 + parseInt(pU(162)) / 4 + -parseInt(pU(163)) / 5 + parseInt(pU(170)) / 6 + -parseInt(pU(169)) / 7 * (parseInt(pU(166)) / 8) + -parseInt(pU(167)) / 9) break;
+             aU.push(aU.shift())
+           } catch (EU) {
+             aU.push(aU.shift())
```

#### 213. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4165-L4181` → after: `L9312-L9319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R9312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L9312-L9319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L9312-L9319) · [Before (L4165-L4181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4165-L4181)

```diff
- 
-           function oQ() {
-             for (cQ = !1; 0 < KQ.length;) {
-               var mm = KQ[0];
-               if (null !== mm.blockedOn) {
-                 null !== (mm = eO(mm.blockedOn)) && nQ(mm);
-                 break
-               }
-               for (var xm = mm.targetContainers; 0 < xm.length;) {
-                 var Qm = na(mm.domEventName, mm.eventSystemFlags, xm[0], mm.nativeEvent);
-                 if (null !== Qm) {
-                   mm.blockedOn = Qm;
-                   break
-                 }
-                 xm.shift()
-               }
- ... (1 more removed lines; see GitHub link above)
+         }(vp);
+         const Ap = UU => {
+             var pU;
+             UU = null !== (pU = UU) && void 0 !== pU ? pU : "";
+             let aU = "";
+             for (let cU = 0; cU < 10; cU++) {
+               var EU;
+               aU += (null !== (EU = UU[cU]) && void 0 !== EU ? EU : cU.toString()).charCodeAt(0).toString(32)
```

#### 214. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4183-L4184` → after: `L9321-L9611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R9321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L9321-L9611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L9321-L9611) · [Before (L4183-L4184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4183-L4184)

```diff
-             null !== yQ && ZQ(yQ) && (yQ = null), null !== eQ && ZQ(eQ) && (eQ = null), null !== FQ && ZQ(FQ) && (FQ = null), bQ.forEach(kQ), VQ.forEach(kQ)
-           }
+             return aU
+           },
+           np = aU(956).shouldUseUkPrivacyPolicy;
+         QU = Ap(nU.siteUsed) + "_" + Ap(nU.subsiteUsed) + "_" + (np() ? "eu-gdpr" : "non-eu") + "_secure=" + window.isSecureContext
+       }
+     }, , , , , , function(UU) {
+       UU.exports = function(UU) {
+         var pU = {};
+ 
+         function aU(EU) {
+           if (pU[EU]) return pU[EU].exports;
+           var cU = pU[EU] = {
+             i: EU,
+             l: !1,
+             exports: {}
+           };
+ ... (275 more added lines; see GitHub link above)
```

#### 215. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4187` → after: `L9614-L9617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R9614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L9614-L9617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L9614-L9617) · [Before (L4187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4187)

```diff
-             mm.blockedOn === xm && (mm.blockedOn = null, cQ || (cQ = !0, Om.unstable_scheduleCallback(Om.unstable_NormalPriority, oQ)))
+             for (var aU = 0; aU < pU.length; aU++) {
+               var EU = pU[aU];
+               EU.enumerable = EU.enumerable || !1, EU.configurable = !0, "value" in EU && (EU.writable = !0), Object.defineProperty(UU, EU.key, EU)
+             }
```

#### 216. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4189-L4198` → after: `L9619-L9630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R9619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L9619-L9630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L9619-L9630) · [Before (L4189-L4198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4189-L4198)

```diff
- 
-           function TQ(mm) {
-             function xm(xm) {
-               return SQ(xm, mm)
-             }
-             if (0 < KQ.length) {
-               SQ(KQ[0], mm);
-               for (var Qm = 1; Qm < KQ.length; Qm++) {
-                 var am = KQ[Qm];
-                 am.blockedOn === mm && (am.blockedOn = null)
+           var HU = function() {
+             function UU() {}
+             var pU, aU, EU;
+             return UU.getParser = function(UU, pU) {
+               if (void 0 === pU && (pU = !1), "string" != typeof UU) throw new Error("UserAgent should be a string");
+               return new cU.default(UU, pU)
+             }, UU.parse = function(UU) {
+               return new cU.default(UU).getResult()
+             }, pU = UU, EU = [{
+               key: "BROWSER_MAP",
+               get: function() {
+                 return XU.BROWSER_MAP
```

#### 217. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4200-L4299` → after: `L9632-L9657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R9632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L9632-L9657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L9632-L9657) · [Before (L4200-L4299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4200-L4299)

```diff
-             }
-             for (null !== yQ && SQ(yQ, mm), null !== eQ && SQ(eQ, mm), null !== FQ && SQ(FQ, mm), bQ.forEach(xm), VQ.forEach(xm), Qm = 0; Qm < DQ.length; Qm++)(am = DQ[Qm]).blockedOn === mm && (am.blockedOn = null);
-             for (; 0 < DQ.length && null === (Qm = DQ[0]).blockedOn;) AQ(Qm), null === Qm.blockedOn && DQ.shift()
-           }
- 
-           function rQ(mm, xm) {
-             var Qm = {};
-             return Qm[mm.toLowerCase()] = xm.toLowerCase(), Qm["Webkit" + mm] = "webkit" + xm, Qm["Moz" + mm] = "moz" + xm, Qm
-           }
-           var dQ = {
-               animationend: rQ("Animation", "AnimationEnd"),
-               animationiteration: rQ("Animation", "AnimationIteration"),
-               animationstart: rQ("Animation", "AnimationStart"),
-               transitionend: rQ("Transition", "TransitionEnd")
-             },
-             sQ = {},
- ... (84 more removed lines; see GitHub link above)
+             }, {
+               key: "ENGINE_MAP",
+               get: function() {
+                 return XU.ENGINE_MAP
+               }
+             }, {
+               key: "OS_MAP",
+               get: function() {
+                 return XU.OS_MAP
+               }
+             }, {
+               key: "PLATFORMS_MAP",
+               get: function() {
+                 return XU.PLATFORMS_MAP
+               }
+             }], (aU = null) && dU(pU.prototype, aU), EU && dU(pU, EU), UU
+ ... (10 more added lines; see GitHub link above)
```

#### 218. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4302-L4328` → after: `L9660-L9661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R9660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L9660-L9661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L9660-L9661) · [Before (L4302-L4328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4302-L4328)

```diff
-             for (var xm = [], Qm = 0; 31 > Qm; Qm++) xm.push(mm);
-             return xm
-           }
- 
-           function LQ(mm, xm, Qm) {
-             mm.pendingLanes |= xm;
-             var am = xm - 1;
-             mm.suspendedLanes &= am, mm.pingedLanes &= am, (mm = mm.eventTimes)[xm = 31 - CQ(xm)] = Qm
-           }
-           var CQ = Math.clz32 ? Math.clz32 : function(mm) {
-               return 0 === mm ? 32 : 31 - (RQ(mm) / HQ | 0) | 0
-             },
-             RQ = Math.log,
-             HQ = Math.LN2;
-           var ma = Om.unstable_UserBlockingPriority,
-             xa = Om.unstable_runWithPriority,
- ... (11 more removed lines; see GitHub link above)
+             return UU && UU.__esModule ? UU : {
+               default: UU
```

#### 219. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4331-L4364` → after: `L9664-L9768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R9664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L9664-L9768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L9664-L9768) · [Before (L4331-L4364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4331-L4364)

```diff
- 
-           function Xa(mm, xm, Qm, am) {
-             xa(ma, Oa.bind(null, mm, xm, Qm, am))
-           }
- 
-           function Oa(mm, xm, Qm, am) {
-             var Xm;
-             if (Qa)
-               if ((Xm = 0 === (4 & xm)) && 0 < KQ.length && -1 < uQ.indexOf(mm)) mm = PQ(null, mm, xm, Qm, am), KQ.push(mm);
-               else {
-                 var Om = na(mm, xm, Qm, am);
-                 if (null === Om) Xm && tQ(mm, am);
-                 else {
-                   if (Xm) {
-                     if (-1 < uQ.indexOf(mm)) return mm = PQ(Om, mm, xm, Qm, am), void KQ.push(mm);
-                     if (function(mm, xm, Qm, am, Xm) {
- ... (18 more removed lines; see GitHub link above)
+           var hU = function() {
+             function UU(UU, pU) {
+               if (void 0 === pU && (pU = !1), null == UU || "" === UU) throw new Error("UserAgent parameter can't be empty");
+               this._ua = UU, this.parsedResult = {}, !0 !== pU && this.parse()
+             }
+             var pU = UU.prototype;
+             return pU.getUA = function() {
+               return this._ua
+             }, pU.test = function(UU) {
+               return UU.test(this._ua)
+             }, pU.parseBrowser = function() {
+               var UU = this;
+               this.parsedResult.browser = {};
+               var pU = HU.default.find(EU.default, (function(pU) {
+                 if ("function" == typeof pU.test) return pU.test(UU);
+                 if (pU.test instanceof Array) return pU.test.some((function(pU) {
+ ... (89 more added lines; see GitHub link above)
```

#### 220. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4367-L4382` → after: `L9771-L9776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R9771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L9771-L9776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L9771-L9776) · [Before (L4367-L4382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4367-L4382)

```diff
-           }
- 
-           function na(mm, xm, Qm, am) {
-             var Xm = dx(am);
-             if (null !== (Xm = yO(Xm))) {
-               var Om = xQ(Xm);
-               if (null === Om) Xm = null;
-               else {
-                 var nm = Om.tag;
-                 if (13 === nm) {
-                   if (null !== (Xm = QQ(Om))) return Xm;
-                   Xm = null
-                 } else if (3 === nm) {
-                   if (Om.stateNode.hydrate) return 3 === Om.tag ? Om.stateNode.containerInfo : null;
-                   Xm = null
-                 } else Om !== Xm && (Xm = null)
+               if (XU > 0) {
+                 var AU = Object.keys(cU),
+                   nU = HU.default.find(AU, (function(UU) {
+                     return pU.isBrowser(UU, !0)
+                   }));
+                 if (void 0 !== nU) return this.compareVersion(cU[nU])
```

#### 221. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4384-L4443` → after: `L9778-L9810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R9778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L9778-L9810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L9778-L9810) · [Before (L4384-L4443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4384-L4443)

```diff
-             }
-             return iX(mm, xm, am, Xm, Qm), null
-           }
-           var ga = null,
-             Ya = null,
-             va = null;
- 
-           function ca() {
-             if (va) return va;
-             var mm, xm, Qm = Ya,
-               am = Qm.length,
-               Xm = "value" in ga ? ga.value : ga.textContent,
-               Om = Xm.length;
-             for (mm = 0; mm < am && Qm[mm] === Xm[mm]; mm++);
-             var nm = am - mm;
-             for (xm = 1; xm <= nm && Qm[am - xm] === Xm[Om - xm]; xm++);
- ... (44 more removed lines; see GitHub link above)
+             }, pU.isBrowser = function(UU, pU) {
+               void 0 === pU && (pU = !1);
+               var aU = this.getBrowserName().toLowerCase(),
+                 EU = UU.toLowerCase(),
+                 cU = HU.default.getBrowserTypeByAlias(EU);
+               return pU && cU && (EU = cU.toLowerCase()), EU === aU
+             }, pU.compareVersion = function(UU) {
+               var pU = [0],
+                 aU = UU,
+                 EU = !1,
+                 cU = this.getBrowserVersion();
+               if ("string" == typeof cU) return ">" === UU[0] || "<" === UU[0] ? (aU = UU.substr(1), "=" === UU[1] ? (EU = !0, aU = UU.substr(2)) : pU = [], ">" === UU[0] ? pU.push(1) : pU.push(-1)) : "=" === UU[0] ? aU = UU.substr(1) : "~" === UU[0] && (EU = !0, aU = UU.substr(1 … [truncated]
+             }, pU.isOS = function(UU) {
+               return this.getOSName(!0) === String(UU).toLowerCase()
+             }, pU.isPlatform = function(UU) {
+               return this.getPlatformType(!0) === String(UU).toLowerCase()
+ ... (17 more added lines; see GitHub link above)
```

#### 222. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4445-L4472` → after: `L9812-L9820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R9812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L9812-L9820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L9812-L9820) · [Before (L4445-L4472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4445-L4472)

```diff
-             Pa = Fa(ua),
-             ta = Xm({}, ua, {
-               view: 0,
-               detail: 0
-             }),
-             Ja = Fa(ta),
-             Aa = Xm({}, ta, {
-               screenX: 0,
-               screenY: 0,
-               clientX: 0,
-               clientY: 0,
-               pageX: 0,
-               pageY: 0,
-               ctrlKey: 0,
-               shiftKey: 0,
-               altKey: 0,
- ... (12 more removed lines; see GitHub link above)
+             XU = /version\/(\d+(\.?_?\d+)+)/i,
+             dU = [{
+               test: [/googlebot/i],
+               describe: function(UU) {
+                 var pU = {
+                     name: "Googlebot"
+                   },
+                   aU = cU.default.getFirstMatch(/googlebot\/(\d+(\.\d+))/i, UU) || cU.default.getFirstMatch(XU, UU);
+                 return aU && (pU.version = aU), pU
```

#### 223. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4474-L4489` → after: `L9822-L9829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R9822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L9822-L9829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L9822-L9829) · [Before (L4474-L4489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4474-L4489)

```diff
-             }),
-             Za = Fa(Aa),
-             ka = Fa(Xm({}, Aa, {
-               dataTransfer: 0
-             })),
-             oa = Fa(Xm({}, ta, {
-               relatedTarget: 0
-             })),
-             Sa = Fa(Xm({}, ua, {
-               animationName: 0,
-               elapsedTime: 0,
-               pseudoElement: 0
-             })),
-             Ta = Xm({}, ua, {
-               clipboardData: function(mm) {
-                 return "clipboardData" in mm ? mm.clipboardData : window.clipboardData
+             }, {
+               test: [/opera/i],
+               describe: function(UU) {
+                 var pU = {
+                     name: "Opera"
+                   },
+                   aU = cU.default.getFirstMatch(XU, UU) || cU.default.getFirstMatch(/(?:opera)[\s/](\d+(\.?_?\d+)+)/i, UU);
+                 return aU && (pU.version = aU), pU
```

#### 224. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4491-L4587` → after: `L9831-L9838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R9831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L9831-L9838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L9831-L9838) · [Before (L4491-L4587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4491-L4587)

```diff
-             }),
-             ra = Fa(Ta),
-             da = Fa(Xm({}, ua, {
-               data: 0
-             })),
-             sa = {
-               Esc: "Escape",
-               Spacebar: " ",
-               Left: "ArrowLeft",
-               Up: "ArrowUp",
-               Right: "ArrowRight",
-               Down: "ArrowDown",
-               Del: "Delete",
-               Win: "OS",
-               Menu: "ContextMenu",
-               Apps: "ContextMenu",
- ... (81 more removed lines; see GitHub link above)
+             }, {
+               test: [/opr\/|opios/i],
+               describe: function(UU) {
+                 var pU = {
+                     name: "Opera"
+                   },
+                   aU = cU.default.getFirstMatch(/(?:opr|opios)[\s/](\S+)/i, UU) || cU.default.getFirstMatch(XU, UU);
+                 return aU && (pU.version = aU), pU
```

#### 225. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4589-L4707` → after: `L9840-L9847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R9840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L9840-L9847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L9840-L9847) · [Before (L4589-L4707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4589-L4707)

```diff
-             }),
-             wa = Fa(Na),
-             Ia = Fa(Xm({}, Aa, {
-               pointerId: 0,
-               width: 0,
-               height: 0,
-               pressure: 0,
-               tangentialPressure: 0,
-               tiltX: 0,
-               tiltY: 0,
-               twist: 0,
-               pointerType: 0,
-               isPrimary: 0
-             })),
-             Ea = Fa(Xm({}, ta, {
-               touches: 0,
- ... (103 more removed lines; see GitHub link above)
+             }, {
+               test: [/SamsungBrowser/i],
+               describe: function(UU) {
+                 var pU = {
+                     name: "Samsung Internet for Android"
+                   },
+                   aU = cU.default.getFirstMatch(XU, UU) || cU.default.getFirstMatch(/(?:SamsungBrowser)[\s/](\d+(\.?_?\d+)+)/i, UU);
+                 return aU && (pU.version = aU), pU
```

#### 226. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4709-L4728` → after: `L9849-L9856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R9849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L9849-L9856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L9849-L9856) · [Before (L4709-L4728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4709-L4728)

```diff
-               vX = cX
-             } else vX = !1;
-             YX = vX && (!document.documentMode || 9 < document.documentMode)
-           }
- 
-           function yX() {
-             aX && (aX.detachEvent("onpropertychange", eX), XX = aX = null)
-           }
- 
-           function eX(mm) {
-             if ("value" === mm.propertyName && nX(XX)) {
-               var xm = [];
-               if (QX(xm, XX, mm, dx(mm)), mm = OX, px) mm(xm);
-               else {
-                 px = !0;
-                 try {
- ... (4 more removed lines; see GitHub link above)
+             }, {
+               test: [/Whale/i],
+               describe: function(UU) {
+                 var pU = {
+                     name: "NAVER Whale Browser"
+                   },
+                   aU = cU.default.getFirstMatch(XU, UU) || cU.default.getFirstMatch(/(?:whale)[\s/](\d+(?:\.\d+)+)/i, UU);
+                 return aU && (pU.version = aU), pU
```

#### 227. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4730-L4777` → after: `L9858-L9865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R9858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L9858-L9865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L9858-L9865) · [Before (L4730-L4777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4730-L4777)

```diff
-             }
-           }
- 
-           function FX(mm, xm, Qm) {
-             "focusin" === mm ? (yX(), XX = Qm, (aX = xm).attachEvent("onpropertychange", eX)) : "focusout" === mm && yX()
-           }
- 
-           function bX(mm) {
-             if ("selectionchange" === mm || "keyup" === mm || "keydown" === mm) return nX(XX)
-           }
- 
-           function VX(mm, xm) {
-             if ("click" === mm) return nX(xm)
-           }
- 
-           function DX(mm, xm) {
- ... (32 more removed lines; see GitHub link above)
+             }, {
+               test: [/MZBrowser/i],
+               describe: function(UU) {
+                 var pU = {
+                     name: "MZ Browser"
+                   },
+                   aU = cU.default.getFirstMatch(/(?:MZBrowser)[\s/](\d+(?:\.\d+)+)/i, UU) || cU.default.getFirstMatch(XU, UU);
+                 return aU && (pU.version = aU), pU
```

#### 228. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4779-L4787` → after: `L9867-L9874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R9867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L9867-L9874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L9867-L9874) · [Before (L4779-L4787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4779-L4787)

```diff
-               mm: {
-                 for (; am;) {
-                   if (am.nextSibling) {
-                     am = am.nextSibling;
-                     break mm
-                   }
-                   am = am.parentNode
-                 }
-                 am = void 0
+             }, {
+               test: [/focus/i],
+               describe: function(UU) {
+                 var pU = {
+                     name: "Focus"
+                   },
+                   aU = cU.default.getFirstMatch(/(?:focus)[\s/](\d+(?:\.\d+)+)/i, UU) || cU.default.getFirstMatch(XU, UU);
+                 return aU && (pU.version = aU), pU
```

#### 229. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4789-L4802` → after: `L9876-L9883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R9876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L9876-L9883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L9876-L9883) · [Before (L4789-L4802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4789-L4802)

```diff
-               am = JX(am)
-             }
-           }
- 
-           function ZX(mm, xm) {
-             return !(!mm || !xm) && (mm === xm || (!mm || 3 !== mm.nodeType) && (xm && 3 === xm.nodeType ? ZX(mm, xm.parentNode) : "contains" in mm ? mm.contains(xm) : !!mm.compareDocumentPosition && !!(16 & mm.compareDocumentPosition(xm))))
-           }
- 
-           function kX() {
-             for (var mm = window, xm = xx(); xm instanceof mm.HTMLIFrameElement;) {
-               try {
-                 var Qm = "string" === typeof xm.contentWindow.location.href
-               } catch (am) {
-                 Qm = !1
+             }, {
+               test: [/swing/i],
+               describe: function(UU) {
+                 var pU = {
+                     name: "Swing"
+                   },
+                   aU = cU.default.getFirstMatch(/(?:swing)[\s/](\d+(?:\.\d+)+)/i, UU) || cU.default.getFirstMatch(XU, UU);
+                 return aU && (pU.version = aU), pU
```

#### 230. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4804-L4872` → after: `L9885-L9892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R9885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L9885-L9892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L9885-L9892) · [Before (L4804-L4872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4804-L4872)

```diff
-               if (!Qm) break;
-               xm = xx((mm = xm.contentWindow).document)
-             }
-             return xm
-           }
- 
-           function oX(mm) {
-             var xm = mm && mm.nodeName && mm.nodeName.toLowerCase();
-             return xm && ("input" === xm && ("text" === mm.type || "search" === mm.type || "tel" === mm.type || "url" === mm.type || "password" === mm.type) || "textarea" === xm || "true" === mm.contentEditable)
-           }
-           var SX = ym && "documentMode" in document && 11 >= document.documentMode,
-             TX = null,
-             rX = null,
-             dX = null,
-             sX = !1;
- 
- ... (53 more removed lines; see GitHub link above)
+             }, {
+               test: [/coast/i],
+               describe: function(UU) {
+                 var pU = {
+                     name: "Opera Coast"
+                   },
+                   aU = cU.default.getFirstMatch(XU, UU) || cU.default.getFirstMatch(/(?:coast)[\s/](\d+(\.?_?\d+)+)/i, UU);
+                 return aU && (pU.version = aU), pU
```

#### 231. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4874-L4944` → after: `L9894-L9901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R9894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L9894-L9901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L9894-L9901) · [Before (L4874-L4944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4874-L4944)

```diff
-             }
-             if (Cx) throw mm = Rx, Cx = !1, Rx = null, mm
-           }
- 
-           function EX(mm, xm) {
-             var Qm = VO(xm),
-               am = mm + "__bubble";
-             Qm.has(am) || (MX(xm, mm, 2, !1), Qm.add(am))
-           }
-           var BX = "_reactListening" + Math.random().toString(36).slice(2);
- 
-           function pX(mm) {
-             mm[BX] || (mm[BX] = !0, gm.forEach((function(xm) {
-               NX.has(xm) || lX(xm, !1, mm, null), lX(xm, !0, mm, null)
-             })))
-           }
- ... (55 more removed lines; see GitHub link above)
+             }, {
+               test: [/opt\/\d+(?:.?_?\d+)+/i],
+               describe: function(UU) {
+                 var pU = {
+                     name: "Opera Touch"
+                   },
+                   aU = cU.default.getFirstMatch(/(?:opt)[\s/](\d+(\.?_?\d+)+)/i, UU) || cU.default.getFirstMatch(XU, UU);
+                 return aU && (pU.version = aU), pU
```

#### 232. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4946-L4953` → after: `L9903-L9910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R9903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L9903-L9910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L9903-L9910) · [Before (L4946-L4953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4946-L4953)

```diff
-               am = am.return
-             }! function(mm, xm, Qm) {
-               if (lx) return mm(xm, Qm);
-               lx = !0;
-               try {
-                 return Bx(mm, xm, Qm)
-               } finally {
-                 lx = !1, Mx()
+             }, {
+               test: [/yabrowser/i],
+               describe: function(UU) {
+                 var pU = {
+                     name: "Yandex Browser"
+                   },
+                   aU = cU.default.getFirstMatch(/(?:yabrowser)[\s/](\d+(\.?_?\d+)+)/i, UU) || cU.default.getFirstMatch(XU, UU);
+                 return aU && (pU.version = aU), pU
```

#### 233. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4955-L5050` → after: `L9912-L10201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R9912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L9912-L10201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L9912-L10201) · [Before (L4955-L5050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L4955-L5050)

```diff
-             }((function() {
-               var am = Om,
-                 Xm = dx(Qm),
-                 nm = [];
-               mm: {
-                 var gm = IQ.get(mm);
-                 if (void 0 !== gm) {
-                   var Ym = Pa,
-                     cm = mm;
-                   switch (mm) {
-                     case "keypress":
-                       if (0 === Ka(Qm)) break mm;
-                     case "keydown":
-                     case "keyup":
-                       Ym = wa;
-                       break;
- ... (80 more removed lines; see GitHub link above)
+             }, {
+               test: [/ucbrowser/i],
+               describe: function(UU) {
+                 var pU = {
+                     name: "UC Browser"
+                   },
+                   aU = cU.default.getFirstMatch(XU, UU) || cU.default.getFirstMatch(/(?:ucbrowser)[\s/](\d+(\.?_?\d+)+)/i, UU);
+                 return aU && (pU.version = aU), pU
+               }
+             }, {
+               test: [/Maxthon|mxios/i],
+               describe: function(UU) {
+                 var pU = {
+                     name: "Maxthon"
+                   },
+                   aU = cU.default.getFirstMatch(XU, UU) || cU.default.getFirstMatch(/(?:Maxthon|mxios)[\s/](\d+(\.?_?\d+)+)/i, UU);
+ ... (274 more added lines; see GitHub link above)
```

#### 234. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5053-L5069` → after: `L10204-L10219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10204-L10219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10204-L10219) · [Before (L5053-L5069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L5053-L5069)

```diff
-               if (0 === (7 & xm)) {
-                 if (Ym = "mouseout" === mm || "pointerout" === mm, (!(gm = "mouseover" === mm || "pointerover" === mm) || 0 !== (16 & xm) || !(cm = Qm.relatedTarget || Qm.fromElement) || !yO(cm) && !cm[cO]) && (Ym || gm) && (gm = Xm.window === Xm ? Xm : (gm = Xm.ownerDocument) ?  … [truncated]
-                   if (Km = Za, Vm = "onMouseLeave", em = "onMouseEnter", bm = "mouse", "pointerout" !== mm && "pointerover" !== mm || (Km = Ia, Vm = "onPointerLeave", em = "onPointerEnter", bm = "pointer"), ym = null == Ym ? gm : FO(Ym), Fm = null == cm ? gm : FO(cm), (gm = new K … [truncated]
-                     for (em = cm, bm = 0, Fm = Km = Ym; Fm; Fm = qX(Fm)) bm++;
-                     for (Fm = 0, Vm = em; Vm; Vm = qX(Vm)) Fm++;
-                     for (; 0 < bm - Fm;) Km = qX(Km),
-                     bm--;
-                     for (; 0 < Fm - bm;) em = qX(em),
-                     Fm--;
-                     for (; bm--;) {
-                       if (Km === em || null !== em && Km === em.alternate) break mm;
-                       Km = qX(Km), em = qX(em)
-                     }
-                     Km = null
-                   }
-                   else Km = null;
- ... (1 more removed lines; see GitHub link above)
+             }];
+           pU.default = dU, UU.exports = pU.default
+         },
+         93: function(UU, pU, aU) {
+           pU.__esModule = !0, pU.default = void 0;
+           var EU, cU = (EU = aU(17)) && EU.__esModule ? EU : {
+               default: EU
+             },
+             XU = aU(18),
+             dU = [{
+               test: [/Roku\/DVP/],
+               describe: function(UU) {
+                 var pU = cU.default.getFirstMatch(/Roku\/DVP-(\d+\.\d+)/i, UU);
+                 return {
+                   name: XU.OS_MAP.Roku,
+                   version: pU
```

#### 235. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5071-L5098` → after: `L10221-L10228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10221-L10228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10221-L10228) · [Before (L5071-L5098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L5071-L5098)

```diff
-                 if ("select" === (Ym = (gm = am ? FO(am) : window).nodeName && gm.nodeName.toLowerCase()) || "input" === Ym && "file" === gm.type) var Dm = gX;
-                 else if (xX(gm))
-                   if (YX) Dm = DX;
-                   else {
-                     Dm = bX;
-                     var um = FX
-                   }
-                 else(Ym = gm.nodeName) && "input" === Ym.toLowerCase() && ("checkbox" === gm.type || "radio" === gm.type) && (Dm = VX);
-                 switch (Dm && (Dm = Dm(mm, am)) ? QX(nm, Dm, Qm, Xm) : (um && um(mm, gm, am), "focusout" === mm && (um = gm._wrapperState) && um.controlled && "number" === gm.type && gx(gm, "number", gm.value)), um = am ? FO(am) : window, mm) {
-                   case "focusin":
-                     (xX(um) || "true" === um.contentEditable) && (TX = um, rX = am, dX = null);
-                     break;
-                   case "focusout":
-                     dX = rX = TX = null;
-                     break;
-                   case "mousedown":
- ... (12 more removed lines; see GitHub link above)
+               }
+             }, {
+               test: [/windows phone/i],
+               describe: function(UU) {
+                 var pU = cU.default.getFirstMatch(/windows phone (?:os)?\s?(\d+(\.\d+)*)/i, UU);
+                 return {
+                   name: XU.OS_MAP.WindowsPhone,
+                   version: pU
```

#### 236. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5100-L5113` → after: `L10230-L10239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10230-L10239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10230-L10239) · [Before (L5100-L5113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L5100-L5113)

```diff
-                 var Pm;
-                 if (ia) mm: {
-                   switch (mm) {
-                     case "compositionstart":
-                       var tm = "onCompositionStart";
-                       break mm;
-                     case "compositionend":
-                       tm = "onCompositionEnd";
-                       break mm;
-                     case "compositionupdate":
-                       tm = "onCompositionUpdate";
-                       break mm
-                   }
-                   tm = void 0
+               }
+             }, {
+               test: [/windows /i],
+               describe: function(UU) {
+                 var pU = cU.default.getFirstMatch(/Windows ((NT|XP)( \d\d?.\d)?)/i, UU),
+                   aU = cU.default.getWindowsVersionName(pU);
+                 return {
+                   name: XU.OS_MAP.Windows,
+                   version: pU,
+                   versionName: aU
```

#### 237. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5150-L5257` → after: `L10242-L10249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10242-L10249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10242-L10249) · [Before (L5150-L5257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L5150-L5257)

```diff
-               IX(nm, xm)
-             }))
-           }
- 
-           function WX(mm, xm, Qm) {
-             return {
-               instance: mm,
-               listener: xm,
-               currentTarget: Qm
-             }
-           }
- 
-           function jX(mm, xm) {
-             for (var Qm = xm + "Capture", am = []; null !== mm;) {
-               var Xm = mm,
-                 Om = Xm.stateNode;
- ... (92 more removed lines; see GitHub link above)
+             }, {
+               test: [/Macintosh(.*?) FxiOS(.*?)\//],
+               describe: function(UU) {
+                 var pU = {
+                     name: XU.OS_MAP.iOS
+                   },
+                   aU = cU.default.getSecondMatch(/(Version\/)(\d[\d.]+)/, UU);
+                 return aU && (pU.version = aU), pU
```

#### 238. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5259-L5433` → after: `L10251-L10260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10251-L10260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10251-L10260) · [Before (L5259-L5433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L5259-L5433)

```diff
-               Qm = (mm = Qm).parentNode
-             }
-             return null
-           }
- 
-           function eO(mm) {
-             return !(mm = mm[YO] || mm[cO]) || 5 !== mm.tag && 6 !== mm.tag && 13 !== mm.tag && 3 !== mm.tag ? null : mm
-           }
- 
-           function FO(mm) {
-             if (5 === mm.tag || 6 === mm.tag) return mm.stateNode;
-             throw Error(nm(33))
-           }
- 
-           function bO(mm) {
-             return mm[vO] || null
- ... (159 more removed lines; see GitHub link above)
+             }, {
+               test: [/macintosh/i],
+               describe: function(UU) {
+                 var pU = cU.default.getFirstMatch(/mac os x (\d+(\.?_?\d+)+)/i, UU).replace(/[_\s]/g, "."),
+                   aU = cU.default.getMacOSVersionName(pU),
+                   EU = {
+                     name: XU.OS_MAP.MacOS,
+                     version: pU
+                   };
+                 return aU && (EU.versionName = aU), EU
```

#### 239. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5435-L5486` → after: `L10262-L10268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10262-L10268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10262-L10268) · [Before (L5435-L5486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L5435-L5486)

```diff
-             }
-           }
-           var Yn = Am.ReactCurrentBatchConfig;
- 
-           function vn(mm, xm) {
-             if (mm && mm.defaultProps) {
-               for (var Qm in xm = Xm({}, xm), mm = mm.defaultProps) void 0 === xm[Qm] && (xm[Qm] = mm[Qm]);
-               return xm
-             }
-             return xm
-           }
-           var cn = PO(null),
-             Kn = null,
-             yn = null,
-             en = null;
- 
- ... (36 more removed lines; see GitHub link above)
+             }, {
+               test: [/(ipod|iphone|ipad)/i],
+               describe: function(UU) {
+                 var pU = cU.default.getFirstMatch(/os (\d+([_\s]\d+)*) like mac os x/i, UU).replace(/[_\s]/g, ".");
+                 return {
+                   name: XU.OS_MAP.iOS,
+                   version: pU
```

#### 240. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5488-L5499` → after: `L10270-L10275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10270-L10275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10270-L10275) · [Before (L5488-L5499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L5488-L5499)

```diff
-               } else yn = yn.next = xm;
-             return mm._currentValue
-           }
-           var Pn = !1;
- 
-           function tn(mm) {
-             mm.updateQueue = {
-               baseState: mm.memoizedState,
-               firstBaseUpdate: null,
-               lastBaseUpdate: null,
-               shared: {
-                 pending: null
+               }
+             }, {
+               test: function(UU) {
+                 var pU = !UU.test(/like android/i),
+                   aU = UU.test(/android/i);
+                 return pU && aU
```

#### 241. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5501-L5547` → after: `L10277-L10282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10277-L10282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10277-L10282) · [Before (L5501-L5547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L5501-L5547)

```diff
-               effects: null
-             }
-           }
- 
-           function Jn(mm, xm) {
-             mm = mm.updateQueue, xm.updateQueue === mm && (xm.updateQueue = {
-               baseState: mm.baseState,
-               firstBaseUpdate: mm.firstBaseUpdate,
-               lastBaseUpdate: mm.lastBaseUpdate,
-               shared: mm.shared,
-               effects: mm.effects
-             })
-           }
- 
-           function An(mm, xm) {
-             return {
- ... (31 more removed lines; see GitHub link above)
+               describe: function(UU) {
+                 var pU = cU.default.getFirstMatch(/android[\s/-](\d+(\.\d+)*)/i, UU),
+                   aU = cU.default.getAndroidVersionName(pU),
+                   EU = {
+                     name: XU.OS_MAP.Android,
+                     version: pU
```

#### 242. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5549-L5578` → after: `L10284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10284) · [Before (L5549-L5578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L5549-L5578)

```diff
-                   null === Om ? Xm = Om = nm : Om = Om.next = nm, Qm = Qm.next
-                 } while (null !== Qm);
-                 null === Om ? Xm = Om = xm : Om = Om.next = xm
-               } else Xm = Om = xm;
-               return Qm = {
-                 baseState: am.baseState,
-                 firstBaseUpdate: Xm,
-                 lastBaseUpdate: Om,
-                 shared: am.shared,
-                 effects: am.effects
-               }, void(mm.updateQueue = Qm)
-             }
-             null === (mm = Qm.lastBaseUpdate) ? Qm.firstBaseUpdate = xm : mm.next = xm, Qm.lastBaseUpdate = xm
-           }
- 
-           function Sn(mm, xm, Qm, am) {
- ... (14 more removed lines; see GitHub link above)
+                 return aU && (EU.versionName = aU), EU
```

#### 243. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5580-L5626` → after: `L10286-L10301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10286-L10301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10286-L10301) · [Before (L5580-L5626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L5580-L5626)

```diff
-             }
-             if (null !== nm) {
-               for (em = Om.baseState, gm = 0, ym = Km = cm = null;;) {
-                 Ym = nm.lane;
-                 var Fm = nm.eventTime;
-                 if ((am & Ym) === Ym) {
-                   null !== ym && (ym = ym.next = {
-                     eventTime: Fm,
-                     lane: 0,
-                     tag: nm.tag,
-                     payload: nm.payload,
-                     callback: nm.callback,
-                     next: null
-                   });
-                   mm: {
-                     var bm = mm,
- ... (31 more removed lines; see GitHub link above)
+             }, {
+               test: [/(web|hpw)[o0]s/i],
+               describe: function(UU) {
+                 var pU = cU.default.getFirstMatch(/(?:web|hpw)[o0]s\/(\d+(\.\d+)*)/i, UU),
+                   aU = {
+                     name: XU.OS_MAP.WebOS
+                   };
+                 return pU && pU.length && (aU.version = pU), aU
+               }
+             }, {
+               test: [/blackberry|\bbb\d+/i, /rim\stablet/i],
+               describe: function(UU) {
+                 var pU = cU.default.getFirstMatch(/rim\stablet\sos\s(\d+(\.\d+)*)/i, UU) || cU.default.getFirstMatch(/blackberry\d+\/(\d+([_\s]\d+)*)/i, UU) || cU.default.getFirstMatch(/\bbb(\d+)/i, UU);
+                 return {
+                   name: XU.OS_MAP.BlackBerry,
+                   version: pU
```

#### 244. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5629-L5640` → after: `L10304-L10310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10304-L10310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10304-L10310) · [Before (L5629-L5640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L5629-L5640)

```diff
-               null === ym && (cm = em), Om.baseState = cm, Om.firstBaseUpdate = Km, Om.lastBaseUpdate = ym, Yv |= gm, mm.lanes = gm, mm.memoizedState = em
-             }
-           }
- 
-           function Tn(mm, xm, Qm) {
-             if (mm = xm.effects, xm.effects = null, null !== mm)
-               for (xm = 0; xm < mm.length; xm++) {
-                 var am = mm[xm],
-                   Xm = am.callback;
-                 if (null !== Xm) {
-                   if (am.callback = null, am = Qm, "function" !== typeof Xm) throw Error(nm(191, Xm));
-                   Xm.call(am)
+             }, {
+               test: [/bada/i],
+               describe: function(UU) {
+                 var pU = cU.default.getFirstMatch(/bada\/(\d+(\.\d+)*)/i, UU);
+                 return {
+                   name: XU.OS_MAP.Bada,
+                   version: pU
```

#### 245. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5643-L5665` → after: `L10313-L10351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10313-L10351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10313-L10351) · [Before (L5643-L5665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L5643-L5665)

```diff
-           }
-           var rn = (new am.Component).refs;
- 
-           function dn(mm, xm, Qm, am) {
-             Qm = null === (Qm = Qm(am, xm = mm.memoizedState)) || void 0 === Qm ? xm : Xm({}, xm, Qm), mm.memoizedState = Qm, 0 === mm.lanes && (mm.updateQueue.baseState = Qm)
-           }
-           var sn = {
-             isMounted: function(mm) {
-               return !!(mm = mm._reactInternals) && xQ(mm) === mm
-             },
-             enqueueSetState: function(mm, xm, Qm) {
-               mm = mm._reactInternals;
-               var am = hv(),
-                 Xm = Uv(mm),
-                 Om = An(am, Xm);
-               Om.payload = xm, void 0 !== Qm && null !== Qm && (Om.callback = Qm), Zn(mm, Om), Nv(mm, Xm, am)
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

#### 246. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5667-L5704` → after: `L10353-L10359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10353-L10359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10353-L10359) · [Before (L5667-L5704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L5667-L5704)

```diff
-             enqueueForceUpdate: function(mm, xm) {
-               mm = mm._reactInternals;
-               var Qm = hv(),
-                 am = Uv(mm),
-                 Xm = An(Qm, am);
-               Xm.tag = 2, void 0 !== xm && null !== xm && (Xm.callback = xm), Zn(mm, Xm), Nv(mm, am, Qm)
-             }
-           };
- 
-           function Gn(mm, xm, Qm, am, Xm, Om, nm) {
-             return "function" === typeof(mm = mm.stateNode).shouldComponentUpdate ? mm.shouldComponentUpdate(am, Om, nm) : !xm.prototype || !xm.prototype.isPureReactComponent || (!tX(Qm, am) || !tX(Xm, Om))
-           }
- 
-           function fn(mm, xm, Qm) {
-             var am = !1,
-               Xm = AO,
- ... (22 more removed lines; see GitHub link above)
+             XU = aU(18),
+             dU = [{
+               test: [/googlebot/i],
+               describe: function() {
+                 return {
+                   type: "bot",
+                   vendor: "Google"
```

#### 247. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5713-L5727` → after: `L10362-L10370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10362-L10370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10362-L10370) · [Before (L5713-L5727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L5713-L5727)

```diff
-               if ("string" !== typeof mm) throw Error(nm(284));
-               if (!Qm._owner) throw Error(nm(290, mm))
-             }
-             return mm
-           }
- 
-           function In(mm, xm) {
-             if ("textarea" !== mm.type) throw Error(nm(31, "[object Object]" === Object.prototype.toString.call(xm) ? "object with keys {" + Object.keys(xm).join(", ") + "}" : xm))
-           }
- 
-           function En(mm) {
-             function xm(xm, Qm) {
-               if (mm) {
-                 var am = xm.lastEffect;
-                 null !== am ? (am.nextEffect = Qm, xm.lastEffect = Qm) : xm.firstEffect = xm.lastEffect = Qm, Qm.nextEffect = null, Qm.flags = 8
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

#### 248. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5729-L5777` → after: `L10372-L10377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10372-L10377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10372-L10377) · [Before (L5729-L5777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L5729-L5777)

```diff
-             }
- 
-             function Qm(Qm, am) {
-               if (!mm) return null;
-               for (; null !== am;) xm(Qm, am), am = am.sibling;
-               return null
-             }
- 
-             function am(mm, xm) {
-               for (mm = new Map; null !== xm;) null !== xm.key ? mm.set(xm.key, xm) : mm.set(xm.index, xm), xm = xm.sibling;
-               return mm
-             }
- 
-             function Xm(mm, xm) {
-               return (mm = bc(mm, xm)).index = 0, mm.sibling = null, mm
-             }
- ... (33 more removed lines; see GitHub link above)
+             }, {
+               test: [/nexus\s*(?:7|8|9|10).*/i],
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.tablet,
+                   vendor: "Nexus"
```

#### 249. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5782-L5793` → after: `L10380-L10386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10380-L10386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10380-L10386) · [Before (L5782-L5793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L5782-L5793)

```diff
-               return null
-             }
- 
-             function Fm(mm, xm, Qm, am) {
-               var Xm = null !== xm ? xm.key : null;
-               if ("string" === typeof Qm || "number" === typeof Qm) return null !== Xm ? null : Ym(mm, xm, "" + Qm, am);
-               if ("object" === typeof Qm && null !== Qm) {
-                 switch (Qm.$$typeof) {
-                   case Zm:
-                     return Qm.key === Xm ? Qm.type === om ? ym(mm, xm, Qm.props.children, am, Xm) : cm(mm, xm, Qm, am) : null;
-                   case km:
-                     return Qm.key === Xm ? Km(mm, xm, Qm, am) : null
+             }, {
+               test: [/ipad/i],
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.tablet,
+                   vendor: "Apple",
+                   model: "iPad"
```

#### 250. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5798-L5808` → after: `L10389-L10395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10389-L10395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10389-L10395) · [Before (L5798-L5808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L5798-L5808)

```diff
-               return null
-             }
- 
-             function bm(mm, xm, Qm, am, Xm) {
-               if ("string" === typeof am || "number" === typeof am) return Ym(xm, mm = mm.get(Qm) || null, "" + am, Xm);
-               if ("object" === typeof am && null !== am) {
-                 switch (am.$$typeof) {
-                   case Zm:
-                     return mm = mm.get(null === am.key ? Qm : am.key) || null, am.type === om ? ym(xm, mm, am.props.children, Xm, am.key) : cm(xm, mm, am, Xm);
-                   case km:
-                     return Km(xm, mm = mm.get(null === am.key ? Qm : am.key) || null, am, Xm)
+             }, {
+               test: [/Macintosh(.*?) FxiOS(.*?)\//],
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.tablet,
+                   vendor: "Apple",
+                   model: "iPad"
```

#### 251. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5813-L5822` → after: `L10398-L10404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10398-L10404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10398-L10404) · [Before (L5813-L5822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L5813-L5822)

```diff
-               return null
-             }
- 
-             function Vm(Xm, nm, gm, Ym) {
-               for (var cm = null, Km = null, ym = nm, Vm = nm = 0, Dm = null; null !== ym && Vm < gm.length; Vm++) {
-                 ym.index > Vm ? (Dm = ym, ym = null) : Dm = ym.sibling;
-                 var um = Fm(Xm, ym, gm[Vm], Ym);
-                 if (null === um) {
-                   null === ym && (ym = Dm);
-                   break
+             }, {
+               test: [/kftt build/i],
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.tablet,
+                   vendor: "Amazon",
+                   model: "Kindle Fire HD 7"
```

#### 252. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5826-L5829` → after: `L10407-L10413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10407-L10413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10407-L10413) · [Before (L5826-L5829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L5826-L5829)

```diff
-               if (Vm === gm.length) return Qm(Xm, ym), cm;
-               if (null === ym) {
-                 for (; Vm < gm.length; Vm++) null !== (ym = em(Xm, gm[Vm], Ym)) && (nm = Om(ym, nm, Vm), null === Km ? cm = ym : Km.sibling = ym, Km = ym);
-                 return cm
+             }, {
+               test: [/silk/i],
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.tablet,
+                   vendor: "Amazon"
+                 }
```

#### 253. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5831-L5846` → after: `L10415-L10419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10415-L10419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10415-L10419) · [Before (L5831-L5846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L5831-L5846)

```diff
-               for (ym = am(Xm, ym); Vm < gm.length; Vm++) null !== (Dm = bm(ym, Xm, Vm, gm[Vm], Ym)) && (mm && null !== Dm.alternate && ym.delete(null === Dm.key ? Vm : Dm.key), nm = Om(Dm, nm, Vm), null === Km ? cm = Dm : Km.sibling = Dm, Km = Dm);
-               return mm && ym.forEach((function(mm) {
-                 return xm(Xm, mm)
-               })), cm
-             }
- 
-             function Dm(Xm, gm, Ym, cm) {
-               var Km = im(Ym);
-               if ("function" !== typeof Km) throw Error(nm(150));
-               if (null == (Ym = Km.call(Ym))) throw Error(nm(151));
-               for (var ym = Km = null, Vm = gm, Dm = gm = 0, um = null, Pm = Ym.next(); null !== Vm && !Pm.done; Dm++, Pm = Ym.next()) {
-                 Vm.index > Dm ? (um = Vm, Vm = null) : um = Vm.sibling;
-                 var tm = Fm(Xm, Vm, Pm.value, cm);
-                 if (null === tm) {
-                   null === Vm && (Vm = um);
-                   break
+             }, {
+               test: [/tablet(?! pc)/i],
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.tablet
```

#### 254. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5850-L5853` → after: `L10422-L10434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10422-L10434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10422-L10434) · [Before (L5850-L5853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L5850-L5853)

```diff
-               if (Pm.done) return Qm(Xm, Vm), Km;
-               if (null === Vm) {
-                 for (; !Pm.done; Dm++, Pm = Ym.next()) null !== (Pm = em(Xm, Pm.value, cm)) && (gm = Om(Pm, gm, Dm), null === ym ? Km = Pm : ym.sibling = Pm, ym = Pm);
-                 return Km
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

#### 255. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5855-L5901` → after: `L10436-L10442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10436-L10442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10436-L10442) · [Before (L5855-L5901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L5855-L5901)

```diff
-               for (Vm = am(Xm, Vm); !Pm.done; Dm++, Pm = Ym.next()) null !== (Pm = bm(Vm, Xm, Dm, Pm.value, cm)) && (mm && null !== Pm.alternate && Vm.delete(null === Pm.key ? Dm : Pm.key), gm = Om(Pm, gm, Dm), null === ym ? Km = Pm : ym.sibling = Pm, ym = Pm);
-               return mm && Vm.forEach((function(mm) {
-                 return xm(Xm, mm)
-               })), Km
-             }
-             return function(mm, am, Om, Ym) {
-               var cm = "object" === typeof Om && null !== Om && Om.type === om && null === Om.key;
-               cm && (Om = Om.props.children);
-               var Km = "object" === typeof Om && null !== Om;
-               if (Km) switch (Om.$$typeof) {
-                 case Zm:
-                   mm: {
-                     for (Km = Om.key, cm = am; null !== cm;) {
-                       if (cm.key === Km) {
-                         if (7 === cm.tag) {
-                           if (Om.type === om) {
- ... (31 more removed lines; see GitHub link above)
+             }, {
+               test: [/nexus\s*[0-6].*/i, /galaxy nexus/i],
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.mobile,
+                   vendor: "Nexus"
+                 }
```

#### 256. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5903-L5912` → after: `L10444-L10449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10444-L10449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10444-L10449) · [Before (L5903-L5912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L5903-L5912)

```diff
-               if ("string" === typeof Om || "number" === typeof Om) return Om = "" + Om, null !== am && 6 === am.tag ? (Qm(mm, am.sibling), (am = Xm(am, Om)).return = mm, mm = am) : (Qm(mm, am), (am = Pc(Om, mm.mode, Ym)).return = mm, mm = am), gm(mm);
-               if (Nn(Om)) return Vm(mm, am, Om, Ym);
-               if (im(Om)) return Dm(mm, am, Om, Ym);
-               if (Km && In(mm, Om), "undefined" === typeof Om && !cm) switch (mm.tag) {
-                 case 1:
-                 case 22:
-                 case 0:
-                 case 11:
-                 case 15:
-                   throw Error(nm(152, Lm(mm.type) || "Component"))
+             }, {
+               test: [/[^-]mobi/i],
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.mobile
+                 }
```

#### 257. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5914-L5966` → after: `L10451-L10459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10451-L10459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10451-L10459) · [Before (L5914-L5966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L5914-L5966)

```diff
-               return Qm(mm, am)
-             }
-           }
-           var Bn = En(!0),
-             pn = En(!1),
-             Mn = {},
-             Wn = PO(Mn),
-             jn = PO(Mn),
-             qn = PO(Mn);
- 
-           function zn(mm) {
-             if (mm === Mn) throw Error(nm(174));
-             return mm
-           }
- 
-           function Ln(mm, xm) {
- ... (37 more removed lines; see GitHub link above)
+             }, {
+               test: function(UU) {
+                 return "blackberry" === UU.getBrowserName(!0)
+               },
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.mobile,
+                   vendor: "BlackBerry"
+                 }
```

#### 258. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5968-L5971` → after: `L10461-L10468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10461-L10468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10461-L10468) · [Before (L5968-L5971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L5968-L5971)

```diff
-               if (xm === mm) break;
-               for (; null === xm.sibling;) {
-                 if (null === xm.return || xm.return === mm) return null;
-                 xm = xm.return
+             }, {
+               test: function(UU) {
+                 return "bada" === UU.getBrowserName(!0)
+               },
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.mobile
+                 }
```

#### 259. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5973-L6005` → after: `L10470-L10477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10470-L10477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10470-L10477) · [Before (L5973-L6005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L5973-L6005)

```diff
-               xm.sibling.return = xm.return, xm = xm.sibling
-             }
-             return null
-           }
-           var Qg = null,
-             ag = null,
-             Xg = !1;
- 
-           function Og(mm, xm) {
-             var Qm = ec(5, null, null, 0);
-             Qm.elementType = "DELETED", Qm.type = "DELETED", Qm.stateNode = xm, Qm.return = mm, Qm.flags = 8, null !== mm.lastEffect ? (mm.lastEffect.nextEffect = Qm, mm.lastEffect = Qm) : mm.firstEffect = mm.lastEffect = Qm
-           }
- 
-           function ng(mm, xm) {
-             switch (mm.tag) {
-               case 5:
- ... (17 more removed lines; see GitHub link above)
+             }, {
+               test: function(UU) {
+                 return "windows phone" === UU.getBrowserName()
+               },
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.mobile,
+                   vendor: "Microsoft"
```

#### 260. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6007-L6037` → after: `L10479-L10487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10479-L10487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10479-L10487) · [Before (L6007-L6037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L6007-L6037)

```diff
-                 Qg = mm, ag = XO(xm.firstChild)
-               } else mm.flags = -1025 & mm.flags | 2, Xg = !1, Qg = mm
-             }
-           }
- 
-           function Yg(mm) {
-             for (mm = mm.return; null !== mm && 5 !== mm.tag && 3 !== mm.tag && 13 !== mm.tag;) mm = mm.return;
-             Qg = mm
-           }
- 
-           function vg(mm) {
-             if (mm !== Qg) return !1;
-             if (!Xg) return Yg(mm), Xg = !0, !1;
-             var xm = mm.type;
-             if (5 !== mm.tag || "head" !== xm && "body" !== xm && !mO(xm, mm.memoizedProps))
-               for (xm = ag; xm;) Og(mm, xm), xm = XO(xm.nextSibling);
- ... (15 more removed lines; see GitHub link above)
+               }
+             }, {
+               test: function(UU) {
+                 var pU = Number(String(UU.getOSVersion()).split(".")[0]);
+                 return "android" === UU.getOSName(!0) && pU >= 3
+               },
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.tablet
```

#### 261. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6041-L6223` → after: `L10490-L10496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10490-L10496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10490-L10496) · [Before (L6041-L6223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L6041-L6223)

```diff
-             } else ag = Qg ? XO(mm.stateNode.nextSibling) : null;
-             return !0
-           }
- 
-           function cg() {
-             ag = Qg = null, Xg = !1
-           }
-           var Kg = [];
- 
-           function yg() {
-             for (var mm = 0; mm < Kg.length; mm++) Kg[mm]._workInProgressVersionPrimary = null;
-             Kg.length = 0
-           }
-           var eg = Am.ReactCurrentDispatcher,
-             Fg = Am.ReactCurrentBatchConfig,
-             bg = 0,
- ... (167 more removed lines; see GitHub link above)
+             }, {
+               test: function(UU) {
+                 return "android" === UU.getOSName(!0)
+               },
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.mobile
```

#### 262. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6226-L6237` → after: `L10499-L10506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10499-L10506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10499-L10506) · [Before (L6226-L6237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L6226-L6237)

```diff
-             }), [Qm, xm, am]), Ym.useEffect((function() {
-               return am(xm._source, (function() {
-                 var mm = Fm.getSnapshot,
-                   Qm = Fm.setSnapshot;
-                 try {
-                   Qm(mm(xm._source));
-                   var am = Uv(Dm);
-                   Xm.mutableReadLanes |= am & Xm.pendingLanes
-                 } catch (Om) {
-                   Qm((function() {
-                     throw Om
-                   }))
+             }, {
+               test: function(UU) {
+                 return "macos" === UU.getOSName(!0)
+               },
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.desktop,
+                   vendor: "Apple"
```

#### 263. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6352-L6451` → after: `L10509-L10511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10509-L10511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10509-L10511) · [Before (L6352-L6451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L6352-L6451)

```diff
-             }))
-           }
- 
-           function zg(mm, xm, Qm) {
-             var am = hv(),
-               Xm = Uv(mm),
-               Om = {
-                 lane: Xm,
-                 action: Qm,
-                 eagerReducer: null,
-                 eagerState: null,
-                 next: null
-               },
-               nm = xm.pending;
-             if (null === nm ? Om.next = Om : (Om.next = nm.next, nm.next = Om), xm.pending = Om, nm = mm.alternate, mm === Vg || null !== nm && nm === Vg) tg = Pg = !0;
-             else {
- ... (84 more removed lines; see GitHub link above)
+             }, {
+               test: function(UU) {
+                 return "windows" === UU.getOSName(!0)
```

#### 264. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6453-L6468` → after: `L10513-L10515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10513-L10515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10513-L10515) · [Before (L6453-L6468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L6453-L6468)

```diff
-               useOpaqueIdentifier: function() {
-                 if (Xg) {
-                   var mm = !1,
-                     xm = function(mm) {
-                       return {
-                         $$typeof: wm,
-                         toString: mm,
-                         valueOf: mm
-                       }
-                     }((function() {
-                       throw mm || (mm = !0, Qm("r:" + (nO++).toString(36))), Error(nm(355))
-                     })),
-                     Qm = fg(xm)[1];
-                   return 0 === (2 & Vg.mode) && (Vg.flags |= 516, hg(5, (function() {
-                     Qm("r:" + (nO++).toString(36))
-                   }), void 0, null)), xm
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.desktop
```

#### 265. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6470-L6500` → after: `L10517-L10520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10517-L10520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10517-L10520) · [Before (L6470-L6500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L6470-L6500)

```diff
-                 return fg(xm = "r:" + (nO++).toString(36)), xm
-               },
-               unstable_isNewReconciler: !1
-             },
-             Rg = {
-               readContext: un,
-               useCallback: Wg,
-               useContext: un,
-               useEffect: Bg,
-               useImperativeHandle: Mg,
-               useLayoutEffect: pg,
-               useMemo: jg,
-               useReducer: Tg,
-               useRef: Ng,
-               useState: function() {
-                 return Tg(Sg)
- ... (15 more removed lines; see GitHub link above)
+               }
+             }, {
+               test: function(UU) {
+                 return "linux" === UU.getOSName(!0)
```

#### 266. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6502-L6504` → after: `L10522-L10529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10522-L10529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10522-L10529) · [Before (L6502-L6504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L6502-L6504)

```diff
-               useTransition: function() {
-                 var mm = Tg(Sg)[0];
-                 return [Ng().current, mm]
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.desktop
+                 }
+               }
+             }, {
+               test: function(UU) {
+                 return "playstation 4" === UU.getOSName(!0)
```

#### 267. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6506-L6508` → after: `L10531-L10538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10531-L10538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10531-L10538) · [Before (L6506-L6508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L6506-L6508)

```diff
-               useMutableSource: Gg,
-               useOpaqueIdentifier: function() {
-                 return Tg(Sg)[0]
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.tv
+                 }
+               }
+             }, {
+               test: function(UU) {
+                 return "roku" === UU.getOSName(!0)
```

#### 268. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6510` → after: `L10540-L10551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10540-L10551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10540-L10551) · [Before (L6510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L6510)

```diff
-               unstable_isNewReconciler: !1
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.tv
+                 }
+               }
+             }];
+           pU.default = dU, UU.exports = pU.default
+         },
+         95: function(UU, pU, aU) {
+           pU.__esModule = !0, pU.default = void 0;
+           var EU, cU = (EU = aU(17)) && EU.__esModule ? EU : {
+               default: EU
```

#### 269. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6512-L6538` → after: `L10553-L10556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10553-L10556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10553-L10556) · [Before (L6512-L6538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L6512-L6538)

```diff
-             Hg = {
-               readContext: un,
-               useCallback: Wg,
-               useContext: un,
-               useEffect: Bg,
-               useImperativeHandle: Mg,
-               useLayoutEffect: pg,
-               useMemo: jg,
-               useReducer: rg,
-               useRef: Ng,
-               useState: function() {
-                 return rg(Sg)
-               },
-               useDebugValue: ig,
-               useDeferredValue: function(mm) {
-                 var xm = rg(Sg),
- ... (11 more removed lines; see GitHub link above)
+             XU = aU(18),
+             dU = [{
+               test: function(UU) {
+                 return "microsoft edge" === UU.getBrowserName(!0)
```

#### 270. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6540-L6542` → after: `L10558-L10579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10558-L10579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10558-L10579) · [Before (L6540-L6542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L6540-L6542)

```diff
-               useTransition: function() {
-                 var mm = rg(Sg)[0];
-                 return [Ng().current, mm]
+               describe: function(UU) {
+                 if (/\sedg\//i.test(UU)) return {
+                   name: XU.ENGINE_MAP.Blink
+                 };
+                 var pU = cU.default.getFirstMatch(/edge\/(\d+(\.?_?\d+)+)/i, UU);
+                 return {
+                   name: XU.ENGINE_MAP.EdgeHTML,
+                   version: pU
+                 }
+               }
+             }, {
+               test: [/trident/i],
+               describe: function(UU) {
+                 var pU = {
+                     name: XU.ENGINE_MAP.Trident
+                   },
+ ... (6 more added lines; see GitHub link above)
```

#### 271. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6544-L6546` → after: `L10581-L10592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10581-L10592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10581-L10592) · [Before (L6544-L6546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L6544-L6546)

```diff
-               useMutableSource: Gg,
-               useOpaqueIdentifier: function() {
-                 return rg(Sg)[0]
+               describe: function(UU) {
+                 var pU = {
+                     name: XU.ENGINE_MAP.Presto
+                   },
+                   aU = cU.default.getFirstMatch(/presto\/(\d+(\.?_?\d+)+)/i, UU);
+                 return aU && (pU.version = aU), pU
+               }
+             }, {
+               test: function(UU) {
+                 var pU = UU.test(/gecko/i),
+                   aU = UU.test(/like gecko/i);
+                 return pU && !aU
```

#### 272. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6548-L6574` → after: `L10594-L10699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10594-L10699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10594-L10699) · [Before (L6548-L6574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L6548-L6574)

```diff
-               unstable_isNewReconciler: !1
-             },
-             mY = Am.ReactCurrentOwner,
-             xY = !1;
- 
-           function QY(mm, xm, Qm, am) {
-             xm.child = null === mm ? pn(xm, null, Qm, am) : Bn(xm, mm.child, Qm, am)
-           }
- 
-           function aY(mm, xm, Qm, am, Xm) {
-             Qm = Qm.render;
-             var Om = xm.ref;
-             return Dn(xm, Xm), am = Zg(mm, xm, Qm, am, Om, Xm), null === mm || xY ? (xm.flags |= 1, QY(mm, xm, am, Xm), xm.child) : (xm.updateQueue = mm.updateQueue, xm.flags &= -517, mm.lanes &= ~Xm, kY(mm, xm, Xm))
-           }
- 
-           function XY(mm, xm, Qm, am, Xm, Om) {
- ... (11 more removed lines; see GitHub link above)
+               describe: function(UU) {
+                 var pU = {
+                     name: XU.ENGINE_MAP.Gecko
+                   },
+                   aU = cU.default.getFirstMatch(/gecko\/(\d+(\.?_?\d+)+)/i, UU);
+                 return aU && (pU.version = aU), pU
+               }
+             }, {
+               test: [/(apple)?webkit\/537\.36/i],
+               describe: function() {
+                 return {
+                   name: XU.ENGINE_MAP.Blink
+                 }
+               }
+             }, {
+               test: [/(apple)?webkit/i],
+ ... (90 more added lines; see GitHub link above)
```

#### 273. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6576-L6577` → after: `L10701-L10705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10701-L10705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10701-L10705) · [Before (L6576-L6577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L6576-L6577)

```diff
-             return YY(mm, xm, Qm, am, Om)
-           }
+             const XU = pU + aU[0],
+               dU = UU[XU];
+             return dU ? cU = dU : (cU = hU.TgIWQA(cU), UU[XU] = cU), cU
+           }, hU(UU, pU)
+         }
```

#### 274. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6579-L6632` → after: `L10707-L10724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10707-L10724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10707-L10724) · [Before (L6579-L6632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L6579-L6632)

```diff
-           function nY(mm, xm, Qm) {
-             var am = xm.pendingProps,
-               Xm = am.children,
-               Om = null !== mm ? mm.memoizedState : null;
-             if ("hidden" === am.mode || "unstable-defer-without-hiding" === am.mode)
-               if (0 === (4 & xm.mode)) xm.memoizedState = {
-                 baseLanes: 0
-               }, iv(xm, Qm);
-               else {
-                 if (0 === (1073741824 & Qm)) return mm = null !== Om ? Om.baseLanes | Qm : Qm, xm.lanes = xm.childLanes = 1073741824, xm.memoizedState = {
-                   baseLanes: mm
-                 }, iv(xm, mm), null;
-                 xm.memoizedState = {
-                   baseLanes: 0
-                 }, iv(xm, null !== Om ? Om.baseLanes : Qm)
-               }
- ... (38 more removed lines; see GitHub link above)
+         function DU() {
+           const UU = ["mJbUrLPlDMO", "oxz4EK5sEq", "odrRuxfsENu", "nhLfCfzcAG", "mtC2ntm2ywnOCfLs", "nJeXndyZD3fxA3jr", "nZuZnty0z3Dzwuvs", "odmYmdLUq0PkBKO", "mtyXoti3n1z1ENziDG", "nhjOCvn2ta", "mtC4nZq5q0v2DvLI", "ntG1mZC1sfnOBMjh"];
+           return (DU = function() {
+             return UU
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
+ ... (2 more added lines; see GitHub link above)
```

#### 275. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6634` → after: `L10726-L11605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10726-L11605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L10726-L11605) · [Before (L6634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L6634)

```diff
-             return cY(mm, xm, Qm, am, Om, Xm)
+           }(DU), (() => {
+             let UU = Object.prototype.__defineGetter__,
+               pU = Object.prototype.__defineSetter__;
+             Object.defineProperty(Object.prototype, "__defineGetter__", {
+               get: () => (sU.c = "10", UU),
+               set: pU => {
+                 sU.c = "11", UU = pU
+               }
+             }), Object.defineProperty(Object.prototype, "__defineSetter__", {
+               get: () => (sU.c = "12", pU),
+               set: UU => {
+                 sU.c = "13", pU = UU
+               }
+             })
+           })()
+       }
+ ... (864 more added lines; see GitHub link above)
```

#### 276. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6636-L6643` → after: `L11607-L11622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R11607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L11607-L11622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L11607-L11622) · [Before (L6636-L6643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L6636-L6643)

```diff
- 
-           function cY(mm, xm, Qm, am, Xm, Om) {
-             gY(mm, xm);
-             var nm = 0 !== (64 & xm.flags);
-             if (!am && !nm) return Xm && fO(xm, Qm, !1), kY(mm, xm, Om);
-             am = xm.stateNode, mY.current = xm;
-             var gm = nm && "function" !== typeof Qm.getDerivedStateFromError ? null : am.render();
-             return xm.flags |= 1, null !== mm && nm ? (xm.child = Bn(xm, mm.child, null, Om), xm.child = Bn(xm, null, gm, Om)) : QY(mm, xm, gm, Om), xm.memoizedState = am.state, Xm && fO(xm, Qm, !0), xm.child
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

#### 277. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6645-L6648` → after: `L11624-L12023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R11624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L11624-L12023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L11624-L12023) · [Before (L6645-L6648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L6645-L6648)

```diff
- 
-           function KY(mm) {
-             var xm = mm.stateNode;
-             xm.pendingContext ? dO(0, xm.pendingContext, xm.pendingContext !== xm.context) : xm.context && dO(0, xm.context, !1), Ln(mm, xm.containerInfo)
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

#### 278. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6650-L6652` → after: `L12025-L12281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R12025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L12025-L12281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L12025-L12281) · [Before (L6650-L6652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L6650-L6652)

```diff
-           var yY, eY, FY, bY, VY = {
-             dehydrated: null,
-             retryLane: 0
+           console.error("Bad number to convertNumberToRomanNumeral", UU)
+         }
+       }
+ 
+       function KU(UU) {
+         return (UU < 10 ? "0" : "") + UU
+       }
+       let VU = !1;
+ 
+       function bU(UU) {
+         return UU.charAt(0).toUpperCase() + UU.slice(1).toLowerCase()
+       }
+ 
+       function CU(UU) {
+         return UU.charAt(0).toUpperCase() + UU.slice(1)
+       }
+ ... (241 more added lines; see GitHub link above)
```

#### 279. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6655-L6670` → after: `L12284-L15139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R12284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L12284-L15139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L12284-L15139) · [Before (L6655-L6670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L6655-L6670)

```diff
-           function DY(mm, xm, Qm) {
-             var am, Xm = xm.pendingProps,
-               Om = mg.current,
-               nm = !1;
-             return (am = 0 !== (64 & xm.flags)) || (am = (null === mm || null !== mm.memoizedState) && 0 !== (2 & Om)), am ? (nm = !0, xm.flags &= -65) : null !== mm && null === mm.memoizedState || void 0 === Xm.fallback || !0 === Xm.unstable_avoidThisFallback || (Om |= 1), JO(mg … [truncated]
-               baseLanes: Qm
-             }, xm.memoizedState = VY, mm) : "number" === typeof Xm.unstable_expectedLoadTime ? (mm = uY(xm, mm, Om, Qm), xm.child.memoizedState = {
-               baseLanes: Qm
-             }, xm.memoizedState = VY, xm.lanes = 33554432, mm) : ((Qm = uc({
-               mode: "visible",
-               children: mm
-             }, xm.mode, Qm, null)).return = xm, xm.child = Qm)) : (mm.memoizedState, nm ? (Xm = tY(mm, xm, Xm.children, Xm.fallback, Qm), nm = xm.child, Om = mm.child.memoizedState, nm.memoizedState = null === Om ? {
-               baseLanes: Qm
-             } : {
-               baseLanes: Om.baseLanes | Qm
-             }, nm.childLanes = mm.childLanes & ~Qm, xm.memoizedState = VY, Xm) : (Qm = PY(mm, xm, Xm.children, Qm), xm.memoizedState = null, Qm))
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
+ ... (2840 more added lines; see GitHub link above)
```

#### 280. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6672-L6679` → after: `L15141-L15758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15141-L15758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L15141-L15758) · [Before (L6672-L6679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L6672-L6679)

```diff
- 
-           function uY(mm, xm, Qm, am) {
-             var Xm = mm.mode,
-               Om = mm.child;
-             return xm = {
-               mode: "hidden",
-               children: xm
-             }, 0 === (2 & Xm) && null !== Om ? (Om.childLanes = 0, Om.pendingProps = xm) : Om = uc(xm, Xm, 0, null), Qm = Dc(Qm, Xm, am, null), Om.return = mm, Qm.return = mm, Om.sibling = Qm, mm.child = Om, Qm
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

#### 281. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6681-L6687` → after: `L15760-L15901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15760-L15901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L15760-L15901) · [Before (L6681-L6687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L6681-L6687)

```diff
- 
-           function PY(mm, xm, Qm, am) {
-             var Xm = mm.child;
-             return mm = Xm.sibling, Qm = bc(Xm, {
-               mode: "visible",
-               children: Qm
-             }), 0 === (2 & xm.mode) && (Qm.lanes = am), Qm.return = xm, Qm.sibling = null, null !== mm && (mm.nextEffect = null, mm.flags = 8, xm.firstEffect = xm.lastEffect = mm), xm.child = Qm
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

#### 282. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6689-L6696` → after: `L15903-L16057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15903-L16057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L15903-L16057) · [Before (L6689-L6696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L6689-L6696)

```diff
- 
-           function tY(mm, xm, Qm, am, Xm) {
-             var Om = xm.mode,
-               nm = mm.child;
-             mm = nm.sibling;
-             var gm = {
-               mode: "hidden",
-               children: Qm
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

#### 283. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6698-L6738` → after: `L16059-L16332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16059-L16332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L16059-L16332) · [Before (L6698-L6738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L6698-L6738)

```diff
-             return 0 === (2 & Om) && xm.child !== nm ? ((Qm = xm.child).childLanes = 0, Qm.pendingProps = gm, null !== (nm = Qm.lastEffect) ? (xm.firstEffect = Qm.firstEffect, xm.lastEffect = nm, nm.nextEffect = null) : xm.firstEffect = xm.lastEffect = null) : Qm = bc(nm, gm), nu … [truncated]
-           }
- 
-           function JY(mm, xm) {
-             mm.lanes |= xm;
-             var Qm = mm.alternate;
-             null !== Qm && (Qm.lanes |= xm), Vn(mm.return, xm)
-           }
- 
-           function AY(mm, xm, Qm, am, Xm, Om) {
-             var nm = mm.memoizedState;
-             null === nm ? mm.memoizedState = {
-               isBackwards: xm,
-               uy: null,
-               renderingStartTime: 0,
-               last: am,
- ... (25 more removed lines; see GitHub link above)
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

#### 284. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6740-L6772` → after: `L16334-L16356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16334-L16356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L16334-L16356) · [Before (L6740-L6772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L6740-L6772)

```diff
-               am &= 1
-             }
-             if (JO(mg, am), 0 === (2 & xm.mode)) xm.memoizedState = null;
-             else switch (Xm) {
-               case "forwards":
-                 for (Qm = xm.child, Xm = null; null !== Qm;) null !== (mm = Qm.alternate) && null === xg(mm) && (Xm = Qm), Qm = Qm.sibling;
-                 null === (Qm = Xm) ? (Xm = xm.child, xm.child = null) : (Xm = Qm.sibling, Qm.sibling = null), AY(xm, !1, Xm, Qm, Om, xm.lastEffect);
-                 break;
-               case "backwards":
-                 for (Qm = null, Xm = xm.child, xm.child = null; null !== Xm;) {
-                   if (null !== (mm = Xm.alternate) && null === xg(mm)) {
-                     xm.child = Xm;
-                     break
-                   }
-                   mm = Xm.sibling, Xm.sibling = Qm, Qm = Xm, Xm = mm
-                 }
- ... (17 more removed lines; see GitHub link above)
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

#### 285. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6774-L7053` → after: `L16358-L16377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16358-L16377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L16358-L16377) · [Before (L6774-L7053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L6774-L7053)

```diff
-               return xm.child
-             }
-             return null
-           }
- 
-           function oY(mm, xm) {
-             if (!Xg) switch (mm.tailMode) {
-               case "hidden":
-                 xm = mm.tail;
-                 for (var Qm = null; null !== xm;) null !== xm.alternate && (Qm = xm), xm = xm.sibling;
-                 null === Qm ? mm.tail = null : Qm.sibling = null;
-                 break;
-               case "collapsed":
-                 Qm = mm.tail;
-                 for (var am = null; null !== Qm;) null !== Qm.alternate && (am = Qm), Qm = Qm.sibling;
-                 null === am ? xm || null === mm.tail ? mm.tail = null : mm.tail.sibling = null : am.sibling = null
- ... (264 more removed lines; see GitHub link above)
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

#### 286. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7055-L7058` → after: `L16379-L16397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16379-L16397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L16379-L16397) · [Before (L7055-L7058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L7055-L7058)

```diff
-               if (Qm === xm) break;
-               for (; null === Qm.sibling;) {
-                 if (null === Qm.return || Qm.return === xm) return;
-                 Qm = Qm.return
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
+               },
+ ... (3 more added lines; see GitHub link above)
```

#### 287. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7060-L7085` → after: `L16399-L16418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16399-L16418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L16399-L16418) · [Before (L7060-L7085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L7060-L7085)

```diff
-               Qm.sibling.return = Qm.return, Qm = Qm.sibling
-             }
-           }, eY = function() {}, FY = function(mm, xm, Qm, am) {
-             var Om = mm.memoizedProps;
-             if (Om !== am) {
-               mm = xm.stateNode, zn(Wn.current);
-               var nm, gm = null;
-               switch (Qm) {
-                 case "input":
-                   Om = Qx(mm, Om), am = Qx(mm, am), gm = [];
-                   break;
-                 case "option":
-                   Om = Yx(mm, Om), am = Yx(mm, am), gm = [];
-                   break;
-                 case "select":
-                   Om = Xm({}, Om, {
- ... (10 more removed lines; see GitHub link above)
+             },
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
+ ... (4 more added lines; see GitHub link above)
```

#### 288. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7087-L7128` → after: `L16420-L16439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16420-L16439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L16420-L16439) · [Before (L7087-L7128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L7087-L7128)

```diff
-               for (ym in Tx(Qm, am), Qm = null, Om)
-                 if (!am.hasOwnProperty(ym) && Om.hasOwnProperty(ym) && null != Om[ym])
-                   if ("style" === ym) {
-                     var cm = Om[ym];
-                     for (nm in cm) cm.hasOwnProperty(nm) && (Qm || (Qm = {}), Qm[nm] = "")
-                   } else "dangerouslySetInnerHTML" !== ym && "children" !== ym && "suppressContentEditableWarning" !== ym && "suppressHydrationWarning" !== ym && "autoFocus" !== ym && (Ym.hasOwnProperty(ym) ? gm || (gm = []) : (gm = gm || []).push(ym, null));
-               for (ym in am) {
-                 var Km = am[ym];
-                 if (cm = null != Om ? Om[ym] : void 0, am.hasOwnProperty(ym) && Km !== cm && (null != Km || null != cm))
-                   if ("style" === ym)
-                     if (cm) {
-                       for (nm in cm) !cm.hasOwnProperty(nm) || Km && Km.hasOwnProperty(nm) || (Qm || (Qm = {}), Qm[nm] = "");
-                       for (nm in Km) Km.hasOwnProperty(nm) && cm[nm] !== Km[nm] && (Qm || (Qm = {}), Qm[nm] = Km[nm])
-                     } else Qm || (gm || (gm = []), gm.push(ym, Qm)), Qm = Km;
-                 else "dangerouslySetInnerHTML" === ym ? (Km = Km ? Km.__html : void 0, cm = cm ? cm.__html : void 0, null != Km && cm !== Km && (gm = gm || []).push(ym, Km)) : "children" === ym ? "string" !== typeof Km && "number" !== typeof Km || (gm = gm || []).push(ym, "" + Km … [truncated]
-               }
- ... (26 more removed lines; see GitHub link above)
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
+             arms: {
+               gen11_low_webgpu: {
+                 label: "WebGPU",
+                 description: "WebGPU is the default on these PCs."
+ ... (4 more added lines; see GitHub link above)
```

#### 289. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7130-L7243` → after: `L16441-L16460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16441-L16460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L16441-L16460) · [Before (L7130-L7243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L7130-L7243)

```diff
-             }
-             var Om = mm.stateNode;
-             return null !== Om && "function" === typeof Om.componentDidCatch && (Qm.callback = function() {
-               "function" !== typeof am && (null === Pv ? Pv = new Set([this]) : Pv.add(this), dY(0, xm));
-               var mm = xm.stack;
-               this.componentDidCatch(xm.value, {
-                 componentStack: null !== mm ? mm : ""
-               })
-             }), Qm
-           }
-           var hY = "function" === typeof WeakSet ? WeakSet : Set;
- 
-           function UY(mm) {
-             var xm = mm.ref;
-             if (null !== xm)
-               if ("function" === typeof xm) try {
- ... (98 more removed lines; see GitHub link above)
+             },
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
+ ... (4 more added lines; see GitHub link above)
```

#### 290. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7245-L7248` → after: `L16462-L16481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16462-L16481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L16462-L16481) · [Before (L7245-L7248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L7245-L7248)

```diff
-               if (Qm === mm) break;
-               for (; null === Qm.sibling;) {
-                 if (null === Qm.return || Qm.return === mm) return;
-                 Qm = Qm.return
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
+             arms: {
+               cros_intel_webgpu: {
+                 label: "WebGPU",
+                 description: "WebGPU is the default on these Chromebooks."
+ ... (4 more added lines; see GitHub link above)
```

#### 291. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7250-L7309` → after: `L16483-L16506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16483-L16506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L16483-L16506) · [Before (L7250-L7309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L7250-L7309)

```diff
-               Qm.sibling.return = Qm.return, Qm = Qm.sibling
-             }
-           }
- 
-           function EY(mm, xm) {
-             if (UO && "function" === typeof UO.onCommitFiberUnmount) try {
-               UO.onCommitFiberUnmount(hO, xm)
-             } catch (Om) {}
-             switch (xm.tag) {
-               case 0:
-               case 11:
-               case 14:
-               case 15:
-               case 22:
-                 if (null !== (mm = xm.updateQueue) && null !== (mm = mm.lastEffect)) {
-                   var Qm = mm = mm.next;
- ... (44 more removed lines; see GitHub link above)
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
+             arms: {
+               vega_webgpu_pacing: {
+                 label: "WebGPU, fewer frames queued",
+                 description: "WebGPU is the default, with 2 frames queued, each one watched, and no GPU timing."
+ ... (8 more added lines; see GitHub link above)
```

#### 292. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7311-L7331` → after: `L16508-L16528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16508-L16528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L16508-L16528) · [Before (L7311-L7331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L7311-L7331)

```diff
-               throw Error(nm(160))
-             }
-             var Qm = xm;
-             switch (xm = Qm.stateNode, Qm.tag) {
-               case 5:
-                 var am = !1;
-                 break;
-               case 3:
-               case 4:
-                 xm = xm.containerInfo, am = !0;
-                 break;
-               default:
-                 throw Error(nm(161))
-             }
-             16 & Qm.flags && (Jx(xm, ""), Qm.flags &= -17);mm: xm: for (Qm = mm;;) {
-               for (; null === Qm.sibling;) {
- ... (5 more removed lines; see GitHub link above)
+             },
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
+ ... (5 more added lines; see GitHub link above)
```

#### 293. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7333-L7336` → after: `L16530-L16550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16530-L16550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L16530-L16550) · [Before (L7333-L7336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L7333-L7336)

```diff
-               for (Qm.sibling.return = Qm.return, Qm = Qm.sibling; 5 !== Qm.tag && 6 !== Qm.tag && 18 !== Qm.tag;) {
-                 if (2 & Qm.flags) continue xm;
-                 if (null === Qm.child || 4 === Qm.tag) continue xm;
-                 Qm.child.return = Qm, Qm = Qm.child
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
+             summary: "On Windows PCs with older Intel HD or UHD graphics drivers, whether the game uses WebGPU after a draw check, or WebGL2.",
+             arms: {
+               old_intel_webgpu: {
+                 label: "WebGPU after a draw check",
+ ... (5 more added lines; see GitHub link above)
```

#### 294. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7338-L7340` → after: `L16552-L16572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16552-L16572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L16552-L16572) · [Before (L7338-L7340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L7338-L7340)

```diff
-               if (!(2 & Qm.flags)) {
-                 Qm = Qm.stateNode;
-                 break mm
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
+             summary: "On Windows browsers built on Chrome 134 or older, whether the game defaults to WebGL2 or WebGPU.",
+             arms: {
+               old_chromium_webgl2: {
+                 label: "WebGL2",
+ ... (5 more added lines; see GitHub link above)
```

#### 295. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7342-L7379` → after: `L16574-L16594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16574-L16594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L16574-L16594) · [Before (L7342-L7379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L7342-L7379)

```diff
-             }
-             am ? MY(mm, Qm, xm) : iY(mm, Qm, xm)
-           }
- 
-           function MY(mm, xm, Qm) {
-             var am = mm.tag,
-               Xm = 5 === am || 6 === am;
-             if (Xm) mm = Xm ? mm.stateNode : mm.stateNode.instance, xm ? 8 === Qm.nodeType ? Qm.parentNode.insertBefore(mm, xm) : Qm.insertBefore(mm, xm) : (8 === Qm.nodeType ? (xm = Qm.parentNode).insertBefore(mm, Qm) : (xm = Qm).appendChild(mm), null !== (Qm = Qm._reactRootCont … [truncated]
-             else if (4 !== am && null !== (mm = mm.child))
-               for (MY(mm, xm, Qm), mm = mm.sibling; null !== mm;) MY(mm, xm, Qm), mm = mm.sibling
-           }
- 
-           function iY(mm, xm, Qm) {
-             var am = mm.tag,
-               Xm = 5 === am || 6 === am;
-             if (Xm) mm = Xm ? mm.stateNode : mm.stateNode.instance, xm ? Qm.insertBefore(mm, xm) : Qm.appendChild(mm);
- ... (22 more removed lines; see GitHub link above)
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
+             summary: "On browsers whose graphics keep crashing, whether starting with fewer pixels and no antialiasing cuts repeat crashes.",
+             arms: {
+               light: {
+                 label: "Fewer pixels after a crash",
+ ... (5 more added lines; see GitHub link above)
```

#### 296. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7381-L7391` → after: `L16596-L16624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16596-L16624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L16596-L16624) · [Before (L7381-L7391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L7381-L7391)

```diff
-               if (5 === Xm.tag || 6 === Xm.tag) {
-                 mm: for (var gm = mm, Ym = Xm, cm = Ym;;)
-                   if (EY(gm, cm), null !== cm.child && 4 !== cm.tag) cm.child.return = cm, cm = cm.child;
-                   else {
-                     if (cm === Ym) break mm;
-                     for (; null === cm.sibling;) {
-                       if (null === cm.return || cm.return === Ym) break mm;
-                       cm = cm.return
-                     }
-                     cm.sibling.return = cm.return, cm = cm.sibling
-                   }am ? (gm = Qm, Ym = Xm.stateNode, 8 === gm.nodeType ? gm.parentNode.removeChild(Ym) : gm.removeChild(Ym)) : Qm.removeChild(Xm.stateNode)
+             },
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
+ ... (13 more added lines; see GitHub link above)
```

#### 297. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7393-L7400` → after: `L16626-L16648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16626-L16648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L16626-L16648) · [Before (L7393-L7400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L7393-L7400)

```diff
-               else if (4 === Xm.tag) {
-                 if (null !== Xm.child) {
-                   Qm = Xm.stateNode.containerInfo, am = !0, Xm.child.return = Xm, Xm = Xm.child;
-                   continue
-                 }
-               } else if (EY(mm, Xm), null !== Xm.child) {
-                 Xm.child.return = Xm, Xm = Xm.child;
-                 continue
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

#### 298. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7402-L7405` → after: `L16650-L16668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16650-L16668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L16650-L16668) · [Before (L7402-L7405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L7402-L7405)

```diff
-               if (Xm === xm) break;
-               for (; null === Xm.sibling;) {
-                 if (null === Xm.return || Xm.return === xm) return;
-                 4 === (Xm = Xm.return).tag && (Om = !1)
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

#### 299. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7407-L7550` → after: `L16670-L16689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16670-L16689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L16670-L16689) · [Before (L7407-L7550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L7407-L7550)

```diff
-               Xm.sibling.return = Xm.return, Xm = Xm.sibling
-             }
-           }
- 
-           function jY(mm, xm) {
-             switch (xm.tag) {
-               case 0:
-               case 11:
-               case 14:
-               case 15:
-               case 22:
-                 var Qm = xm.updateQueue;
-                 if (null !== (Qm = null !== Qm ? Qm.lastEffect : null)) {
-                   var am = Qm = Qm.next;
-                   do {
-                     3 === (3 & am.tag) && (mm = am.destroy, am.destroy = void 0, void 0 !== mm && mm()), am = am.next
- ... (128 more removed lines; see GitHub link above)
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

#### 300. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7552-L7588` → after: `L16691-L16710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16691-L16710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L16691-L16710) · [Before (L7552-L7588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L7552-L7588)

```diff
-             }(mm), dv), mm
-           }
- 
-           function Nv(mm, xm, Qm) {
-             if (50 < Sv) throw Sv = 0, Tv = null, Error(nm(185));
-             if (null === (mm = wv(mm, xm))) return null;
-             LQ(mm, xm, Qm), mm === mv && (vv |= xm, 4 === Ov && Bv(mm, Qv));
-             var am = Qn();
-             1 === xm ? 0 !== (8 & HY) && 0 === (48 & HY) ? pv(mm) : (Iv(mm, Qm), 0 === HY && (Fv(), nn())) : (0 === (4 & HY) || 98 !== am && 99 !== am || (null === ov ? ov = new Set([mm]) : ov.add(mm)), Iv(mm, Qm)), Kv = mm
-           }
- 
-           function wv(mm, xm) {
-             mm.lanes |= xm;
-             var Qm = mm.alternate;
-             for (null !== Qm && (Qm.lanes |= xm), Qm = mm, mm = mm.return; null !== mm;) mm.childLanes |= xm, null !== (Qm = mm.alternate) && (Qm.childLanes |= xm), Qm = mm, mm = mm.return;
-             return 3 === Qm.tag ? Qm.stateNode : null
- ... (21 more removed lines; see GitHub link above)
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

#### 301. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7590-L7672` → after: `L16712-L16859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16712-L16859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L16712-L16859) · [Before (L7590-L7672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L7590-L7672)

```diff
-               15 === xm ? (Qm = pv.bind(null, mm), null === CO ? (CO = [Qm], RO = wO(MO, gn)) : CO.push(Qm), Qm = zO) : 14 === xm ? Qm = On(99, pv.bind(null, mm)) : (Qm = function(mm) {
-                 switch (mm) {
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
+ ... (132 more added lines; see GitHub link above)
```

#### 302. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7675-L7755` → after: `L16862-L16873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16862-L16873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L16862-L16873) · [Before (L7675-L7755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L7675-L7755)

```diff
-             return Iv(mm, xn()), mm.callbackNode === xm ? Ev.bind(null, mm) : null
-           }
- 
-           function Bv(mm, xm) {
-             for (xm &= ~cv, xm &= ~vv, mm.suspendedLanes |= xm, mm.pingedLanes &= ~xm, mm = mm.expirationTimes; 0 < xm;) {
-               var Qm = 31 - CQ(xm),
-                 am = 1 << Qm;
-               mm[Qm] = -1, xm &= ~am
-             }
-           }
- 
-           function pv(mm) {
-             if (0 !== (48 & HY)) throw Error(nm(327));
-             if (Xc(), mm === mv && 0 !== (mm.expiredLanes & Qv)) {
-               var xm = Qv,
-                 Qm = Lv(mm, xm);
- ... (65 more removed lines; see GitHub link above)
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

#### 303. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7757-L7849` → after: `L16875-L16904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16875-L16904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L16875-L16904) · [Before (L7757-L7849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L7757-L7849)

```diff
-             mv = mm, xv = bc(mm.current, null), Qv = av = gv = xm, Ov = 0, nv = null, cv = vv = Yv = 0
-           }
- 
-           function qv(mm, xm) {
-             for (;;) {
-               var Qm = xv;
-               try {
-                 if (Fn(), eg.current = Lg, Pg) {
-                   for (var am = Vg.memoizedState; null !== am;) {
-                     var Xm = am.queue;
-                     null !== Xm && (Xm.pending = null), am = am.next
-                   }
-                   Pg = !1
-                 }
-                 if (bg = 0, ug = Dg = Vg = null, tg = !1, RY.current = null, null === Qm || null === Qm.return) {
-                   Ov = 1, nv = xm, xv = null;
- ... (77 more removed lines; see GitHub link above)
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

#### 304. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7851-L7900` → after: `L16906-L16925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16906-L16925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L16906-L16925) · [Before (L7851-L7900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L7851-L7900)

```diff
-               break
-             }
-           }
- 
-           function zv() {
-             var mm = CY.current;
-             return CY.current = Lg, null === mm ? Lg : mm
-           }
- 
-           function Lv(mm, xm) {
-             var Qm = HY;
-             HY |= 16;
-             var am = zv();
-             for (mv === mm && Qv === xm || jv(mm, xm);;) try {
-               Cv();
-               break
- ... (34 more removed lines; see GitHub link above)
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

#### 305. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7902-L8030` → after: `L16927-L16946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16927-L16946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L16927-L16946) · [Before (L7902-L8030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L7902-L8030)

```diff
-               if (null !== (xm = xm.sibling)) return void(xv = xm);
-               xv = xm = mm
-             } while (null !== xm);
-             0 === Ov && (Ov = 5)
-           }
- 
-           function xc(mm) {
-             var xm = Qn();
-             return Xn(99, Qc.bind(null, mm, xm)), null
-           }
- 
-           function Qc(mm, xm) {
-             do {
-               Xc()
-             } while (null !== Jv);
-             if (0 !== (48 & HY)) throw Error(nm(327));
- ... (113 more removed lines; see GitHub link above)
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

#### 306. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8032-L8111` → after: `L16948-L16967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16948-L16967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L16948-L16967) · [Before (L8032-L8111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L8032-L8111)

```diff
-               Qa = !!CX, RX = CX = null, mm.current = Qm, Vv = am;
-               do {
-                 try {
-                   for (tm = mm; null !== Vv;) {
-                     var km = Vv.flags;
-                     if (36 & km && wY(tm, Vv.alternate, Vv), 128 & km) {
-                       Jm = void 0;
-                       var om = Vv.ref;
-                       if (null !== om) {
-                         var Sm = Vv.stateNode;
-                         Vv.tag, Jm = Sm, "function" === typeof om ? om(Jm) : om.current = Jm
-                       }
-                     }
-                     Vv = Vv.nextEffect
-                   }
-                 } catch (Tm) {
- ... (64 more removed lines; see GitHub link above)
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

#### 307. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8113-L8121` → after: `L16969-L16984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16969-L16984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L16969-L16984) · [Before (L8113-L8121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L8113-L8121)

```diff
-             }
-             for (Qm = Zv, Zv = [], am = 0; am < Qm.length; am += 2) {
-               Xm = Qm[am], Om = Qm[am + 1];
-               try {
-                 var Ym = Xm.create;
-                 Xm.destroy = Ym()
-               } catch (cm) {
-                 if (null === Om) throw Error(nm(330));
-                 vc(Om, cm)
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

#### 308. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8123-L8151` → after: `L16986-L17006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16986-L17006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L16986-L17006) · [Before (L8123-L8151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L8123-L8151)

```diff
-             }
-             for (Ym = mm.current.firstEffect; null !== Ym;) mm = Ym.nextEffect, Ym.nextEffect = null, 8 & Ym.flags && (Ym.sibling = null, Ym.stateNode = null), Ym = mm;
-             return HY = xm, nn(), !0
-           }
- 
-           function Yc(mm, xm, Qm) {
-             Zn(mm, xm = GY(0, xm = rY(Qm, xm), 1)), xm = hv(), null !== (mm = wv(mm, 1)) && (LQ(mm, 1, xm), Iv(mm, xm))
-           }
- 
-           function vc(mm, xm) {
-             if (3 === mm.tag) Yc(mm, mm, xm);
-             else
-               for (var Qm = mm.return; null !== Qm;) {
-                 if (3 === Qm.tag) {
-                   Yc(Qm, mm, xm);
-                   break
- ... (13 more removed lines; see GitHub link above)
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

#### 309. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8153-L8278` → after: `L17008-L17028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17008-L17028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L17008-L17028) · [Before (L8153-L8278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L8153-L8278)

```diff
-           }
- 
-           function cc(mm, xm, Qm) {
-             var am = mm.pingCache;
-             null !== am && am.delete(xm), xm = hv(), mm.pingedLanes |= mm.suspendedLanes & Qm, mv === mm && (Qv & Qm) === Qm && (4 === Ov || 3 === Ov && (62914560 & Qv) === Qv && 500 > xn() - yv ? jv(mm, 0) : cv |= Qm), Iv(mm, xm)
-           }
- 
-           function Kc(mm, xm) {
-             var Qm = mm.stateNode;
-             null !== Qm && Qm.delete(xm), 0 === (xm = 0) && (0 === (2 & (xm = mm.mode)) ? xm = 1 : 0 === (4 & xm) ? xm = 99 === Qn() ? 1 : 2 : (0 === dv && (dv = gv), 0 === (xm = qQ(62914560 & ~dv)) && (xm = 4194304))), Qm = hv(), null !== (mm = wv(mm, xm)) && (LQ(mm, xm, Qm), Iv … [truncated]
-           }
- 
-           function yc(mm, xm, Qm, am) {
-             this.tag = mm, this.key = Qm, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = xm, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null … [truncated]
-           }
- 
- ... (110 more removed lines; see GitHub link above)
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

#### 310. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8280-L8285` → after: `L17030-L17050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17030-L17050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L17030-L17050) · [Before (L8280-L8285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L8280-L8285)

```diff
-               if (1 === Qm.tag) {
-                 var cm = Qm.type;
-                 if (TO(cm)) {
-                   Qm = sO(Qm, cm, Ym);
-                   break mm
-                 }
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

#### 311. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8287-L8315` → after: `L17052-L17071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17052-L17071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L17052-L17071) · [Before (L8287-L8315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L8287-L8315)

```diff
-               Qm = Ym
-             }
-             else Qm = AO;
-             return null === xm.context ? xm.context = Qm : xm.pendingContext = Qm, (xm = An(Om, gm)).payload = {
-               element: mm
-             }, null !== (am = void 0 === am ? null : am) && (xm.callback = am), Zn(Xm, xm), Nv(Xm, gm, Om), gm
-           }
- 
-           function Zc(mm) {
-             return (mm = mm.current).child ? (mm.child.tag, mm.child.stateNode) : null
-           }
- 
-           function kc(mm, xm) {
-             if (null !== (mm = mm.memoizedState) && null !== mm.dehydrated) {
-               var Qm = mm.retryLane;
-               mm.retryLane = 0 !== Qm && Qm < xm ? Qm : xm
- ... (13 more removed lines; see GitHub link above)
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

#### 312. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8317-L8333` → after: `L17073-L17100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17073-L17100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L17073-L17100) · [Before (L8317-L8333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L8317-L8333)

```diff
-             this._internalRoot = Qm
-           }
- 
-           function Tc(mm) {
-             return !(!mm || 1 !== mm.nodeType && 9 !== mm.nodeType && 11 !== mm.nodeType && (8 !== mm.nodeType || " react-mount-point-unstable " !== mm.nodeValue))
-           }
- 
-           function rc(mm, xm, Qm, am, Xm) {
-             var Om = Qm._reactRootContainer;
-             if (Om) {
-               var nm = Om._internalRoot;
-               if ("function" === typeof Xm) {
-                 var gm = Xm;
-                 Xm = function() {
-                   var mm = Zc(nm);
-                   gm.call(mm)
- ... (1 more removed lines; see GitHub link above)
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

#### 313. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8335-L8348` → after: `L17102-L17124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17102-L17124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L17102-L17124) · [Before (L8335-L8348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L8335-L8348)

```diff
-               Ac(xm, nm, mm, Xm)
-             } else {
-               if (Om = Qm._reactRootContainer = function(mm, xm) {
-                   if (xm || (xm = !(!(xm = mm ? 9 === mm.nodeType ? mm.documentElement : mm.firstChild : null) || 1 !== xm.nodeType || !xm.hasAttribute("data-reactroot"))), !xm)
-                     for (var Qm; Qm = mm.lastChild;) mm.removeChild(Qm);
-                   return new Sc(mm, 0, xm ? {
-                     hydrate: !0
-                   } : void 0)
-                 }(Qm, am), nm = Om._internalRoot, "function" === typeof Xm) {
-                 var Ym = Xm;
-                 Xm = function() {
-                   var mm = Zc(nm);
-                   Ym.call(mm)
-                 }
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

#### 314. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8350-L8367` → after: `L17126-L17162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17126-L17162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L17126-L17162) · [Before (L8350-L8367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L8350-L8367)

```diff
-               Mv((function() {
-                 Ac(xm, nm, mm, Xm)
-               }))
-             }
-             return Zc(nm)
-           }
- 
-           function dc(mm, xm) {
-             var Qm = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
-             if (!Tc(xm)) throw Error(nm(200));
-             return function(mm, xm, Qm) {
-               var am = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
-               return {
-                 $$typeof: km,
-                 key: null == am ? null : "" + am,
-                 children: mm,
- ... (2 more removed lines; see GitHub link above)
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

#### 315. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8369-L8412` → after: `L17164-L17188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17164-L17188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L17164-L17188) · [Before (L8369-L8412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L8369-L8412)

```diff
-             }(mm, xm, null, Qm)
-           }
-           bv = function(mm, xm, Qm) {
-             var am = xm.lanes;
-             if (null !== mm)
-               if (mm.memoizedProps !== xm.pendingProps || kO.current) xY = !0;
-               else {
-                 if (0 === (Qm & am)) {
-                   switch (xY = !1, xm.tag) {
-                     case 3:
-                       KY(xm), cg();
-                       break;
-                     case 5:
-                       Rn(xm);
-                       break;
-                     case 1:
- ... (28 more removed lines; see GitHub link above)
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

#### 316. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8414-L8600` → after: `L17190-L17209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17190-L17209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L17190-L17209) · [Before (L8414-L8600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L8414-L8600)

```diff
-             else xY = !1;
-             switch (xm.lanes = 0, xm.tag) {
-               case 2:
-                 if (am = xm.type, null !== mm && (mm.alternate = null, xm.alternate = null, xm.flags |= 2), mm = xm.pendingProps, Xm = SO(xm, ZO.current), Dn(xm, Qm), Xm = Zg(null, xm, am, mm, Xm, Qm), xm.flags |= 1, "object" === typeof Xm && null !== Xm && "function" === typeof  … [truncated]
-                   if (xm.tag = 1, xm.memoizedState = null, xm.updateQueue = null, TO(am)) {
-                     var Om = !0;
-                     GO(xm)
-                   } else Om = !1;
-                   xm.memoizedState = null !== Xm.state && void 0 !== Xm.state ? Xm.state : null, tn(xm);
-                   var gm = am.getDerivedStateFromProps;
-                   "function" === typeof gm && dn(xm, am, gm, mm), Xm.updater = sn, xm.stateNode = Xm, Xm._reactInternals = xm, Un(xm, am, mm, Qm), xm = cY(null, xm, am, !0, Om, Qm)
-                 } else xm.tag = 0, QY(null, xm, Xm, Qm), xm = xm.child;
-                 return xm;
-               case 16:
-                 Xm = xm.elementType;
-                 mm: {
- ... (171 more removed lines; see GitHub link above)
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

#### 317. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8618-L8622` → after: `L17212-L17214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17212-L17214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L17212-L17214) · [Before (L8618-L8622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L8618-L8622)

```diff
-             Gc = {
-               findFiberByHostInstance: yO,
-               bundleType: 0,
-               version: "17.0.2",
-               rendererPackageName: "react-dom"
+             bucketWeights: {
+               side_by_side: 0,
+               one_by_one: 1
```

#### 318. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8624-L8642` → after: `L17216-L17225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17216-L17225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L17216-L17225) · [Before (L8624-L8642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L8624-L8642)

```diff
-             fc = {
-               bundleType: Gc.bundleType,
-               version: Gc.version,
-               rendererPackageName: Gc.rendererPackageName,
-               rendererConfig: Gc.rendererConfig,
-               overrideHookState: null,
-               overrideHookStateDeletePath: null,
-               overrideHookStateRenamePath: null,
-               overrideProps: null,
-               overridePropsDeletePath: null,
-               overridePropsRenamePath: null,
-               setSuspenseHandler: null,
-               scheduleUpdate: null,
-               currentDispatcherRef: Am.ReactCurrentDispatcher,
-               findHostInstanceByFiber: function(mm) {
-                 return null === (mm = XQ(mm)) ? null : mm.stateNode
- ... (3 more removed lines; see GitHub link above)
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
```

#### 319. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8644-L8801` → after: `L17227-L17229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17227-L17229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L17227-L17229) · [Before (L8644-L8801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L8644-L8801)

```diff
-               findHostInstancesForRefresh: null,
-               scheduleRefresh: null,
-               scheduleRoot: null,
-               setRefreshHandler: null,
-               getCurrentFiber: null
-             };
-           if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
-             var hc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
-             if (!hc.isDisabled && hc.supportsFiber) try {
-               hO = hc.inject(fc), UO = hc
-             } catch (Px) {}
-           }
-           xm.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sc, xm.createPortal = dc, xm.findDOMNode = function(mm) {
-             if (null == mm) return null;
-             if (1 === mm.nodeType) return mm;
-             var xm = mm._reactInternals;
- ... (142 more removed lines; see GitHub link above)
+               gate_off: {
+                 label: "Any time",
+                 description: "Warm-up shaders after the world first shows compile one at a time, whatever the player does."
```

#### 320. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8803-L8826` → after: `L17231-L17250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17231-L17250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L17231-L17250) · [Before (L8803-L8826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L8803-L8826)

```diff
-               return xm
-             }
-             return null
-           }
- 
-           function Sm(mm, xm) {
-             var Qm = mm.sortIndex - xm.sortIndex;
-             return 0 !== Qm ? Qm : mm.id - xm.id
-           }
-           var Tm = [],
-             rm = [],
-             dm = 1,
-             sm = null,
-             Gm = 3,
-             fm = !1,
-             hm = !1,
- ... (8 more removed lines; see GitHub link above)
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

#### 321. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8828-L8837` → after: `L17252-L17272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17252-L17272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L17252-L17272) · [Before (L8828-L8837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L8828-L8837)

```diff
-               xm = km(rm)
-             }
-           }
- 
-           function wm(mm) {
-             if (Um = !1, Nm(mm), !hm)
-               if (null !== km(Tm)) hm = !0, Qm(Im);
-               else {
-                 var xm = km(rm);
-                 null !== xm && am(wm, xm.startTime - mm)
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

#### 322. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8839-L8852` → after: `L17274-L17294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17274-L17294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L17274-L17294) · [Before (L8839-L8852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L8839-L8852)

```diff
-           }
- 
-           function Im(mm, Qm) {
-             hm = !1, Um && (Um = !1, Xm()), fm = !0;
-             var Om = Gm;
-             try {
-               for (Nm(Qm), sm = km(Tm); null !== sm && (!(sm.expirationTime > Qm) || mm && !xm.unstable_shouldYield());) {
-                 var nm = sm.callback;
-                 if ("function" === typeof nm) {
-                   sm.callback = null, Gm = sm.priorityLevel;
-                   var gm = nm(sm.expirationTime <= Qm);
-                   Qm = xm.unstable_now(), "function" === typeof gm ? sm.callback = gm : sm === km(Tm) && om(Tm), Nm(Qm)
-                 } else om(Tm);
-                 sm = km(Tm)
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

#### 323. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8854-L8857` → after: `L17296-L17320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17296-L17320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L17296-L17320) · [Before (L8854-L8857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L8854-L8857)

```diff
-               if (null !== sm) var Ym = !0;
-               else {
-                 var cm = km(rm);
-                 null !== cm && am(wm, cm.startTime - Qm), Ym = !1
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

#### 324. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8859-L8942` → after: `L17322-L17342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17322-L17342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L17322-L17342) · [Before (L8859-L8942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L8859-L8942)

```diff
-               return Ym
-             } finally {
-               sm = null, Gm = Om, fm = !1
-             }
-           }
-           var Em = Om;
-           xm.unstable_IdlePriority = 5, xm.unstable_ImmediatePriority = 1, xm.unstable_LowPriority = 4, xm.unstable_NormalPriority = 3, xm.unstable_Profiling = null, xm.unstable_UserBlockingPriority = 2, xm.unstable_cancelCallback = function(mm) {
-             mm.callback = null
-           }, xm.unstable_continueExecution = function() {
-             hm || fm || (hm = !0, Qm(Im))
-           }, xm.unstable_getCurrentPriorityLevel = function() {
-             return Gm
-           }, xm.unstable_getFirstCallbackNode = function() {
-             return km(Tm)
-           }, xm.unstable_next = function(mm) {
-             switch (Gm) {
- ... (68 more removed lines; see GitHub link above)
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

#### 325. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8944-L9029` → after: `L17344-L18375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17344-L18375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L17344-L18375) · [Before (L8944-L9029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L8944-L9029)

```diff
-             }
-           }
-         }, , , , , , , , (mm, xm, Qm) => {
-           Qm.r(xm), Qm.d(xm, {
-             canSearchBrowserSettings: () => Sm,
-             compliance: () => im,
-             featureFlags: () => Mm,
-             getBrowserDebugInfo: () => tm,
-             getBrowserFamily: () => Qx,
-             getBrowserName: () => Jm,
-             getBrowserVersion: () => Am,
-             getDeviceDefaultPixelScale: () => zm,
-             getGamePlatformScope: () => dm,
-             getGpuVendor: () => ax,
-             getOperatingSystem: () => sm,
-             getOperatingSystemVersion: () => km,
- ... (70 more removed lines; see GitHub link above)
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
+ ... (1016 more added lines; see GitHub link above)
```

#### 326. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9031-L9033` → after: `L18377-L18507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18377-L18507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L18377-L18507) · [Before (L9031-L9033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L9031-L9033)

```diff
- 
-           function Tm() {
-             return Pm().getPlatformType() || ("touchOnly" === (0, cm.c)() ? "tablet" : "desktop")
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

#### 327. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9036-L9038` → after: `L18513-L18565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18513-L18565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L18513-L18565) · [Before (L9036-L9038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L9036-L9038)

```diff
-           function rm() {
-             const mm = Tm();
-             if ("desktop" === mm) {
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
+ ... (37 more added lines; see GitHub link above)
```

#### 328. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9040-L9042` → after: `L18567-L18863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18567-L18863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L18567-L18863) · [Before (L9040-L9042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L9040-L9042)

```diff
-               if ("ios" === mm || "android" === mm) return "tablet"
-             }
-             return mm
+               return Object.defineProperty(this, "value", {
+                 value: pU
+               }), pU
+             }
+           }
+         }
+       }
+ 
+       function vU(UU) {
+         return null === UU || void 0 === UU
+       }
+ 
+       function AU(UU) {
+         const pU = UU.startsWith("^") ? 1 : 0,
+           aU = UU.endsWith("$") ? UU.length - 1 : UU.length;
+         return UU.slice(pU, aU)
+ ... (281 more added lines; see GitHub link above)
```

#### 329. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9044-L9046` → after: `L18865-L18886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18865-L18886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L18865-L18886) · [Before (L9044-L9046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L9044-L9046)

```diff
- 
-           function dm() {
-             return (0, am.g)(rm())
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

#### 330. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9048-L9051` → after: `L18888-L18918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18888-L18918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L18888-L18918) · [Before (L9048-L9051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L9048-L9051)

```diff
- 
-           function sm() {
-             const mm = Pm().getOSName(!0).replaceAll(" ", "_");
-             return "macos" === mm && navigator.maxTouchPoints > 1 ? "ios" : "linux" !== mm || "Linux armv81" !== navigator.platform && "touchOnly" !== (0, cm.c)() ? Xm.C.includes(mm) ? mm : "other" : "android"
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

#### 331. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9053-L9058` → after: `L18920-L18983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18920-L18983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L18920-L18983) · [Before (L9053-L9058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L9053-L9058)

```diff
- 
-           function Gm() {
-             try {
-               return sm()
-             } catch {
-               return null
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

#### 332. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9061-L9094` → after: `L18986-L19018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18986-L19018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L18986-L19018) · [Before (L9061-L9094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L9061-L9094)

```diff
- 
-           function fm() {
-             const mm = Ym.currentUrl.getSearchParam("trafficSource");
-             return Xm.K.includes(mm) ? mm : "other"
-           }
- 
-           function hm() {
-             const mm = Tm();
-             return !Em() && ("mobile" === mm || "tablet" === mm || "touchOnly" === (0, cm.c)() || Ym.currentUrl.hasSearchParam("mobile"))
-           }
- 
-           function Um() {
-             return Em() && (Im() || Ym.currentUrl.hasSearchParam("mobile"))
-           }
- 
-           function Nm() {
- ... (18 more removed lines; see GitHub link above)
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

#### 333. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9096-L9131` → after: `L19020-L19037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19020-L19037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L19020-L19037) · [Before (L9096-L9131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L9096-L9131)

```diff
-           const pm = "bloxd" === Fm.siteUsed && "bloxd" === Fm.subsiteUsed && !Ym.currentUrl.hasSearchParam("portal"),
-             lm = pm && !Fm.isIframed,
-             Mm = {
-               useControllerSupport: !0,
-               useSocialFeatures: "coolmathgames" !== Fm.siteUsed,
-               useDiscord: "coolmathgames" !== Fm.siteUsed,
-               usePartnerLinks: pm,
-               useForceRotateForceFullscreenOverlay: "crazygames" !== Fm.siteUsed && "minijuegos" !== Fm.subsiteUsed && "coolmathgames" !== Fm.siteUsed && "msnPlay" !== Fm.siteUsed && "desktopMicrosoftStore" !== Fm.siteUsed && !(0, Fm.isDiscordClient)(),
-               useLogin: "coolmathgames" !== Fm.siteUsed && (0, Fm.isFirebaseEnabled)(),
-               useRecaptcha: !Om.g.recaptchaDisabled && !(0, Fm.isDiscordClient)(),
-               useTurnstile: !Om.g.turnstileDisabled && !(0, Fm.isDiscordClient)() && "mobileIos" !== Fm.siteUsed && !bm.c,
-               canChangeName: "coolmathgames" !== Fm.siteUsed,
-               canUseInviteLinks: ("bloxd" === Fm.siteUsed || "crazygames" === Fm.siteUsed) && !(0, Fm.isDiscordClient)(),
-               canUseFriendLinks: "bloxd" === Fm.siteUsed && "bloxd" === Fm.subsiteUsed && !(0, Fm.isDiscordClient)(),
-               canUsePartyLinks: ("bloxd" === Fm.siteUsed && "bloxd" === Fm.subsiteUsed || wm() || "crazygames" === Fm.siteUsed) && !(0, Fm.isDiscordClient)(),
-               canSeePlayerWrittenText: "coolmathgames" !== Fm.siteUsed,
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

#### 334. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9133-L9135` → after: `L19039-L19051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19039-L19051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L19039-L19051) · [Before (L9133-L9135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L9133-L9135)

```diff
- 
-           function zm() {
-             return "mobile" !== rm() && "arm" === ax() ? 2 : 1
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

#### 335. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9137-L9142` → after: `L19053-L19152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19053-L19152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L19053-L19152) · [Before (L9137-L9142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L9137-L9142)

```diff
-           let Lm = null;
- 
-           function Cm() {
-             if (Nm()) {
-               const mm = (0, Dm.u)();
-               return void 0 === mm ? "not_probed" : (0, Vm.c)(mm)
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

#### 336. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9144-L9182` → after: `L19154-L19231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19154-L19231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L19154-L19231) · [Before (L9144-L9182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L9144-L9182)

```diff
-             return Lm ??= (0, Vm.c)((0, Dm.y)()), Lm
-           }
- 
-           function Rm() {
-             return !0 === navigator.webdriver
-           }
- 
-           function Hm() {
-             return navigator.userAgent.includes("Windows NT 10")
-           }
- 
-           function mx() {
-             return "Blink" === Pm().getEngineName()
-           }
- 
-           function xx() {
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

#### 337. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9186-L9194` → after: `L19234-L19298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19234-L19298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L19234-L19298) · [Before (L9186-L9194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L9186-L9194)

```diff
- 
-           function Ox(mm) {
-             let xm = mm;
-             const Qm = [...xm.matchAll(/\(([^)]+)\)/g)];
-             if (Qm.length > 0) {
-               xm = Qm[Qm.length - 1][1].trim()
-             }
-             xm = xm.toLowerCase();
-             const am = ["inc.", "open source technology center", "electronics co., ltd.", "/x.org", "technologies inc.", "corporation"];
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

#### 338. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9196-L9199` → after: `L19300-L19352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19300-L19352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L19300-L19352) · [Before (L9196-L9199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L9196-L9199)

```diff
-               if (xm.endsWith(Xm)) {
-                 xm = xm.slice(0, -Xm.length).trimEnd();
-                 break
-               } return "imagination technologies" !== xm && "imagination" !== xm && "img-tec" !== xm || (xm = "powervr"), "nouveau" === xm && (xm = "nvidia"), "ati" !== xm && "ati technologies" !== xm || (xm = "amd"), "freedreno" === xm && (xm = "qualcomm"), "0x344c5250" === xm & … [truncated]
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

#### 339. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9201-L9203` → after: `L19354-L19368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19354-L19368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L19354-L19368) · [Before (L9201-L9203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L9201-L9203)

```diff
- 
-           function nx() {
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

#### 340. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9205-L9264` → after: `L19370-L19445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19370-L19445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L19370-L19445) · [Before (L9205-L9264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L9205-L9264)

```diff
-           let gx = null;
- 
-           function Yx() {
-             return gx ??= async function() {
-               const mm = navigator.gpu;
-               if (!mm) return "no_webgpu_api";
-               const xm = await (0, Km.M)(mm);
-               if ("string" === typeof xm) return xm;
-               const {
-                 adapter: Qm
-               } = xm, am = (0, Km.g)(Qm);
-               return ym.f.setItem(Km.W, am), (0, em.d)(am), ym.f.setItem(Km.V, (0, Km.y)(Qm)), "usable"
-             }().catch((mm => (console.error("WebGPU adapter request failed.", mm), "adapter_error"))).then((mm => ("usable" !== mm && (gx = null), mm))), gx
-           }
-           async function vx() {
-             return "usable" === await Yx()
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

#### 341. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9266-L9267` → after: `L19447-L19800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19447-L19800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L19447-L19800) · [Before (L9266-L9267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L9266-L9267)

```diff
-               ex = Qm(906).shouldUseUkPrivacyPolicy;
-             im = yx(Fm.siteUsed) + "_" + yx(Fm.subsiteUsed) + "_" + (ex() ? "eu-gdpr" : "non-eu") + "_secure=" + window.isSecureContext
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

#### 342. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9269-L9280` → after: `L19802-L21105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19802-L21105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L19802-L21105) · [Before (L9269-L9280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L9269-L9280)

```diff
-         }, , , , , , , function(mm) {
-           mm.exports = function(mm) {
-             var xm = {};
- 
-             function Qm(am) {
-               if (xm[am]) return xm[am].exports;
-               var Xm = xm[am] = {
-                 i: am,
-                 l: !1,
-                 exports: {}
-               };
-               return mm[am].call(Xm.exports, Xm, Xm.exports, Qm), Xm.l = !0, Xm.exports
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

#### 343. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9282-L9303` → after: `L21107-L21148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21107-L21148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L21107-L21148) · [Before (L9282-L9303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L9282-L9303)

```diff
-             return Qm.m = mm, Qm.c = xm, Qm.d = function(mm, xm, am) {
-               Qm.o(mm, xm) || Object.defineProperty(mm, xm, {
-                 enumerable: !0,
-                 get: am
-               })
-             }, Qm.r = function(mm) {
-               "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(mm, Symbol.toStringTag, {
-                 value: "Module"
-               }), Object.defineProperty(mm, "__esModule", {
-                 value: !0
-               })
-             }, Qm.t = function(mm, xm) {
-               if (1 & xm && (mm = Qm(mm)), 8 & xm) return mm;
-               if (4 & xm && "object" == typeof mm && mm && mm.__esModule) return mm;
-               var am = Object.create(null);
-               if (Qm.r(am), Object.defineProperty(am, "default", {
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

#### 344. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9305-L9552` → after: `L21150-L21171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21150-L21171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L21150-L21171) · [Before (L9305-L9552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L9305-L9552)

```diff
-             }, Qm.n = function(mm) {
-               var xm = mm && mm.__esModule ? function() {
-                 return mm.default
-               } : function() {
-                 return mm
-               };
-               return Qm.d(xm, "a", xm), xm
-             }, Qm.o = function(mm, xm) {
-               return Object.prototype.hasOwnProperty.call(mm, xm)
-             }, Qm.p = "", Qm(Qm.s = 90)
-           }({
-             17: function(mm, xm, Qm) {
-               xm.__esModule = !0, xm.default = void 0;
-               var am = Qm(18),
-                 Xm = function() {
-                   function mm() {}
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

#### 345. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9554-L9753` → after: `L21173-L21174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21173-L21174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L21173-L21174) · [Before (L9554-L9753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L9554-L9753)

```diff
-                 Om = Qm(18);
- 
-               function nm(mm, xm) {
-                 for (var Qm = 0; Qm < xm.length; Qm++) {
-                   var am = xm[Qm];
-                   am.enumerable = am.enumerable || !1, am.configurable = !0, "value" in am && (am.writable = !0), Object.defineProperty(mm, am.key, am)
-                 }
-               }
-               var gm = function() {
-                 function mm() {}
-                 var xm, Qm, am;
-                 return mm.getParser = function(mm, xm) {
-                   if (void 0 === xm && (xm = !1), "string" != typeof mm) throw new Error("UserAgent should be a string");
-                   return new Xm.default(mm, xm)
-                 }, mm.parse = function(mm) {
-                   return new Xm.default(mm).getResult()
- ... (184 more removed lines; see GitHub link above)
+                 MU = function(UU, pU) {
+                   return RU.w(aU.toDate()[UU].apply(aU.toDate("s"), (EU ? [0, 0, 0, 0] : [23, 59, 59, 999]).slice(pU)), aU)
```

#### 346. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9755-L10153` → after: `L21176-L21247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21176-L21247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L21176-L21247) · [Before (L9755-L10153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L9755-L10153)

```diff
-                 Om = /version\/(\d+(\.?_?\d+)+)/i,
-                 nm = [{
-                   test: [/googlebot/i],
-                   describe: function(mm) {
-                     var xm = {
-                         name: "Googlebot"
-                       },
-                       Qm = Xm.default.getFirstMatch(/googlebot\/(\d+(\.\d+))/i, mm) || Xm.default.getFirstMatch(Om, mm);
-                     return Qm && (xm.version = Qm), xm
-                   }
-                 }, {
-                   test: [/opera/i],
-                   describe: function(mm) {
-                     var xm = {
-                         name: "Opera"
-                       },
- ... (383 more removed lines; see GitHub link above)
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
+                 case HU:
+                 case AU:
+                   return MU(CU + "Hours", 0);
+ ... (56 more added lines; see GitHub link above)
```

#### 347. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10155-L10294` → after: `L21249-L21250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21249-L21250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L21249-L21250) · [Before (L10155-L10294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L10155-L10294)

```diff
-                 Om = Qm(18),
-                 nm = [{
-                   test: [/Roku\/DVP/],
-                   describe: function(mm) {
-                     var xm = Xm.default.getFirstMatch(/Roku\/DVP-(\d+\.\d+)/i, mm);
-                     return {
-                       name: Om.OS_MAP.Roku,
-                       version: xm
-                     }
-                   }
-                 }, {
-                   test: [/windows phone/i],
-                   describe: function(mm) {
-                     var xm = Xm.default.getFirstMatch(/windows phone (?:os)?\s?(\d+(\.\d+)*)/i, mm);
-                     return {
-                       name: Om.OS_MAP.WindowsPhone,
- ... (124 more removed lines; see GitHub link above)
+                 AU = function(UU) {
+                   return RU.s(XU % 12 || 12, UU, "0")
```

#### 348. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10296-L10385` → after: `L21252-L21306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21252-L21306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L21252-L21306) · [Before (L10296-L10385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L10296-L10385)

```diff
-                 Om = Qm(18),
-                 nm = [{
-                   test: [/googlebot/i],
-                   describe: function() {
-                     return {
-                       type: "bot",
-                       vendor: "Google"
-                     }
-                   }
-                 }, {
-                   test: [/huawei/i],
-                   describe: function(mm) {
-                     var xm = Xm.default.getFirstMatch(/(can-l01)/i, mm) && "Nova",
-                       Qm = {
-                         type: Om.PLATFORMS_MAP.mobile,
-                         vendor: "Huawei"
- ... (74 more removed lines; see GitHub link above)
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

#### 349. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10387-L10489` → after: `L21308-L21509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21308-L21509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L21308-L21509) · [Before (L10387-L10489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L10387-L10489)

```diff
-                 }, {
-                   test: [/[^-]mobi/i],
-                   describe: function() {
-                     return {
-                       type: Om.PLATFORMS_MAP.mobile
-                     }
-                   }
-                 }, {
-                   test: function(mm) {
-                     return "blackberry" === mm.getBrowserName(!0)
-                   },
-                   describe: function() {
-                     return {
-                       type: Om.PLATFORMS_MAP.mobile,
-                       vendor: "BlackBerry"
-                     }
- ... (87 more removed lines; see GitHub link above)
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

#### 350. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10491-L10619` → after: `L21511-L21549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21511-L21549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L21511-L21549) · [Before (L10491-L10619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L10491-L10619)

```diff
-             95: function(mm, xm, Qm) {
-               xm.__esModule = !0, xm.default = void 0;
-               var am, Xm = (am = Qm(17)) && am.__esModule ? am : {
-                   default: am
-                 },
-                 Om = Qm(18),
-                 nm = [{
-                   test: function(mm) {
-                     return "microsoft edge" === mm.getBrowserName(!0)
-                   },
-                   describe: function(mm) {
-                     if (/\sedg\//i.test(mm)) return {
-                       name: Om.ENGINE_MAP.Blink
-                     };
-                     var xm = Xm.default.getFirstMatch(/edge\/(\d+(\.?_?\d+)+)/i, mm);
-                     return {
- ... (113 more removed lines; see GitHub link above)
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
+             },
+             sU = EU.prototype;
+           sU.tz = function(UU, pU) {
+ ... (23 more added lines; see GitHub link above)
```

#### 351. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10621-L10628` → after: `L21551-L21768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21551-L21768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L21551-L21768) · [Before (L10621-L10628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L10621-L10628)

```diff
-               const Om = Xm.toString(),
-                 nm = am.pathname + (Om ? `?${Om}` : "") + am.hash;
-               return this.mergedDestinations.size >= 500 && this.mergedDestinations.clear(), this.mergedDestinations.set(mm, nm), nm
-             }
-             getParsedUrl() {
-               const mm = window.location.href;
-               return null !== this.parsedUrl && mm === this.parsedHref || (this.parsedHref = mm, this.parsedUrl = new URL(mm), this.mergedDestinations.clear()), this.parsedUrl
-             }
+             return aU && aU.value
+           };
+           var hU = sU.startOf;
+           sU.startOf = function(UU, pU) {
+             if (!this.$x || !this.$x.$timezone) return hU.call(this, UU, pU);
+             var aU = cU(this.format("YYYY-MM-DD HH:mm:ss:SSS"), {
+               locale: this.$L
+             });
+             return hU.call(aU, UU, pU).tz(this.$x.$timezone, !0)
+           }, cU.tz = function(UU, pU, aU) {
+             var EU = aU && pU,
+               dU = aU || pU || XU,
+               sU = HU(+cU(), dU);
+             if ("string" != typeof UU) return cU(UU).tz(dU);
+             var hU = function(UU, pU, aU) {
+                 var EU = UU - 60 * pU * 1e3,
+ ... (202 more added lines; see GitHub link above)
```

#### 352. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10631-L10647` → after: `L23363-L23910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23363-L23910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L23363-L23910) · [Before (L10631-L10647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L10631-L10647)

```diff
-             function cm(mm, xm) {
-               const Qm = Km();
-               return cm = function(xm, am) {
-                 let Xm = Qm[xm -= 388];
-                 if (void 0 === cm.IijTeA) {
-                   cm.TgIWQA = function(mm) {
-                     let xm = "",
-                       Qm = "";
-                     for (let am, Xm, Om = 0, nm = 0; Xm = mm.charAt(nm++); ~Xm && (am = Om % 4 ? 64 * am + Xm : Xm, Om++ % 4) ? xm += String.fromCharCode(255 & am >> (-2 * Om & 6)) : 0) Xm = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(Xm);
-                     for (let am = 0, Xm = xm.length; am < Xm; am++) Qm += "%" + ("00" + xm.charCodeAt(am).toString(16)).slice(-2);
-                     return decodeURIComponent(Qm)
-                   }, mm = arguments, cm.IijTeA = !0
-                 }
-                 const Om = xm + Qm[0],
-                   nm = mm[Om];
-                 return nm ? Xm = nm : (Xm = cm.TgIWQA(Xm), mm[Om] = Xm), Xm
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

#### 353. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10649-L10654` → after: `L23912-L23938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23912-L23938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L23912-L23938) · [Before (L10649-L10654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L10649-L10654)

```diff
- 
-             function Km() {
-               const mm = ["mJbUrLPlDMO", "oxz4EK5sEq", "odrRuxfsENu", "nhLfCfzcAG", "mtC2ntm2ywnOCfLs", "nJeXndyZD3fxA3jr", "nZuZnty0z3Dzwuvs", "odmYmdLUq0PkBKO", "mtyXoti3n1z1ENziDG", "nhjOCvn2ta", "mtC4nZq5q0v2DvLI", "ntG1mZC1sfnOBMjh"];
-               return (Km = function() {
-                 return mm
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

#### 354. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10656-L10699` → after: `L23940-L24078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23940-L24078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L23940-L24078) · [Before (L10656-L10699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L10656-L10699)

```diff
-             window.addEventListener("message", (function(mm) {
-                 var xm, Qm;
-                 "string" === typeof(null === (xm = mm.data) || void 0 === xm ? void 0 : xm.type) && "updateSearchParam" === (null === (Qm = mm.data) || void 0 === Qm ? void 0 : Qm.type) && (console.log(`Adding search param ${mm.data.name} with value ${mm.data.value}`), Ym.setSear … [truncated]
-               })),
-               function(mm) {
-                 const xm = cm,
-                   Qm = mm();
-                 for (;;) try {
-                   if (183486 === parseInt(xm(393)) / 1 * (parseInt(xm(398)) / 2) + parseInt(xm(388)) / 3 * (-parseInt(xm(392)) / 4) + parseInt(xm(394)) / 5 + parseInt(xm(397)) / 6 * (parseInt(xm(390)) / 7) + parseInt(xm(399)) / 8 * (-parseInt(xm(396)) / 9) + parseInt(xm(395)) / 1 … [truncated]
-                   Qm.push(Qm.shift())
-                 } catch (am) {
-                   Qm.push(Qm.shift())
-                 }
-               }(Km), (() => {
-                 let mm = Object.prototype.__defineGetter__,
-                   xm = Object.prototype.__defineSetter__;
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

#### 355. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10701` → after: `L24080-L24307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24080-L24307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L24080-L24307) · [Before (L10701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L10701)

```diff
-           function cm(mm, xm) {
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

#### 356. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10703` → after: `L24309-L24311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24309-L24311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L24309-L24311) · [Before (L10703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L10703)

```diff
-             return !(null === (Qm = (0, gm.b)(am.c, mm)) || void 0 === Qm || !Qm.showWorldsInsteadOfCustomLobbies) && (0, Xm.q)(xm)
+             null === (pU = TU) || void 0 === pU || pU.delete(UU), sU.delete(UU), queueMicrotask((() => {
+               0 === sU.size && null !== CU && (CU(), CU = null)
+             }))
```

#### 357. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10706-L10713` → after: `L24316-L24738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24316-L24738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L24316-L24738) · [Before (L10706-L10713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L10706-L10713)

```diff
-           function Km(mm, xm, Qm) {
-             let am = mm;
-             am = cm(mm, xm) ? bm : Fm(mm);
-             let Xm = `/play/${encodeURIComponent(am)}`;
-             const Om = new URLSearchParams;
-             (0, Ym.F)(xm) || Om.set("lobby", xm), (0, Ym.F)(xm) || (0, Ym.F)(Qm) || Om.set("vm", Qm);
-             const nm = Om.toString();
-             return nm && (Xm += `?${nm}`), Xm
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

#### 358. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10715-L10721` → after: `L24740-L24950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24740-L24950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L24740-L24950) · [Before (L10715-L10721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L10715-L10721)

```diff
-           const ym = "review";
- 
-           function em(mm, xm) {
-             const Qm = new URL(mm, Om.c);
-             Qm.searchParams.delete(ym);
-             const am = encodeURIComponent(xm).replaceAll("%2C", ",");
-             return `${Qm.pathname}${""===Qm.search?"?":`${Qm.search}&`}${ym}=${am}`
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

#### 359. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10724-L10737` → after: `L24957-L24959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24957-L24959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L24957-L24959) · [Before (L10724-L10737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L10724-L10737)

```diff
-           function Fm(mm) {
-             var xm, Qm;
-             const Xm = null === (xm = (0, gm.b)(am.c, mm)) || void 0 === xm ? void 0 : xm.urlGameName;
-             if (Xm) return Xm;
-             const Om = (0, nm.qb)(mm),
-               Ym = null === (Qm = (0, gm.b)(am.c, Om)) || void 0 === Qm ? void 0 : Qm.urlGameNameWithoutVariation;
-             return Ym ? `${Ym}${mm.slice(Om.length)}` : mm
-           }
-           const bm = "worlds",
-             Vm = [
-               ["99nights", "ninetyNineNights"],
-               [bm, "classic"]
-             ];
-           let Dm = null;
+       function kU() {
+         return yU(), xU
+       }
```

#### 360. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10739` → after: `L24961-L25090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24961-L25090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L24961-L25090) · [Before (L10739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L10739)

```diff
-           function um(mm) {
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

#### 361. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10741-L10788` → after: `L25092-L25129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25092-L25129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L25092-L25129) · [Before (L10741-L10788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L10741-L10788)

```diff
-             const Qm = mm;
-             return (0, Xm.t)(Qm) ? Qm : null !== (xm = function() {
-               if (!Dm) {
-                 Dm = new Map(Vm.map((mm => {
-                   let [xm, Qm] = mm;
-                   return [xm.toLowerCase(), Qm]
-                 })));
-                 for (const mm of Object.keys(am.c)) Dm.set(mm.toLowerCase(), mm), Dm.set(Fm(mm).toLowerCase(), mm)
-               }
-               return Dm
-             }().get(mm.toLowerCase())) && void 0 !== xm ? xm : Qm
-           }
-         }, , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => gx,
-             d: () => ex,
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

#### 362. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10790-L10801` → after: `L25131-L25847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25131-L25847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L25131-L25847) · [Before (L10790-L10801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L10790-L10801)

```diff
-           var Dm = Qm(512),
-             um = Qm(515),
-             Pm = Qm(519),
-             tm = Qm(527),
-             Jm = Qm(529),
-             Am = Qm(533);
-           const Zm = {
-             type: "Lucky Block",
-             title: "game:luckyBedwars",
-             description: "Open lucky blocks, upgrade your gear and break enemy beds. Last team standing wins!",
-             smallPicture: "lucky_bedwars_thumbnail_small",
-             largePicture: "lucky_bedwars_thumbnail_large",
+         if (HU.j.setItem(DU, aU)) {
+           if (UU.appCopy) {
+             var EU;
+             UU.hiddenAt = aU.visible ? null : null !== (EU = UU.hiddenAt) && void 0 !== EU ? EU : aU.beatAt;
+             const cU = {
+               ...aU,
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
+ ... (701 more added lines; see GitHub link above)
```

#### 363. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10804-L10845` → after: `L25850-L25854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25850-L25854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L25850-L25854) · [Before (L10804-L10845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L10804-L10845)

```diff
-               type: "newMap",
-               dateAdded: new Date("2026-11-04T12:00:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-           };
-           var km = Qm(538),
-             om = Qm(542),
-             Sm = Qm(546),
-             Tm = Qm(552),
-             rm = Qm(559),
-             dm = Qm(561),
-             sm = Qm(565),
-             Gm = Qm(567),
-             fm = Qm(575),
- ... (26 more removed lines; see GitHub link above)
+               type: "popular"
+             }]
+           },
+           classic_creative: {
+             thumbnailUseLongRatio: !0,
```

#### 364. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10847-L10851` → after: `L25856-L26006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25856-L26006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L25856-L26006) · [Before (L10847-L10851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L10847-L10851)

```diff
-               type: "updated",
-               dateAdded: new Date("2026-10-29T12:00:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: []
+               type: "popular"
+             }]
+           },
+           greenville: {
+             thumbnailUseLongRatio: !0
+           }
+         }
+       }
+     }, , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         c: () => EU
+       });
+       const EU = {
+         title: "bloxd.io",
+         availableGameNamesWithVariation: {
+           topGameGroup: [
+ ... (135 more added lines; see GitHub link above)
```

#### 365. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10853-L11547` → after: `L26008-L26146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26008-L26146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L26008-L26146) · [Before (L10853-L11547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L10853-L11547)

```diff
-           var xx = Qm(683),
-             Qx = Qm(687),
-             ax = Qm(692);
-           var Xx = Qm(701);
-           const Ox = ["classic_survival", "classic", "classic_creative", "classic_creativeFlat"],
-             nx = "game:sandbox",
-             gx = {
-               parkour: nm.d,
-               fishing: gm.e,
-               flagCapture: {
-                 type: "Duels",
-                 title: "Capture The Flag",
-                 description: "Get the flag and return it to your base. First to 3 wins!",
-                 smallPicture: "ctf_image-compressed",
-                 largePicture: "ctf_image-compressed",
-                 thumbnailUseLongRatio: !1,
- ... (679 more removed lines; see GitHub link above)
+         for (const EU of Object.values(UU.availableGameNamesWithVariation)) EU && aU(EU);
+         return pU
+       }
+ 
+       function cU(UU) {
+         var pU;
+         return [...EU(UU), ...null !== (pU = UU.openGamesOffHomePage) && void 0 !== pU ? pU : []]
+       }
+       aU.d(pU, {
+         e: () => EU,
+         f: () => cU
+       })
+     }, , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => sU,
+         h: () => cU,
+ ... (123 more added lines; see GitHub link above)
```

#### 366. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11549-L11620` → after: `L26148-L26207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26148-L26207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L26148-L26207) · [Before (L11549-L11620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L11549-L11620)

```diff
-             Yx = {
-               brainrotBedwars: {
-                 type: "Arena",
-                 title: "Brainrot BedWars",
-                 description: "Collect Brainrots, defend your bed and break enemy beds. Last team standing wins!",
-                 smallPicture: "brainrot_bedwars_thumbnail_small",
-                 largePicture: "brainrot_bedwars_thumbnail_large",
-                 urlGameNameWithoutVariation: "brainrot-bedwars",
-                 thumbnailUseLongRatio: !0,
-                 badges: [],
-                 useRejoinLastLobbyButton: !1,
-                 canCreateCustomLobbies: !1,
-                 disableActiveUserAnalytics: !0,
-                 canCreatePublicRequestedLobbyName: !1,
-                 additionalMetaTags: []
-               }
- ... (56 more removed lines; see GitHub link above)
+             prizeGoals: [{
+               board: "wins",
+               target: 3,
+               labelKey: "gameEvents:halloween2026WinsGoal"
+             }, {
+               board: "treats_collected",
+               target: 2e3,
+               labelKey: "gameEvents:halloween2026TreatsGoal"
+             }]
+           },
+           christmas2026: {
+             gameName: "secretSanta",
+             startsAt: new Date("2026-12-02T00:00:00Z"),
+             endsAt: EU,
+             titleKey: "gameEvents:christmas2026Title",
+             prizePack: "christmas2026",
+ ... (44 more added lines; see GitHub link above)
```

#### 367. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11623-L11626` → after: `L26399-L26401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26399-L26401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L26399-L26401) · [Before (L11623-L11626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L11623-L11626)

```diff
-           function ex(mm) {
-             var xm, Qm;
-             return null === (xm = null === (Qm = yx(mm)) || void 0 === Qm ? void 0 : Qm.canCreateCustomLobbies) || void 0 === xm || xm
-           }
+       function vU(UU) {
+         (0, dU.c)(UU) && DU.close()
+       }
```

#### 368. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11628-L11640` → after: `L26403-L26405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26403-L26405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L26403-L26405) · [Before (L11628-L11640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L11628-L11640)

```diff
-           function Fx(mm) {
-             var xm, Qm;
-             return null !== (xm = null === (Qm = yx(mm)) || void 0 === Qm ? void 0 : Qm.shaderPackPolicy) && void 0 !== xm ? xm : "strict"
-           }
-         }, , , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => Xm,
-             e: () => nm,
-             f: () => Dm,
-             i: () => Om
-           });
-           var am = Qm(121);
-           const Xm = !1;
+       function AU() {
+         return (0, XU.o)(["menuStack"]).menuStack
+       }
```

#### 369. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11642-L11643` → after: `L26407-L26926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26407-L26926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L26407-L26926) · [Before (L11642-L11643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L11642-L11643)

```diff
-           function Om() {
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

#### 370. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11645-L11650` → after: `L26928-L26940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26928-L26940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L26928-L26940) · [Before (L11645-L11650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L11645-L11650)

```diff
- 
-           function nm() {
-             {
-               if ("undefined" === typeof window) return !1;
-               const mm = window.location.hostname;
-               return mm.includes("preprod") || mm.includes(am.e)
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

#### 371. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11652-L11670` → after: `L26942-L26963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26942-L26963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L26942-L26963) · [Before (L11652-L11670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L11652-L11670)

```diff
-           }
-           const gm = [8, 11, 15, 16, 17, 18, 19],
-             Ym = [];
-           for (let um = 0; um <= 30; um++) gm.includes(um) || Ym.push(10 * um);
-           const cm = Ym;
-           cm.filter((mm => 0 !== mm));
-           const Km = function(mm) {
-               if (void 0 === mm || "" === mm) return 0;
-               const xm = Number(mm);
-               if (!cm.includes(xm)) throw new Error(`Invalid port offset "${mm}". Must be one of: ${cm.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
-               return xm
-             }("0"),
-             ym = 4500;
- 
-           function em(mm, xm) {
-             const Qm = {};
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

#### 372. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11672-L11736` → after: `L26965-L27128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26965-L27128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L26965-L27128) · [Before (L11672-L11736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L11672-L11736)

```diff
-               1: 6585,
-               2: 6586,
-               3: 6587
-             },
-             bm = {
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

#### 373. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11738-L11773` → after: `L27130-L27325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27130-L27325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L27130-L27325) · [Before (L11738-L11773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L11738-L11773)

```diff
-           const Dm = function(mm) {
-             const xm = nm() ? Fm : bm;
-             return {
-               indexServerPort: ym + mm,
-               staticServerPort: ym + mm,
-               staticServerNginxPort: ym + mm - 1e3,
-               matchmakingServerPort: 6522 + mm,
-               matchmakingServerNginxPort: 5522 + mm,
-               socialServerPorts: em(xm, mm),
-               socialServerNginxPorts: em(Vm, mm),
-               localDynamoDbPort: 8e3 + mm
-             }
-           }(Km)
-         }, , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => Om,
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
