# Changed — Bundle Modifications Report (Part 022 / 100)

- **Updated at**: `2026-12-30T01:02 JST`
- **Part**: `22 / 100` (**291** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 021](part-021.md) · [Part 023 →](part-023.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/280.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/280.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9)

#### 5. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L35-L41` → after: `L1193-L1222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1193-L1222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/280.js#L1193-L1222) · [Before (L35-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/280.js#L35-L41)

```diff
-       play() {
-         const ZZ = this._howl.play(GZ.b);
-         (0, GZ.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), ZZ);
-         const fZ = {
-           stop: () => {
-             var QZ;
-             return null === (QZ = this.liveHowl()) || void 0 === QZ || QZ.stop(ZZ), fZ
+     }
+ 
+     function Tb(hh) {
+       return void 0 !== hh && !((bh = hh).endsWith("_none") || bh === Zh.c);
+       var bh
+     }
+ 
+     function Hb(hh) {
+       let {
+         outfit: bh,
+         fallback: Bh
+       } = hh;
+       const {
+         userContext: Vh
+       } = (0, mh.e)(), kh = (0, xh.useRef)(null), {
+         previewEmote: Oh,
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L43-L45` → after: `L1224-L1225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1224-L1225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/280.js#L1224-L1225) · [Before (L43-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/280.js#L43-L45)

```diff
-           fade: (QZ, aZ, sZ) => {
-             var GZ;
-             return null === (GZ = this.liveHowl()) || void 0 === GZ || GZ.fade(QZ, aZ, sZ, ZZ), fZ
+           onDrawn: () => {
+             null !== oh && Zh(oh)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L47-L49` → after: `L1227-L1333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1227-L1333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/280.js#L1227-L1333) · [Before (L47-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/280.js#L47-L49)

```diff
-           rate: QZ => {
-             var aZ;
-             return null === (aZ = this.liveHowl()) || void 0 === aZ || aZ.rate(QZ, ZZ), fZ
+           onSetupFailed: () => {
+             nh(!0)
+           }
+         })
+       })
+     }
+   },
+   39947: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => Wh,
+       e: () => Th
+     });
+     Bh(5947);
+     var xh = Bh(52),
+       Vh = Bh(1950),
+       kh = Bh(5300),
+ ... (91 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L51-L68` → after: `L1335-L1343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1335-L1343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/280.js#L1335-L1343) · [Before (L51-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/280.js#L51-L68)

```diff
-           setRelativeVolume: QZ => {
-             if (QZ > 1) throw new Error("Volume should be <= 1");
-             const aZ = NZ.e.get("soundOnFromAd") ? QZ : 0,
-               sZ = this.liveHowl();
-             return sZ && (0, GZ.f)(sZ, Math.min(1, aZ * this._volumeMultiplier.getTotalMultipliedVal()), ZZ), fZ
-           }
-         };
-         return fZ
-       }
-       liveHowl() {
-         return this._unloaded ? null : this._howl
-       }
-       loaded() {
-         return "loaded" === this._howl.state()
-       }
-       unloadOnceIdle() {
- ... (2 more removed lines; see GitHub link above)
+           kh = this.heldWaiters;
+         this.heldWaiters = [];
+         const Oh = Vh.c.updateCosmetics(hh, bh).then((() => (xh(!0), !0)), (hh => (console.error("Failed to update cosmetics", hh), xh(!1), !1))),
+           vh = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
+         this.sendsInFlight++, this.inFlight = Promise.all([vh, Oh]).then((hh => {
+           let [bh, Bh] = hh;
+           return this.sendsInFlight--, bh && Bh
+         })), this.inFlight.then((hh => {
+           for (const bh of kh) bh(hh)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L71-L72` → after: `L1346-L1347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1346-L1347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/280.js#L1346-L1347) · [Before (L71-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/280.js#L71-L72)

```diff
-       setGlobalVolume(ZZ) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", ZZ), this._howl.volume(ZZ)
+       get sendCount() {
+         return this.sends
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L74-L78` → after: `L1349-L1354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1349-L1354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/280.js#L1349-L1354) · [Before (L74-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/280.js#L74-L78)

```diff
-     }
-     const zZ = new class {
-       constructor() {
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, rZ.l.subscribe("appManagerUpdated|soundVolume", (ZZ => {
-           for (const fZ of Object.values(this.stereoSounds)) fZ.setGlobalVolume(ZZ)
+       failedSince(hh) {
+         return [...this.unsaved.values()].some((bh => bh > hh))
+       }
+       whenSaved() {
+         return null === this.timer ? this.inFlight : new Promise((hh => {
+           this.heldWaiters.push(hh)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L81-L83` → after: `L1357-L1365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1357-L1365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/280.js#L1357-L1365) · [Before (L81-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/280.js#L81-L83)

```diff
-       play(ZZ, fZ) {
-         const QZ = this.loadSound(this.stereoSounds, ZZ).play();
-         return QZ.setRelativeVolume(fZ), QZ
+     };
+ 
+     function Oh() {
+       const hh = kh.sendCount;
+       return {
+         whenSaved: async () => {
+           const bh = await kh.whenSaved();
+           return kh.failedSince(hh) ? "failed" : bh ? "saved" : "unsaved"
+         }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L85-L88` → after: `L1367-L1467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1367-L1467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/280.js#L1367-L1467) · [Before (L85-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/280.js#L85-L88)

```diff
-       preload(ZZ) {
-         const fZ = (0, aZ.m)(ZZ) ? [ZZ] : (0, aZ.r)(ZZ);
-         if (0 === fZ.length) throw new Error(`Invalid sound name ${ZZ} (no sound has it or starts with it)`);
-         for (const QZ of fZ) this.loadSound(this.stereoSounds, QZ)
+     }
+ 
+     function vh(hh, bh) {
+       for (const [Bh, xh] of bh) hh.setPlayerCosmetics(Bh, xh);
+       if (null === xh.gameBridge.latest("connectedGame").websocketUrl) kh.save(hh, bh);
+       else
+         for (const [Bh, Vh] of bh) xh.gameBridge.send("updateMyCosmetic", {
+           RV: Bh,
+           nV: Vh
+         })
+     }
+   },
+   39766: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => Wh,
+       g: () => Oh,
+ ... (85 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L90-L104` → after: `L1469-L1540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1469-L1540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/280.js#L1469-L1540) · [Before (L90-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/280.js#L90-L104)

```diff
-       preloadAtIdle(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CZ.f;
-         const QZ = ZZ.filter((ZZ => !this.idlePreloads.has(ZZ)));
-         for (const sZ of QZ) this.idlePreloads.add(sZ);
-         const aZ = this.idlePreloadGeneration;
-         (0, IZ.b)(QZ, {
-           ...fZ,
-           GZ: () => aZ !== this.idlePreloadGeneration,
-           fetchFile: ZZ => {
-             this.idlePreloads.delete(ZZ);
-             try {
-               return this.preload(ZZ), Promise.resolve()
-             } catch (fZ) {
-               return Promise.reject(fZ)
-             }
+     }
+     const vh = {
+       "Wood Enchanting Table": [{
+         min: 1,
+         max: 2
+       }, {
+         min: 3,
+         max: 4
+       }, {
+         min: 5,
+         max: 6
+       }],
+       "Stone Enchanting Table": [{
+         min: 2,
+         max: 4
+       }, {
+ ... (56 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L106` → after: `L1542-L1558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1542-L1558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/280.js#L1542-L1558) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/280.js#L106)

```diff
-         })
+           return 72 * bh
+         },
+         xh = .3 - .78 * bh,
+         Vh = .5 - .78 * bh,
+         kh = .6 - .7 * bh,
+         Oh = .8 - .6 * bh;
+       let vh = Bh(xh),
+         Zh = Bh(Vh) - vh,
+         Rh = Bh(kh) - Zh - vh,
+         nh = Bh(Oh) - Rh - Zh - vh;
+       xh < .041 && (Zh /= 1 - vh, Rh /= 1 - vh, nh /= 1 - vh, vh = 0), Vh < .041 && (vh /= 1 - Zh, Rh /= 1 - Zh, nh /= 1 - Zh, Zh = 0), kh < .041 && (vh /= 1 - Rh, Zh /= 1 - Rh, nh /= 1 - Rh, Rh = 0), Oh < .041 && (vh /= 1 - nh, Zh /= 1 - nh, Rh /= 1 - nh, nh = 0);
+       return {
+         commonProb: vh,
+         uncommonProb: Zh,
+         rareProb: Rh,
+         epicProb: nh,
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L108-L116` → after: `L1560-L1595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1560-L1595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/280.js#L1560-L1595) · [Before (L108-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/280.js#L108-L116)

```diff
-       loadSound(ZZ, fZ) {
-         const QZ = ZZ[fZ];
-         if (QZ) return QZ;
-         const sZ = this.makeSound(ZZ, fZ);
-         for (const pZ of null !== (GZ = (0, aZ.n)(fZ)) && void 0 !== GZ ? GZ : []) {
-           var GZ;
-           ZZ[pZ] || this.makeSound(ZZ, pZ)
-         }
-         return sZ
+     }
+ 
+     function oh(hh) {
+       const {
+         commonProb: bh,
+         uncommonProb: Bh,
+         rareProb: xh,
+         epicProb: Vh,
+         legendaryProb: kh
+       } = nh(hh);
+       return [{
+         item: "Tier 1",
+         weight: bh
+       }, {
+         item: "Tier 2",
+         weight: Bh
+ ... (20 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L118-L130` → after: `L1597-L1600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1597-L1600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/280.js#L1597-L1600) · [Before (L118-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/280.js#L118-L130)

```diff
-       makeSound(ZZ, fZ) {
-         (0, KZ.c)(fZ);
-         const QZ = new qZ(fZ, NZ.e.get("soundVolume"));
-         return ZZ[fZ] = QZ, QZ
-       }
-       freeSoundsAfterGame() {
-         (0, vZ.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
-       }
-       freeSounds() {
-         for (const [ZZ, fZ] of Object.entries(this.stereoSounds)) !gZ.d.has((0, aZ.h)(ZZ)) && fZ.loaded() && (fZ.unloadOnceIdle(), delete this.stereoSounds[ZZ])
-       }
-     }
-   }
+     }
+   },
+   39968: () => {},
+   39971: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/281.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/281.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L2)

```diff
- export const ids = [280, 281];
+ export const ids = [281, 282];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L4)

```diff
-   42649: (ZZ, fZ, QZ) => {
+   39480: (hh, bh, Bh) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L6)

```diff
-       GiftOpening: () => pf
+       GemsBought: () => Gh
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L8-L9) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L8-L9)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1360),
+     var xh = Bh(52),
+       Vh = Bh(1326),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L11-L45` → after: `L11-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L11-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L11-L31) · [Before (L11-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L11-L45)

```diff
-       pZ = QZ(1509),
-       yZ = QZ(20),
-       rZ = QZ(1937),
-       NZ = QZ(4822),
-       gZ = QZ(7453),
-       IZ = QZ(1909),
-       CZ = QZ(1829),
-       KZ = QZ(4513),
-       vZ = QZ(4811),
-       uZ = QZ(4500),
-       qZ = QZ(1422),
-       zZ = QZ(6494),
-       hZ = QZ(1395);
-     const oZ = {
-       festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
-       sweater: "\u2744"
- ... (19 more removed lines; see GitHub link above)
+       Oh = Bh(1467),
+       vh = Bh(3689),
+       Zh = Bh(39489),
+       Rh = Bh(7498),
+       nh = Bh(4803),
+       oh = Bh(5641),
+       Wh = Bh(3928),
+       Th = Bh(6593),
+       Hh = Bh(5433),
+       th = Bh(3286),
+       fh = Bh(5300),
+       Xh = Bh(5308),
+       Kh = Bh(1364);
+     const mh = (0, xh.forwardRef)((function(hh, bh) {
+         var Bh, xh;
+         let {
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L47-L97` → after: `L33-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L33-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L33-L42) · [Before (L47-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L47-L97)

```diff
-           children: [(0, hZ.jsxs)("div", {
-             className: "GiftBoxCube",
-             children: [(0, hZ.jsxs)("div", {
-               className: "GiftBoxFace GiftBoxFront",
-               children: [rZ && (0, hZ.jsx)("span", {
-                 className: "GiftBoxPrint",
-                 children: rZ
-               }), "blocks" === fZ && (0, hZ.jsxs)("svg", {
-                 className: "GiftBoxCracks",
-                 viewBox: "0 0 100 80",
-                 "aria-hidden": !0,
-                 children: [(0, hZ.jsx)("polyline", {
-                   points: "50,0 44,18 56,30 47,48 58,62 52,80"
-                 }), (0, hZ.jsx)("polyline", {
-                   points: "44,18 24,26 14,44"
-                 }), (0, hZ.jsx)("polyline", {
- ... (35 more removed lines; see GitHub link above)
+           className: "GemsBoughtWallet",
+           children: (0, Kh.jsx)(nh.j, {
+             className: "PremiumCurrencyAmountBalance",
+             amount: null === kh ? null : Oh
+           })
+         })
+       })),
+       wh = 520,
+       lh = 220,
+       Ch = 100;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L100-L109` → after: `L45-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L45-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L45-L51) · [Before (L100-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L100-L109)

```diff
-       const [QZ] = fZ.cosmeticPacks;
-       return void 0 !== QZ ? (0, bZ.i)(QZ) : fZ.superDays > 0 ? ZZ("paymentHistory:superRankDays", {
-         count: fZ.superDays
-       }) : fZ.hyperDays > 0 ? ZZ("paymentHistory:hyperRankDays", {
-         count: fZ.hyperDays
-       }) : void 0 !== fZ.seasonPassLevel ? ZZ("paymentHistory:seasonPassLevel", {
-         level: fZ.seasonPassLevel
-       }) : ZZ("paymentHistory:premiumCurrency", {
-         count: fZ.premiumCurrency
-       })
+       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       try {
+         const xh = Zh.soundManager.play(hh, bh);
+         1 !== Bh && xh.rate(Bh)
+       } catch (xh) {
+         console.warn("[gems-bought] a sound failed to play", xh)
+       }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L113-L120` → after: `L55-L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L55-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L55-L61) · [Before (L113-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L113-L120)

```diff
-       var fZ, QZ;
-       const {
-         t: aZ
-       } = (0, pZ.J)(), sZ = (0, cZ.h)(null !== (fZ = ZZ.message) && void 0 !== fZ ? fZ : "");
-       return null === sZ ? null : aZ(sZ.key, {
-         name: ZZ.recipientName,
-         tier: null !== (QZ = ZZ.tierLabel) && void 0 !== QZ ? QZ : ""
-       })
+       const bh = hh.getBoundingClientRect();
+       if (0 === bh.width || 0 === bh.height) return !1;
+       for (const Bh of document.elementsFromPoint(bh.left + bh.width / 2, bh.top + bh.height / 2))
+         if (null === Bh.closest(".GemsBoughtScreen")) {
+           if (hh.contains(Bh)) return !0;
+           if (!Lh(Bh)) return !1
+         } return !1
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L124-L145` → after: `L66-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L66-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L66-L71) · [Before (L124-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L124-L145)

```diff
-       let {
-         gift: fZ,
-         shown: QZ
-       } = ZZ;
-       const {
-         t: aZ
-       } = (0, pZ.J)(), sZ = WZ(fZ);
-       return (0, hZ.jsxs)("div", {
-         className: GZ()("GiftOpeningCard", {
-           GiftOpeningCardShown: QZ
-         }),
-         children: [(0, hZ.jsx)("div", {
-           className: "GiftOpeningItem SmallTextBold",
-           children: AZ(aZ, fZ.items)
-         }), null !== sZ && (0, hZ.jsx)("div", {
-           className: "GiftOpeningCardMessage SmallTextLight",
- ... (6 more removed lines; see GitHub link above)
+       return !(hh instanceof HTMLImageElement || hh instanceof HTMLCanvasElement || hh instanceof HTMLVideoElement || hh instanceof HTMLIFrameElement || hh instanceof SVGElement) && [null, "::before", "::after"].every((bh => function(hh) {
+         var bh;
+         if ("none" !== hh.backgroundImage) return !1;
+         const Bh = null === (bh = /rgba?\(([^)]*)\)/.exec(hh.backgroundColor)) || void 0 === bh ? void 0 : bh[1].split(/[\s,/]+/).filter(Boolean)[3];
+         return "transparent" === hh.backgroundColor || void 0 !== Bh && Number(Bh) < Qh
+       }(getComputedStyle(hh, bh))))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L150` → after: `L76-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L76-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L76-L81) · [Before (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L150)

```diff
-         gift: fZ
+         flight: bh,
+         count: Bh,
+         total: Vh,
+         endAfterMs: kh = Ch,
+         takeHeld: Oh,
+         onDone: vh
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L152-L155` → after: `L83-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L83-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L83-L158) · [Before (L152-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L152-L155)

```diff
-       const QZ = WZ(fZ);
-       return null === QZ ? null : (0, hZ.jsx)("div", {
-         className: "GiftOpeningIntroMessage SmallTextLight",
-         children: `"${QZ}"`
+       const Zh = (0, xh.useRef)([]),
+         Rh = (0, xh.useRef)(vh);
+       Rh.current = vh;
+       const oh = (0, xh.useRef)(Oh);
+       oh.current = Oh;
+       const Wh = (0, xh.useRef)(null);
+       return (0, xh.useEffect)((() => {
+         if (null === bh) return;
+         const {
+           landing: hh,
+           fromX: xh,
+           fromY: Oh
+         } = bh, vh = hh.getBoundingClientRect(), nh = vh.left + vh.width / 2, Th = vh.top + vh.height / 2, Hh = null === Wh.current;
+         Wh.current ??= oh.current();
+         const th = Wh.current > 0 ? Wh.current : Vh,
+           fh = Math.floor(th / Bh);
+ ... (60 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L161-L165` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L239) · [Before (L161-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L161-L165)

```diff
-         gift: fZ,
-         preview: QZ,
-         analyticsValue: aZ,
-         onReplay: sZ,
-         onClose: GZ
+         bought: Bh
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L169-L642` → after: `L243-L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L243-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L243-L254) · [Before (L169-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L169-L642)

```diff
-       } = (0, pZ.J)(), {
-         gameState: gZ
-       } = (0, yZ.p)(["gameState"]), KZ = !QZ && fZ.items.cosmeticPacks.length > 0 && !(0, yZ.h)(gZ);
-       return (0, hZ.jsxs)("div", {
-         className: "GiftOpeningButtons",
-         children: [QZ && (0, hZ.jsxs)(IZ.d, {
-           className: "GiftOpeningButton",
-           touchPressOn: "pointerup",
-           onClick: sZ,
-           children: [(0, hZ.jsx)(CZ.d, {
-             name: "rotate-right"
-           }), " ", NZ("giftOpening:replay")]
-         }), KZ && (0, hZ.jsx)(IZ.d, {
-           className: "GiftOpeningButton",
-           padDefaultFocus: !0,
-           touchPressOn: "pointerup",
- ... (458 more removed lines; see GitHub link above)
+       } = (0, Oh.D)(), [th, fh] = (0, xh.useState)("load"), [wh, lh] = (0, xh.useState)(null), [Ch, Qh] = (0, xh.useState)(!1), [Lh] = (0, xh.useState)(vh.d), Gh = (0, xh.useRef)(null), yh = (0, xh.useRef)(null), Ph = (0, xh.useRef)(th);
+       Ph.current = th;
+       const rh = null !== (bh = eh[Bh.tier]) && void 0 !== bh ? bh : eh[0],
+         Uh = Wh.c[Bh.tier],
+         Ah = Bh.bonus > 0 && null !== Bh.bonusTrack,
+         [Mh, Eh] = (0, xh.useState)(Lh);
+       (0, Th.d)(Mh ? "unseen" : null), (0, xh.useEffect)((() => {
+         const hh = setTimeout((() => {
+           Eh(!0)
+         }), qh + 100);
+         return () => {
+           clearTimeout(hh)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L644-L702` → after: `L256-L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L256-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L256-L259) · [Before (L644-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L644-L702)

```diff
-         fZ.closePath(), fZ.fill()
-       }))
-     }
- 
-     function mZ(ZZ, fZ) {
-       return OZ(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, fZ, ((fZ, QZ) => {
-         const aZ = fZ.createRadialGradient(QZ / 2, QZ / 2, 0, QZ / 2, QZ / 2, QZ / 2);
-         aZ.addColorStop(0, "rgba(255,255,255,1)"), aZ.addColorStop(.25, ZZ), aZ.addColorStop(1, "rgba(0,0,0,0)"), fZ.fillStyle = aZ, fZ.fillRect(0, 0, QZ, QZ)
-       }))
-     }
-     const lZ = {
-       classic: ZZ => [FZ("#e63946", ZZ), FZ("#ffffff", ZZ), FZ("#ffd166", ZZ), FZ("#2a9d8f", ZZ), RZ("#ffd166", ZZ, 14)],
-       blocks: ZZ => [TZ("#6abe30", "#8a5a33", ZZ), TZ("#8a5a33", "#6d4426", ZZ), TZ("#9da3a6", "#7b8083", ZZ), TZ("#7ff3f0", "#3fb7c0", ZZ)],
-       sweater: ZZ => [mZ("#ffffff", ZZ, 18), mZ("#dff3ff", ZZ, 12), RZ("#ffffff", ZZ, 12)],
-       festive: ZZ => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((fZ => function(ZZ, fZ) {
-         return OZ(26, fZ, ((fZ, QZ) => {
- ... (43 more removed lines; see GitHub link above)
+       }), []);
+       const uh = !Lh && void 0 !== Bh.heldInWallet,
+         hb = (0, xh.useRef)(null),
+         [bb, Bb] = (0, xh.useState)(!1);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L704-L840` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L261) · [Before (L704-L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L704-L840)

```diff
-     function jZ(ZZ) {
-       return ZZ[Math.floor(Math.random() * ZZ.length)]
-     }
-     class BZ {
-       constructor(ZZ, fZ) {
-         var QZ, aZ, sZ;
-         this.canvas = ZZ, this.options = fZ, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
-           const fZ = Math.min(ZZ - this.lastAt, 50);
-           this.lastAt = ZZ, this.spawnLingering(fZ), this.step(fZ), this.draw();
-           const QZ = ZZ < this.embersUntil || ZZ < this.rainUntil;
-           this.frame = this.particles.length > 0 || QZ ? requestAnimationFrame(this.oC) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
-         }, this.context = ZZ.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, fZ.phone ? 1.5 : 2), this.sprites = (QZ = fZ.wrap, aZ = YZ[fZ.tier], sZ = this.scale, {
-           burst: lZ[QZ](sZ),
-           spark: mZ(aZ, sZ),
-           rain: [RZ("#ffc83d", sZ, 16), FZ("#ffc83d", sZ), FZ("#fff1b8", sZ)]
-         }), this.resize()
- ... (121 more removed lines; see GitHub link above)
+       function xb() {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L842-L864` → after: `L263-L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L263-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L263-L279) · [Before (L842-L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L842-L864)

```diff
-         this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (ZZ = this.context) || void 0 === ZZ || ZZ.clearRect(0, 0, this.canvas.width, this.canvas.height)
-       }
-       stop() {
-         this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
-       }
-       wake() {
-         0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.oC), this.canvas.style.visibility = "visible")
-       }
-       step(ZZ) {
-         const fZ = ZZ / 1e3;
-         let QZ = 0;
-         for (const aZ of this.particles)
-           if (aZ.ageMs += ZZ, !(aZ.ageMs >= aZ.lifeMs)) {
-             if ("converge" === aZ.motion) {
-               const ZZ = aZ.ageMs / aZ.lifeMs,
-                 fZ = ZZ * ZZ * ZZ;
- ... (7 more removed lines; see GitHub link above)
+         let bh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if ("show" !== Ph.current) return;
+         const Bh = uh ? function() {
+           for (const hh of Xh.i.getLandings(Xh.e))
+             if (Yh(hh)) return hh;
+           return null
+         }() : null;
+         if (uh && null === Bh && null === hb.current && !bh) return Qh(!0), void setTimeout((() => {
+           Ob.current(!0)
+         }));
+         const xh = null !== Bh && void 0 !== Bh ? Bh : uh ? hb.current : null,
+           Vh = null === (hh = Gh.current) || void 0 === hh ? void 0 : hh.getBoundingClientRect();
+         null !== xh && void 0 !== Vh ? (Bb(null === Bh), lh({
+           landing: xh,
+           fromX: Vh.left + Vh.width / 2,
+           fromY: Vh.top + Vh.height / 2
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L894-L959` → after: `L282-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L282-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L282-L293) · [Before (L894-L959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L894-L959)

```diff
-     function pf(ZZ) {
-       let {
-         request: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, pZ.J)(), {
-         userContext: sZ
-       } = (0, qZ.d)(), {
-         gift: oZ,
-         preview: cZ
-       } = fZ, {
-         isTouchScreen: bZ
-       } = (0, yZ.p)(["isTouchScreen"]), AZ = function(ZZ) {
-         var fZ;
-         const QZ = UZ.g.find((fZ => fZ.id === ZZ));
- ... (50 more removed lines; see GitHub link above)
+       function Vb() {
+         const hh = yh.current;
+         "fly" === Ph.current ? (0, Hh.g)(Bh) : "show" === Ph.current && null !== hh && performance.now() - hh >= gh && xb()
+       }
+       const kb = (0, xh.useRef)(Vb);
+       kb.current = Vb;
+       const Ob = (0, xh.useRef)(xb);
+       Ob.current = xb, (0, xh.useEffect)((() => {
+         const hh = document.activeElement;
+         hh instanceof HTMLElement && !hh.matches("input, textarea, [contenteditable]") && hh.blur();
+         const bh = hh => {
+           (Fh.has(hh.key) || "Tab" === hh.key) && (hh.preventDefault(), hh.stopImmediatePropagation(), Fh.has(hh.key) && !hh.repeat && kb.current())
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L961-L964` → after: `L295-L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L295-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L295-L312) · [Before (L961-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L961-L964)

```diff
-       (0, zZ.e)("paused"), (0, aZ.useEffect)((() => {
-         const ZZ = setTimeout((() => {
-           xZ(!0)
-         }), Gf);
+         return window.addEventListener("keydown", bh, {
+           capture: !0
+         }), () => {
+           window.removeEventListener("keydown", bh, {
+             capture: !0
+           })
+         }
+       }), []);
+       const [vb, Zb] = (0, xh.useState)(!1);
+       (0, xh.useEffect)((() => {
+         let hh = !0;
+         const bh = () => {
+             hh && Zb(!0)
+           },
+           Bh = setTimeout(bh, Nh),
+           xh = Gh.current;
+ ... (2 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L966` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L314) · [Before (L966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L966)

```diff
-           clearTimeout(ZZ)
+           hh = !1, clearTimeout(Bh)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L969-L1004` → after: `L317-L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L317-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L317-L335) · [Before (L969-L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L969-L1004)

```diff
-         const ZZ = (0, sf.b)(),
-           QZ = pf.canvas.current,
-           aZ = QZ && !ZZ ? new BZ(QZ, {
-             wrap: AZ,
-             tier: WZ,
-             phone: bZ
-           }) : null,
-           sZ = () => {
-             null === aZ || void 0 === aZ || aZ.resize()
-           };
-         window.addEventListener("resize", sZ),
-           function(ZZ) {
-             for (const fZ of ["wobble", "pop", "sparkle", "sting"]) MZ.soundManager.preload(tZ(fZ, ZZ))
-           }(WZ), HZ("arrive");
-         const GZ = new PZ({
-           box: pf.box.current,
- ... (20 more removed lines; see GitHub link above)
+         vb && Mh && fh((hh => "load" === hh ? "show" : hh))
+       }), [vb, Mh]), (0, xh.useEffect)((() => {
+         if ("show" === th) {
+           yh.current = performance.now();
+           const hh = [setTimeout((() => {
+             ih(rh.sting, .7)
+           }), sh), setTimeout((() => {
+             ih("exp_collect", .4)
+           }), zh), setTimeout((() => {
+             Qh(!0)
+           }), Dh), setTimeout((() => {
+             Ah && ih("harp_pling", .35)
+           }), ch), setTimeout((() => {
+             uh && Ob.current()
+           }), Jh), setTimeout((() => {
+             fh("exit")
+ ... (3 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1019-L1038` → after: `L338-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L338-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L338-L350) · [Before (L1019-L1038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L1019-L1038)

```diff
-       }), [VZ]);
-       const yf = () => {
-           (0, JZ.b)(fZ)
-         },
-         rf = () => {
-           var ZZ;
-           cZ || (0, rZ.reportAnalyticsClick)({
-             id: "gift.open_skip",
-             value: `${dZ}:${iZ}`
-           }), null === (ZZ = jZ.current) || void 0 === ZZ || ZZ.skip()
-         },
-         Nf = FZ || lZ,
-         gf = "arrive" === iZ || "wait" === iZ || "charge" === iZ,
-         If = "charge" === iZ || "reveal" === iZ || "card" === iZ || "wait" === iZ && Nf,
-         Cf = {
-           "--gift-tier": YZ[WZ]
- ... (4 more removed lines; see GitHub link above)
+         if ("exit" === th) {
+           const hh = setTimeout((() => {
+             (0, Hh.g)(Bh)
+           }), Lh ? 0 : Sh);
+           return () => {
+             clearTimeout(hh)
+           }
+         }
+       }), [th, rh, Ah, Bh, Lh, uh]);
+       const Rb = Bh.amount + Bh.bonus;
+       return (0, Kh.jsx)(Rh.c, {
+         className: "GemsBoughtScreen",
+         close: Vb,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1041` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L353) · [Before (L1041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L1041)

```diff
-         globallyUniqueKey: "giftOpening",
+         globallyUniqueKey: "gemsBought",
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1044-L1046` → after: `L357-L369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L357-L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L357-L369) · [Before (L1044-L1046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L1044-L1046)

```diff
-           className: GZ()("GiftOpening", `GiftOpeningTier${WZ}`, `GiftOpeningPhase_${iZ}`),
-           style: Cf,
-           ref: pf.shake,
+           className: kh()("GemsBought", `GemsBought_${th}`, `GemsBought_tier${Bh.tier}`, {
+             GemsBoughtBig: rh.big,
+             GemsBoughtOwnWallet: bb
+           }),
+           style: {
+             "--reachScale": rh.reach,
+             "--stampFrom": rh.stampFrom
+           },
+           role: "dialog",
+           "aria-modal": "true",
+           "aria-label": Vh("gemsBought:label", {
+             amount: Rb.toLocaleString()
+           }),
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1048-L1050` → after: `L371-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L371-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L371-L374) · [Before (L1048-L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L1048-L1050)

```diff
-             className: "GiftOpeningBackdrop"
-           }), (0, hZ.jsx)("div", {
-             className: "GiftOpeningRays"
+             className: "GemsBoughtBackdrop",
+             onAnimationEnd: hh => {
+               hh.target === hh.currentTarget && Eh(!0)
+             }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1052` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L376) · [Before (L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L1052)

```diff
-             className: "GiftOpeningStage",
+             className: "GemsBoughtStage",
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1054-L1093` → after: `L378-L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L378-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L378-L398) · [Before (L1054-L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L1054-L1093)

```diff
-               className: "GiftOpeningBeam",
-               ref: pf.beam
-             }), (0, hZ.jsxs)("div", {
-               className: "GiftOpeningCharacter",
-               ref: pf.character,
-               children: [(0, hZ.jsx)(vZ.b, {
-                 ref: wZ,
-                 framing: "store",
-                 owner: "other",
-                 turntableFromYaw: gf ? null : NZ.c.store.yaw,
-                 onReady: () => {
-                   var ZZ, fZ;
-                   null === (ZZ = wZ.current) || void 0 === ZZ || ZZ.resetCamera(), null === (fZ = wZ.current) || void 0 === fZ || fZ.setAllCosmetics(EZ.cosmetics)
-                 },
-                 onDrawn: () => {
-                   TZ(!0)
- ... (24 more removed lines; see GitHub link above)
+               className: "GemsBoughtRays"
+             }), (0, Kh.jsx)("div", {
+               className: "GemsBoughtGlow"
+             }), (0, Kh.jsx)("div", {
+               className: "GemsBoughtRing"
+             }), rh.big && (0, Kh.jsx)("div", {
+               className: "GemsBoughtRing GemsBoughtRingSecond"
+             }), (0, Kh.jsx)("div", {
+               className: "GemsBoughtShards",
+               children: jh.slice(0, rh.shards).map(((hh, bh) => {
+                 let [Bh, xh] = hh;
+                 return (0, Kh.jsx)("div", {
+                   className: "GemsBoughtShard",
+                   style: {
+                     "--angle": `${Bh}deg`,
+                     "--reach": xh,
+ ... (5 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1095-L1096` → after: `L400-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L400-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L400-L407) · [Before (L1095-L1096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L1095-L1096)

```diff
-               className: "GiftOpeningRing",
-               ref: pf.ring
+               className: "GemsBoughtPileDrop",
+               children: (0, Kh.jsx)("img", {
+                 ref: Gh,
+                 className: "GemsBoughtPile",
+                 src: Uh,
+                 alt: "",
+                 draggable: !1
+               })
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1098-L1105` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L409-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L409-L410) · [Before (L1098-L1105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L1098-L1105)

```diff
-           }), (0, hZ.jsx)("canvas", {
-             className: "GiftOpeningFx",
-             ref: pf.canvas
-           }), (0, hZ.jsx)("div", {
-             className: "GiftOpeningFlash",
-             ref: pf.flash
-           }), gf && (0, hZ.jsxs)("div", {
-             className: "GiftOpeningTitle",
+           }), (0, Kh.jsxs)("div", {
+             className: "GemsBoughtText",
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1107-L1109` → after: `L412-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L412-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L412-L432) · [Before (L1107-L1109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L1107-L1109)

```diff
-               className: "SmallTextBold",
-               children: QZ("giftOpening:sentYou", {
-                 name: oZ.senderName
+               className: "GemsBoughtTitle SmallTextBold",
+               children: Vh("gemsBought:title")
+             }), (0, Kh.jsxs)("div", {
+               className: "GemsBoughtAmount",
+               children: [(0, Kh.jsx)("div", {
+                 className: "GemsBoughtAmountFlash"
+               }), (0, Kh.jsx)(nh.n, {}), (0, Kh.jsx)("span", {
+                 children: Bh.amount.toLocaleString()
+               })]
+             }), (0, Kh.jsx)("div", {
+               className: "GemsBoughtName SmallTextBold",
+               children: Vh("gemsBought:superGems")
+             }), Ah && (0, Kh.jsx)("div", {
+               className: "GemsBoughtBonus",
+               children: (0, Kh.jsx)(oh.e, {
+                 track: Bh.bonusTrack,
+ ... (5 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1112` → after: `L440-L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L440-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L440-L447) · [Before (L1112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L1112)

```diff
-               gift: oZ
+               flight: wh,
+               count: rh.walletGems,
+               total: Rb,
+               endAfterMs: bb ? ah : void 0,
+               takeHeld: () => (0, Hh.F)(Bh),
+               onDone: () => {
+                 bb ? fh("exit") : (0, Hh.g)(Bh)
+               }
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1114-L1120` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L449) · [Before (L1114-L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L1114-L1120)

```diff
-           }), "wait" === iZ && Nf && (0, hZ.jsx)("div", {
-             className: "GiftOpeningHint SmallTextBold",
-             children: QZ("giftOpening:tapToOpen")
-           }), (0, hZ.jsx)(SZ, {
-             gift: oZ,
-             shown: "card" === iZ || "done" === iZ
-           }), "done" !== iZ && (0, hZ.jsx)("button", {
+           }), (0, Kh.jsx)("button", {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1122` → after: `L451-L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L451-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L451-L452) · [Before (L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L1122)

```diff
-             className: "GiftOpeningTap",
+             className: "GemsBoughtTap",
+             "data-click-sound": "off",
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1124-L1142` → after: `L454-L455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L454-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L454-L455) · [Before (L1124-L1142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L1124-L1142)

```diff
-             "aria-label": QZ("giftOpening:tapToOpen"),
-             onClick: () => {
-               var ZZ;
-               ("wait" !== iZ || Nf) && (null === (ZZ = jZ.current) || void 0 === ZZ || ZZ.tap())
-             }
-           }), If && (0, hZ.jsxs)(IZ.g, {
-             className: "GiftOpeningSkip",
-             onClick: rf,
-             children: [QZ("giftOpening:skip"), " ", (0, hZ.jsx)(CZ.d, {
-               name: "arrow-right"
-             })]
-           }), "done" === iZ && (0, hZ.jsx)(eZ, {
-             gift: oZ,
-             preview: cZ,
-             analyticsValue: dZ,
-             onReplay: () => {
- ... (3 more removed lines; see GitHub link above)
+             "aria-label": Vh("gemsBought:tapToContinue"),
+             onClick: Vb
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1148` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L461) · [Before (L1148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L1148)

```diff
-   39528: (ZZ, fZ, QZ) => {
+   39489: (hh, bh, Bh) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1153-L1157` → after: `L466-L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L466-L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L466-L470) · [Before (L1153-L1157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L1153-L1157)

```diff
-     var aZ = QZ(13968),
-       sZ = QZ(8451),
-       GZ = QZ(13962),
-       pZ = QZ(39533),
-       yZ = QZ(39577),
+     var xh = Bh(14148),
+       Vh = Bh(8465),
+       kh = Bh(14134),
+       Oh = Bh(39497),
+       vh = Bh(39514),
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1159-L1164` → after: `L472-L477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L472-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L472-L477) · [Before (L1159-L1164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L1159-L1164)

```diff
-       NZ = QZ(20),
-       gZ = QZ(39538),
-       IZ = QZ(39545),
-       CZ = QZ(39554),
-       KZ = QZ(39564),
-       vZ = QZ(39569);
+       Rh = Bh(19),
+       nh = Bh(39501),
+       oh = Bh(14156),
+       Wh = Bh(14162),
+       Th = Bh(14142),
+       Hh = Bh(39509);
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1174-L1175` → after: `L487-L488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L487-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L487-L488) · [Before (L1174-L1175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L1174-L1175)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new yZ.e, this._volumeMultiplier.setMultiplierType("globalVolume", fZ), this._howl = (0, pZ.countDecodesAs)(new sZ.Howl({
-           src: [...(0, aZ.q)(ZZ).src],
+         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new vh.i, this._volumeMultiplier.setMultiplierType("globalVolume", bh), this._howl = (0, Oh.countDecodesAs)(new Vh.Howl({
+           src: [...(0, xh.r)(hh).src],
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1180` → after: `L493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L493) · [Before (L1180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L1180)

```diff
-         const ZZ = this._howl.play(GZ.b);
+         const hh = this._howl.play(kh.c);
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1197` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L510) · [Before (L1197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L1197)

```diff
-             const aZ = NZ.e.get("soundOnFromAd") ? QZ : 0,
+             const xh = Rh.d.get("soundOnFromAd") ? Bh : 0,
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1221` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L534) · [Before (L1221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L1221)

```diff
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, rZ.l.subscribe("appManagerUpdated|soundVolume", (ZZ => {
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Zh.i.subscribe("appManagerUpdated|soundVolume", (hh => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1230-L1231` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L543-L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L543-L544) · [Before (L1230-L1231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L1230-L1231)

```diff
-         const fZ = (0, aZ.m)(ZZ) ? [ZZ] : (0, aZ.r)(ZZ);
-         if (0 === fZ.length) throw new Error(`Invalid sound name ${ZZ} (no sound has it or starts with it)`);
+         const bh = (0, xh.p)(hh) ? [hh] : (0, xh.u)(hh);
+         if (0 === bh.length) throw new Error(`Invalid sound name ${hh} (no sound has it or starts with it)`);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1235` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L548) · [Before (L1235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L1235)

```diff
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CZ.f;
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wh.c;
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1239` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L552) · [Before (L1239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L1239)

```diff
-         (0, IZ.b)(QZ, {
+         (0, oh.e)(Bh, {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1241` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L554) · [Before (L1241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L1241)

```diff
-           GZ: () => aZ !== this.idlePreloadGeneration,
+           Zh: () => xh !== this.idlePreloadGeneration,
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1256` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L569) · [Before (L1256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L1256)

```diff
-         for (const pZ of null !== (GZ = (0, aZ.n)(fZ)) && void 0 !== GZ ? GZ : []) {
+         for (const Oh of null !== (kh = (0, xh.q)(bh)) && void 0 !== kh ? kh : []) {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1263-L1264` → after: `L576-L577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L576-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L576-L577) · [Before (L1263-L1264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L1263-L1264)

```diff
-         (0, KZ.c)(fZ);
-         const QZ = new qZ(fZ, NZ.e.get("soundVolume"));
+         (0, Th.e)(bh);
+         const Bh = new fh(bh, Rh.d.get("soundVolume"));
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1268` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L581) · [Before (L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L1268)

```diff
-         (0, vZ.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, Hh.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1271` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/281.js#L584) · [Before (L1271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/281.js#L1271)

```diff
-         for (const [ZZ, fZ] of Object.entries(this.stereoSounds)) !gZ.d.has((0, aZ.h)(ZZ)) && fZ.loaded() && (fZ.unloadOnceIdle(), delete this.stereoSounds[ZZ])
+         for (const [hh, bh] of Object.entries(this.stereoSounds)) !nh.c.has((0, xh.h)(hh)) && bh.loaded() && (bh.unloadOnceIdle(), delete this.stereoSounds[hh])
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/282.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/282.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/282.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/282.js#L2)

```diff
- export const ids = [280, 282];
+ export const ids = [282];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L4-L1352` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/282.js#L4) · [Before (L4-L1352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/282.js#L4-L1352)

```diff
-   42672: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       openTeamRace: () => ef,
-       showTeamRaceResult: () => Mf
-     });
-     QZ(5034), QZ(39993), QZ(39997);
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(74),
-       pZ = QZ(1509),
-       yZ = QZ(1782),
-       rZ = QZ(5591),
-       NZ = QZ(39528),
-       gZ = QZ(39508),
-       IZ = QZ(4910),
-       CZ = QZ(4414),
- ... (1333 more removed lines; see GitHub link above)
+   39489: (hh, bh, Bh) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1357-L1361` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/282.js#L9-L13) · [Before (L1357-L1361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/282.js#L1357-L1361)

```diff
-     var aZ = QZ(13968),
-       sZ = QZ(8451),
-       GZ = QZ(13962),
-       pZ = QZ(39533),
-       yZ = QZ(39577),
+     var xh = Bh(14148),
+       Vh = Bh(8465),
+       kh = Bh(14134),
+       Oh = Bh(39497),
+       vh = Bh(39514),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1363-L1368` → after: `L15-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L15-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/282.js#L15-L20) · [Before (L1363-L1368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/282.js#L1363-L1368)

```diff
-       NZ = QZ(20),
-       gZ = QZ(39538),
-       IZ = QZ(39545),
-       CZ = QZ(39554),
-       KZ = QZ(39564),
-       vZ = QZ(39569);
+       Rh = Bh(19),
+       nh = Bh(39501),
+       oh = Bh(14156),
+       Wh = Bh(14162),
+       Th = Bh(14142),
+       Hh = Bh(39509);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1378-L1379` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/282.js#L30-L31) · [Before (L1378-L1379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/282.js#L1378-L1379)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new yZ.e, this._volumeMultiplier.setMultiplierType("globalVolume", fZ), this._howl = (0, pZ.countDecodesAs)(new sZ.Howl({
-           src: [...(0, aZ.q)(ZZ).src],
+         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new vh.i, this._volumeMultiplier.setMultiplierType("globalVolume", bh), this._howl = (0, Oh.countDecodesAs)(new Vh.Howl({
+           src: [...(0, xh.r)(hh).src],
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1384` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/282.js#L36) · [Before (L1384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/282.js#L1384)

```diff
-         const ZZ = this._howl.play(GZ.b);
+         const hh = this._howl.play(kh.c);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1401` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/282.js#L53) · [Before (L1401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/282.js#L1401)

```diff
-             const aZ = NZ.e.get("soundOnFromAd") ? QZ : 0,
+             const xh = Rh.d.get("soundOnFromAd") ? Bh : 0,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1425` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/282.js#L77) · [Before (L1425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/282.js#L1425)

```diff
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, rZ.l.subscribe("appManagerUpdated|soundVolume", (ZZ => {
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Zh.i.subscribe("appManagerUpdated|soundVolume", (hh => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1434-L1435` → after: `L86-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L86-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/282.js#L86-L87) · [Before (L1434-L1435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/282.js#L1434-L1435)

```diff
-         const fZ = (0, aZ.m)(ZZ) ? [ZZ] : (0, aZ.r)(ZZ);
-         if (0 === fZ.length) throw new Error(`Invalid sound name ${ZZ} (no sound has it or starts with it)`);
+         const bh = (0, xh.p)(hh) ? [hh] : (0, xh.u)(hh);
+         if (0 === bh.length) throw new Error(`Invalid sound name ${hh} (no sound has it or starts with it)`);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1439` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/282.js#L91) · [Before (L1439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/282.js#L1439)

```diff
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CZ.f;
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wh.c;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1443` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/282.js#L95) · [Before (L1443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/282.js#L1443)

```diff
-         (0, IZ.b)(QZ, {
+         (0, oh.e)(Bh, {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1445` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/282.js#L97) · [Before (L1445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/282.js#L1445)

```diff
-           GZ: () => aZ !== this.idlePreloadGeneration,
+           Zh: () => xh !== this.idlePreloadGeneration,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1460` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/282.js#L112) · [Before (L1460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/282.js#L1460)

```diff
-         for (const pZ of null !== (GZ = (0, aZ.n)(fZ)) && void 0 !== GZ ? GZ : []) {
+         for (const Oh of null !== (kh = (0, xh.q)(bh)) && void 0 !== kh ? kh : []) {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1467-L1468` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L119-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/282.js#L119-L120) · [Before (L1467-L1468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/282.js#L1467-L1468)

```diff
-         (0, KZ.c)(fZ);
-         const QZ = new qZ(fZ, NZ.e.get("soundVolume"));
+         (0, Th.e)(bh);
+         const Bh = new fh(bh, Rh.d.get("soundVolume"));
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1472` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/282.js#L124) · [Before (L1472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/282.js#L1472)

```diff
-         (0, vZ.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, Hh.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1475` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/282.js#L127) · [Before (L1475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/282.js#L1475)

```diff
-         for (const [ZZ, fZ] of Object.entries(this.stereoSounds)) !gZ.d.has((0, aZ.h)(ZZ)) && fZ.loaded() && (fZ.unloadOnceIdle(), delete this.stereoSounds[ZZ])
+         for (const [hh, bh] of Object.entries(this.stereoSounds)) !nh.c.has((0, xh.h)(hh)) && bh.loaded() && (bh.unloadOnceIdle(), delete this.stereoSounds[hh])
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/283.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/283.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L2)

```diff
- export const ids = [283];
+ export const ids = [282, 283];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L4-L8` → after: `L4-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L4-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L4-L27) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L4-L8)

```diff
-   39583: function(ZZ) {
-     var fZ;
-     "undefined" !== typeof self && self, fZ = function() {
-       return function(ZZ) {
-         var fZ = {};
+   42616: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       GiftOpening: () => Ob
+     });
+     var xh = Bh(52),
+       Vh = Bh(1326),
+       kh = Bh.n(Vh),
+       Oh = Bh(1467),
+       vh = Bh(19),
+       Zh = Bh(1950),
+       Rh = Bh(3675),
+       nh = Bh(7498),
+       oh = Bh(1924),
+       Wh = Bh(1835),
+       Th = Bh(4803),
+       Hh = Bh(3662),
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L10-L158` → after: `L29-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L29-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L29-L97) · [Before (L10-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L10-L158)

```diff
-         function QZ(aZ) {
-           if (fZ[aZ]) return fZ[aZ].exports;
-           var sZ = fZ[aZ] = {
-             i: aZ,
-             l: !1,
-             exports: {}
-           };
-           return ZZ[aZ].call(sZ.exports, sZ, sZ.exports, QZ), sZ.l = !0, sZ.exports
-         }
-         return QZ.m = ZZ, QZ.c = fZ, QZ.d = function(ZZ, fZ, aZ) {
-           QZ.o(ZZ, fZ) || Object.defineProperty(ZZ, fZ, {
-             configurable: !1,
-             enumerable: !0,
-             get: aZ
-           })
-         }, QZ.n = function(ZZ) {
- ... (133 more removed lines; see GitHub link above)
+     function wh(hh) {
+       let {
+         wrap: bh,
+         className: Bh,
+         rootRef: xh,
+         bodyRef: Vh,
+         lidRef: Oh,
+         seamRef: vh
+       } = hh;
+       const Zh = mh[bh];
+       return (0, Kh.jsxs)("div", {
+         className: kh()("GiftBox", `GiftBoxWrap_${bh}`, Bh),
+         ref: xh,
+         children: [(0, Kh.jsx)("div", {
+           className: "GiftBoxPlinth"
+         }), (0, Kh.jsxs)("div", {
+ ... (53 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L160-L188` → after: `L99-L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L99-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L99-L110) · [Before (L160-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L160-L188)

```diff
-         function yZ(ZZ) {
-           var fZ = pZ.locate(ZZ);
-           if (!fZ) return null;
-           for (var QZ = 0, aZ = fZ; QZ < aZ.length; QZ++) {
-             var yZ = aZ[QZ],
-               rZ = GZ.extract(ZZ, yZ),
-               NZ = sZ.decode(rZ.matrix);
-             if (NZ) return {
-               binaryData: NZ.bytes,
-               data: NZ.text,
-               chunks: NZ.chunks,
-               version: NZ.version,
-               location: {
-                 topRightCorner: rZ.mappingFunction(yZ.dimension, 0),
-                 topLeftCorner: rZ.mappingFunction(0, 0),
-                 bottomRightCorner: rZ.mappingFunction(yZ.dimension, yZ.dimension),
- ... (13 more removed lines; see GitHub link above)
+     function Yh(hh, bh) {
+       const [Bh] = bh.cosmeticPacks;
+       return void 0 !== Bh ? (0, ih.f)(Bh) : bh.superDays > 0 ? hh("paymentHistory:superRankDays", {
+         count: bh.superDays
+       }) : bh.hyperDays > 0 ? hh("paymentHistory:hyperRankDays", {
+         count: bh.hyperDays
+       }) : void 0 !== bh.seasonPassLevel ? hh("paymentHistory:seasonPassLevel", {
+         level: bh.seasonPassLevel
+       }) : hh("paymentHistory:premiumCurrency", {
+         count: bh.premiumCurrency
+       })
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L190-L209` → after: `L112-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L112-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L112-L121) · [Before (L190-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L190-L209)

```diff
-         function NZ(ZZ, fZ, QZ, sZ) {
-           void 0 === sZ && (sZ = {});
-           var GZ = rZ;
-           Object.keys(GZ || {}).forEach((function(ZZ) {
-             GZ[ZZ] = sZ[ZZ] || GZ[ZZ]
-           }));
-           var pZ = "attemptBoth" === GZ.inversionAttempts || "invertFirst" === GZ.inversionAttempts,
-             NZ = "onlyInvert" === GZ.inversionAttempts || "invertFirst" === GZ.inversionAttempts,
-             gZ = aZ.binarize(ZZ, fZ, QZ, pZ),
-             IZ = gZ.binarized,
-             CZ = gZ.inverted,
-             KZ = yZ(NZ ? CZ : IZ);
-           return KZ || "attemptBoth" !== GZ.inversionAttempts && "invertFirst" !== GZ.inversionAttempts || (KZ = yZ(NZ ? IZ : CZ)), KZ
-         }
-         NZ.default = NZ, fZ.default = NZ
-       }, function(ZZ, fZ, QZ) {
- ... (4 more removed lines; see GitHub link above)
+     function Qh(hh) {
+       var bh, Bh;
+       const {
+         t: xh
+       } = (0, Oh.D)(), Vh = (0, Ch.c)(null !== (bh = hh.message) && void 0 !== bh ? bh : "");
+       return null === Vh ? null : xh(Vh.key, {
+         name: hh.recipientName,
+         tier: null !== (Bh = hh.tierLabel) && void 0 !== Bh ? Bh : ""
+       })
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L211-L278` → after: `L123-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L123-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L123-L146) · [Before (L211-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L211-L278)

```diff
-         function sZ(ZZ, fZ, QZ) {
-           return ZZ < fZ ? fZ : ZZ > QZ ? QZ : ZZ
-         }
-         var GZ = function() {
-           function ZZ(ZZ, fZ) {
-             this.width = ZZ, this.data = new Uint8ClampedArray(ZZ * fZ)
-           }
-           return ZZ.prototype.get = function(ZZ, fZ) {
-             return this.data[fZ * this.width + ZZ]
-           }, ZZ.prototype.set = function(ZZ, fZ, QZ) {
-             this.data[fZ * this.width + ZZ] = QZ
-           }, ZZ
-         }();
-         fZ.binarize = function(ZZ, fZ, QZ, pZ) {
-           if (ZZ.length !== fZ * QZ * 4) throw new Error("Malformed data passed to binarizer.");
-           for (var yZ = new GZ(fZ, QZ), rZ = 0; rZ < fZ; rZ++)
- ... (52 more removed lines; see GitHub link above)
+     function Lh(hh) {
+       let {
+         gift: bh,
+         shown: Bh
+       } = hh;
+       const {
+         t: xh
+       } = (0, Oh.D)(), Vh = Qh(bh);
+       return (0, Kh.jsxs)("div", {
+         className: kh()("GiftOpeningCard", {
+           GiftOpeningCardShown: Bh
+         }),
+         children: [(0, Kh.jsx)("div", {
+           className: "GiftOpeningItem SmallTextBold",
+           children: Yh(xh, bh.items)
+         }), null !== Vh && (0, Kh.jsx)("div", {
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L280-L283` → after: `L148-L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L148-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L148-L157) · [Before (L280-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L280-L283)

```diff
-         function yZ(ZZ, fZ) {
-           for (var QZ = ZZ ^ fZ, aZ = 0; QZ;) aZ++, QZ &= QZ - 1;
-           return aZ
-         }
+     function ph(hh) {
+       let {
+         gift: bh
+       } = hh;
+       const Bh = Qh(bh);
+       return null === Bh ? null : (0, Kh.jsx)("div", {
+         className: "GiftOpeningIntroMessage SmallTextLight",
+         children: `"${Bh}"`
+       })
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L285-L497` → after: `L159-L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L159-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L159-L217) · [Before (L285-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L285-L497)

```diff
-         function rZ(ZZ, fZ) {
-           return fZ << 1 | ZZ
-         }
-         var NZ = [{
-             bits: 21522,
-             formatInfo: {
-               errorCorrectionLevel: 1,
-               dataMask: 0
-             }
-           }, {
-             bits: 20773,
-             formatInfo: {
-               errorCorrectionLevel: 1,
-               dataMask: 1
-             }
-           }, {
- ... (197 more removed lines; see GitHub link above)
+     function dh(hh) {
+       let {
+         gift: bh,
+         preview: Bh,
+         analyticsValue: xh,
+         onReplay: Vh,
+         onClose: kh
+       } = hh;
+       const {
+         t: Rh
+       } = (0, Oh.D)(), {
+         gameState: nh
+       } = (0, vh.m)(["gameState"]), Th = !Bh && bh.items.cosmeticPacks.length > 0 && !(0, vh.f)(nh);
+       return (0, Kh.jsxs)("div", {
+         className: "GiftOpeningButtons",
+         children: [Bh && (0, Kh.jsxs)(oh.c, {
+ ... (43 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L499-L527` → after: `L219-L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L219-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L219-L221) · [Before (L499-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L499-L527)

```diff
-         function IZ(ZZ, fZ, QZ) {
-           for (var sZ = gZ[QZ.dataMask], GZ = ZZ.height, pZ = function(ZZ) {
-               var fZ = 17 + 4 * ZZ.versionNumber,
-                 QZ = aZ.BitMatrix.createEmpty(fZ, fZ);
-               QZ.setRegion(0, 0, 9, 9, !0), QZ.setRegion(fZ - 8, 0, 8, 9, !0), QZ.setRegion(0, fZ - 8, 9, 8, !0);
-               for (var sZ = 0, GZ = ZZ.alignmentPatternCenters; sZ < GZ.length; sZ++)
-                 for (var pZ = GZ[sZ], yZ = 0, rZ = ZZ.alignmentPatternCenters; yZ < rZ.length; yZ++) {
-                   var NZ = rZ[yZ];
-                   6 === pZ && 6 === NZ || 6 === pZ && NZ === fZ - 7 || pZ === fZ - 7 && 6 === NZ || QZ.setRegion(pZ - 2, NZ - 2, 5, 5, !0)
-                 }
-               return QZ.setRegion(6, 9, 1, fZ - 17, !0), QZ.setRegion(9, 6, fZ - 17, 1, !0), ZZ.versionNumber > 6 && (QZ.setRegion(fZ - 11, 0, 3, 6, !0), QZ.setRegion(0, fZ - 11, 6, 3, !0)), QZ
-             }(fZ), yZ = [], NZ = 0, IZ = 0, CZ = !0, KZ = GZ - 1; KZ > 0; KZ -= 2) {
-             6 === KZ && KZ--;
-             for (var vZ = 0; vZ < GZ; vZ++)
-               for (var uZ = CZ ? GZ - 1 - vZ : vZ, qZ = 0; qZ < 2; qZ++) {
-                 var zZ = KZ - qZ;
- ... (13 more removed lines; see GitHub link above)
+     function Nh(hh, bh) {
+       return "sting" === hh ? Jh[bh] : Sh[hh]
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L529-L8438` → after: `L223-L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L223-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L223-L256) · [Before (L529-L8438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L529-L8438)

```diff
-         function CZ(ZZ) {
-           var fZ = function(ZZ) {
-             var fZ = ZZ.height,
-               QZ = Math.floor((fZ - 17) / 4);
-             if (QZ <= 6) return pZ.VERSIONS[QZ - 1];
-             for (var aZ = 0, sZ = 5; sZ >= 0; sZ--)
-               for (var GZ = fZ - 9; GZ >= fZ - 11; GZ--) aZ = rZ(ZZ.get(GZ, sZ), aZ);
-             var NZ = 0;
-             for (GZ = 5; GZ >= 0; GZ--)
-               for (sZ = fZ - 9; sZ >= fZ - 11; sZ--) NZ = rZ(ZZ.get(GZ, sZ), NZ);
-             for (var gZ, IZ = 1 / 0, CZ = 0, KZ = pZ.VERSIONS; CZ < KZ.length; CZ++) {
-               var vZ = KZ[CZ];
-               if (vZ.infoBits === aZ || vZ.infoBits === NZ) return vZ;
-               var uZ = yZ(aZ, vZ.infoBits);
-               uZ < IZ && (gZ = vZ, IZ = uZ), (uZ = yZ(NZ, vZ.infoBits)) < IZ && (gZ = vZ, IZ = uZ)
-             }
- ... (7894 more removed lines; see GitHub link above)
+     function gh(hh, bh) {
+       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       try {
+         Ih.soundManager.play(Nh(hh, bh), ah[hh]).rate(Math.pow(2, 2 * Bh / 12))
+       } catch (xh) {
+         console.warn("[gift-opening] a sound failed to play", xh)
+       }
+     }
+     const Fh = "cubic-bezier(0.22, 1, 0.36, 1)";
+     class sh {
+       constructor(hh, bh) {
+         this.parts = hh, this.options = bh, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
+       }
+       setPhase(hh) {
+         this.phase = hh, this.options.onPhase(hh)
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L8440-L8479` → after: `L258-L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L258-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L258-L262) · [Before (L8440-L8479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L8440-L8479)

```diff
-           infoBits: 70749,
-           versionNumber: 17,
-           alignmentPatternCenters: [6, 30, 54, 78],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 1,
-               dataCodewordsPerBlock: 107
-             }, {
-               numBlocks: 5,
-               dataCodewordsPerBlock: 108
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 10,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1
+         }] : [{
+           transform: "translateY(-140%) scale(0.9)",
+           opacity: 0,
+           easing: "cubic-bezier(0.55, 0, 1, 0.45)"
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L8481-L8520` → after: `L264-L266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L264-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L264-L266) · [Before (L8481-L8520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L8481-L8520)

```diff
-           infoBits: 76311,
-           versionNumber: 18,
-           alignmentPatternCenters: [6, 30, 56, 82],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 5,
-               dataCodewordsPerBlock: 120
-             }, {
-               numBlocks: 1,
-               dataCodewordsPerBlock: 121
-             }]
-           }, {
-             ecCodewordsPerBlock: 26,
-             ecBlocks: [{
-               numBlocks: 9,
- ... (24 more removed lines; see GitHub link above)
+           transform: "translateY(0) scale(1.14, 0.86)",
+           opacity: 1,
+           offset: .68
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L8522-L8640` → after: `L268-L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L268-L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L268-L269) · [Before (L8522-L8640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L8522-L8640)

```diff
-           infoBits: 79154,
-           versionNumber: 19,
-           alignmentPatternCenters: [6, 30, 58, 86],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 3,
-               dataCodewordsPerBlock: 113
-             }, {
-               numBlocks: 4,
-               dataCodewordsPerBlock: 114
-             }]
-           }, {
-             ecCodewordsPerBlock: 26,
-             ecBlocks: [{
-               numBlocks: 3,
- ... (103 more removed lines; see GitHub link above)
+           transform: "scale(0.95, 1.07)",
+           offset: .84
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L8642-L9003` → after: `L271-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L271-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L271-L293) · [Before (L8642-L9003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L8642-L9003)

```diff
-           infoBits: 92361,
-           versionNumber: 22,
-           alignmentPatternCenters: [6, 26, 50, 74, 98],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 2,
-               dataCodewordsPerBlock: 111
-             }, {
-               numBlocks: 7,
-               dataCodewordsPerBlock: 112
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 17,
- ... (346 more removed lines; see GitHub link above)
+           transform: "none"
+         }];
+         this.animate(this.parts.body, Bh, {
+           duration: bh ? 200 : hh.arriveMs,
+           fill: "none"
+         }), this.at(bh ? 200 : hh.arriveMs, (() => {
+           this.setPhase("wait")
+         }))
+       }
+       tap() {
+         switch (this.phase) {
+           case "wait":
+             return void(this.options.reducedMotion ? this.openQuietly() : this.charge());
+           case "charge":
+             return this.clearTimers(), this.cancelAnimations(), void this.burst(this.options.timeline.burstAt);
+           case "reveal":
+ ... (7 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9005-L9044` → after: `L295-L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L295-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L295-L300) · [Before (L9005-L9044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L9005-L9044)

```diff
-           infoBits: 127568,
-           versionNumber: 31,
-           alignmentPatternCenters: [6, 30, 56, 82, 108, 134],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 13,
-               dataCodewordsPerBlock: 115
-             }, {
-               numBlocks: 3,
-               dataCodewordsPerBlock: 116
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 2,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 0
+         }], {
+           duration: 300
+         }), this.animate(this.parts.character, [{
+           opacity: 0,
+           transform: "scale(0.95)"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9046-L9082` → after: `L302-L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L302-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L302-L370) · [Before (L9046-L9082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L9046-L9082)

```diff
-           infoBits: 133589,
-           versionNumber: 32,
-           alignmentPatternCenters: [6, 34, 60, 86, 112, 138],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 17,
-               dataCodewordsPerBlock: 115
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 10,
-               dataCodewordsPerBlock: 46
-             }, {
-               numBlocks: 23,
- ... (21 more removed lines; see GitHub link above)
+           opacity: 1,
+           transform: "none"
+         }], {
+           duration: 300
+         }), gh("sting", this.options.tier), this.at(300, (() => {
+           this.setPhase("done")
+         }))
+       }
+       charge() {
+         const {
+           timeline: hh,
+           tier: bh,
+           fx: Bh
+         } = this.options;
+         this.setPhase("charge");
+         const xh = hh.wobbles,
+ ... (53 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9084-L9123` → after: `L372-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L372-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L372-L407) · [Before (L9084-L9123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L9084-L9123)

```diff
-           infoBits: 136944,
-           versionNumber: 33,
-           alignmentPatternCenters: [6, 30, 58, 86, 114, 142],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 17,
-               dataCodewordsPerBlock: 115
-             }, {
-               numBlocks: 1,
-               dataCodewordsPerBlock: 116
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 14,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1
+         }], {
+           duration: Vh,
+           easing: "steps(3, end)"
+         });
+         const {
+           x: Rh,
+           y: nh
+         } = this.boxCentre();
+         null === Bh || void 0 === Bh || Bh.charge(Rh, nh, hh.chargeMs), this.at(Vh, (() => {
+           this.burst(Vh)
+         }))
+       }
+       boxCentre() {
+         const hh = this.parts.box.getBoundingClientRect();
+         return {
+ ... (20 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9125-L9164` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L409-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L409-L410) · [Before (L9125-L9164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L9125-L9164)

```diff
-           infoBits: 141498,
-           versionNumber: 34,
-           alignmentPatternCenters: [6, 34, 62, 90, 118, 146],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 13,
-               dataCodewordsPerBlock: 115
-             }, {
-               numBlocks: 6,
-               dataCodewordsPerBlock: 116
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 14,
- ... (24 more removed lines; see GitHub link above)
+           transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
+           offset: .55
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9166-L9205` → after: `L412-L415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L412-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L412-L415) · [Before (L9166-L9205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L9166-L9205)

```diff
-           infoBits: 145311,
-           versionNumber: 35,
-           alignmentPatternCenters: [6, 30, 54, 78, 102, 126, 150],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 12,
-               dataCodewordsPerBlock: 121
-             }, {
-               numBlocks: 7,
-               dataCodewordsPerBlock: 122
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 12,
- ... (24 more removed lines; see GitHub link above)
+           transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
+         }], kh);
+         for (const Rh of this.parts.lid.querySelectorAll(":scope > *")) this.animate(Rh, [{
+           opacity: 1
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9207-L9246` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L417-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L417-L418) · [Before (L9207-L9246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L9207-L9246)

```diff
-           infoBits: 150283,
-           versionNumber: 36,
-           alignmentPatternCenters: [6, 24, 50, 76, 102, 128, 154],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 6,
-               dataCodewordsPerBlock: 121
-             }, {
-               numBlocks: 14,
-               dataCodewordsPerBlock: 122
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 6,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1,
+           offset: .55
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9248-L9287` → after: `L420-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L420-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L420-L513) · [Before (L9248-L9287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L9248-L9287)

```diff
-           infoBits: 152622,
-           versionNumber: 37,
-           alignmentPatternCenters: [6, 28, 54, 80, 106, 132, 158],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 17,
-               dataCodewordsPerBlock: 122
-             }, {
-               numBlocks: 4,
-               dataCodewordsPerBlock: 123
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 29,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 0
+         }], kh);
+         if (this.animate(this.parts.body, [{
+             transform: "scale(1.12, 0.84)"
+           }, {
+             transform: "scale(0.94, 1.1)",
+             offset: .35
+           }, {
+             transform: "none"
+           }], {
+             duration: 260,
+             easing: "cubic-bezier(0.34, 1.56, 0.64, 1)"
+           }), this.animate(this.parts.seam, [{
+             opacity: 1,
+             transform: "translate(-50%, -50%) scale(1.3)"
+           }, {
+ ... (78 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9289-L9328` → after: `L515-L517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L515-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L515-L517) · [Before (L9289-L9328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L9289-L9328)

```diff
-           infoBits: 158308,
-           versionNumber: 38,
-           alignmentPatternCenters: [6, 32, 58, 84, 110, 136, 162],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 4,
-               dataCodewordsPerBlock: 122
-             }, {
-               numBlocks: 18,
-               dataCodewordsPerBlock: 123
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 13,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1,
+           transform: "translateY(-4%) scale(1.08)",
+           offset: .6
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9330-L9369` → after: `L519-L526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L519-L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L519-L526) · [Before (L9330-L9369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L9330-L9369)

```diff
-           infoBits: 161089,
-           versionNumber: 39,
-           alignmentPatternCenters: [6, 26, 54, 82, 110, 138, 166],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 20,
-               dataCodewordsPerBlock: 117
-             }, {
-               numBlocks: 4,
-               dataCodewordsPerBlock: 118
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 40,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1,
+           transform: "none"
+         }], {
+           duration: 520,
+           easing: Fh
+         }), this.animate(this.parts.body, [{
+           opacity: 1,
+           transform: "none"
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9371-L9416` → after: `L528-L598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L528-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L528-L598) · [Before (L9371-L9416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L9371-L9416)

```diff
-           infoBits: 167017,
-           versionNumber: 40,
-           alignmentPatternCenters: [6, 30, 58, 86, 114, 142, 170],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 19,
-               dataCodewordsPerBlock: 118
-             }, {
-               numBlocks: 6,
-               dataCodewordsPerBlock: 119
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 18,
- ... (30 more removed lines; see GitHub link above)
+           opacity: 0,
+           transform: "translateY(25%) scale(0.85)"
+         }], {
+           duration: 420,
+           delay: 120,
+           easing: "ease-in"
+         }), gh("sting", bh), null === Bh || void 0 === Bh || Bh.linger(this.boxCentre().x, hh.buttonsAt - hh.revealAt + 1500, hh.rain)
+       }
+       skip() {
+         var hh;
+         (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (hh = this.options.fx) || void 0 === hh || hh.clear());
+         this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
+       }
+       cancelAnimations() {
+         for (const hh of this.animations) hh.cancel();
+         this.animations = []
+ ... (55 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9418-L9509` → after: `L600-L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L600-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L600-L611) · [Before (L9418-L9509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L9418-L9509)

```diff
-         function sZ(ZZ, fZ, QZ, aZ) {
-           var sZ = ZZ.x - fZ.x + QZ.x - aZ.x,
-             GZ = ZZ.y - fZ.y + QZ.y - aZ.y;
-           if (0 === sZ && 0 === GZ) return {
-             a11: fZ.x - ZZ.x,
-             a12: fZ.y - ZZ.y,
-             a13: 0,
-             a21: QZ.x - fZ.x,
-             a22: QZ.y - fZ.y,
-             a23: 0,
-             a31: ZZ.x,
-             a32: ZZ.y,
-             a33: 1
-           };
-           var pZ = fZ.x - QZ.x,
-             yZ = aZ.x - QZ.x,
- ... (76 more removed lines; see GitHub link above)
+     function Dh(hh) {
+       const bh = ch[hh];
+       return {
+         ...bh,
+         burstAt: bh.chargeMs + bh.hitStopMs
+       }
+     }
+     const jh = {
+       1: "#5ab8ff",
+       2: "#b673ff",
+       3: "#ffc83d"
+     };
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9511-L9515` → after: `L613-L621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L613-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L613-L621) · [Before (L9511-L9515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L9511-L9515)

```diff
-         function sZ(ZZ) {
-           return ZZ.reduce((function(ZZ, fZ) {
-             return ZZ + fZ
-           }))
-         }
+     function eh(hh, bh, Bh) {
+       const xh = document.createElement("canvas"),
+         Vh = Math.ceil(hh * bh);
+       xh.width = Vh, xh.height = Vh;
+       const kh = xh.getContext("2d");
+       return kh && Bh(kh, Vh), {
+         image: xh
+       }
+     }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9517-L9538` → after: `L623-L627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L623-L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L623-L627) · [Before (L9517-L9538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L9517-L9538)

```diff
-         function GZ(ZZ, fZ, QZ, sZ) {
-           var GZ, pZ, yZ, rZ, NZ = [{
-               x: Math.floor(ZZ.x),
-               y: Math.floor(ZZ.y)
-             }],
-             gZ = Math.abs(fZ.y - ZZ.y) > Math.abs(fZ.x - ZZ.x);
-           gZ ? (GZ = Math.floor(ZZ.y), pZ = Math.floor(ZZ.x), yZ = Math.floor(fZ.y), rZ = Math.floor(fZ.x)) : (GZ = Math.floor(ZZ.x), pZ = Math.floor(ZZ.y), yZ = Math.floor(fZ.x), rZ = Math.floor(fZ.y));
-           for (var IZ = Math.abs(yZ - GZ), CZ = Math.abs(rZ - pZ), KZ = Math.floor(-IZ / 2), vZ = GZ < yZ ? 1 : -1, uZ = pZ < rZ ? 1 : -1, qZ = !0, zZ = GZ, hZ = pZ; zZ !== yZ + vZ; zZ += vZ) {
-             var oZ = gZ ? hZ : zZ,
-               nZ = gZ ? zZ : hZ;
-             if (QZ.get(oZ, nZ) !== qZ && (qZ = !qZ, NZ.push({
-                 x: oZ,
-                 y: nZ
-               }), NZ.length === sZ + 1)) break;
-             if ((KZ += CZ) > 0) {
-               if (hZ === rZ) break;
- ... (6 more removed lines; see GitHub link above)
+     function Gh(hh, bh) {
+       return eh(16, bh, ((bh, Bh) => {
+         bh.fillStyle = hh, bh.fillRect(.3 * Bh, 0, .4 * Bh, Bh)
+       }))
+     }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9540-L9550` → after: `L629-L633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L629-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L629-L633) · [Before (L9540-L9550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L9540-L9550)

```diff
-         function pZ(ZZ, fZ, QZ, aZ) {
-           var sZ, pZ = fZ.y - ZZ.y,
-             yZ = fZ.x - ZZ.x,
-             rZ = GZ(ZZ, fZ, QZ, Math.ceil(aZ / 2)),
-             NZ = GZ(ZZ, {
-               x: ZZ.x - yZ,
-               y: ZZ.y - pZ
-             }, QZ, Math.ceil(aZ / 2)),
-             gZ = rZ.shift() + NZ.shift() - 1;
-           return (sZ = NZ.concat(gZ)).concat.apply(sZ, rZ)
-         }
+     function yh(hh, bh, Bh) {
+       return eh(14, Bh, ((Bh, xh) => {
+         Bh.fillStyle = bh, Bh.fillRect(0, 0, xh, xh), Bh.fillStyle = hh, Bh.fillRect(0, 0, xh, .35 * xh)
+       }))
+     }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9552-L9560` → after: `L635-L642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L635-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L635-L642) · [Before (L9552-L9560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L9552-L9560)

```diff
-         function yZ(ZZ, fZ) {
-           var QZ = sZ(ZZ) / sZ(fZ),
-             aZ = 0;
-           return fZ.forEach((function(fZ, sZ) {
-             aZ += Math.pow(ZZ[sZ] - fZ * QZ, 2)
-           })), {
-             averageSize: QZ,
-             error: aZ
-           }
+     function Ph(hh, bh) {
+       return eh(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, bh, ((bh, Bh) => {
+         const xh = Bh / 2;
+         bh.fillStyle = hh, bh.beginPath();
+         for (let hh = 0; hh < 10; hh++) {
+           const Bh = hh % 2 === 0 ? xh : .45 * xh,
+             Vh = -Math.PI / 2 + hh * Math.PI / 5;
+           bh.lineTo(xh + Math.cos(Vh) * Bh, xh + Math.sin(Vh) * Bh)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9563-L9591` → after: `L648-L697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L648-L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L648-L697) · [Before (L9563-L9591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L9563-L9591)

```diff
-         function rZ(ZZ, fZ, QZ) {
-           try {
-             var aZ = pZ(ZZ, {
-                 x: -1,
-                 y: ZZ.y
-               }, QZ, fZ.length),
-               sZ = pZ(ZZ, {
-                 x: ZZ.x,
-                 y: -1
-               }, QZ, fZ.length),
-               GZ = pZ(ZZ, {
-                 x: Math.max(0, ZZ.x - ZZ.y) - 1,
-                 y: Math.max(0, ZZ.y - ZZ.x) - 1
-               }, QZ, fZ.length),
-               rZ = pZ(ZZ, {
-                 x: Math.min(QZ.width, ZZ.x + ZZ.y) + 1,
- ... (13 more removed lines; see GitHub link above)
+     function rh(hh, bh) {
+       return eh(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, bh, ((bh, Bh) => {
+         const xh = bh.createRadialGradient(Bh / 2, Bh / 2, 0, Bh / 2, Bh / 2, Bh / 2);
+         xh.addColorStop(0, "rgba(255,255,255,1)"), xh.addColorStop(.25, hh), xh.addColorStop(1, "rgba(0,0,0,0)"), bh.fillStyle = xh, bh.fillRect(0, 0, Bh, Bh)
+       }))
+     }
+     const Uh = {
+       classic: hh => [Gh("#e63946", hh), Gh("#ffffff", hh), Gh("#ffd166", hh), Gh("#2a9d8f", hh), Ph("#ffd166", hh, 14)],
+       blocks: hh => [yh("#6abe30", "#8a5a33", hh), yh("#8a5a33", "#6d4426", hh), yh("#9da3a6", "#7b8083", hh), yh("#7ff3f0", "#3fb7c0", hh)],
+       sweater: hh => [rh("#ffffff", hh, 18), rh("#dff3ff", hh, 12), Ph("#ffffff", hh, 12)],
+       festive: hh => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((bh => function(hh, bh) {
+         return eh(26, bh, ((bh, Bh) => {
+           bh.font = `${Math.round(.8*Bh)}px sans-serif`, bh.textAlign = "center", bh.textBaseline = "middle", bh.fillText(hh, Bh / 2, Bh / 2 + .05 * Bh)
+         }))
+       }(bh, hh)))
+     };
+ ... (34 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9593-L9598` → after: `L699-L758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L699-L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L699-L758) · [Before (L9593-L9598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L9593-L9598)

```diff
-         function NZ(ZZ, fZ) {
-           for (var QZ = Math.round(fZ.x); ZZ.get(QZ, Math.round(fZ.y));) QZ--;
-           for (var aZ = Math.round(fZ.x); ZZ.get(aZ, Math.round(fZ.y));) aZ++;
-           for (var sZ = (QZ + aZ) / 2, GZ = Math.round(fZ.y); ZZ.get(Math.round(sZ), GZ);) GZ--;
-           for (var pZ = Math.round(fZ.y); ZZ.get(Math.round(sZ), pZ);) pZ++;
-           return {
+     function Mh(hh) {
+       let [bh, Bh] = hh;
+       return bh + Math.random() * (Bh - bh)
+     }
+ 
+     function Eh(hh) {
+       return hh[Math.floor(Math.random() * hh.length)]
+     }
+     class uh {
+       constructor(hh, bh) {
+         var Bh, xh, Vh;
+         this.canvas = hh, this.options = bh, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+           const bh = Math.min(hh - this.lastAt, 50);
+           this.lastAt = hh, this.spawnLingering(bh), this.step(bh), this.draw();
+           const Bh = hh < this.embersUntil || hh < this.rainUntil;
+           this.frame = this.particles.length > 0 || Bh ? requestAnimationFrame(this.pW) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+ ... (44 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9600` → after: `L760-L881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L760-L881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L760-L881) · [Before (L9600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L9600)

```diff
-             y: (GZ + pZ) / 2
+             y: bh,
+             fromX: hh + Math.cos(xh) * Vh,
+             fromY: bh + Math.sin(xh) * Vh,
+             size: Mh([.5, 1]),
+             lifeMs: Bh * Mh([.55, 1]),
+             additive: !0
+           })
+         }
+       }
+       burst(hh, bh, Bh, xh) {
+         const Vh = Ah[this.options.wrap];
+         for (let kh = 0; kh < this.count(Bh); kh++) {
+           const Bh = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
+             kh = Mh(Vh.speed);
+           this.add({
+             sprite: Eh(this.sprites.burst),
+ ... (106 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9604-L9634` → after: `L894-L928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L894-L928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L894-L928) · [Before (L9604-L9634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L9604-L9634)

```diff
-         function gZ(ZZ, fZ, QZ, GZ, yZ) {
-           var NZ, gZ, IZ;
-           try {
-             NZ = function(ZZ, fZ, QZ, GZ) {
-               var yZ = (sZ(pZ(ZZ, QZ, GZ, 5)) / 7 + sZ(pZ(ZZ, fZ, GZ, 5)) / 7 + sZ(pZ(QZ, ZZ, GZ, 5)) / 7 + sZ(pZ(fZ, ZZ, GZ, 5)) / 7) / 4;
-               if (yZ < 1) throw new Error("Invalid module size");
-               var rZ = Math.round(aZ(ZZ, fZ) / yZ),
-                 NZ = Math.round(aZ(ZZ, QZ) / yZ),
-                 gZ = Math.floor((rZ + NZ) / 2) + 7;
-               switch (gZ % 4) {
-                 case 0:
-                   gZ++;
-                   break;
-                 case 2:
-                   gZ--
-               }
- ... (15 more removed lines; see GitHub link above)
+     function Ob(hh) {
+       let {
+         request: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, Oh.D)(), {
+         userContext: Vh
+       } = (0, fh.e)(), {
+         gift: mh,
+         preview: Ch
+       } = bh, {
+         isTouchScreen: ih
+       } = (0, vh.m)(["isTouchScreen"]), Yh = function(hh) {
+         var bh;
+         const Bh = qh.g.find((bh => bh.id === hh));
+ ... (19 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9636-L9657` → after: `L930-L934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L930-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L930-L934) · [Before (L9636-L9657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L9636-L9657)

```diff
-             zZ = fZ.map((function(fZ) {
-               var QZ = (fZ.top.startX + fZ.top.endX + fZ.bottom.startX + fZ.bottom.endX) / 4,
-                 GZ = (fZ.top.y + fZ.bottom.y + 1) / 2;
-               if (ZZ.get(Math.floor(QZ), Math.floor(GZ))) {
-                 var pZ = [fZ.top.endX - fZ.top.startX, fZ.bottom.endX - fZ.bottom.startX, fZ.bottom.y - fZ.top.y + 1];
-                 return sZ(pZ), {
-                   x: QZ,
-                   y: GZ,
-                   score: rZ({
-                     x: Math.floor(QZ),
-                     y: Math.floor(GZ)
-                   }, [1, 1, 1], ZZ) + aZ({
-                     x: QZ,
-                     y: GZ
-                   }, qZ)
-                 }
- ... (6 more removed lines; see GitHub link above)
+             vh = new Set;
+           for (const Zh of (0, xb.k)(Bh)) {
+             const [hh, bh] = Zh.split("|");
+             vh.has(hh) || (vh.add(hh), Oh[hh] = bh)
+           }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9659-L9660` → after: `L936-L937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L936-L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L936-L937) · [Before (L9659-L9660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L9659-L9660)

```diff
-             alignmentPattern: vZ >= 15 && zZ.length ? zZ[0] : qZ,
-             dimension: gZ
+             cosmetics: Oh,
+             badge: xh
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9663-L9758` → after: `L968-L1128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L968-L1128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L968-L1128) · [Before (L9663-L9758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L9663-L9758)

```diff
-         fZ.locate = function(ZZ) {
-           for (var fZ = [], QZ = [], GZ = [], pZ = [], yZ = function(aZ) {
-               for (var yZ = 0, rZ = !1, NZ = [0, 0, 0, 0, 0], gZ = function(fZ) {
-                   var GZ = ZZ.get(fZ, aZ);
-                   if (GZ === rZ) yZ++;
-                   else {
-                     NZ = [NZ[1], NZ[2], NZ[3], NZ[4], yZ], yZ = 1, rZ = GZ;
-                     var gZ = sZ(NZ) / 7,
-                       IZ = Math.abs(NZ[0] - gZ) < gZ && Math.abs(NZ[1] - gZ) < gZ && Math.abs(NZ[2] - 3 * gZ) < 3 * gZ && Math.abs(NZ[3] - gZ) < gZ && Math.abs(NZ[4] - gZ) < gZ && !GZ,
-                       CZ = sZ(NZ.slice(-3)) / 3,
-                       KZ = Math.abs(NZ[2] - CZ) < CZ && Math.abs(NZ[3] - CZ) < CZ && Math.abs(NZ[4] - CZ) < CZ && GZ;
-                     if (IZ) {
-                       var vZ = fZ - NZ[3] - NZ[4],
-                         uZ = vZ - NZ[2],
-                         qZ = {
-                           startX: uZ,
- ... (80 more removed lines; see GitHub link above)
+       }), []), (0, xh.useEffect)((() => {
+         const hh = (0, Vb.d)(),
+           Bh = Ob.canvas.current,
+           xh = Bh && !hh ? new uh(Bh, {
+             wrap: Yh,
+             tier: Qh,
+             phone: ih
+           }) : null,
+           Vh = () => {
+             null === xh || void 0 === xh || xh.resize()
+           };
+         window.addEventListener("resize", Vh),
+           function(hh) {
+             for (const bh of ["wobble", "pop", "sparkle", "sting"]) Ih.soundManager.preload(Nh(bh, hh))
+           }(Qh), Fh("arrive");
+         const kh = new sh({
+ ... (145 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9760-L9788` → after: `L1130-L1141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1130-L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L1130-L1141) · [Before (L9760-L9788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L9760-L9788)

```diff
-           })).filter((function(ZZ) {
-             return !!ZZ
-           })).sort((function(ZZ, fZ) {
-             return ZZ.score - fZ.score
-           }));
-           if (0 === CZ.length) return null;
-           var KZ = function(ZZ, fZ, QZ) {
-               var sZ, GZ, pZ, yZ, rZ, NZ, gZ, IZ = aZ(ZZ, fZ),
-                 CZ = aZ(fZ, QZ),
-                 KZ = aZ(ZZ, QZ);
-               return CZ >= IZ && CZ >= KZ ? (rZ = (sZ = [fZ, ZZ, QZ])[0], NZ = sZ[1], gZ = sZ[2]) : KZ >= CZ && KZ >= IZ ? (rZ = (GZ = [ZZ, fZ, QZ])[0], NZ = GZ[1], gZ = GZ[2]) : (rZ = (pZ = [ZZ, QZ, fZ])[0], NZ = pZ[1], gZ = pZ[2]), (gZ.x - NZ.x) * (rZ.y - NZ.y) - (gZ.y - NZ.y)  … [truncated]
-                 bottomLeft: rZ,
-                 topLeft: NZ,
-                 topRight: gZ
-               }
-             }(CZ[0].points[0], CZ[0].points[1], CZ[0].points[2]),
- ... (13 more removed lines; see GitHub link above)
+           }), ob && (0, Kh.jsxs)(oh.f, {
+             className: "GiftOpeningSkip",
+             onClick: Zb,
+             children: [Bh("giftOpening:skip"), " ", (0, Kh.jsx)(Wh.b, {
+               name: "arrow-right"
+             })]
+           }), "done" === gh && (0, Kh.jsx)(dh, {
+             gift: mh,
+             preview: Ch,
+             analyticsValue: Sh,
+             onReplay: () => {
+               eh(ch + 1)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9790-L9797` → after: `L1143-L1248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1143-L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L1143-L1248) · [Before (L9790-L9797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L9790-L9797)

```diff
-             dimension: zZ.dimension,
-             topLeft: {
-               x: uZ.x,
-               y: uZ.y
-             },
-             topRight: {
-               x: vZ.x,
-               y: vZ.y
+             onClose: vb
+           })]
+         })
+       })
+     }
+   },
+   39489: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       soundManager: () => Xh,
+       soundVolumes: () => th
+     });
+     var xh = Bh(14148),
+       Vh = Bh(8465),
+       kh = Bh(14134),
+       Oh = Bh(39497),
+       vh = Bh(39514),
+ ... (90 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9799-L9822` → after: `L1250-L1259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1250-L1259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L1250-L1259) · [Before (L9799-L9822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L9799-L9822)

```diff
-           });
-           var oZ = NZ(ZZ, vZ),
-             nZ = NZ(ZZ, uZ),
-             JZ = NZ(ZZ, qZ),
-             cZ = gZ(ZZ, GZ, oZ, nZ, JZ);
-           return cZ && hZ.push({
-             alignmentPattern: {
-               x: cZ.alignmentPattern.x,
-               y: cZ.alignmentPattern.y
-             },
-             bottomLeft: {
-               x: JZ.x,
-               y: JZ.y
-             },
-             topLeft: {
-               x: nZ.x,
- ... (8 more removed lines; see GitHub link above)
+           }
+         })
+       }
+       loadSound(hh, bh) {
+         const Bh = hh[bh];
+         if (Bh) return Bh;
+         const Vh = this.makeSound(hh, bh);
+         for (const Oh of null !== (kh = (0, xh.q)(bh)) && void 0 !== kh ? kh : []) {
+           var kh;
+           hh[Oh] || this.makeSound(hh, Oh)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9824-L9825` → after: `L1261-L1274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1261-L1274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/283.js#L1261-L1274) · [Before (L9824-L9825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/283.js#L9824-L9825)

```diff
-       }]).default
-     }, ZZ.exports = fZ()
+         return Vh
+       }
+       makeSound(hh, bh) {
+         (0, Th.e)(bh);
+         const Bh = new fh(bh, Rh.d.get("soundVolume"));
+         return hh[bh] = Bh, Bh
+       }
+       freeSoundsAfterGame() {
+         (0, Hh.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+       }
+       freeSounds() {
+         for (const [hh, bh] of Object.entries(this.stereoSounds)) !nh.c.has((0, xh.h)(hh)) && bh.loaded() && (bh.unloadOnceIdle(), delete this.stereoSounds[hh])
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/284.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/284.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/284.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/284.js#L2)

```diff
- export const ids = [284];
+ export const ids = [282, 284];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/284.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/284.js#L4)

```diff
-   39653: (ZZ, fZ, QZ) => {
+   42632: (hh, bh, Bh) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/284.js#L6-L7) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/284.js#L6-L7)

```diff
-       coreDevTools: () => sZ,
-       devTools: () => GZ
+       openTeamRace: () => pb,
+       showTeamRaceResult: () => db
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L9` → after: `L9-L1368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L9-L1368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/284.js#L9-L1368) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/284.js#L9)

```diff
-     var aZ = QZ(1614);
+     Bh(5341), Bh(39968), Bh(39971);
+     var xh = Bh(1326),
+       Vh = Bh.n(xh),
+       kh = Bh(52),
+       Oh = Bh(1467),
+       vh = Bh(1804),
+       Zh = Bh(5760),
+       Rh = Bh(39489),
+       nh = Bh(39464),
+       oh = Bh(5219),
+       Wh = Bh(4732),
+       Th = Bh(1835),
+       Hh = Bh(3920),
+       th = Bh(1924),
+       fh = Bh(1569),
+       Xh = Bh(1388),
+ ... (1344 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L11-L23` → after: `L1370-L1374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R1370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L1370-L1374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/284.js#L1370-L1374) · [Before (L11-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/284.js#L11-L23)

```diff
-       tools: QZ(39658).c,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
-       },
-       setAmbientLightIntensity: async () => {
-         throw new Error("This client can't set the ambient light")
-       },
-       capturePhoto: async () => {
-         throw new Error("No game is drawing yet")
-       },
-       snapshotNextFrame: async () => {
-         throw new Error("No game is drawing yet")
-       }
+       gunHeadshot: .96,
+       bulletShellBounce: .18,
+       firstPersonReload: .24,
+       thirdPersonReload: .08,
+       gunShot: .4
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L27-L50` → after: `L1425-L1477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R1425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L1425-L1477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/284.js#L1425-L1477) · [Before (L27-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/284.js#L27-L50)

```diff
-         this.host = sZ
-       }
-       setHost(ZZ) {
-         this.host = null !== ZZ && void 0 !== ZZ ? ZZ : sZ
-       }
-       supports(ZZ) {
-         return this.host.tools.has(ZZ)
-       }
-       downloadScene(ZZ, fZ) {
-         return this.host.downloadScene(ZZ, fZ)
-       }
-       setAmbientLightIntensity(ZZ) {
-         return this.host.setAmbientLightIntensity(ZZ)
-       }
-       capturePhoto(ZZ, fZ, QZ) {
-         return this.host.capturePhoto(ZZ, fZ, QZ)
- ... (8 more removed lines; see GitHub link above)
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Zh.i.subscribe("appManagerUpdated|soundVolume", (hh => {
+           for (const bh of Object.values(this.stereoSounds)) bh.setGlobalVolume(hh)
+         }))
+       }
+       play(hh, bh) {
+         const Bh = this.loadSound(this.stereoSounds, hh).play();
+         return Bh.setRelativeVolume(bh), Bh
+       }
+       preload(hh) {
+         const bh = (0, xh.p)(hh) ? [hh] : (0, xh.u)(hh);
+         if (0 === bh.length) throw new Error(`Invalid sound name ${hh} (no sound has it or starts with it)`);
+         for (const Bh of bh) this.loadSound(this.stereoSounds, Bh)
+       }
+       preloadAtIdle(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wh.c;
+         const Bh = hh.filter((hh => !this.idlePreloads.has(hh)));
+ ... (37 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/285.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/285.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/285.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/285.js#L2)

```diff
- export const ids = [284, 285];
+ export const ids = [285];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L4-L56` → after: `L4-L9825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L4-L9825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/285.js#L4-L9825) · [Before (L4-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/285.js#L4-L56)

```diff
-   39658: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => aZ
-     });
-     const aZ = new Set(["chunkBorders"])
-   },
-   39653: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       coreDevTools: () => sZ,
-       devTools: () => GZ
-     });
-     var aZ = QZ(1614);
-     const sZ = {
-       tools: QZ(39658).c,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
- ... (37 more removed lines; see GitHub link above)
+   39522: function(hh) {
+     var bh;
+     "undefined" !== typeof self && self, bh = function() {
+       return function(hh) {
+         var bh = {};
+ 
+         function Bh(xh) {
+           if (bh[xh]) return bh[xh].exports;
+           var Vh = bh[xh] = {
+             i: xh,
+             l: !1,
+             exports: {}
+           };
+           return hh[xh].call(Vh.exports, Vh, Vh.exports, Bh), Vh.l = !0, Vh.exports
+         }
+         return Bh.m = hh, Bh.c = bh, Bh.d = function(hh, bh, xh) {
+ ... (9806 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/286.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/286.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/286.js#L4-L7) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/286.js#L4-L6)

```diff
-   39671: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => EZ
+   39579: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       coreDevTools: () => Vh,
+       devTools: () => kh
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L8-L51` → after: `L9-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L9-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/286.js#L9-L22) · [Before (L8-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/286.js#L8-L51)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(39688),
-       GZ = QZ(20),
-       pZ = QZ(1509),
-       yZ = QZ(4988),
-       rZ = QZ(7652),
-       NZ = QZ(1918),
-       gZ = QZ(2994),
-       IZ = QZ(1923),
-       CZ = QZ(4513),
-       KZ = QZ(1909),
-       vZ = QZ(1599),
-       uZ = QZ(2253),
-       qZ = QZ(3012),
-       zZ = QZ(3040),
-       hZ = QZ(1422),
- ... (28 more removed lines; see GitHub link above)
+     var xh = Bh(1594);
+     const Vh = {
+       tools: Bh(39585).e,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
+       },
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L53-L65` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L24-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/286.js#L24-L27) · [Before (L53-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/286.js#L53-L65)

```diff
-       try {
-         sZ = await ZZ(cZ.c, {
-           code: QZ,
-           trafficCode: aZ
-         })
-       } catch (pZ) {
-         return pZ instanceof oZ.e && 435 === pZ.httpCode && pZ.errorMessageForUser === cZ.d ? {
-           ok: !1,
-           reason: "tooFast"
-         } : (console.error("Redeeming a gift card failed:", pZ), {
-           ok: !1,
-           reason: "failed"
-         })
+     };
+     const kh = new class {
+       constructor() {
+         this.host = Vh
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L67-L198` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L29-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/286.js#L29-L30) · [Before (L67-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/286.js#L67-L198)

```diff
-       const GZ = function(ZZ) {
-         if ("object" !== typeof ZZ || null === ZZ) return null;
-         const fZ = ZZ;
-         if (!0 === fZ.ok) {
-           if ("number" !== typeof fZ.gems || "number" !== typeof fZ.balance) return null;
-           const ZZ = {
-             ok: !0,
-             gems: fZ.gems,
-             balance: fZ.balance
-           };
-           return !0 === fZ.alreadyRedeemed ? {
-             ...ZZ,
-             alreadyRedeemed: !0
-           } : ZZ
-         }
-         if (!1 !== fZ.ok || "string" !== typeof fZ.reason) return null;
- ... (116 more removed lines; see GitHub link above)
+       setHost(hh) {
+         this.host = null !== hh && void 0 !== hh ? hh : Vh
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L200-L298` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L32-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/286.js#L32-L33) · [Before (L200-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/286.js#L200-L298)

```diff
-       const ff = YZ && (0, eZ.jsx)("div", {
-           className: ("notYetRedeemable" === YZ.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
-           children: (0, LZ.d)(cZ, YZ)
-         }),
-         Qf = (0, eZ.jsx)(qZ.b, {
-           disabled: VZ,
-           onClick: () => {
-             OZ(null), kZ({
-               kind: "enter"
-             })
-           },
-           children: cZ("giftCardRedeem:changeCode")
-         });
-       if ("done" === UZ.kind) return (0, eZ.jsxs)("div", {
-         className: "GiftCardRedeemStep GiftCardRedeemDone",
-         children: [(0, eZ.jsx)(NZ.c, {
- ... (83 more removed lines; see GitHub link above)
+       supports(hh) {
+         return this.host.tools.has(hh)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L300-L397` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L35-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/286.js#L35-L36) · [Before (L300-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/286.js#L300-L397)

```diff
-       const af = null !== wZ && wZ !== FZ,
-         sf = () => {
-           af && (OZ(null), kZ({
-             kind: "confirm"
-           }))
-         };
-       return (0, eZ.jsxs)("div", {
-         className: "GiftCardRedeemStep",
-         "data-replay-mask-input": !0,
-         children: [(0, eZ.jsx)(vZ.d, {
-           children: cZ("giftCardRedeem:title")
-         }), (0, eZ.jsx)(uZ.e, {
-           className: "GiftCardRedeemInput",
-           domRef: lZ,
-           defaultValue: HZ,
-           placeholderText: cZ("giftCardRedeem:codePlaceholder"),
- ... (82 more removed lines; see GitHub link above)
+       downloadScene(hh, bh) {
+         return this.host.downloadScene(hh, bh)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L399-L446` → after: `L38-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L38-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/286.js#L38-L50) · [Before (L399-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/286.js#L399-L446)

```diff
-     }
- 
-     function yZ(ZZ) {
-       return "invalid" === ZZ.reason || "notYetRedeemable" === ZZ.reason
-     }
-   },
-   39675: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => sZ,
-       c: () => aZ,
-       d: () => GZ,
-       h: () => yZ,
-       k: () => pZ
-     });
-     const aZ = "/index/gift-cards/redeem",
-       sZ = "/index/gift-cards/purchased",
- ... (32 more removed lines; see GitHub link above)
+       setAmbientLightIntensity(hh) {
+         return this.host.setAmbientLightIntensity(hh)
+       }
+       capturePhoto(hh, bh, Bh) {
+         return this.host.capturePhoto(hh, bh, Bh)
+       }
+       snapshotNextFrame() {
+         return this.host.snapshotNextFrame()
+       }
+     };
+     (0, xh.Db)((() => {
+       kh.setHost(Vh)
+     }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/287.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/287.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/287.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/287.js#L2)

```diff
- export const ids = [287];
+ export const ids = [286, 287];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L4` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/287.js#L4-L10) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/287.js#L4)

```diff
-   43271: (ZZ, fZ, QZ) => {
+   39585: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => xh
+     });
+     const xh = new Set(["chunkBorders"])
+   },
+   39579: (hh, bh, Bh) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L6` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L12-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/287.js#L12-L13) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/287.js#L6)

```diff
-       default: () => Sf
+       coreDevTools: () => Vh,
+       devTools: () => kh
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L8-L192` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/287.js#L15) · [Before (L8-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/287.js#L8-L192)

```diff
-     QZ(43275);
-     var aZ = QZ(2075),
-       sZ = QZ(1509),
-       GZ = QZ(5055),
-       pZ = QZ(6551),
-       yZ = QZ(7682),
-       rZ = QZ(1970),
-       NZ = QZ(39911),
-       gZ = QZ(1581),
-       IZ = (QZ(5422), QZ(74)),
-       CZ = QZ(1360),
-       KZ = QZ.n(CZ),
-       vZ = QZ(5435),
-       uZ = QZ(5447),
-       qZ = QZ(1909),
-       zZ = QZ(7242),
- ... (169 more removed lines; see GitHub link above)
+     var xh = Bh(1594);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L194-L195` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/287.js#L17-L19) · [Before (L194-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/287.js#L194-L195)

```diff
-         redeemed: "giftCard:statusRedeemed",
-         voided: "giftCard:statusVoided"
+       tools: Bh(39585).e,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L197-L204` → after: `L21-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L21-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/287.js#L21-L28) · [Before (L197-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/287.js#L197-L204)

```diff
-       YZ = [3e3, 6e3, 12e3, 24e3];
- 
-     function OZ(ZZ, fZ) {
-       const QZ = fZ.filter((fZ => void 0 !== fZ.intentId && ZZ.includes(fZ.intentId))),
-         aZ = new Set(QZ.map((ZZ => ZZ.intentId)));
-       return {
-         bought: QZ,
-         unlisted: ZZ.filter((ZZ => !aZ.has(ZZ)))
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L206-L350` → after: `L30-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L30-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/287.js#L30-L33) · [Before (L206-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/287.js#L206-L350)

```diff
-     }
- 
-     function FZ(ZZ) {
-       let {
-         card: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, sZ.J)(), aZ = fZ.gems.toLocaleString();
-       return (0, cZ.jsxs)("li", {
-         className: "GiftCardCode",
-         children: [(0, cZ.jsx)("span", {
-           className: "SmallTextBold",
-           children: QZ("giftCard:codeGems", {
-             gems: aZ
-           })
- ... (129 more removed lines; see GitHub link above)
+     };
+     const kh = new class {
+       constructor() {
+         this.host = Vh
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L352-L357` → after: `L35-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L35-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/287.js#L35-L52) · [Before (L352-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/287.js#L352-L357)

```diff
-     }
-     var sf = QZ(5120),
-       Gf = QZ(167);
-     const pf = {
-       day: Gf.e,
-       week: 7 * Gf.e
+       setHost(hh) {
+         this.host = null !== hh && void 0 !== hh ? hh : Vh
+       }
+       supports(hh) {
+         return this.host.tools.has(hh)
+       }
+       downloadScene(hh, bh) {
+         return this.host.downloadScene(hh, bh)
+       }
+       setAmbientLightIntensity(hh) {
+         return this.host.setAmbientLightIntensity(hh)
+       }
+       capturePhoto(hh, bh, Bh) {
+         return this.host.capturePhoto(hh, bh, Bh)
+       }
+       snapshotNextFrame() {
+ ... (2 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L359-L937` → after: `L54-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L54-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/287.js#L54-L57) · [Before (L359-L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/287.js#L359-L937)

```diff
-     Gf.f;
- 
-     function yf(ZZ, fZ) {
-       const QZ = pf[ZZ];
-       return (Math.floor(fZ / QZ) + 1) * QZ
-     }
-     var rf = QZ(5261),
-       Nf = QZ(5207),
-       gf = QZ(5269),
-       If = QZ(23),
-       Cf = QZ(1559);
-     const Kf = 6e5;
-     let vf = !1;
- 
-     function uf(ZZ) {
-       return {
- ... (563 more removed lines; see GitHub link above)
+     (0, xh.Db)((() => {
+       kh.setHost(Vh)
+     }))
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/288.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/288.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468)

#### 1. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/288.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/288.js#L4)

```diff
-   39722: (ZZ, fZ, QZ) => {
+   39595: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6-L42` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/288.js#L6) · [Before (L6-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/288.js#L6-L42)

```diff
-       b: () => GZ,
-       e: () => sZ,
-       g: () => aZ
-     });
-     const aZ = 64,
-       sZ = 1e6;
-     class GZ {
-       constructor() {
-         this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
-       }
-       read(ZZ, fZ) {
-         const QZ = ZZ - this.timedTotal >>> 0,
-           GZ = fZ - this.usTotal >>> 0,
-           pZ = this.primed;
-         return this.timedTotal = ZZ, this.usTotal = fZ, this.primed = !0, !(!pZ || QZ > aZ || GZ > QZ * sZ) && (this.timed = QZ, this.us = GZ, !0)
-       }
- ... (21 more removed lines; see GitHub link above)
+       c: () => ah
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L44-L85` → after: `L8-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/288.js#L8-L50) · [Before (L44-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/288.js#L44-L85)

```diff
-     var aZ = QZ(965),
-       sZ = QZ(20),
-       GZ = QZ(116),
-       pZ = QZ(2126),
-       yZ = QZ(7401),
-       rZ = QZ(6416),
-       NZ = QZ(6424),
-       gZ = QZ(6397),
-       IZ = QZ(6410);
-     new Map, new Set;
-     QZ(7022);
-     let CZ = null;
- 
-     function KZ() {
-       return null !== CZ && !(0, GZ.isMobile)()
-     }
- ... (26 more removed lines; see GitHub link above)
+     var xh = Bh(52),
+       Vh = Bh(39606),
+       kh = Bh(19),
+       Oh = Bh(1467),
+       vh = Bh(5300),
+       Zh = Bh(7686),
+       Rh = Bh(1931),
+       nh = Bh(2981),
+       oh = Bh(1937),
+       Wh = Bh(4803),
+       Th = Bh(1924),
+       Hh = Bh(1569),
+       th = Bh(2240),
+       fh = Bh(2989),
+       Xh = Bh(3026),
+       Kh = Bh(1388),
+ ... (27 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L88-L265` → after: `L53-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L53-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/288.js#L53-L64) · [Before (L88-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/288.js#L88-L265)

```diff
-       reset() {
-         this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
-       }
-     }
-     const {
-       windows: hZ,
-       target: oZ,
-       stepDown: nZ,
-       stepUp: JZ,
-       noGain: cZ,
-       probe: bZ,
-       gpuBoundStep: AZ
-     } = NZ.c, WZ = 1e3 / 60 * 1.08, SZ = 1e3 / 55, LZ = 1e3 / 45, eZ = 1e3 / 30 * .92, MZ = 1e3 / 30 * 1.08;
-     class XZ {
-       constructor() {
-         this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
- ... (162 more removed lines; see GitHub link above)
+       try {
+         Vh = await hh(Ch.e, {
+           code: Bh,
+           trafficCode: xh
+         })
+       } catch (Oh) {
+         return Oh instanceof mh.d && 435 === Oh.httpCode && Oh.errorMessageForUser === Ch.h ? {
+           ok: !1,
+           reason: "tooFast"
+         } : (console.error("Redeeming a gift card failed:", Oh), {
+           ok: !1,
+           reason: "failed"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L268-L339` → after: `L67-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L67-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/288.js#L67-L80) · [Before (L268-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/288.js#L268-L339)

```diff
-       decide(ZZ, fZ, QZ, aZ) {
-         const {
-           dropping: sZ,
-           masked: GZ
-         } = QZ;
-         128 === this.windows.length && this.windows.shift(), this.windows.push({
-           atMs: aZ,
-           step: this.step,
-           fps: Math.round(10 * ZZ) / 10,
-           windows: fZ,
-           masked: GZ,
-           dropping: sZ
-         });
-         const pZ = this.phase;
-         switch (pZ.kind) {
-           case "watch": {
- ... (56 more removed lines; see GitHub link above)
+       const kh = function(hh) {
+         if ("object" !== typeof hh || null === hh) return null;
+         const bh = hh;
+         if (!0 === bh.ok) {
+           if ("number" !== typeof bh.gems || "number" !== typeof bh.balance) return null;
+           const hh = {
+             ok: !0,
+             gems: bh.gems,
+             balance: bh.balance
+           };
+           return !0 === bh.alreadyRedeemed ? {
+             ...hh,
+             alreadyRedeemed: !0
+           } : hh
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L341-L376` → after: `L82-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L82-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/288.js#L82-L96) · [Before (L341-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/288.js#L341-L376)

```diff
-       }
-       watch(ZZ, fZ, QZ, aZ, sZ) {
-         const {
-           dropping: GZ,
-           masked: pZ
-         } = aZ, yZ = this.climbed;
-         if (null !== yZ && !GZ && !pZ && ++yZ.heldWindows >= JZ.heldWindows && (this.climbed = null, this.record(sZ, ZZ, "held"), this.hooks.held(this.step)), GZ ? this.dropRun.add(ZZ, fZ, aZ) : this.dropRun.reset(), "hold" !== QZ && (this.cleanRun = "rise" === QZ ? this.cleanRun … [truncated]
-         const rZ = null !== this.climbed ? JZ : nZ,
-           NZ = this.dropRun;
-         if (NZ.windows >= (NZ.masked ? rZ.maskedWindows : rZ.dropWindows)) {
-           const fZ = NZ.fps(),
-             QZ = NZ.clean >= nZ.dropWindows && fZ < this.noGainFps[this.step] * cZ.heavierShare,
-             aZ = NZ.cause(fZ);
-           this.dropRun.reset();
-           const GZ = this.climbed;
-           if (this.step !== this.causeStep || null !== GZ || this.slowReported || (this.slowReported = !0, this.hooks.slow(aZ)), null !== GZ) this.failUp(this.step, GZ.from, ZZ, sZ), this.climbed = GZ.below;
- ... (20 more removed lines; see GitHub link above)
+         if (!1 !== bh.ok || "string" !== typeof bh.reason) return null;
+         switch (bh.reason) {
+           case "notYetRedeemable":
+             return "number" === typeof bh.redeemableAt ? {
+               ok: !1,
+               reason: "notYetRedeemable",
+               redeemableAt: bh.redeemableAt
+             } : null;
+           case "rateLimited":
+           case "dailyLimit":
+             return "number" === typeof bh.retryAt ? {
+               ok: !1,
+               reason: bh.reason,
+               retryAt: bh.retryAt
+             } : null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L378-L537` → after: `L98-L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L98-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/288.js#L98-L112) · [Before (L378-L537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/288.js#L378-L537)

```diff
-         const IZ = this.step - 1;
-         IZ < 0 || sZ < this.upUntilMs[IZ] || (this.cleanRun >= (this.climbing ? JZ.climbWindows : JZ.cleanWindows) ? this.tryUp(ZZ, sZ, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= bZ.windows && this.baseCount > 0 && sZ >= this.probeUntilMs[IZ … [truncated]
-       }
-       rungBlock(ZZ) {
-         let {
-           mainShare: fZ,
-           gpuBusy: QZ
-         } = ZZ;
-         return null !== fZ && fZ >= AZ.cpuBoundShare ? "cpu_bound" : this.gpuBoundOnly ? null === QZ ? "gpu_unread" : QZ < AZ.gpuBusyShare ? "gpu_light" : null : null
-       }
-       tryUp(ZZ, fZ, QZ) {
-         const aZ = this.probeShare > 0 ? this.baseMedian() : 0;
-         this.phase = {
-           kind: "up",
-           from: this.step,
-           judged: 0,
- ... (144 more removed lines; see GitHub link above)
+         return {
+           ok: !1,
+           reason: Yh.has(bh.reason) ? bh.reason : "unavailable"
+         }
+       }(Vh);
+       return null === kh ? (console.error("Redeeming a gift card got an answer it can't read:", Vh), {
+         ok: !1,
+         reason: "failed"
+       }) : kh
+     }
+     var Lh = Bh(39587),
+       ph = Bh(39604),
+       dh = Bh(1364);
+     const Ih = 6e4,
+       Jh = 5e3;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L540-L543` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/288.js#L115) · [Before (L540-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/288.js#L540-L543)

```diff
-       var fZ;
-       const QZ = Math.floor(ZZ + 1e-6),
-         aZ = null !== (fZ = lZ[QZ]) && void 0 !== fZ ? fZ : "many";
-       return ZZ - QZ < .001 ? aZ : `${aZ} plus`
+       return null === (0, Vh.e)(hh) && hh.replace(/[\s-]/g, "").length >= Vh.b
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L548-L549` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L120-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/288.js#L120-L121) · [Before (L548-L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/288.js#L548-L549)

```diff
-         fps: fZ,
-         targetFps: QZ
+         initialCode: bh,
+         onSpend: Bh
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L553-L724` → after: `L124-L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L124-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/288.js#L124-L157) · [Before (L553-L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/288.js#L553-L724)

```diff
-         cleanShare: aZ,
-         dropShare: sZ
-       } = NZ.c.target;
-       return fZ >= QZ * aZ ? "fps at target" : fZ < QZ * sZ ? "fps dropping" : "fps near target"
-     }
- 
-     function jZ(ZZ) {
-       let {
-         dpr: fZ,
-         displayScale: QZ
-       } = ZZ;
-       return null === QZ ? "display scale none" : Math.abs(fZ - QZ) < .001 ? "display scale same" : "display scale zoomed"
-     }
- 
-     function BZ() {
-       var ZZ, fZ;
- ... (156 more removed lines; see GitHub link above)
+         t: Ch
+       } = (0, Oh.D)(), ih = function() {
+         const hh = (0, Lh.d)(),
+           [bh, Bh] = (0, xh.useState)(!1);
+         return (0, xh.useEffect)((() => {
+           if (null !== hh) return;
+           const bh = setTimeout((() => {
+             Bh(!0)
+           }), Jh);
+           return () => {
+             clearTimeout(bh)
+           }
+         }), [hh]), null !== hh && void 0 !== hh ? hh : bh ? "on" : null
+       }(), {
+         userContext: Yh,
+         isUserContextUpdating: ah
+ ... (18 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L726-L812` → after: `L159-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L159-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/288.js#L159-L161) · [Before (L726-L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/288.js#L726-L812)

```diff
-       }
-       return kf
-     }
- 
-     function Yf(ZZ, fZ) {
-       return (0, rZ.D)(ZZ, (0, rZ.G)(fZ))
-     }
- 
-     function Of(ZZ, fZ, QZ) {
-       const aZ = ZZ.length - 1;
-       if (!(0, GZ.isMobile)()) return (0, vZ.i)() ? aZ : Math.max(QZ, (0, rZ.m)(ZZ, fZ));
-       const sZ = (0, rZ.D)(ZZ, (0, rZ.G)(fZ));
-       return Sf() > 0 && (0, Qf.f)() ? aZ : Math.min(aZ, Math.max(QZ, sZ + NZ.c.pixels.mobileRungsBelowStart))
-     }
- 
-     function Ff(ZZ, fZ) {
- ... (71 more removed lines; see GitHub link above)
+       }), [Gh]);
+       const uh = null === jh || void 0 === jh ? void 0 : jh.reason;
+       if ((0, xh.useEffect)((() => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L814-L866` → after: `L163-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L163-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/288.js#L163-L193) · [Before (L814-L866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/288.js#L814-L866)

```diff
-           null === (ZZ = nf) || void 0 === ZZ || ZZ.stop(), null === (fZ = Tf) || void 0 === fZ || fZ.hidden()
-         } catch (QZ) {
-           LQ("hidden", QZ), console.error("The quality steps stopped", QZ)
-         }
-       }))
-     }
-     let yQ = 0,
-       rQ = !0,
-       NQ = !0;
- 
-     function gQ(ZZ) {
-       NQ && zQ(ZZ)
-     }
- 
-     function IQ() {
-       var ZZ;
- ... (37 more removed lines; see GitHub link above)
+           "enter" === qh.kind && "invalid" === uh && (null === (hh = Uh.current) || void 0 === hh || hh.focus(), null === (bh = Uh.current) || void 0 === bh || bh.select())
+         }), [qh.kind, uh]), "on" !== ih) return (0, dh.jsxs)("div", {
+         className: "GiftCardRedeemStep",
+         children: [(0, dh.jsx)(Hh.e, {
+           children: Ch("giftCardRedeem:title")
+         }), null === ih ? (0, dh.jsx)(oh.c, {}) : (0, dh.jsx)("div", {
+           className: "GiftCardRedeemText",
+           children: Ch("offSite" === ih ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
+         })]
+       });
+       async function hb() {
+         if (null === Mh || ch) return;
+         Dh(!0), eh(null);
+         const hh = await
+         function(hh) {
+           return Qh(((hh, bh) => (0, lh.postJsonWithMetricsCookiesAndJsonResponse)(`${wh.clientSideServerUrls.indexUrl}${hh}`, bh, {
+ ... (15 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L868-L896` → after: `L195-L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L195-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/288.js#L195-L208) · [Before (L868-L896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/288.js#L868-L896)

```diff
-         }(ZZ, sZ);
-         null !== fZ && Af(fZ, {
-           milestone: "desktop_floor_step",
-           value: fZ,
-           atMs: performance.now()
-         })
-       };
-       Tf = new YZ({
-           changed: (ZZ, fZ) => {
-             wf(), qQ(fZ.why, uQ(fZ)), GZ(fZ)
-           },
-           judged: ZZ => {
-             qQ(ZZ.why, uQ(ZZ), !0), GZ(ZZ)
-           },
-           slow: ZZ => {
-             let {
- ... (13 more removed lines; see GitHub link above)
+           eh(bh), (0, ph.k)(bh) && (yh(Mh), zh({
+             kind: "enter"
+           }))
+         }
+       }
+       const bb = jh && (0, dh.jsx)("div", {
+           className: ("notYetRedeemable" === jh.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
+           children: (0, ph.e)(Ch, jh)
+         }),
+         Bb = (0, dh.jsx)(fh.b, {
+           disabled: ch,
+           onClick: () => {
+             eh(null), zh({
+               kind: "enter"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L899-L912` → after: `L211-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L211-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/288.js#L211-L245) · [Before (L899-L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/288.js#L899-L912)

```diff
-           held: ZZ => {
-             var fZ;
-             const QZ = zf()[ZZ],
-               aZ = {
-                 heldN: QZ,
-                 heldAt: Date.now(),
-                 heldTarget: uf()
-               };
-             (null === (fZ = ef()) || void 0 === fZ ? void 0 : fZ.failedUpN) === QZ && (aZ.failedUpN = void 0), gQ(aZ)
-           },
-           upFailed: ZZ => {
-             gQ({
-               failedUpN: zf()[ZZ],
-               failedUpAt: Date.now()
+           children: Ch("giftCardRedeem:changeCode")
+         });
+       if ("done" === qh.kind) return (0, dh.jsxs)("div", {
+         className: "GiftCardRedeemStep GiftCardRedeemDone",
+         children: [(0, dh.jsx)(Rh.d, {
+           showSignal: Ph
+         }), qh.alreadyRedeemed ? (0, dh.jsxs)(dh.Fragment, {
+           children: [(0, dh.jsx)(Hh.e, {
+             children: Ch("giftCardRedeem:title")
+           }), (0, dh.jsx)("div", {
+             className: "GiftCardRedeemText",
+             children: Ch("giftCardRedeem:alreadyRedeemed")
+           })]
+         }) : (0, dh.jsxs)(dh.Fragment, {
+           children: [(0, dh.jsx)(Hh.e, {
+             children: Ch("giftCardRedeem:doneTitle")
+ ... (19 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L915-L917` → after: `L248-L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L248-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/288.js#L248-L273) · [Before (L915-L917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/288.js#L915-L917)

```diff
-           noGain: ZZ => {
-             zQ({
-               noGain: null === ZZ ? void 0 : Mf(ZZ)
+           children: Ch("giftCardRedeem:another")
+         })]
+       });
+       if ("confirm" === qh.kind && (ah || !Eh)) return (0, dh.jsxs)("div", {
+         className: "GiftCardRedeemStep",
+         children: [(0, dh.jsx)(Hh.e, {
+           children: Ch("giftCardRedeem:loginTitle")
+         }), ah ? (0, dh.jsx)(oh.c, {}) : (0, dh.jsxs)(dh.Fragment, {
+           children: [(0, dh.jsx)("div", {
+             className: "GiftCardRedeemText",
+             children: Ch("giftCardRedeem:loginText")
+           }), (0, dh.jsx)(nh.e, {
+             showProgressUpdateMessage: !1
+           })]
+         }), Bb]
+       });
+ ... (10 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L919-L949` → after: `L275-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L275-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/288.js#L275-L283) · [Before (L919-L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/288.js#L919-L949)

```diff
-           }
-         }, {
-           lowest: Of(QZ, yQ, aZ),
-           startStep: aZ,
-           noGain: rQ ? Xf(fZ.noGain) : null,
-           storesNoGain: rQ,
-           upWait: Ff(fZ, QZ),
-           probeShare: Sf(),
-           fpsCap: (0, gZ.h)(),
-           gpuBoundRung: sZ,
-           gpuBoundOnly: "floor075_gpu" === (0, IZ.f)(),
-           causeStep: of(yQ)
-         }), Rf.reset(),
-         function(ZZ) {
-           const fZ = {
-             get step() {
- ... (15 more removed lines; see GitHub link above)
+           }), (0, dh.jsx)("div", {
+             className: "GiftCardRedeemCode",
+             children: (0, Vh.c)(Mh)
+           }), bb, (0, dh.jsx)(Th.l, {
+             className: "GiftCardRedeemPrimary",
+             loading: ch,
+             padDefaultFocus: !0,
+             onClick: () => {
+               hb()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L951-L964` → after: `L285-L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L285-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/288.js#L285-L298) · [Before (L951-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/288.js#L951-L964)

```diff
-             log: ZZ.log,
-             windows: ZZ.windows
-           };
-           Object.defineProperty(window, "__qualitySteps", {
-             value: fZ,
-             configurable: !0
-           })
-         }(Tf), wf()
-     }
- 
-     function CQ() {
-       if (null !== Tf && uf() !== yQ) {
-         const ZZ = vQ();
-         kf = null, IQ(), qQ("target", ZZ)
+             children: Ch("giftCardRedeem:redeem")
+           }), (0, dh.jsxs)("div", {
+             className: "GiftCardRedeemLinks",
+             children: [Bb, !(0, kh.f)(Nh) && (0, dh.jsx)(fh.b, {
+               disabled: ch,
+               onClick: () => {
+                 (0, Zh.g)(Yh.whamm)
+               },
+               children: Ch("giftCardRedeem:switchAccount", {
+                 name: hh
+               })
+             })]
+           })]
+         })
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L967-L1073` → after: `L336-L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L336-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/288.js#L336-L343) · [Before (L967-L1073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/288.js#L967-L1073)

```diff
-     const KQ = new class {
-       constructor(ZZ, fZ) {
-         this.send = ZZ, this.read = fZ, this.last = null
-       }
-       start() {
-         this.guarded((() => {
-           this.last = this.read()
-         }))
-       }
-       lastAuto() {
-         return null === this.last ? null : this.last.auto
-       }
-       note(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const aZ = this.last;
-         null !== aZ && this.guarded((() => {
- ... (91 more removed lines; see GitHub link above)
+   },
+   39587: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => kh,
+       h: () => Oh
+     });
+     var xh = Bh(87),
+       Vh = Bh(4793);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1076-L1080` → after: `L346-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L346-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/288.js#L346-L348) · [Before (L1076-L1080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/288.js#L1076-L1080)

```diff
-       var ZZ, fZ, QZ, aZ, sZ;
-       return {
-         fps: null !== (ZZ = null === (fZ = Tf) || void 0 === fZ || null === (QZ = fZ.windows.at(-1)) || void 0 === QZ ? void 0 : QZ.fps) && void 0 !== ZZ ? ZZ : null,
-         targetFps: null !== (aZ = null === (sZ = Tf) || void 0 === sZ ? void 0 : sZ.lastTarget()) && void 0 !== aZ ? aZ : null
-       }
+       const hh = xh.featureFlags.isOwnTopLevelSite,
+         bh = Vh.c.useAnswer(hh);
+       return hh ? null === bh ? null : bh ? "on" : "off" : "offSite"
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1083-L1093` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L351-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/288.js#L351-L352) · [Before (L1083-L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/288.js#L1083-L1093)

```diff
-     function uQ(ZZ) {
-       const fZ = {
-         fps: "left" === ZZ.why ? null : ZZ.fps,
-         targetFps: ZZ.targetFps
-       };
-       return void 0 !== ZZ.evidence && (fZ.evidence = ZZ.evidence), fZ
-     }
- 
-     function qQ(ZZ, fZ) {
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       null !== Tf && uf() !== yQ || KQ.note(ZZ, fZ, QZ)
+     function Oh() {
+       return "on" === kh()
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1097-L1100` → after: `L364-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L364-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/288.js#L364-L366) · [Before (L1097-L1100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/288.js#L1097-L1100)

```diff
-       qZ.j.setItem(Lf(), {
-         ...ef(),
-         ...ZZ,
-         gpu: lf
+       return new Date(hh).toLocaleString(void 0, {
+         dateStyle: "medium",
+         timeStyle: "short"
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1108-L1109` → after: `L370-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L370-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/288.js#L370-L374) · [Before (L1108-L1109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/288.js#L1108-L1109)

```diff
-     function cQ() {
-       hQ++
+     function kh(hh) {
+       const bh = new Date(hh);
+       return bh.toDateString() === (new Date).toDateString() ? bh.toLocaleTimeString(void 0, {
+         timeStyle: "short"
+       }) : Vh(hh)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1112-L1121` → after: `L377-L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L377-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/288.js#L377-L398) · [Before (L1112-L1121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/288.js#L1112-L1121)

```diff
-     function bQ(ZZ, fZ, QZ) {
-       let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       if (CQ(), null === Tf) return;
-       ZZ - nQ >= 1e3 && (JQ = hQ - oQ > NZ.c.sceneChange.meshesPerSecond, oQ = hQ, nQ = ZZ);
-       const sZ = Pf(),
-         GZ = KQ.lastAuto();
-       var yZ;
-       if (null !== GZ && sZ !== GZ && qQ("chosen", vQ()), sf.b.isHeld() || af.e.isHeld() || KZ()) return null === (yZ = nf) || void 0 === yZ || yZ.stop(), void Tf.paused(ZZ);
-       const rZ = QZ && !document.hidden;
-       null !== nf && (rZ ? nf.frame(ZZ, fZ, sZ && Tf.currentStep() === Jf) : nf.stop()), Tf.frame(ZZ, fZ, rZ && sZ, JQ || aZ > 0 || (0, pZ.o)())
+     function Oh(hh, bh) {
+       switch (bh.reason) {
+         case "notYetRedeemable":
+           return hh("giftCardRedeem:notYetRedeemable", {
+             time: Vh(bh.redeemableAt)
+           });
+         case "verifyHuman":
+           return hh("accountRecovery:verifyHuman");
+         case "tooFast":
+           return hh(xh.h);
+         case "rateLimited":
+         case "dailyLimit":
+           return hh(`giftCardRedeem:${bh.reason}`, {
+             time: kh(bh.retryAt)
+           });
+         case "invalid":
+ ... (6 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1124-L1126` → after: `L401-L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L401-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/288.js#L401-L402) · [Before (L1124-L1126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/288.js#L1124-L1126)

```diff
-     function AQ() {
-       var ZZ, fZ;
-       return null !== (ZZ = null === (fZ = Tf) || void 0 === fZ ? void 0 : fZ.wantsCause()) && void 0 !== ZZ && ZZ
+     function vh(hh) {
+       return "invalid" === hh.reason || "notYetRedeemable" === hh.reason
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1129-L1131` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L417-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/288.js#L417-L418) · [Before (L1129-L1131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/288.js#L1129-L1131)

```diff
-     function WQ(ZZ, fZ) {
-       var QZ;
-       ZZ >= 0 && (null === (QZ = Tf) || void 0 === QZ || QZ.mainWork(ZZ, fZ))
+     function Oh(hh) {
+       return "notRequired" !== (null === hh || void 0 === hh ? void 0 : hh.cancellationWaiver)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1133-L1135` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L420-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/288.js#L420-L421) · [Before (L1133-L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/288.js#L1133-L1135)

```diff
- 
-     function SQ(ZZ, fZ) {
-       Rf.read(ZZ, fZ) && null !== Tf && Tf.gpuFrames(Rf.timed, Rf.us)
+     const vh = {
+       cancellationWaiver: "1"
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1138-L1157` → after: `L434-L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L434-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/288.js#L434-L439) · [Before (L1138-L1157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/288.js#L1138-L1157)

```diff
-     function LQ(ZZ, fZ) {
-       if (mf) return;
-       mf = !0;
-       const aZ = vQ();
-       null !== Tf && (Tf = null, rQ && zQ({
-         noGain: void 0
-       }));
-       try {
-         wf()
-       } catch (sZ) {
-         console.error("The quality steps' resize to the player's n failed", sZ)
-       }
-       qQ("stopped", aZ), Promise.all([QZ.e(105), QZ.e(121), QZ.e(304), QZ.e(151), QZ.e(171)]).then((() => QZ(42360))).then((QZ => {
-         let {
-           reportQualityStepsThrew: aZ
-         } = QZ;
- ... (4 more removed lines; see GitHub link above)
+     function Oh(hh) {
+       const bh = hh.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (bh.length !== Vh) return null;
+       for (const Bh of bh)
+         if (!xh.includes(Bh)) return null;
+       return bh
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1160-L1162` → after: `L442-L445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L442-L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/288.js#L442-L445) · [Before (L1160-L1162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/288.js#L1160-L1162)

```diff
-     function eQ() {
-       var ZZ;
-       null === (ZZ = Tf) || void 0 === ZZ || ZZ.resized(performance.now())
+     function vh(hh) {
+       const bh = [];
+       for (let Bh = 0; Bh < hh.length; Bh += kh) bh.push(hh.slice(Bh, Bh + kh));
+       return bh.join("-")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/289.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/289.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L4)

```diff
-   39836: (ZZ, fZ, QZ) => {
+   43171: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L6-L31` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L6) · [Before (L6-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L6-L31)

```diff
-       MAX_BLOCK_ID: () => aZ,
-       armourReductionOf: () => OZ,
-       clipSizeOf: () => YZ,
-       creativeAltNames: () => If,
-       creativeCategoryOf: () => af,
-       creativeItemCategories: () => rZ,
-       creativeItemCategoryIcons: () => NZ,
-       creativeItemIds: () => Zf,
-       dashImpulseOf: () => FZ,
-       descriptionOf: () => kZ,
-       displayNameOf: () => UZ,
-       dropsNothing: () => mZ,
-       enchantmentPerksOf: () => jZ,
-       gunTypeOf: () => RZ,
-       harvestsNullLevelOf: () => lZ,
-       isDevOnlyItem: () => yf,
- ... (10 more removed lines; see GitHub link above)
+       default: () => pb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L33-L54` → after: `L8-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L8-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L8-L28) · [Before (L33-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L33-L54)

```diff
-     const aZ = 13186,
-       sZ = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
-       GZ = "O]<%%%%%UF%%%%%'%%%%3%%%%'%%%%'%%%%HH%+-+-D$+-+-D$+-+-D$+-+-%%'%&T$55W/+++++++++5MV$%%%%ZL$)&[$&3Z$&[$>.'/'>3?.Z1'%4'$_a<bP=]2:9/@%'%+OX$VH$%IO$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%C$%'%&)%'%&)%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%% … [truncated]
-       pZ = "S-$SW$$R&$bN2$GY'$/$/$/$/$/$/$/$/$/$/$/$/$/$/$/$`b&$MU$$]D9$+$QQ7$)$'$)$4$)$X*$I6$-$%$%$JE:$`E:$%%%$]5$b7$ZI=$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$Wa9$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$IY%$'%'$/%VN?$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$ … [truncated]
-       yZ = "Crafting Table|Cauldron|Sign|One-Way Glass|Green One-Way Glass|White One-Way Glass|Light Gray One-Way Glass|Gray One-Way Glass|Black One-Way Glass|Brown One-Way Glass|Red One-Way Glass|Orange One-Way Glass|Yellow One-Way Glass|Lime One-Way Glass|Cyan One-Way Glass|Lig … [truncated]
-       rZ = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
-       NZ = {
-         building: "Stone Bricks",
-         colours: "Magenta Wool",
-         nature: "Grass Block",
-         decoration: "Lantern",
-         utility: "Workbench",
-         tools: "Iron Pickaxe",
-         combat: "Iron Sword",
-         food: "Apple",
-         mobs: "Pig Spawn Orb",
- ... (6 more removed lines; see GitHub link above)
+     Bh(43173);
+     var xh = Bh(2076),
+       Vh = Bh(1467),
+       kh = Bh(5160),
+       Oh = Bh(6647),
+       vh = Bh(7714),
+       Zh = Bh(1974),
+       Rh = Bh(39879),
+       nh = Bh(1546),
+       oh = (Bh(5622), Bh(52)),
+       Wh = Bh(1326),
+       Th = Bh.n(Wh),
+       Hh = Bh(5634),
+       th = Bh(5643),
+       fh = Bh(1924),
+       Xh = Bh(7290),
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L57-L61` → after: `L31-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L31-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L31-L38) · [Before (L57-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L57-L61)

```diff
-       let fZ = null;
-       return QZ => {
-         var aZ;
-         return fZ ??= (0, IZ.D)(ZZ, 14759), null !== (aZ = fZ[QZ]) && void 0 !== aZ ? aZ : 0
-       }
+       let {
+         close: bh,
+         children: Bh
+       } = hh;
+       return (0, mh.createPortal)((0, Ch.jsx)(wh.d, {
+         close: bh,
+         body: Bh
+       }), (0, lh.e)())
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L64-L71` → after: `L41-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L41-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L41-L71) · [Before (L64-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L64-L71)

```diff
-     function vZ(ZZ, fZ, QZ) {
-       const aZ = KZ(ZZ);
-       let sZ = null,
-         GZ = [];
-       return ZZ => {
-         const pZ = aZ(ZZ);
-         if (0 !== pZ) return null === sZ && (sZ = fZ.split(IZ.t), GZ = new Array(sZ.length)), GZ[pZ - 1] ??= QZ(sZ[pZ - 1])
-       }
+     function Yh(hh) {
+       let {
+         title: bh,
+         close: Bh,
+         onContinue: xh
+       } = hh;
+       const {
+         t: kh
+       } = (0, Vh.D)(), [Oh, vh] = (0, oh.useState)(!1);
+       return (0, Ch.jsx)(ih, {
+         close: Bh,
+         children: (0, Ch.jsxs)("div", {
+           className: "GiftCardCheckoutStep",
+           children: [(0, Ch.jsx)(Kh.e, {
+             children: bh
+           }), (0, Ch.jsxs)("label", {
+ ... (15 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L75` → after: `L84-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L84-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L84-L121) · [Before (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L75)

```diff
-       return ZZ
+       let {
+         card: bh,
+         to: Bh,
+         from: xh,
+         message: kh
+       } = hh;
+       const {
+         t: Oh
+       } = (0, Vh.D)();
+       return (0, Ch.jsxs)("div", {
+         className: "GiftCardPrintCard",
+         children: [(0, Ch.jsx)("div", {
+           className: "GiftCardPrintCardBrand",
+           children: "bloxd.io"
+         }), "" !== Bh && (0, Ch.jsx)("div", {
+           children: Oh("giftCard:printCardTo", {
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L79` → after: `L125-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L125-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L125-L187) · [Before (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L79)

```diff
-       return ZZ === IZ.c ? null : (0, IZ.H)(ZZ)
+       var bh;
+       let {
+         cards: Bh
+       } = hh;
+       const {
+         t: xh
+       } = (0, Vh.D)(), [kh, Oh] = (0, oh.useState)(Bh[0].code), [vh, Zh] = (0, oh.useState)(""), [Rh, nh] = (0, oh.useState)(""), [Wh, Th] = (0, oh.useState)(""), Hh = null !== (bh = Bh.find((hh => hh.code === kh))) && void 0 !== bh ? bh : Bh[0];
+       (0, Jh.b)(Nh, !0);
+       const th = hh => `${xh("giftCard:codeGems",{gems:hh.gems.toLocaleString()})} \xb7 ${(0,Qh.c)(hh.code)}`,
+         Xh = {
+           card: Hh,
+           to: vh,
+           from: Rh,
+           message: Wh
+         };
+       return (0, Ch.jsxs)("div", {
+ ... (47 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L81-L85` → after: `L189-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L189-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L189-L197) · [Before (L81-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L81-L85)

```diff
-     const zZ = vZ("T$$#&#$T'#$F$#$$%$B#$>#$##=$$1$.)$*#$(&$)#)$N$#$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$+##$&#$$%$*/$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$T$&$($$$*$(#$$1$$1$$1$$1$$1$$1$$)$$)$$)$$)$$)$*)$N2#$.($$1$$)$T$$$,#$4#$)##$V'#$)#[$$+#$#$($$'#%$&$$N)*$4#$ … [truncated]
-       hZ = vZ("$J$#$&$$F&$23$$J$$$A$$c$$,^'$&H2$$'$$'$$0$*9$$R$#49$$($$&$$%$$$#,C(##$$#$&U)#$#$$($B+#2R$$1#7$%#+$6#$$)$J$O$#*-$1#M1$$a$$&'#%$&)$$4$.&$(;$*%$$$$$#$$#$,Z/$$T&$&V$$$Z-$###$%/V$O$$&2$*5#X$#$V%.$&2$&#$*&$$5$$E$#c2R1$&$$cc$c]$$$R%$*G=$]/=$2:$J5-$b*#G$$*T+$*($&TM%$b(#-$b … [truncated]
-       oZ = new Map,
-       nZ = new Map;
-     let JZ = -1;
+     var sh = Bh(39604),
+       qh = Bh(39602),
+       zh = Bh(1473),
+       ch = Bh(1391);
+     const Dh = {
+         redeemed: "giftCard:statusRedeemed",
+         voided: "giftCard:statusVoided"
+       },
+       jh = [3e3, 6e3, 12e3, 24e3];
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L87-L90` → after: `L199-L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L199-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L199-L205) · [Before (L87-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L87-L90)

```diff
-     function cZ(ZZ, fZ, QZ) {
-       JZ !== (0, gZ.h)() && (JZ = (0, gZ.h)(), oZ.clear(), nZ.clear());
-       let aZ = ZZ.get(fZ);
-       return void 0 === aZ && (aZ = QZ(), void 0 !== aZ && ZZ.set(fZ, aZ)), aZ
+     function eh(hh, bh) {
+       const Bh = bh.filter((bh => void 0 !== bh.intentId && hh.includes(bh.intentId))),
+         xh = new Set(Bh.map((hh => hh.intentId)));
+       return {
+         bought: Bh,
+         unlisted: hh.filter((hh => !xh.has(hh)))
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L108-L112` → after: `L209-L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L209-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L209-L233) · [Before (L108-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L108-L112)

```diff
-       const fZ = zZ(ZZ);
-       return null !== fZ ? fZ : cZ(oZ, ZZ, (() => {
-         const fZ = (0, gZ.g)(ZZ);
-         return void 0 === fZ ? void 0 : (0, IZ.K)(fZ)
-       }))
+       let {
+         card: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, Vh.D)(), xh = bh.gems.toLocaleString();
+       return (0, Ch.jsxs)("li", {
+         className: "GiftCardCode",
+         children: [(0, Ch.jsx)("span", {
+           className: "SmallTextBold",
+           children: Bh("giftCard:codeGems", {
+             gems: xh
+           })
+         }), "active" === bh.status ? (0, Ch.jsx)(Lh.e, {
+           text: (0, Qh.c)(bh.code)
+         }) : (0, Ch.jsx)("span", {
+ ... (9 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L116-L117` → after: `L237-L330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L237-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L237-L330) · [Before (L116-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L116-L117)

```diff
-       const fZ = hZ(ZZ);
-       return null !== fZ ? fZ : cZ(nZ, ZZ, (() => {
+       let {
+         intentIds: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, Vh.D)(), [xh, kh] = (0, oh.useState)(null), [Oh, vh] = (0, oh.useState)(!1), [Zh, Rh] = (0, oh.useState)(!0), [nh, Wh] = (0, oh.useState)(0), [Th, Hh] = (0, oh.useState)(bh);
+       Th !== bh && (Hh(bh), Wh(0)), (0, oh.useEffect)((() => {
+         let hh, Bh = !1;
+         Rh(!0);
+         const xh = bh => {
+           Rh(!1);
+           const Bh = jh[nh];
+           bh || void 0 === Bh || (hh = setTimeout((() => {
+             Wh(nh + 1)
+           }), Bh))
+         };
+ ... (78 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L119-L120` → after: `L332-L342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L332-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L332-L342) · [Before (L119-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L119-L120)

```diff
-         return null !== (fZ = (0, IZ.J)(UZ(ZZ))) && void 0 !== fZ ? fZ : void 0
-       }))
+         await ch.userContextManager.getCurrentUserContext().catch((() => {}));
+         const {
+           offering: bh
+         } = await (0, uh.getBillingClient)().getOfferings(rh.h);
+         return {
+           packages: new Map((null !== (hh = null === bh || void 0 === bh ? void 0 : bh.packages) && void 0 !== hh ? hh : []).filter(Eh.f).map((hh => [hh.productId, hh]))),
+           waiverRequired: (0, qh.k)(null === bh || void 0 === bh ? void 0 : bh.hostDetails)
+         }
+       }().catch((hh => {
+         throw xb = null, hh
+       })), xb
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L123-L124` → after: `L345-L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L345-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L345-L356) · [Before (L123-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L123-L124)

```diff
-     function VZ(ZZ) {
-       return bZ(ZZ)
+     function kb(hh, bh, Bh, xh) {
+       var Vh;
+       return {
+         definition: hh,
+         tier: null !== (Vh = Bb.get(hh.sku)) && void 0 !== Vh ? Vh : 0,
+         bonusPercent: (0, Ah.c)({
+           usdPrice: hh.usdPrice,
+           amount: hh.gems
+         }, xh),
+         package: bh,
+         price: Bh
+       }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L127-L128` → after: `L366-L368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L366-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L366-L368) · [Before (L127-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L127-L128)

```diff
-     function DZ(ZZ) {
-       return AZ(ZZ)
+     function Rb(hh, bh) {
+       const Bh = Zb[hh];
+       return (Math.floor(bh / Bh) + 1) * Bh
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L132` → after: `L379-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L379-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L379-L385) · [Before (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L132)

```diff
-       return WZ(ZZ)
+       return {
+         kind: "info",
+         key: "giftCard:paymentUnconfirmed",
+         values: {
+           reference: hh
+         }
+       }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L135-L136` → after: `L388-L503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L388-L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L388-L503) · [Before (L135-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L135-L136)

```diff
-     function OZ(ZZ) {
-       return SZ(ZZ)
+     function Kb() {
+       const hh = (0, Wb.c)(),
+         [bh, Bh] = (0, oh.useState)(null),
+         [xh, Vh] = (0, oh.useState)([]),
+         [kh, Oh] = (0, oh.useState)((() => fb)),
+         [vh] = (0, oh.useState)((() => new nb.d(uh.getBillingClient, uh.addPurchaseRecordOrTimerListener))),
+         Zh = (0, oh.useRef)(new Set),
+         Rh = (0, oh.useRef)(!1);
+ 
+       function nh(hh) {
+         Vh((bh => bh.includes(hh) ? bh : [...bh, hh]))
+       }(0, oh.useEffect)((() => {
+         Rh.current = !0;
+         const hh = vh.listen(),
+           bh = Zh.current;
+         return () => {
+ ... (100 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L140` → after: `L507-L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L507-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L507-L511) · [Before (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L140)

```diff
-       return LZ(ZZ)
+       const bh = Math.max(1, hh);
+       return {
+         "--gift-card-columns": bh,
+         "--gift-card-phone-columns": 4 === bh ? 2 : bh
+       }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L143-L144` → after: `L514-L623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L514-L623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L514-L623) · [Before (L143-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L143-L144)

```diff
-     function TZ(ZZ) {
-       return eZ(ZZ)
+     function wb() {
+       const {
+         t: hh
+       } = (0, Vh.D)(), {
+         onSale: bh,
+         cards: Bh,
+         waiverRequired: xh
+       } = function() {
+         var hh, bh, Bh;
+         const xh = null !== (hh = (0, Mh.f)().hidden) && void 0 !== hh && hh,
+           [Vh, kh] = (0, oh.useState)(null),
+           [Oh, vh] = (0, oh.useState)(!0),
+           [Zh, Rh] = (0, oh.useState)(0);
+         (0, oh.useEffect)((() => {
+           let hh, bh = !1;
+           return Vb().then((hh => {
+ ... (94 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L147-L148` → after: `L629-L654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L629-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L629-L654) · [Before (L147-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L147-L148)

```diff
-     function RZ(ZZ) {
-       return MZ(ZZ)
+     function Yb() {
+       const {
+         t: hh
+       } = (0, Vh.D)(), [bh, Bh] = (0, oh.useState)(!1);
+       return (0, Ch.jsxs)(Ch.Fragment, {
+         children: [(0, Ch.jsx)(Cb.b, {
+           onClick: () => {
+             Bh(!0)
+           },
+           children: hh("giftCard:termsTitle")
+         }), bh && (0, Ch.jsx)(ih, {
+           close: () => {
+             Bh(!1)
+           },
+           children: (0, Ch.jsxs)("div", {
+             className: "GiftCardTerms",
+ ... (10 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L151-L152` → after: `L659-L743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L659-L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L659-L743) · [Before (L151-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L151-L152)

```diff
-     function mZ(ZZ) {
-       return 0 !== dZ(ZZ)
+     function pb() {
+       const {
+         t: hh
+       } = (0, Vh.D)();
+       return (0, lb.p)() ? (0, Ch.jsxs)(vh.f, {
+         children: [(0, Ch.jsxs)("main", {
+           className: "GiftCardPageBody",
+           children: [(0, Ch.jsxs)("header", {
+             className: "GiftCardPageHeader",
+             children: [(0, Ch.jsx)("h1", {
+               className: "FullyFancyText",
+               children: hh("giftCard:heading")
+             }), (0, Ch.jsx)("p", {
+               className: "SmallTextBold",
+               children: hh("giftCard:subline")
+             })]
+ ... (69 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L155-L156` → after: `L746-L752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L746-L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L746-L752) · [Before (L155-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L155-L156)

```diff
-     function lZ(ZZ) {
-       return EZ(ZZ)
+     function db() {
+       const {
+         t: hh
+       } = (0, Vh.D)();
+       return null === (0, kh.e)() ? null : (0, Ch.jsx)("li", {
+         children: hh("giftCard:what3")
+       })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L160` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L773) · [Before (L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L160)

```diff
-       return 0 !== XZ(ZZ)
+       return Zh.get(hh)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L164-L167` → after: `L786-L789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L786-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L786-L789) · [Before (L164-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L164-L167)

```diff
-       const fZ = tZ(ZZ);
-       if (void 0 === fZ || fZ.startsWith(IZ.q)) return null === fZ || void 0 === fZ ? void 0 : fZ.slice(IZ.q.length);
-       const QZ = (0, gZ.g)(ZZ);
-       return void 0 === QZ ? void 0 : `${QZ}${IZ.t}${fZ}`
+       return new Date(hh).toLocaleString(void 0, {
+         dateStyle: "medium",
+         timeStyle: "short"
+       })
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L171-L172` → after: `L793-L796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L793-L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L793-L796) · [Before (L171-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L171-L172)

```diff
-       var fZ;
-       return null !== (fZ = iZ(ZZ)) && void 0 !== fZ ? fZ : CZ
+       const bh = new Date(hh);
+       return bh.toDateString() === (new Date).toDateString() ? bh.toLocaleTimeString(void 0, {
+         timeStyle: "short"
+       }) : Vh(hh)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L176-L182` → after: `L799-L819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L799-L819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L799-L819) · [Before (L176-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L176-L182)

```diff
-     function Zf() {
-       if (null === BZ) {
-         const ZZ = [],
-           fZ = new IZ.w(sZ);
-         let QZ = 0;
-         for (; !fZ.done;) QZ += (0, IZ.M)(fZ.next()), ZZ.push(QZ);
-         BZ = Object.freeze(ZZ)
+     function Oh(hh, bh) {
+       switch (bh.reason) {
+         case "notYetRedeemable":
+           return hh("giftCardRedeem:notYetRedeemable", {
+             time: Vh(bh.redeemableAt)
+           });
+         case "verifyHuman":
+           return hh("accountRecovery:verifyHuman");
+         case "tooFast":
+           return hh(xh.h);
+         case "rateLimited":
+         case "dailyLimit":
+           return hh(`giftCardRedeem:${bh.reason}`, {
+             time: kh(bh.retryAt)
+           });
+         case "invalid":
+ ... (5 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L189-L203` → after: `L824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L824) · [Before (L189-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L189-L203)

```diff
-       const fZ = Zf(),
-         QZ = function() {
-           if (null === ff) {
-             const ZZ = new Map,
-               fZ = new IZ.w(GZ);
-             let QZ = 0;
-             for (; !fZ.done;) QZ += (0, IZ.M)(fZ.next()), ZZ.set(QZ, ZZ.size);
-             ff = ZZ
-           }
-           return ff
-         }();
-       return ZZ.some((ZZ => QZ.has(fZ[ZZ]))) ? ZZ.sort(((ZZ, aZ) => {
-         var sZ, GZ;
-         return (null !== (sZ = QZ.get(fZ[ZZ])) && void 0 !== sZ ? sZ : 0) - (null !== (GZ = QZ.get(fZ[aZ])) && void 0 !== GZ ? GZ : 0)
-       })) : ZZ
+       return "invalid" === hh.reason || "notYetRedeemable" === hh.reason
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L207-L212` → after: `L834-L843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L834-L843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L834-L843) · [Before (L207-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L207-L212)

```diff
-       return HZ(ZZ)
-     }
- 
-     function sf(ZZ, fZ) {
-       var QZ;
-       return 0 !== ((null !== (QZ = PZ(ZZ)) && void 0 !== QZ ? QZ : 0) & fZ)
+       let {
+         title: bh
+       } = hh;
+       return (0, xh.jsx)("h2", {
+         className: "StoreSectionDivider",
+         children: (0, xh.jsx)("span", {
+           className: "StoreSectionDividerTitle",
+           children: bh
+         })
+       })
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L216` → after: `L857-L884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L857-L884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L857-L884) · [Before (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L216)

```diff
-       return sf(ZZ, IZ.b.OnlyInSearch)
+       let {
+         text: bh,
+         shareLabel: Bh
+       } = hh;
+       const {
+         t: Zh
+       } = (0, Vh.D)(), [Rh, nh] = (0, kh.k)(), oh = void 0 !== Bh && (0, kh.d)();
+       return (0, vh.jsxs)("div", {
+         className: "CopyTextRow",
+         children: [(0, vh.jsx)("div", {
+           className: "CopyTextRowText",
+           children: bh
+         }), (0, vh.jsx)(Oh.c, {
+           className: "CopyTextRowButton",
+           onClick: () => {
+             oh ? (0, kh.g)(bh, {
+ ... (12 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L219-L220` → after: `L893-L900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L893-L900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L893-L900) · [Before (L219-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L219-L220)

```diff
-     function pf(ZZ) {
-       return sf(ZZ, IZ.b.OnlyInCategory)
+     function Vh(hh, bh) {
+       (0, xh.useLayoutEffect)((() => {
+         if (!bh) return;
+         const Bh = document.documentElement.classList;
+         return Bh.add(hh), () => {
+           Bh.remove(hh)
+         }
+       }), [hh, bh])
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L224` → after: `L916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L916) · [Before (L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L224)

```diff
-       return sf(ZZ, IZ.b.DevOnly)
+       return "notRequired" !== (null === hh || void 0 === hh ? void 0 : hh.cancellationWaiver)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L226-L228` → after: `L918-L919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L918-L919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L918-L919) · [Before (L226-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L226-L228)

```diff
- 
-     function rf(ZZ) {
-       return !sf(ZZ, IZ.b.HiddenByDefault) && void 0
+     const vh = {
+       cancellationWaiver: "1"
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L231-L234` → after: `L932-L937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L932-L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L932-L937) · [Before (L231-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L231-L234)

```diff
-     function Nf(ZZ, fZ, QZ, aZ) {
-       var sZ;
-       const GZ = null !== (sZ = PZ(ZZ)) && void 0 !== sZ ? sZ : 0;
-       return 0 !== (GZ & IZ.b.DisabledInPublicLobbies) && fZ || 0 !== (GZ & IZ.b.DisabledInProduction) && !0 || !QZ || !aZ && 0 !== (GZ & IZ.b.DevOnly)
+     function Oh(hh) {
+       const bh = hh.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (bh.length !== Vh) return null;
+       for (const Bh of bh)
+         if (!xh.includes(Bh)) return null;
+       return bh
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L238-L252` → after: `L940-L943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L940-L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L940-L943) · [Before (L238-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L238-L252)

```diff
-     function If() {
-       if (null === gf) {
-         const ZZ = yZ.split(IZ.t),
-           fZ = new Map,
-           QZ = new IZ.w(pZ);
-         let aZ = 0,
-           sZ = 0;
-         for (; !QZ.done;) {
-           aZ += (0, IZ.M)(QZ.next());
-           const GZ = QZ.next();
-           fZ.set(aZ, Object.freeze(ZZ.slice(sZ, sZ + GZ))), sZ += GZ
-         }
-         gf = fZ
-       }
-       return gf
+     function vh(hh) {
+       const bh = [];
+       for (let Bh = 0; Bh < hh.length; Bh += kh) bh.push(hh.slice(Bh, Bh + kh));
+       return bh.join("-")
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L254` → after: `L945-L946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L945-L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/289.js#L945-L946) · [Before (L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/289.js#L254)

```diff
-   }
+   },
+   43173: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/290.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/290.js` (74 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L4)

```diff
-   42100: (ZZ, fZ, QZ) => {
+   39651: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L6-L16` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L6-L8) · [Before (L6-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L6-L16)

```diff
-       b: () => bZ,
-       c: () => AZ,
-       g: () => SZ
-     });
-     var aZ = QZ(42087),
-       sZ = QZ(6883),
-       GZ = QZ(42102),
-       pZ = QZ(6890);
-     const yZ = new(QZ(42108).d)(new URL(QZ.p + QZ.u(43), QZ.b), {
-       name: "figurePictureWorker",
-       type: "module"
+       d: () => kh,
+       h: () => Vh,
+       j: () => xh
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L18-L20` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L10) · [Before (L18-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L18-L20)

```diff
-     var rZ = QZ(1149),
-       NZ = QZ(116);
-     const gZ = 3e4,
+     const xh = 64,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L22-L38` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L12-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L12-L24) · [Before (L22-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L22-L38)

```diff
-     let CZ = null,
-       KZ = !1,
-       vZ = 0;
-     const uZ = new Map;
-     const qZ = !1;
- 
-     function zZ() {
-       return !KZ && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, NZ.isWebKit)()
-     }
- 
-     function hZ(ZZ) {
-       var fZ;
-       KZ || console.warn(`[loading-character] pictures are taken on the page, as their worker ${ZZ}`), KZ = !0, null === (fZ = CZ) || void 0 === fZ || fZ.then((ZZ => {
-         ZZ.terminate()
-       }), (() => {})), CZ = null;
-       for (const QZ of uZ.values()) QZ("failed");
- ... (1 more removed lines; see GitHub link above)
+     class kh {
+       constructor() {
+         this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
+       }
+       read(hh, bh) {
+         const Bh = hh - this.timedTotal >>> 0,
+           kh = bh - this.usTotal >>> 0,
+           Oh = this.primed;
+         return this.timedTotal = hh, this.usTotal = bh, this.primed = !0, !(!Oh || Bh > xh || kh > Bh * Vh) && (this.timed = Bh, this.us = kh, !0)
+       }
+       reset() {
+         this.primed = !1
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L42-L77` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L58) · [Before (L42-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L42-L77)

```diff
-       return CZ ??= (async () => {
-         const ZZ = await async function() {
-           return await yZ.ready(), yZ.start()
-         }(), fZ = new Promise(((fZ, QZ) => {
-           ZZ.onmessage = QZ => {
-             var aZ;
-             let {
-               data: sZ
-             } = QZ;
-             "started" !== sZ.type ? "failed" !== sZ.type ? (null === (aZ = uZ.get(sZ.id)) || void 0 === aZ || aZ(sZ.url), uZ.delete(sZ.id)) : hZ(`failed a picture (${sZ.message})`) : fZ(ZZ)
-           }, ZZ.onerror = ZZ => {
-             ZZ.preventDefault();
-             const fZ = ZZ.message || "its script did not load or run";
-             hZ(`stopped (${fZ})`), QZ(new Error(fZ))
-           }
-         }));
- ... (20 more removed lines; see GitHub link above)
+       return null !== Wh && !(0, kh.isMobile)()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L79-L188` → after: `L60-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L60-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L60-L90) · [Before (L79-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L79-L188)

```diff
- 
-     function bZ(ZZ) {
-       const fZ = Math.min(ZZ.width, Math.round(ZZ.height * sZ.h));
-       return {
-         canvas: ZZ,
-         x: Math.round((ZZ.width - fZ) / 2),
-         width: fZ,
-         y: 0,
-         height: ZZ.height
-       }
-     }
- 
-     function AZ(ZZ, fZ, QZ, sZ) {
-       let GZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : aZ.d;
-       return new Promise((aZ => {
-         let yZ = !1;
- ... (94 more removed lines; see GitHub link above)
+     var Hh = Bh(6506),
+       th = Bh(6521),
+       fh = Bh(34);
+     class Xh {
+       constructor() {
+         this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
+       }
+       add(hh, bh, Bh) {
+         this.windows += bh, this.fpsSum += hh * bh, this.minFps = Math.min(this.minFps, hh), this.masked ||= Bh.masked, Bh.masked || (this.clean += bh, this.cleanFpsSum += hh * bh, this.cleanMinFps = Math.min(this.cleanMinFps, hh)), this.held += Bh.held, this.mainMs += Bh.mainMs, … [truncated]
+       }
+       fps() {
+         return this.clean > 0 ? this.cleanFpsSum / this.clean : this.fpsSum / this.windows
+       }
+       slowestFps() {
+         return this.clean > 0 ? this.cleanMinFps : this.minFps
+       }
+ ... (15 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L190-L200` → after: `L92-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L92-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L92-L117) · [Before (L190-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L190-L200)

```diff
- 
-     function WZ(ZZ) {
-       let {
-         width: fZ,
-         height: QZ
-       } = ZZ;
-       if (fZ <= 0 || QZ <= 0) return null;
-       const aZ = Math.min(1, nZ / QZ);
-       return {
-         width: Math.max(1, Math.round(fZ * aZ)),
-         height: Math.max(1, Math.round(QZ * aZ))
+     const {
+       windows: Kh,
+       target: mh,
+       stepDown: wh,
+       stepUp: lh,
+       noGain: Ch,
+       probe: ih,
+       gpuBoundStep: Yh
+     } = Rh.c, Qh = 1e3 / 60 * 1.08, Lh = 1e3 / 55, ph = 1e3 / 45, dh = 1e3 / 30 * .92, Ih = 1e3 / 30 * 1.08;
+     class Jh {
+       constructor() {
+         this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
+       }
+       frame(hh, bh) {
+         const Bh = hh - this.lastMs;
+         this.lastMs = hh;
+ ... (10 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L204-L206` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L121) · [Before (L204-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L204-L206)

```diff
-     function SZ(ZZ) {
-       const fZ = WZ(ZZ);
-       if (null === fZ) return null;
+     function Sh(hh, bh, Bh) {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L208-L244` → after: `L123-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L123-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L123-L128) · [Before (L208-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L208-L244)

```diff
-         canvas: QZ,
-         x: aZ,
-         width: sZ,
-         y: pZ,
-         height: yZ
-       } = ZZ, rZ = document.createElement("canvas");
-       rZ.width = fZ.width, rZ.height = fZ.height;
-       const NZ = rZ.getContext("2d", {
-         willReadFrequently: !0
-       });
-       return NZ ? (NZ.drawImage(QZ, aZ, pZ, sZ, yZ, 0, 0, rZ.width, rZ.height), (0, GZ.d)(NZ.getImageData(0, 0, rZ.width, rZ.height).data) ? rZ.toDataURL("image/webp", .85) : null) : null
-     }
-   },
-   42102: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       for (let fZ = 3; fZ < ZZ.length; fZ += 4)
- ... (21 more removed lines; see GitHub link above)
+         fast: xh,
+         masked: Vh,
+         longFrame: kh,
+         paced: Oh
+       } = hh;
+       return !kh && (xh && !Oh || bh) ? Vh && !Bh ? "hold" : "rise" : Vh ? hh.dropping ? "break" : "hold" : (kh ? xh || bh : xh && !Bh) ? "hold" : "break"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L248-L250` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L140) · [Before (L248-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L248-L250)

```diff
-       ZZ instanceof Promise ? ZZ.then(fZ).catch((ZZ => {
-         console.error("Couldn't open the preview", ZZ)
-       })) : fZ(ZZ)
+       return bh > 0 ? Math.round(hh / bh * 1e3) / 1e3 : 0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L253-L256` → after: `L143-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L143-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L143-L161) · [Before (L253-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L253-L256)

```diff
-       constructor(ZZ) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, pZ(ZZ, (ZZ => {
-           this.closed ? ZZ.close() : (this.opened = ZZ, null !== this.size && ZZ.resize(this.size.width, this.size.height), null !== this.view && ZZ.show(this.view))
-         }))
+       constructor(hh, bh) {
+         let {
+           lowest: Bh,
+           startStep: xh = 0,
+           noGain: Vh = null,
+           storesNoGain: kh = !0,
+           upWait: Oh = null,
+           probeShare: vh = 0,
+           fpsCap: Zh = null,
+           gpuBoundRung: Rh = null,
+           gpuBoundOnly: nh = !1,
+           causeStep: oh = null,
+           refresh: Wh = new Jh
+         } = bh;
+         this.hooks = hh, this.step = void 0, this.lowest = void 0, this.held = !1, this.phase = {
+           kind: "watch"
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L258-L260` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L163-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L163-L164) · [Before (L258-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L258-L260)

```diff
-       show(ZZ) {
-         var fZ;
-         this.view = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.show(ZZ)
+       currentStep() {
+         return this.step
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L262-L267` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L166-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L166-L167) · [Before (L262-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L262-L267)

```diff
-       resize(ZZ, fZ) {
-         var QZ;
-         this.size = {
-           width: ZZ,
-           height: fZ
-         }, null === (QZ = this.opened) || void 0 === QZ || QZ.resize(ZZ, fZ)
+       hold() {
+         this.held = !0
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L269-L271` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L169-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L169-L170) · [Before (L269-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L269-L271)

```diff
-       close() {
-         var ZZ;
-         this.closed = !0, null === (ZZ = this.opened) || void 0 === ZZ || ZZ.close(), this.opened = null
+       lastTarget() {
+         return this.lastTargetFps
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L273-L283` → after: `L172-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L172-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L172-L176) · [Before (L273-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L273-L283)

```diff
-     }
-     class rZ {
-       constructor(ZZ) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(ZZ).then((ZZ => ZZ.ready)), pZ(ZZ, (ZZ => {
-           if (this.closed) ZZ.close();
-           else {
-             this.opened = ZZ, null !== this.size && ZZ.resize(...this.size);
-             for (const [fZ, QZ] of this.cosmetics) ZZ.setCosmetic(fZ, QZ);
-             null !== this.armour && ZZ.setArmour(this.armour), this.still && ZZ.setStill(!0), this.sceneShown && ZZ.showScene(!0), this.parked && ZZ.setParked(!0)
-           }
-         }))
+       wantsCause() {
+         return this.causeStep >= 0 || this.gpuBoundRung >= 0
+       }
+       gpuFrames(hh, bh) {
+         this.windowGpuTimed += hh, this.windowGpuUs += bh
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L285-L286` → after: `L178-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L178-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L178-L180) · [Before (L285-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L285-L286)

```diff
-       get dev() {
-         return this.opened.dev
+       mainWork(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this.wantsCause() && (bh ? this.ownMainMs += hh : this.pendingMainMs += hh)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L288` → after: `L182-L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L182-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L182-L259) · [Before (L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L288)

```diff
-       isReady() {
+       frame(hh, bh, Bh) {
+         let xh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this.windowMainMs += this.pendingMainMs, this.slowMainMs += this.pendingMainMs, this.pendingMainMs = this.ownMainMs, this.ownMainMs = 0, this.refresh.frame(hh, Bh && !xh), !Bh) return void this.leave(hh);
+         const Vh = hh - this.lastFrameMs,
+           kh = this.resizeStall(hh);
+         if (Vh > 2e3 && !kh && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = hh, this.quietUntilMs = Math.max(this.quietUntilMs, hh + gh), this.graceUntilMs = hh + gh, this.windowStartMs = -1, void(this.slowStartMs = -1);
+         Vh > 500 && (this.hitch(hh), kh && (this.slowStartMs = -1)), this.lastFrameMs = hh, hh >= this.quietUntilMs && this.countWindow(hh, bh, xh) || bh && hh >= this.graceUntilMs && this.countSlow(hh, xh)
+       }
+       countWindow(hh, bh, Bh) {
+         if (this.windowStartMs < 0) return !!bh && (this.windowStartMs = hh, this.lastDrawnMs = hh, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = Bh, this.windowGpuTimed = 0, this.windowGpuUs = 0, this.windowMainMs = 0, !1);
+         if (this.windowMasked ||= Bh, !bh) return this.windowHeld++, !1;
+         this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, hh - this.lastDrawnMs), this.lastDrawnMs = hh;
+         const xh = hh - this.windowStartMs;
+         if (xh < ah) return !1;
+         const Vh = this.windowIntervals,
+           kh = 1e3 * Vh / xh,
+ ... (62 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L290` → after: `L261-L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L261-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L261-L265) · [Before (L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L290)

```diff
-         return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.isReady()) && void 0 !== ZZ && ZZ
+         this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset(), this.rungSlow.reset();
+         const xh = this.phase;
+         "watch" !== xh.kind && (this.phase = {
+           kind: "watch"
+         }, "recheck" === xh.kind && (this.recheckUntilMs = Math.max(this.recheckUntilMs, hh + zh)), "down" !== xh.kind && "confirm" !== xh.kind || this.unjudgedDown(xh.from, hh), this.setStep(xh.from, 0, hh, "left"), "up" === xh.kind && (this.climbed = xh.fromClimbed)), null ===  … [truncated]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L292-L294` → after: `L267-L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L267-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L267-L271) · [Before (L292-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L292-L294)

```diff
-       setCosmetic(ZZ, fZ) {
-         var QZ;
-         this.cosmetics.set(ZZ, fZ), null === (QZ = this.opened) || void 0 === QZ || QZ.setCosmetic(ZZ, fZ)
+       unjudgedDown(hh, bh) {
+         this.downUntilMs[hh] = bh + zh, this.noGainFps[hh] = 0, 0 === hh && null !== this.noGain && (this.noGain = {
+           ...this.noGain,
+           untilMs: Math.min(this.noGain.untilMs, bh + zh)
+         })
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L296-L298` → after: `L273-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L273-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L273-L288) · [Before (L296-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L296-L298)

```diff
-       setNametag(ZZ) {
-         var fZ;
-         null === (fZ = this.opened) || void 0 === fZ || fZ.setNametag(ZZ)
+       decide(hh, bh, Bh, xh) {
+         var Vh, kh, Oh, vh;
+         const {
+           dropping: Zh,
+           masked: Rh
+         } = Bh;
+         128 === this.windows.length && this.windows.shift();
+         const nh = {
+           atMs: xh,
+           step: this.step,
+           fps: Math.round(10 * hh) / 10,
+           windows: bh,
+           masked: Rh,
+           dropping: Zh
+         };
+         this.windows.push(nh), null === (Vh = (kh = this.hooks).window) || void 0 === Vh || Vh.call(kh, nh), this.decideFrom(hh, bh, Bh, xh), null === (Oh = (vh = this.hooks).decided) || void 0 === Oh || Oh.call(vh)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L300-L302` → after: `L290-L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L290-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L290-L354) · [Before (L300-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L300-L302)

```diff
-       playEmote(ZZ) {
-         var fZ;
-         null === (fZ = this.opened) || void 0 === fZ || fZ.playEmote(ZZ)
+       decideFrom(hh, bh, Bh, xh) {
+         const {
+           dropping: Vh,
+           masked: kh
+         } = Bh, Oh = this.phase;
+         switch (Oh.kind) {
+           case "watch": {
+             if (this.held) return;
+             kh || 1 !== bh || (this.baseFps[this.baseNext] = hh, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
+             const Oh = !Vh && this.keptAfterDip(this.step) && hh >= this.keptFps[this.step] * lh.recoverGain;
+             return void this.watch(hh, bh, Sh(Bh, Oh, !1), Bh, xh)
+           }
+           case "down": {
+             const Vh = Oh.judged;
+             if (Vh.add(hh, bh, Bh), Vh.windows < wh.judgeWindows) return;
+             const kh = Vh.fps(),
+ ... (49 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L304-L306` → after: `L356-L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L356-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L356-L393) · [Before (L304-L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L304-L306)

```diff
-       setArmour(ZZ) {
-         var fZ;
-         this.armour = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.setArmour(ZZ)
+       watch(hh, bh, Bh, xh, Vh) {
+         const {
+           dropping: kh,
+           masked: Oh
+         } = xh, vh = this.climbed;
+         if (null !== vh && !kh && !Oh && ++vh.heldWindows >= lh.heldWindows && (this.climbed = null, this.record(Vh, hh, "held"), this.hooks.held(this.step)), kh ? this.dropRun.add(hh, bh, xh) : this.dropRun.reset(), "hold" !== Bh && (this.cleanRun = "rise" === Bh ? this.cleanRun … [truncated]
+         const Zh = null !== this.climbed ? lh : wh,
+           Rh = this.dropRun;
+         if (Rh.windows >= (Rh.masked ? Zh.maskedWindows : Zh.dropWindows)) {
+           const bh = Rh.fps(),
+             Bh = Rh.clean >= wh.dropWindows && bh < this.noGainFps[this.step] * Ch.heavierShare,
+             xh = Rh.cause(bh);
+           this.dropRun.reset();
+           const kh = this.climbed;
+           if (this.step !== this.causeStep || null !== kh || this.slowReported || (this.slowReported = !0, this.hooks.slow(xh)), null !== kh) this.failUp(this.step, kh.from, hh, Vh), this.climbed = kh.below;
+           else if (this.step < this.lowest && (Bh || this.waitOver(Vh))) {
+ ... (22 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L308-L310` → after: `L395-L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L395-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L395-L400) · [Before (L308-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L308-L310)

```diff
-       showScene(ZZ) {
-         var fZ;
-         this.sceneShown = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.showScene(ZZ)
+       rungBlock(hh) {
+         let {
+           mainShare: bh,
+           gpuBusy: Bh
+         } = hh;
+         return null !== bh && bh >= Yh.cpuBoundShare ? "cpu_bound" : this.gpuBoundOnly ? null === Bh ? "gpu_unread" : Bh < Yh.gpuBusyShare ? "gpu_light" : null : null
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L312-L314` → after: `L402-L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L402-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L402-L416) · [Before (L312-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L312-L314)

```diff
-       setParked(ZZ) {
-         var fZ;
-         this.parked = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.setParked(ZZ)
+       tryUp(hh, bh, Bh) {
+         const xh = this.probeShare > 0 ? this.baseMedian() : 0;
+         this.phase = {
+           kind: "up",
+           from: this.step,
+           judged: 0,
+           fpsSum: 0,
+           holds: 0,
+           maskedHolds: 0,
+           fromClimbed: this.climbed,
+           baseFps: xh,
+           probe: "probe" === Bh,
+           cleanJudged: 0,
+           cleanFpsSum: 0
+         }, this.setStep(this.step - 1, hh, bh, Bh)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L316-L318` → after: `L418-L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L418-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L418-L439) · [Before (L316-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L316-L318)

```diff
-       setStill(ZZ) {
-         var fZ;
-         this.still = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.setStill(ZZ)
+       judgeRung(hh, bh, Bh, xh) {
+         const Vh = {
+           gain: Dh(bh, hh.fromFps),
+           afterGain: null,
+           ...hh.cause
+         };
+         if (!this.gpuBoundBarMet(bh, hh.fromFps)) return void this.noGainFrom(hh, this.rungNoGainFps(bh, hh.fromFps), xh, Vh);
+         const {
+           from: kh,
+           fromFps: Oh,
+           early: vh
+         } = hh;
+         this.watchAt(this.step), this.phase = {
+           kind: "confirm",
+           from: kh,
+           fromFps: Oh,
+ ... (6 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L320-L322` → after: `L441-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L441-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L441-L442) · [Before (L320-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L320-L322)

```diff
-       setOrbit(ZZ) {
-         var fZ;
-         null === (fZ = this.opened) || void 0 === fZ || fZ.setOrbit(ZZ)
+       rungNoGainFps(hh, bh) {
+         return Math.min(hh, bh * wh.keepGain)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L324-L326` → after: `L444-L445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L444-L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L444-L445) · [Before (L324-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L324-L326)

```diff
-       resetCamera() {
-         var ZZ;
-         null === (ZZ = this.opened) || void 0 === ZZ || ZZ.resetCamera()
+       judgingRungTrial(hh, bh, Bh, xh, Vh, kh) {
+         return Bh === qh ? (this.spoilRungTrial(hh, bh, kh), !1) : (hh.judged.add(bh, Bh, xh), !(hh.judged.windows < Vh) && (0 !== hh.judged.clean || (this.spoilRungTrial(hh, bh, kh), !1)))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L328-L330` → after: `L447-L448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L447-L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L447-L448) · [Before (L328-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L328-L330)

```diff
-       setZoom(ZZ) {
-         var fZ;
-         null === (fZ = this.opened) || void 0 === fZ || fZ.setZoom(ZZ)
+       spoilRungTrial(hh, bh, Bh) {
+         "confirm" === hh.kind ? this.unjudgedDown(hh.from, Bh) : this.recheckUntilMs = Math.max(this.recheckUntilMs, Bh + zh), this.watchAt(hh.from), this.setStep(hh.from, bh, Bh, "spoiled")
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L332-L334` → after: `L450-L456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L450-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L450-L456) · [Before (L332-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L332-L334)

```diff
-       async untilDrawn(ZZ) {
-         var fZ;
-         await this.ready, await (null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.untilDrawn(ZZ))
+       gpuBoundBarMet(hh, bh) {
+         const {
+           keepGain: Bh,
+           cleanShare: xh,
+           cleanKeepGain: Vh
+         } = Yh;
+         return hh >= bh * Bh || hh >= this.lastTargetFps * xh && hh >= bh * Vh
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L336-L338` → after: `L458-L490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L458-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L458-L490) · [Before (L336-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L336-L338)

```diff
-       async untilShown() {
-         var ZZ, fZ;
-         await this.ready, await (null === (ZZ = this.opened) || void 0 === ZZ || null === (fZ = ZZ.untilShown) || void 0 === fZ ? void 0 : fZ.call(ZZ))
+       recheckWhenSlow(hh, bh, Bh, xh) {
+         const Vh = this.rungSlow;
+         if (!Bh.dropping) return Vh.reset(), !1;
+         if (Vh.add(hh, bh, Bh), Vh.windows < Yh.releaseDropWindows || xh < this.recheckUntilMs) return !1;
+         const kh = Vh.fps(),
+           Oh = this.step;
+         return this.watchAt(Oh), this.phase = {
+           kind: "recheck",
+           from: Oh,
+           rungFps: kh,
+           cause: Vh.cause(kh),
+           judged: new Xh
+         }, this.setStep(Oh - 1, kh, xh, "recheck"), !0
+       }
+       probeBarMet(hh, bh) {
+         return 0 === this.probeShare || 0 === bh || hh >= Math.min(bh, this.lastTargetFps) * this.probeShare
+ ... (17 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L340` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L492) · [Before (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L340)

```diff
-       lastShown() {
+       noGainFrom(hh, bh, Bh, xh) {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L342` → after: `L494-L507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L494-L507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L494-L507) · [Before (L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L342)

```diff
-         return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.lastShown()) && void 0 !== ZZ ? ZZ : null
+         let {
+           from: Oh,
+           fromFps: vh,
+           early: Zh
+         } = hh, Rh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "no_gain";
+         const nh = 0 === Oh && this.storesNoGain,
+           oh = nh ? null !== (Vh = null === (kh = this.noGain) || void 0 === kh ? void 0 : kh.backoffMs) && void 0 !== Vh ? Vh : 0 : this.downBackoffMs[Oh],
+           Wh = 0 === oh ? zh : Zh ? oh : Math.min(2 * oh, ch),
+           Th = Math.max(vh, bh);
+         this.downBackoffMs[Oh] = Wh, this.downUntilMs[Oh] = Bh + Wh, this.noGainFps[Oh] = Th, nh && (this.noGain = {
+           untilMs: Bh + Wh,
+           backoffMs: Wh,
+           fps: Th
+         }, this.hooks.noGain(this.noGain)), this.watchAt(Oh), this.setStep(Oh, bh, Bh, Rh, xh)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L344-L348` → after: `L509-L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L509-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L509-L510) · [Before (L344-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L344-L348)

```diff
-       drawWaitState() {
-         var ZZ, fZ, QZ;
-         return null === this.opened ? {
-           opened: "false"
-         } : null !== (ZZ = null === (fZ = (QZ = this.opened).drawWaitState) || void 0 === fZ ? void 0 : fZ.call(QZ)) && void 0 !== ZZ ? ZZ : {}
+       spoilTrial(hh, bh, Bh) {
+         hh.probe && (this.probeUntilMs[this.step] = Bh + lh.failWaitsMs[0]), this.watchAt(hh.from), this.setStep(hh.from, bh, Bh, "spoiled")
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L350-L352` → after: `L512-L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L512-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L512-L515) · [Before (L350-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L350-L352)

```diff
-       cantDraw() {
-         var ZZ, fZ, QZ;
-         return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ || null === (QZ = fZ.cantDraw) || void 0 === QZ ? void 0 : QZ.call(fZ)) && void 0 !== ZZ && ZZ
+       failTrialOf(hh, bh, Bh) {
+         if (!hh.probe) return void this.failUp(this.step, hh.from, bh, Bh);
+         const xh = lh.failWaitsMs;
+         this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = Bh + xh[Math.min(++this.probeFailures[this.step], xh.length) - 1], this.watchAt(hh.from), this.setStep(hh.from, bh, Bh, "up_failed")
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L354-L356` → after: `L517-L518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L517-L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L517-L518) · [Before (L354-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L354-L356)

```diff
-       resize() {
-         for (var ZZ, fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
-         this.size = QZ, null === (ZZ = this.opened) || void 0 === ZZ || ZZ.resize(...QZ)
+       failUp(hh, bh, Bh, xh) {
+         this.failTrial(hh, xh), this.watchAt(bh), this.setStep(bh, Bh, xh, "up_failed")
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L358-L360` → after: `L520-L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L520-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L520-L543) · [Before (L358-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L358-L360)

```diff
-       close() {
-         var ZZ;
-         this.closed = !0, null === (ZZ = this.opened) || void 0 === ZZ || ZZ.close(), this.opened = null
+       failTrial(hh, bh) {
+         this.climbing = !1, this.lenientUpFps[hh] = 0;
+         const Bh = lh.failWaitsMs;
+         this.upUntilMs[hh] = bh + Bh[Math.min(++this.upFailures[hh], Bh.length) - 1], this.hooks.upFailed(hh)
+       }
+       watchAt(hh) {
+         this.phase = {
+           kind: "watch"
+         }, this.climbed = hh === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset()
+       }
+       setStep(hh, bh, Bh, xh, Vh) {
+         const kh = hh !== this.step;
+         kh && (this.climbed = null, this.baseCount = 0, this.baseNext = 0, this.rungSlow.reset()), this.step = hh, this.record(Bh, bh, xh, Vh), kh ? (this.slowStartMs = -1, this.resized(Bh), this.hooks.changed(hh, this.log[this.log.length - 1])) : void 0 !== Vh && this.hooks.judg … [truncated]
+       }
+       record(hh, bh, Bh, xh) {
+         64 === this.log.length && this.log.shift();
+ ... (8 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L365` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L589) · [Before (L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L365)

```diff
-         this.host = null, this.makeDefault = null
+         this.sent = new Set, this.governorSent = 0
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L367-L368` → after: `L591-L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L591-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L591-L593) · [Before (L367-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L367-L368)

```diff
-       setHost(ZZ) {
-         this.host = ZZ
+       take(hh) {
+         const bh = !Ph.includes(hh) && !rh.includes(hh);
+         return !(this.sent.has(hh) || bh && this.governorSent >= 3) && (this.sent.add(hh), bh && this.governorSent++, !0)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L370-L371` → after: `L595-L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L595-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L595-L601) · [Before (L370-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L370-L371)

```diff
-       setDefaultHost(ZZ) {
-         this.makeDefault = ZZ
+     };
+     var bb = Bh(39660);
+     const Bb = 0,
+       xb = 1;
+     class Vb {
+       constructor(hh, bh, Bh, xh) {
+         this.ZW = hh, this.target = bh, this.now = Bh, this.hooks = xh, this.held = !1, this.settled = !1, this.clean = 0, this.all = 0, this.run = 0, this.runClean = 0, this.trial = null, this.bad = 0
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L373-L374` → after: `L603-L606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L603-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L603-L606) · [Before (L373-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L373-L374)

```diff
-       hostNow() {
-         return this.current()
+       start(hh, bh) {
+         var Bh, xh;
+         const Vh = null !== (Bh = null === (xh = this.ZW) || void 0 === xh ? void 0 : xh.sharpness) && void 0 !== Bh ? Bh : "coarse_once";
+         !hh && bh && this.hooks.mark("coarse_once" === Vh ? "steady_open_unpicked" : "coarse" === Vh ? "steady_open_coarse" : "steady_open_sharp"), (hh || "coarse_once" !== Vh) && this.hold(!0)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L376-L381` → after: `L608-L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L608-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L608-L615) · [Before (L376-L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L376-L381)

```diff
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
-         }
-         return this.host
+       window(hh) {
+         let {
+           windows: bh,
+           masked: Bh,
+           dropping: xh
+         } = hh;
+         const Vh = Bh ? 0 : bh;
+         this.held ? this.watchPick(Vh, xh) : (this.all += bh, this.clean += Vh, null === this.trial ? (this.run = xh ? this.run + bh : 0, this.runClean = xh ? this.runClean + Vh : 0) : this.trial.clean += Vh)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L383-L384` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L617-L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L617-L618) · [Before (L383-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L383-L384)

```diff
-       openMob(ZZ) {
-         return new yZ(this.current().openMob(ZZ))
+       settle() {
+         this.held || null !== this.trial || (this.clean >= 40 && 0 === this.run ? this.pickSharp(!1) : this.all >= 120 && this.unread())
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L386-L387` → after: `L620-L627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L620-L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L620-L627) · [Before (L386-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L386-L387)

```diff
-       openPet(ZZ) {
-         return new yZ(this.current().openPet(ZZ))
+       changed(hh) {
+         if (this.held) return;
+         if ("down" === hh) return void(this.trial = {
+           clean: 0,
+           runRead: this.runClean >= 2
+         });
+         const bh = this.trialRead();
+         this.trial = null, "no_gain" === hh && bh ? this.pickSharp(!0) : this.unread()
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L389-L390` → after: `L629-L635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L629-L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L629-L635) · [Before (L389-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L389-L390)

```diff
-       openMobLineup(ZZ) {
-         return new yZ(this.current().openMobLineup(ZZ))
+       keptCoarse() {
+         var hh;
+         if (this.held) return;
+         const bh = this.trialRead();
+         if (this.trial = null, !bh) return void this.unread();
+         const Bh = "coarse_once" === (null === (hh = this.ZW) || void 0 === hh ? void 0 : hh.sharpness);
+         this.store(Bh ? "coarse" : "coarse_once"), this.hooks.mark(Bh ? "steady_picked_coarse" : "steady_coarse_once"), this.hold(Bh)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L392-L393` → after: `L637-L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L637-L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L637-L638) · [Before (L392-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L392-L393)

```diff
-       client() {
-         return this.current().client
+       stopped() {
+         this.run = 0, this.runClean = 0
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L395-L396` → after: `L640-L671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L640-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L640-L671) · [Before (L395-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L395-L396)

```diff
-       openCharacter(ZZ, fZ) {
-         return new rZ(this.current().openCharacter(ZZ, fZ))
+       disturbed() {
+         this.stopped(), this.clean = 0, this.all = 0, this.bad = 0
+       }
+       reopens() {
+         return !this.settled
+       }
+       trialRead() {
+         return null !== this.trial && this.trial.runRead && this.trial.clean >= 2
+       }
+       pickSharp(hh) {
+         this.store(hh ? "sharp_no_gain" : "sharp"), this.hooks.mark(hh ? "steady_picked_sharp_no_gain" : "steady_picked_sharp"), this.hold(!0)
+       }
+       unread() {
+         this.hooks.mark("steady_unread"), this.hold(!1)
+       }
+       hold(hh) {
+ ... (16 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L399-L406` → after: `L674-L680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L674-L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L674-L680) · [Before (L399-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L399-L406)

```diff
-   },
-   39895: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => aZ.d,
-       g: () => GZ,
-       j: () => aZ.h
-     });
-     var aZ = QZ(39902);
+     var kb = Bh(6785),
+       Ob = Bh(3166),
+       vb = Bh(6600),
+       Zb = Bh(7420),
+       Rb = Bh(7427);
+     const nb = Rh.c.windows.windowMs,
+       ob = Rh.c.target.maxFps * Rh.c.target.dropShare;
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L409-L416` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L683) · [Before (L409-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L409-L416)

```diff
-         this.client = "wasm"
-       }
-       open(ZZ) {
-         return QZ.e(232).then((() => QZ(13584))).then((ZZ => ZZ.loadWasmPreviews())).then((() => {
-           const fZ = aZ.h.hostNow();
-           if (fZ === this) throw new Error("the wasm client's previews set no host");
-           return ZZ(fZ)
-         }))
+         this.startMs = -1, this.lastMs = -1, this.drawn = 0, this.lowMs = 0
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L418-L419` → after: `L685-L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L685-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L685-L691) · [Before (L418-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L418-L419)

```diff
-       openMob(ZZ) {
-         return this.open((fZ => fZ.openMob(ZZ)))
+       frame(hh, bh, Bh) {
+         const xh = hh - this.lastMs;
+         if (this.lastMs = hh, this.startMs < 0 || xh > 15e3) return this.startMs = bh ? hh : -1, this.drawn = 0, void(this.lowMs = 0);
+         if (Bh && (this.lowMs += xh), !bh) return;
+         this.drawn++;
+         const Vh = hh - this.startMs;
+         Vh < nb || ((0, Rb.e)(Vh, 1e3 * this.drawn / Vh < ob, this.lowMs), this.startMs = hh, this.drawn = 0, this.lowMs = 0)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L421-L422` → after: `L693-L694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L693-L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L693-L694) · [Before (L421-L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L421-L422)

```diff
-       openPet(ZZ) {
-         return this.open((fZ => fZ.openPet(ZZ)))
+       stop() {
+         this.startMs = -1
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L424-L428` → after: `L696-L725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L696-L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L696-L725) · [Before (L424-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L424-L428)

```diff
-       openMobLineup(ZZ) {
-         return this.open((fZ => fZ.openMobLineup(ZZ)))
-       }
-       openCharacter(ZZ, fZ) {
-         return this.open((QZ => QZ.openCharacter(ZZ, fZ)))
+     }
+     var Tb = Bh(1594),
+       Hb = Bh(886);
+     const tb = "autoGraphics",
+       fb = "autoGraphicsProbe",
+       Xb = 6048e5,
+       Kb = "startScale";
+ 
+     function mb() {
+       return (0, Zh.H)(Vh.d.get("clientEscMenuOptions").pixelScale) * (0, Zh.D)()
+     }
+ 
+     function wb() {
+       return (0, nh.d)() || (0, th.j)()
+     }
+ 
+ ... (14 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L433` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L739) · [Before (L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L433)

```diff
-       return aZ.h.openMobLineup(ZZ)
+       return null === (0, oh.g)() || ib() ? null : (0, oh.e)((0, Zh.u)(hh), hh)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L435-L467` → after: `L741-L748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L741-L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L741-L748) · [Before (L435-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L435-L467)

```diff
-     aZ.h.setDefaultHost((() => new sZ))
-   },
-   42087: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       A: () => LZ,
-       B: () => cZ,
-       F: () => AZ,
-       d: () => dZ,
-       h: () => oZ,
-       i: () => XZ,
-       j: () => WZ,
-       m: () => JZ,
-       q: () => bZ,
-       r: () => nZ,
-       u: () => EZ,
-       y: () => SZ
- ... (17 more removed lines; see GitHub link above)
+     let Lb = null,
+       pb = -1;
+     const db = new Set;
+ 
+     function Ib(hh, bh) {
+       db.has(hh) || (db.add(hh), (0, Tb.t)(bh))
+     }
+     let Jb = null;
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L470-L473` → after: `L751-L762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L751-L762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L751-L762) · [Before (L470-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L470-L473)

```diff
-       0 === NZ && (IZ = !1, CZ = !1, KZ = null, vZ = !1), NZ++;
-       let ZZ = !1;
-       return () => {
-         ZZ || (ZZ = !0, NZ--)
+       if (null === Jb) {
+         const hh = new URLSearchParams(window.location.search).get("stepProbe"),
+           {
+             keepShare: bh,
+             weakKeepShare: Bh
+           } = Rh.c.probe;
+         if (null === hh) Jb = 0;
+         else {
+           const xh = Number(hh),
+             Vh = 1 === xh ? (0, Ob.d)() ? Bh : bh : xh > .5 && xh < 1 ? xh : 0;
+           0 !== xh && 0 === Vh && console.warn(`?stepProbe=${hh} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Jb = Vh
+         }
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L478-L488` → after: `L768-L780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L768-L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L768-L780) · [Before (L478-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L478-L488)

```diff
-       var ZZ;
-       let fZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sZ,
-         QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       NZ + gZ.length === 0 && (IZ = !1);
-       const aZ = {
-         fps: fZ,
-         costAware: null !== (ZZ = QZ.costAware) && void 0 !== ZZ && ZZ
-       };
-       return aZ.costAware && !gZ.some(eZ) && (zZ = []), gZ.push(aZ), () => {
-         const ZZ = gZ.indexOf(aZ);
-         ZZ >= 0 && gZ.splice(ZZ, 1)
+       return Sb() > 0 ? fb : tb
+     }
+ 
+     function Nb() {
+       const hh = fh.e.getItem(ab());
+       return "object" !== typeof hh || null === hh || "string" !== typeof hh.gpu ? null : hh
+     }
+ 
+     function gb(hh) {
+       return {
+         untilEpochMs: Date.now() + (hh.untilMs - performance.now()),
+         backoffMs: hh.backoffMs,
+         fps: hh.fps
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L493` → after: `L785-L789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L785-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L785-L789) · [Before (L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L493)

```diff
-       ZZ && !CZ && (CZ = !0, KZ = performance.now())
+       return void 0 === hh || "number" !== typeof hh.fps ? null : {
+         untilMs: performance.now() + (hh.untilEpochMs - Date.now()),
+         backoffMs: hh.backoffMs,
+         fps: hh.fps
+       }
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L501` → after: `L806-L807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L806-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L806-L807) · [Before (L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L501)

```diff
-       vZ = ZZ
+       const bh = "number" === typeof hh ? Date.now() - hh : -1;
+       return bh >= 0 && bh < Xb
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L505` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L812) · [Before (L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L505)

```diff
-       return vZ
+       return Db ??= (0, kh.getDeviceDefaultPixelScale)(), eb(Db)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L509` → after: `L816-L817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L816-L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L816-L817) · [Before (L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L509)

```diff
-       IZ = ZZ
+       const bh = Vh.d.get("clientEscMenuOptions");
+       return bh.pixelSmoothing && !(0, vh.d)("pixelScale") && bh.pixelScale === hh
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L513` → after: `L821-L823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L821-L823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L821-L823) · [Before (L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L513)

```diff
-       return NZ > 0
+       var hh;
+       const bh = null === (hh = Nb()) || void 0 === hh ? void 0 : hh.steady;
+       return (null === bh || void 0 === bh ? void 0 : bh.target) === mb() && cb(bh.at) ? bh : null
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L516-L521` → after: `L826-L845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L826-L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L826-L845) · [Before (L516-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L516-L521)

```diff
-     function LZ(ZZ) {
-       if ((0, aZ.c)(ZZ), NZ + gZ.length > 0) {
-         const fZ = MZ() ? zZ.length < rZ ? 0 : Math.min(...zZ) : 0;
-         if (IZ || ZZ - uZ < function(ZZ, fZ) {
-             return Math.max(1e3 / ZZ, pZ * fZ)
-           }(Math.min(NZ > 0 ? sZ : 1 / 0, ...gZ.map((ZZ => ZZ.fps))), fZ) - GZ) return !1
+     function yb() {
+       return Zb.d.isHeld() || vb.c.isHeld()
+     }
+     let Pb = null,
+       rb = 0;
+ 
+     function Ub() {
+       if (null === Pb || rb !== mb()) {
+         var hh;
+         rb = mb();
+         const Bh = Number(null !== (hh = new URLSearchParams(window.location.search).get(Kb)) && void 0 !== hh ? hh : ""),
+           xh = Cb();
+         if (Bh > 0 && Bh <= 1) Pb = (0, Zh.B)(xh, xh[0] / Bh);
+         else if (lb()) Pb = Math.min("coarse" === (null === (bh = Gb()) || void 0 === bh ? void 0 : bh.sharpness) ? xb : Bb, xh.length - 1);
+         else {
+           const hh = Nb(),
+ ... (4 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L523` → after: `L847-L848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L847-L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L847-L848) · [Before (L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L523)

```diff
-       return uZ = ZZ, !0
+       var bh;
+       return Pb
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L526-L527` → after: `L851-L861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L851-L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L851-L861) · [Before (L526-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L526-L527)

```diff
-     function eZ(ZZ) {
-       return ZZ.costAware
+     function Ab(hh, bh) {
+       return (0, Zh.B)(hh, (0, Zh.C)(bh))
+     }
+ 
+     function Mb(hh, bh) {
+       var Bh;
+       const xh = bh.indexOf(null !== (Bh = hh.failedUpN) && void 0 !== Bh ? Bh : -1);
+       return xh >= 0 && cb(hh.failedUpAt) ? {
+         step: xh,
+         untilMs: performance.now() + Rh.c.stepUp.failWaitsMs[0]
+       } : null
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L531` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L870) · [Before (L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L531)

```diff
-       return 0 === NZ && gZ.length > 0 && gZ.every(eZ)
+       for (const hh of BB) hh()
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L535-L540` → after: `L874-L911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L874-L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L874-L911) · [Before (L535-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L535-L540)

```diff
-       const ZZ = {
-         draws: 0,
-         costMs: 0,
-         maxMs: 0
-       };
-       return hZ.push(ZZ), () => (hZ = hZ.filter((fZ => fZ !== ZZ)), ZZ)
+       return hB ? null : (CB(), null === Eb ? (null !== Db || null !== (0, kh.peekGpuVendor)() ? jb() : eb(1)) ? Ub() : null : jb() ? Eb.currentStep() : null)
+     }
+ 
+     function kB() {
+       const hh = function(hh) {
+         return Th() ? Wh ? (0, oh.n)(hh) : (0, Zh.C)(hh) : null
+       }(mb());
+       if (null !== hh) return hh === OB() ? null : hh;
+       const bh = VB();
+       if (null === bh) return null;
+       const Bh = Cb(),
+         xh = Bh[Math.min(bh, Bh.length - 1)];
+       return xh === OB() ? null : xh
+     }
+ 
+     function OB() {
+ ... (22 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L544-L545` → after: `L915-L916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L915-L916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L915-L916) · [Before (L544-L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L544-L545)

```diff
-       return qZ.push(ZZ), () => {
-         qZ = qZ.filter((fZ => fZ !== ZZ))
+       return BB.add(hh), () => {
+         BB.delete(hh)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L550-L558` → after: `L953-L1132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L953-L1132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L953-L1132) · [Before (L550-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L550-L558)

```diff
-       MZ() && (zZ.push(ZZ), zZ.length > yZ && zZ.shift());
-       for (const aZ of hZ) aZ.draws++, aZ.costMs += ZZ, aZ.maxMs = Math.max(aZ.maxMs, ZZ);
-       if (0 === qZ.length) return;
-       const fZ = qZ;
-       qZ = [];
-       for (const aZ of fZ) try {
-         aZ()
-       } catch (QZ) {
-         console.warn("[bloxd-previews] an after-draw callback threw", QZ)
+       tB && pB(hh)
+     }
+ 
+     function lB(hh) {
+       var bh;
+       const Bh = null !== (bh = Nb()) && void 0 !== bh ? bh : {
+           gpu: bB
+         },
+         xh = Cb();
+       TB = mb();
+       const Vh = Ub(),
+         Oh = lb();
+       HB = !Oh && xh[0] === (0, Zh.u)(TB)[0] && null === (0, nh.l)(), tB = !Oh && !(0, th.j)();
+       const vh = function(hh, bh, Bh) {
+           const xh = hh.length - 1;
+           if (!(0, kh.isMobile)()) return (0, Hh.j)() ? xh : Math.max(Bh, (0, Zh.m)(hh, bh));
+ ... (164 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L561-L585` → after: `L1135-L1137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1135-L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L1135-L1137) · [Before (L561-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L561-L585)

```diff
-   },
-   42108: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => sZ
-     });
-     const aZ = {
-       wait: function(ZZ) {
-         return new Promise((fZ => {
-           setTimeout(fZ, ZZ)
-         }))
-       },
-       stallMs: 2e4
-     };
-     class sZ {
-       constructor(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
- ... (9 more removed lines; see GitHub link above)
+     const iB = new class {
+       constructor(hh, bh) {
+         this.send = hh, this.read = bh, this.last = null
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L587-L588` → after: `L1139-L1142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1139-L1142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L1139-L1142) · [Before (L587-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L587-L588)

```diff
-       cancel() {
-         null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
+       start() {
+         this.guarded((() => {
+           this.last = this.read()
+         }))
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L590-L591` → after: `L1144-L1145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1144-L1145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L1144-L1145) · [Before (L590-L591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L590-L591)

```diff
-       forgetFailedFetch() {
-         this.fetched = null
+       lastAuto() {
+         return null === this.last ? null : this.last.auto
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L593-L594` → after: `L1147-L1165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1147-L1165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L1147-L1165) · [Before (L593-L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L593-L594)

```diff
-       get href() {
-         return this.url.href
+       note(hh, bh) {
+         let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const xh = this.last;
+         null !== xh && this.guarded((() => {
+           const Vh = this.read();
+           if (Bh || Vh.n !== xh.n || Vh.target !== xh.target) {
+             const Bh = "target" === hh && Vh.pixelScale !== xh.pixelScale ? "chosen" : hh;
+             this.send({
+               fromN: xh.n,
+               toN: Vh.n,
+               fromTarget: xh.target,
+               toTarget: Vh.target,
+               pixelScale: Vh.pixelScale,
+               why: Bh,
+               ...bh
+             })
+ ... (3 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L596-L604` → after: `L1167-L1171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1167-L1171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L1167-L1171) · [Before (L596-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L596-L604)

```diff
-       start() {
-         return new Worker(this.scriptUrl, this.options)
-       }
-       async fetchWithRetries(ZZ) {
-         for (let fZ = 0;; fZ++) {
-           const QZ = new URL(this.url);
-           if (fZ > 0 && QZ.searchParams.set("cache-bust", `${Date.now()}-${fZ}`), await this.fetchWhole(QZ, ZZ)) return this.scriptUrl = QZ, !0;
-           if (fZ >= 3 || ZZ.aborted) return !1;
-           if (await this.timing.wait(500 * 2 ** fZ), ZZ.aborted) return !1
+       guarded(hh) {
+         try {
+           hh()
+         } catch (bh) {
+           console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", bh)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L607-L629` → after: `L1174-L1188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1174-L1188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L1174-L1188) · [Before (L607-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L607-L629)

```diff
-       async fetchWhole(ZZ, fZ) {
-         const QZ = new AbortController;
-         let aZ;
-         const sZ = () => {
-             clearTimeout(aZ), aZ = setTimeout((() => {
-               QZ.abort()
-             }), this.timing.stallMs)
-           },
-           GZ = () => {
-             QZ.abort()
-           };
-         fZ.addEventListener("abort", GZ, {
-           once: !0
-         }), sZ();
-         try {
-           var pZ;
- ... (7 more removed lines; see GitHub link above)
+     }((function(hh) {
+       try {
+         if (!hb.take(hh.why)) return;
+         const bh = function(hh) {
+             var bh;
+             return {
+               ...hh,
+               dpr: (0, Zh.j)(),
+               displayScale: null !== (bh = (0, Gh.d)()) && void 0 !== bh ? bh : null,
+               fullscreen: uh(),
+               iframe: (0, yh.c)(),
+               pageMs: performance.now()
+             }
+           }(hh),
+           xh = function(hh) {
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L631-L640` → after: `L1190-L1230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1190-L1230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/290.js#L1190-L1230) · [Before (L631-L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/290.js#L631-L640)

```diff
-               done: ZZ
-             } = await aZ.read();
-             if (ZZ) return !0;
-             sZ()
-           }
-         } catch {
-           return !1
-         } finally {
-           clearTimeout(aZ), fZ.removeEventListener("abort", GZ)
-         }
+               fromN: bh,
+               toN: Bh,
+               why: xh,
+               fullscreen: Vh,
+               iframe: kh
+             } = hh;
+             return [`pixel n ${Ah(bh)} to ${Ah(Bh)}`, xh, Mh(hh), Eh(hh), "fullscreen " + (Vh ? "yes" : "no"), "iframe " + (kh ? "yes" : "no")].join(", ")
+           }(bh),
+           Vh = function(hh) {
+             return {
+               why: hh.why,
+               fps: null === hh.fps ? "unread" : "read",
+               displayScale: null === hh.displayScale ? "none" : "measured",
+               fullscreen: String(hh.fullscreen),
+               iframe: String(hh.iframe)
+             }
+ ... (25 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/291.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/291.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade)

#### 1. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L4-L6` → after: `L4-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L4-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/291.js#L4-L31) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/291.js#L4-L6)

```diff
-   42698: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => GZ
+   39790: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       MAX_BLOCK_ID: () => xh,
+       armourReductionOf: () => eh,
+       clipSizeOf: () => jh,
+       creativeAltNames: () => ob,
+       creativeCategoryOf: () => xb,
+       creativeItemCategories: () => Zh,
+       creativeItemCategoryIcons: () => Rh,
+       creativeItemIds: () => hb,
+       dashImpulseOf: () => Gh,
+       descriptionOf: () => zh,
+       displayNameOf: () => qh,
+       dropsNothing: () => rh,
+       enchantmentPerksOf: () => Eh,
+       gunTypeOf: () => Ph,
+ ... (12 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L8-L9` → after: `L33-L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L33-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/291.js#L33-L62) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/291.js#L8-L9)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(6141);
+     const xh = 13186,
+       Vh = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       kh = "O]<%%%%%UF%%%%%'%%%%3%%%%'%%%%'%%%%HH%+-+-D$+-+-D$+-+-D$+-+-%%'%&T$55W/+++++++++5MV$%%%%ZL$)&[$&3Z$&[$>.'/'>3?.Z1'%4'$_a<bP=]2:9/@%'%+OX$VH$%IO$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%C$%'%&)%'%&)%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%% … [truncated]
+       Oh = "S-$SW$$R&$bN2$GY'$/$/$/$/$/$/$/$/$/$/$/$/$/$/$/$`b&$MU$$]D9$+$QQ7$)$'$)$4$)$X*$I6$-$%$%$JE:$`E:$%%%$]5$b7$ZI=$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$Wa9$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$IY%$'%'$/%VN?$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$ … [truncated]
+       vh = "Crafting Table|Cauldron|Sign|One-Way Glass|Green One-Way Glass|White One-Way Glass|Light Gray One-Way Glass|Gray One-Way Glass|Black One-Way Glass|Brown One-Way Glass|Red One-Way Glass|Orange One-Way Glass|Yellow One-Way Glass|Lime One-Way Glass|Cyan One-Way Glass|Lig … [truncated]
+       Zh = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
+       Rh = {
+         building: "Stone Bricks",
+         colours: "Magenta Wool",
+         nature: "Grass Block",
+         decoration: "Lantern",
+         utility: "Workbench",
+         tools: "Iron Pickaxe",
+         combat: "Iron Sword",
+         food: "Apple",
+         mobs: "Pig Spawn Orb",
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L12-L26` → after: `L65-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L65-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/291.js#L65-L71) · [Before (L12-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/291.js#L12-L26)

```diff
-       const GZ = (0, aZ.useRef)(null),
-         {
-           width: pZ,
-           height: yZ
-         } = (0, sZ.b)(ZZ);
-       (0, aZ.useEffect)((() => {
-         const QZ = fZ(ZZ.current);
-         return GZ.current = QZ, () => {
-           QZ.close(), GZ.current = null
-         }
-       }), [ZZ, fZ]), (0, aZ.useEffect)((() => {
-         pZ <= 0 || yZ <= 0 || GZ.current.resize(pZ, yZ)
-       }), [pZ, yZ]), (0, aZ.useEffect)((() => {
-         GZ.current.show(QZ)
-       }), [QZ])
+       const xh = Th(hh);
+       let Vh = null,
+         kh = [];
+       return hh => {
+         const Oh = xh(hh);
+         if (0 !== Oh) return null === Vh && (Vh = bh.split(oh.t), kh = new Array(Vh.length)), kh[Oh - 1] ??= Bh(Vh[Oh - 1])
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L38-L46` → after: `L74-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L74-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/291.js#L74-L79) · [Before (L38-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/291.js#L38-L46)

```diff
-     function GZ(ZZ, fZ) {
-       let [QZ, aZ, sZ] = ZZ;
-       return [0, .5, 1].map((ZZ => ({
-         timeFraction: ZZ,
-         rotation: {
-           hG: "catmull-rom-spline",
-           point: [QZ, aZ, sZ + (.5 === ZZ ? fZ : 0)]
-         }
-       })))
+     function th(hh) {
+       return hh
+     }
+ 
+     function fh(hh) {
+       return hh === oh.d ? null : (0, oh.C)(hh)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L50-L79` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L88-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/291.js#L88-L90) · [Before (L50-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/291.js#L50-L79)

```diff
-       return {
-         KG: 3200,
-         loop: !0,
-         uG: {
-           Root: {
-             timeline: [0, .5, 1].map((ZZ => ({
-               timeFraction: ZZ,
-               position: {
-                 hG: "catmull-rom-spline",
-                 point: [0, .5 === ZZ ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((ZZ => ({
-               timeFraction: ZZ,
- ... (14 more removed lines; see GitHub link above)
+       lh !== (0, nh.e)() && (lh = (0, nh.e)(), mh.clear(), wh.clear());
+       let xh = hh.get(bh);
+       return void 0 === xh && (xh = Bh(), void 0 !== xh && hh.set(bh, xh)), xh
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L81-L94` → after: `L92-L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L92-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/291.js#L92-L105) · [Before (L81-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/291.js#L81-L94)

```diff
-     const yZ = pZ([0, 0, 0], [0, 0, 0], .07),
-       rZ = (0, sZ.c)((0, aZ.e)(yZ), "mobIdle"),
-       NZ = pZ([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       gZ = pZ([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       IZ = (0, sZ.c)((0, aZ.e)(NZ), "gunReady"),
-       CZ = (0, sZ.c)((0, aZ.e)(gZ), "gunAimed")
-   },
-   39902: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => GZ,
-       h: () => NZ
-     });
-     var aZ = QZ(2017),
-       sZ = QZ(4822);
+     const ih = Hh("_$E`/###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
+       Yh = Hh("J,##O$##$#%/$#%/$#%/$-%9$1%#$)%A$#%b&$1%-$[+%S%$%%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%9$M2#+%-$#%/$#%/$#%/$#%%$-&/$-%+$9%3$-%E$$b%%I%$A%#$%%=$b(&-$-&#%/$#%/$#%/$#%%$-&)%'$-%#$7%M'$E+%#$%%#$?%K)$5%#$-&#%%$#%+$#%/$#%/$#%/$#%%$-&Q$%#$-& … [truncated]
+       Qh = Hh(".KM0#%#%#%#%#%#%#%#%%%#%#%#%%%#%#%#", "30|20|16|1|2|5|7|12|8|100|21|24|22|75", Number),
+       Lh = Hh("&Da/#####%####################$#%#,#%#####,%&#)#,#.#%#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1$HD$'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$1'#*# … [truncated]
+       ph = Hh("$Vb0#######%#$J&($<($<($<($A($7($7($7(", "18|20|22|25|28", Number),
+       dh = Hh(">KM0#%#)$)%9$", "none|sniper", th),
+       Ih = Hh("*KM0#%#%#%#%$%#)&%(%%%$%%)$)'%&", "semi_automatic|submachine|rifle|pistol|shotgun", th),
+       Jh = Th("]%aF0#c&M.$4E2$44$44$44$49$4/$4/$4/$"),
+       Sh = Th("$a&#$9$Z$K?$&;$$[($(c($6Y&$$)$$$$&G%$*$$$*$(V*$Z$V$$$#$$#$&+$$#$$%$$$$$$$$$$&$$$#$$($,E0$$T&$&V$$D$`-$(%$6*$$%$T$M$$$L%$6;$$$$$2$$W:$*D^%$$N%$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$2O'$2*$2*$2*$2*$2*$2*$2*$2*$2*$:*$0=$&^$$$N$$(Q$$$]$$.#$&6$$K%$:.$*I$$*&$*S+$V$,$H&&$.G)$" … [truncated]
+       ah = Hh("$X`/#######%#$ZD$$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%($]$(.1($'(.1($'(.1($'(.1($2(.+($((.+($((.+($((.+($C&($@$", "1|2|3|4|5", (hh => "" === hh ? null : Number(hh))),
+       Nh = Hh("$F(#$%$$&#$)%$)%$0$$,$$%$$&$$6$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$@$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$'$$I$%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$.#$'&$'&$'&$'&$'&$'&$'&$'&$'&$'&$' … [truncated]
+       gh = Hh(",E`/####$/#+#+###+#4####1+##S(+$$#2A#$H%#$%0$%0$%0$%0$%0$%0$%0$%0$%0$U.0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0:C/(:.($Y$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$(?+$#(#0$%0&&(&#(,#+$#(#0$%0&&(&#(,#+$#(#0$%0 … [truncated]
+       Fh = Hh(",$#0#$-#-$&#%2#%(#$$$$'%B$##%b$&)$$#$#%A&$&#)%,$%#$#%$&%###%:#$$$$##$%)$%%#)$1).)$$#)$))%$#)$%$$&)B%&#)#&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%$$'$&#$$%%$/)$))$))$))$))$))$))$))$))$))$))$))$))$))$))$))&)$#)$%%#$,#%2%%($$$*$$#%#$#)$1)$1)$1)$1)$1)$1)$))$))$) … [truncated]
+       sh = Hh("$b&#$R)#$)%$)%$)%$)%$1%$)%$)%$)%$)%$)%$)%$)%$)%$)%$_7%$'%$'%$'%$'%$'%$'%$-%$'%$'%$'%$'%$'%$'%$'%$a$#$T%%$)%$)%$)%$)%$1%$)%$)%$)%$)%$)%$)%$)%$)%$)%$>#B#'$V$&4%'$%'6%'$)#$b%#$%)$G$%$'%$'%$'%$'%$'%$'%$-%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$-%$'%$'%$'%$'%$'%$'%$' … [truncated]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L97-L101` → after: `L108-L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L108-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/291.js#L108-L112) · [Before (L97-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/291.js#L97-L101)

```diff
-       var fZ;
-       return {
-         ...sZ.c.store,
-         yaw: sZ.c.store.yaw + (null !== (fZ = aZ.e[ZZ].previewYaw) && void 0 !== fZ ? fZ : 0)
-       }
+       const bh = Xh(hh);
+       return null !== bh ? bh : Ch(mh, hh, (() => {
+         const bh = (0, nh.d)(hh);
+         return void 0 === bh ? void 0 : (0, oh.F)(bh)
+       }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L104-L126` → after: `L115-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L115-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/291.js#L115-L117) · [Before (L104-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/291.js#L104-L126)

```diff
-     function pZ(ZZ, fZ) {
-       ZZ instanceof Promise ? ZZ.then(fZ).catch((ZZ => {
-         console.error("Couldn't open the preview", ZZ)
-       })) : fZ(ZZ)
-     }
-     class yZ {
-       constructor(ZZ) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, pZ(ZZ, (ZZ => {
-           this.closed ? ZZ.close() : (this.opened = ZZ, null !== this.size && ZZ.resize(this.size.width, this.size.height), null !== this.view && ZZ.show(this.view))
-         }))
-       }
-       show(ZZ) {
-         var fZ;
-         this.view = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.show(ZZ)
-       }
-       resize(ZZ, fZ) {
- ... (7 more removed lines; see GitHub link above)
+     function zh(hh) {
+       const bh = Kh(hh);
+       return null !== bh ? bh : Ch(wh, hh, (() => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L128-L129` → after: `L119-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L119-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/291.js#L119-L136) · [Before (L128-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/291.js#L128-L129)

```diff
-         this.closed = !0, null === (ZZ = this.opened) || void 0 === ZZ || ZZ.close(), this.opened = null
-       }
+         return null !== (bh = (0, oh.D)(qh(hh))) && void 0 !== bh ? bh : void 0
+       }))
+     }
+ 
+     function ch(hh) {
+       return ih(hh)
+     }
+ 
+     function Dh(hh) {
+       return Yh(hh)
+     }
+ 
+     function jh(hh) {
+       return Qh(hh)
+     }
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L131-L138` → after: `L138-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L138-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/291.js#L138-L196) · [Before (L131-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/291.js#L131-L138)

```diff
-     class rZ {
-       constructor(ZZ) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(ZZ).then((ZZ => ZZ.ready)), pZ(ZZ, (ZZ => {
-           if (this.closed) ZZ.close();
-           else {
-             this.opened = ZZ, null !== this.size && ZZ.resize(...this.size);
-             for (const [fZ, QZ] of this.cosmetics) ZZ.setCosmetic(fZ, QZ);
-             null !== this.armour && ZZ.setArmour(this.armour), this.still && ZZ.setStill(!0), this.sceneShown && ZZ.showScene(!0), this.parked && ZZ.setParked(!0)
+ 
+     function Gh(hh) {
+       return ph(hh)
+     }
+ 
+     function yh(hh) {
+       return dh(hh)
+     }
+ 
+     function Ph(hh) {
+       return Ih(hh)
+     }
+ 
+     function rh(hh) {
+       return 0 !== Sh(hh)
+     }
+ ... (43 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L140-L145` → after: `L198-L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L198-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/291.js#L198-L200) · [Before (L140-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/291.js#L140-L145)

```diff
-         }))
-       }
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
+           return bb
+         }();
+       return hh.some((hh => Bh.has(bh[hh]))) ? hh.sort(((hh, xh) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L147-L218` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L202-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/291.js#L202-L203) · [Before (L147-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/291.js#L147-L218)

```diff
-         return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.isReady()) && void 0 !== ZZ && ZZ
-       }
-       setCosmetic(ZZ, fZ) {
-         var QZ;
-         this.cosmetics.set(ZZ, fZ), null === (QZ = this.opened) || void 0 === QZ || QZ.setCosmetic(ZZ, fZ)
-       }
-       setNametag(ZZ) {
-         var fZ;
-         null === (fZ = this.opened) || void 0 === fZ || fZ.setNametag(ZZ)
-       }
-       playEmote(ZZ) {
-         var fZ;
-         null === (fZ = this.opened) || void 0 === fZ || fZ.playEmote(ZZ)
-       }
-       setArmour(ZZ) {
-         var fZ;
- ... (56 more removed lines; see GitHub link above)
+         return (null !== (Vh = Bh.get(bh[hh])) && void 0 !== Vh ? Vh : 0) - (null !== (kh = Bh.get(bh[xh])) && void 0 !== kh ? kh : 0)
+       })) : hh
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L220-L254` → after: `L205-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L205-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/291.js#L205-L207) · [Before (L220-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/291.js#L220-L254)

```diff
-     const NZ = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
-       }
-       setHost(ZZ) {
-         this.host = ZZ
-       }
-       setDefaultHost(ZZ) {
-         this.makeDefault = ZZ
-       }
-       hostNow() {
-         return this.current()
-       }
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
- ... (19 more removed lines; see GitHub link above)
+ 
+     function xb(hh) {
+       return Fh(hh)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L256-L286` → after: `L209-L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L209-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/291.js#L209-L212) · [Before (L256-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/291.js#L256-L286)

```diff
-   },
-   39895: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => aZ.d,
-       g: () => GZ,
-       j: () => aZ.h
-     });
-     var aZ = QZ(39902);
-     class sZ {
-       constructor() {
-         this.client = "wasm"
-       }
-       open(ZZ) {
-         return QZ.e(232).then((() => QZ(13584))).then((ZZ => ZZ.loadWasmPreviews())).then((() => {
-           const fZ = aZ.h.hostNow();
-           if (fZ === this) throw new Error("the wasm client's previews set no host");
- ... (15 more removed lines; see GitHub link above)
+ 
+     function Vb(hh, bh) {
+       var Bh;
+       return 0 !== ((null !== (Bh = sh(hh)) && void 0 !== Bh ? Bh : 0) & bh)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L290` → after: `L216-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L216-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/291.js#L216-L252) · [Before (L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/291.js#L290)

```diff
-       return aZ.h.openMobLineup(ZZ)
+       return Vb(hh, oh.c.OnlyInSearch)
+     }
+ 
+     function Ob(hh) {
+       return Vb(hh, oh.c.OnlyInCategory)
+     }
+ 
+     function vb(hh) {
+       return Vb(hh, oh.c.DevOnly)
+     }
+ 
+     function Zb(hh) {
+       return !Vb(hh, oh.c.HiddenByDefault) && void 0
+     }
+ 
+     function Rb(hh, bh, Bh, xh) {
+ ... (21 more added lines; see GitHub link above)
```
