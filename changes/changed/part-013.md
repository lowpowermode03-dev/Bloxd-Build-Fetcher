# Changed — Bundle Modifications Report (Part 013 / 097)

- **Updated at**: `2026-12-30T02:01 JST`
- **Part**: `13 / 97` (**304** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 012](part-012.md) · [Part 014 →](part-014.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/151.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/151.js` (83 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b)

#### 24. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4097-L4105` → after: `L275-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L275-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L275-L280) · [Before (L4097-L4105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4097-L4105)

```diff
-           return aZ < this.landed || !1 === (null === (ZZ = QZ.wanted) || void 0 === ZZ ? void 0 : ZZ.call(QZ))
-         }), {
-           onTaken: (ZZ, QZ) => {
-             this.landed = aZ, this.current = {
-               mine: aZ,
-               sources: fZ,
-               load: sZ,
-               ZC: ZZ,
-               failed: QZ
+           let xh = hh,
+             kh = await vh(xh, bh, Bh, Vh);
+           for (let hh = 0; Oh && hh < tb.h; hh++) {
+             if (Nb(kh)) {
+               if ("string" !== typeof xh || !(0, jh.t)(xh)) break;
+               hh = tb.h - 1, (0, fb.k)(Vh)
```

#### 25. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4108-L4139` → after: `L285-L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L285-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L285-L292) · [Before (L4108-L4139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4108-L4139)

```diff
-         })
-       }
-       restore(ZZ) {
-         var fZ;
-         const QZ = this.current;
-         if (null === QZ) return Promise.resolve(null);
-         if ((null === (fZ = this.restoring) || void 0 === fZ ? void 0 : fZ.mine) === QZ.mine) return this.restoring.done;
-         const aZ = {
-           mine: QZ.mine,
-           done: this.restoreLanded(QZ, ZZ).finally((() => {
-             this.restoring === aZ && (this.restoring = null)
-           }))
-         };
-         return this.restoring = aZ, aZ.done
-       }
-       async restoreLanded(ZZ, fZ) {
- ... (16 more removed lines; see GitHub link above)
+           return null !== (Rh = kh) && void 0 !== Rh && Rh.isError() && (0, nb.c)(kh), kh
+         } catch (nh) {
+           if ((0, Rb.reportClientError)("matchmake_failed", nh, "unexpected"), Zh.gameBridge.send("leaveGame", {
+               reloadPath: Vh.aborted ? null : "/"
+             }), Vh.aborted) return null;
+           throw nh
+         } finally {
+           kh()
```

#### 26. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4141-L4148` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L294) · [Before (L4141-L4148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4141-L4148)

```diff
-       }
-       stopped() {
-         return !0 === this.core.isStopped
-       }
-       async loadAndHandOver(ZZ, fZ, QZ, aZ) {
-         let sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-         if (this.stopped()) return null;
-         const GZ = this.core.terrainTextureNames();
+       }), (async hh => {
```

#### 27. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4150-L4159` → after: `L296-L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L296-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L296-L333) · [Before (L4150-L4159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4150-L4159)

```diff
-         if (0 === GZ.length) return null === (pZ = sZ.onTaken) || void 0 === pZ || pZ.call(sZ, null, new Set), !0;
-         let yZ, NZ;
-         try {
-           yZ = await ZZ(), NZ = await KZ(GZ, yZ, fZ.decode)
-         } catch (qZ) {
-           return aZ() ? null : (QZ({
-             name: null,
-             url: null,
-             error: qZ
-           }), !1)
+         if (Oh) return;
+         const xh = (0, Qh.z)();
+         null !== xh && (await xh, hh.aborted) || (null !== (Bh = qh.e[bh]) && void 0 !== Bh && Bh.playAdBeforeMatchmaking ? (Ph.f.skipPlayWait(), await new Promise((hh => {
+           (0, Qh.bb)((() => {
+             hh(!0)
+           }), "video_start")
+         }))) : (0, Qh.bb)((() => {}), "video_start"))
+       }))
+     }
+ 
+     function Fb() {
+       const {
+         t: hh
+       } = (0, oh.D)(), bh = (0, Rh.useNavigatePreserveSearch)(), Bh = (0, xh.q)(), th = (0, xh.t)(), Kh = (0, Oh.useRef)({
+         t: hh,
+         navigate: bh
+ ... (22 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4161-L4174` → after: `L335-L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L335-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L335-L338) · [Before (L4161-L4174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4161-L4174)

```diff
-         if (aZ() || this.stopped()) return null;
-         for (const rZ of NZ.failures) QZ(rZ);
-         const gZ = sZ.allOrNothingExcept;
-         if (void 0 !== gZ && NZ.failures.some((ZZ => {
-             let {
-               name: fZ
-             } = ZZ;
-             return null === fZ || !gZ.has(fZ)
-           })) || !0 === fZ.wholeAtlas && NZ.failures.some((ZZ => {
-             let {
-               name: fZ
-             } = ZZ;
-             return null === fZ || null !== rZ(fZ)
-           }))) return !1;
+       }), []), (0, Oh.useEffect)((() => {
+         var hh, bh, xh, Oh;
+         const vh = Gh.current;
+         Gh.current = !1;
```

#### 29. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4176-L4183` → after: `L340-L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L340-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L340-L376) · [Before (L4176-L4183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4176-L4183)

```diff
-           handOver: IZ
-         } = NZ, CZ = function(ZZ) {
-           return ZZ.textures.reduce(((ZZ, fZ) => ZZ + fZ.byteLength), 0)
-         }(IZ) < this.keepBelow, vZ = this.core.setTerrainTextures(IZ.names, IZ.textures, IZ.sizes, CZ ? void 0 : () => {
-           !async function(ZZ, fZ) {
-             await fZ;
-             for (const {
-                 buffer: aZ
+           t: oh,
+           navigate: Lh
+         } = Kh.current, dh = (0, xb.r)(th, Bh.search);
+         if (th.lobbyName && !new URLSearchParams(Bh.search).has("lobby")) return void Lh(db(dh.gameNameWithVariation, dh.lobbyName, dh.review), {
+           replace: !0
+         });
+         let Ih = Promise.resolve({
+           next: "matchmake"
+         });
+         const Fh = (0, xb.g)(Bh.pathname, dh.lobbyName, Vh.d.get("discordContext"));
+         if (Bh.pathname === xb.d) {
+           if (null === Fh) return void Lh("/")
+         } else if (!dh.gameNameWithVariation || !(0, jh.r)(dh.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${dh.gameNameWithVariation}`), void Lh(-1);
+         const zh = Dh.current;
+         if (!vh && null !== zh && dh.gameNameWithVariation === zh.gameNameWithVariation && dh.lobbyName === zh.lobbyName) return;
+         if (Zh.gameBridge.latest("connectedGame").replay) return void(0, ob.j)(null);
+ ... (21 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4185-L4190` → after: `L378-L384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L378-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L378-L384) · [Before (L4185-L4190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4185-L4190)

```diff
-               of ZZ) {
-               const ZZ = aZ;
-               var QZ;
-               if (!ZZ.detached) null === (QZ = ZZ.transfer) || void 0 === QZ || QZ.call(ZZ, 0)
-             }
-           }(IZ.textures, yZ.heldUntil)
+           }
+         }(hh, Mh)), (() => ({
+           next: "matchmake"
+         }))));
+         const Eh = eh.current;
+         eh.current = !1, (0, Qh.H)(), Zh.gameBridge.send("setRequestedReview", null !== (bh = dh.review) && void 0 !== bh ? bh : null), Vh.d.set({
+           gameState: "loadingScreen"
```

#### 31. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4193-L4198` → after: `L398-L581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L398-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L398-L581) · [Before (L4193-L4198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4193-L4198)

```diff
-           var uZ;
-           const ZZ = new Set(NZ.failures.flatMap((ZZ => {
-             let {
-               name: fZ
-             } = ZZ;
-             return null === fZ ? [] : [fZ]
+           const hh = Promise.all([(0, yh.loadWasmPlay)(), Xh.userContextManager.getCurrentUserContext()]).then((hh => {
+             let [bh, Bh] = hh;
+             if (bb.mark("phase_pack_begin"), uh()) return (0, mb.j)(), Bb(bh), bh.packForGame(Rb, Bh, uh)
+           })).catch((hh => {
+             console.error("Failed to check for custom texture pack", hh)
+           })).then((() => {
+             bb.mark("phase_pack")
+           }));
+           tb = hh;
+           const bh = nb ? hh : (0, yh.loadWasmPlay)().catch((() => {})),
+             Bh = Ih;
+           Ih = bh.then((() => Bh))
+         }(0, mb.l)(tb);
+         const fb = {
+           game: dh.gameNameWithVariation,
+           custom: nb,
+ ... (168 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4200` → after: `L583-L584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L583-L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L583-L584) · [Before (L4200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4200)

```diff
-           null === (uZ = sZ.onTaken) || void 0 === uZ || uZ.call(sZ, CZ ? IZ : null, ZZ)
+         return () => {
+           hh(), bh(), Bh()
```

#### 33. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4202-L4203` → after: `L586-L619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L586-L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L586-L619) · [Before (L4202-L4203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4202-L4203)

```diff
-         return vZ
-       }
+       }), [Fh]);
+       const Mh = function(hh) {
+           const bh = (0, Vh.i)(hh),
+             [Bh, xh] = (0, Oh.useState)(0),
+             [kh, Zh] = (0, Oh.useState)(!1);
+           (0, vh.h)("gameJoined", (() => {
+             (0, Vh.i)(Vh.d.get("gameState")) && (xh((hh => hh + 1)), Zh(!0))
+           })), (0, Oh.useEffect)((() => {
+             bh || Zh(!1)
+           }), [bh]);
+           const Rh = "inGame" === hh;
+           return {
+             mounted: Rh || bh && kh,
+             shown: Rh,
+             key: Bh
+           }
+ ... (18 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4206-L4209` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L622) · [Before (L4206-L4209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4206-L4209)

```diff
-   42537: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       return "fetch" === ZZ || "timeout" === ZZ || "integrity" === ZZ ? "download" : "browser"
-     }
+   13702: (hh, bh, Bh) => {
```

#### 35. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4212-L4218` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L625) · [Before (L4212-L4218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4212-L4218)

```diff
-       d: () => CZ,
-       e: () => vZ,
-       i: () => IZ,
-       m: () => gZ,
-       q: () => KZ,
-       r: () => aZ,
-       s: () => NZ
+       g: () => Xh
```

#### 36. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4220-L4254` → after: `L627-L639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L627-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L627-L639) · [Before (L4220-L4254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4220-L4254)

```diff
-     const sZ = "https://discord.gg/playbloxd",
-       GZ = {
-         app: {
-           first: "wasmUnsupported:noContextHelpApp",
-           still: "wasmUnsupported:noContextStillHelpApp"
-         },
-         graphicsSetting: {
-           first: "wasmUnsupported:noContextHelpGraphics",
-           still: "wasmUnsupported:noContextStillHelpGraphics"
-         },
-         hardwareSetting: {
-           first: "wasmUnsupported:noContextHelp",
-           still: "wasmUnsupported:noContextStillHelp"
-         },
-         openBrowser: {
-           first: "wasmUnsupported:noContextHelpOpenBrowser",
- ... (19 more removed lines; see GitHub link above)
+     var xh = Bh(395),
+       Vh = Bh(889),
+       kh = Bh(128),
+       Oh = Bh(1305),
+       vh = Bh(734),
+       Zh = Bh(2639),
+       Rh = Bh(3138),
+       nh = Bh(1965),
+       oh = Bh(1804),
+       Wh = Bh(1391),
+       Th = Bh(13696),
+       Hh = Bh(1974),
+       th = Bh(2007);
```

#### 37. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4257-L4300` → after: `L642-L672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L642-L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L642-L672) · [Before (L4257-L4300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4257-L4300)

```diff
-       return "noContext" === ZZ || "openBrowser" === fZ ? GZ[fZ] : "app" === fZ ? pZ : yZ
-     }
- 
-     function NZ(ZZ, fZ) {
-       const QZ = "app" === fZ;
-       return "download" === ZZ ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === ZZ || "noContext" === ZZ || "graphicsLost" === ZZ ? {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${ZZ}Title`,
- ... (28 more removed lines; see GitHub link above)
+       const Bh = !0 === bh.debugResult.gameRefused,
+         kh = Bh || bh.code === xh.j.REQUEST_TO_MATCHMAKING ? (0, Th.m)(bh.message) : null;
+       if (null !== kh) return lh(hh, hh((0, Th.p)(kh)), hh(Th.o[kh])), !0;
+       if (Bh) return async function(hh) {
+         const {
+           gameNameWithVariation: bh,
+           lobbyName: Bh,
+           shownLobbyName: xh
+         } = Zh.gameBridge.latest("connectedGame"), Vh = "classic" === bh && (0, vh.o)(Bh) ? xh : await (0, Rh.l)(hh, bh, Bh);
+         return "" !== Vh ? hh("general:cantJoinGame", {
+           game: Vh
+         }) : hh("general:cantJoinThisGame")
+       }(hh).then((Bh => {
+         lh(hh, Bh, bh.message)
+       })), !0;
+       const {
+ ... (15 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4304-L4314` → after: `L676-L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L676-L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L676-L678) · [Before (L4304-L4314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4304-L4314)

```diff
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: fZ ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
-         helpValues: {
-           code: ZZ.code
-         },
-         discordLink: fZ,
-         confirm: "general:reload",
-         cancel: "general:back"
-       }
+       !0 !== (null === bh || void 0 === bh ? void 0 : bh.takenDown) ? lh(hh, hh("general:cantJoinThisGame"), Vh.e.customGameTakenDown.text) : mh(hh, "lock", hh("studio:gameTakenDownTitle", {
+         game: bh.name
+       }), hh("studio:viewInStudio"), bh.schematicId)
```

#### 39. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4318-L4325` → after: `L682-L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L682-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L682-L696) · [Before (L4318-L4325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4318-L4325)

```diff
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
+       return (0, kh.s)(Zh.gameBridge.latest("connectedGame").gameNameWithVariation)
+     }
+     async function mh(hh, bh, Bh, xh, Vh) {
+       !0 === await oh.NotificationProvider.showPromptPopup({
+         icon: bh,
+         title: Bh,
+         confirmText: xh,
+         cancelText: hh("general:cancel")
+       }).getResult() && (0, Hh.navigatePreserveSearch)((0, th.l)((0, Oh.e)(Vh), "manage"))
+     }
+     async function wh(hh) {
+       try {
+         return await nh.c.getGame(await Wh.userContextManager.getCurrentUserContext(), hh, !0)
+       } catch (bh) {
+         return (0, nh.f)(bh) || console.error(`Failed to get game ${hh}`, bh), null
```

#### 40. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4330-L4340` → after: `L701-L707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L701-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L701-L707) · [Before (L4330-L4340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4330-L4340)

```diff
-       return {
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: QZ ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: ZZ.reason
-         },
-         discordLink: null === ZZ.name,
-         confirm: fZ ? "general:reconnect" : ZZ.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
-       }
+       oh.NotificationProvider.showPromptPopup({
+         icon: "lock",
+         title: bh,
+         subtitle: Bh,
+         confirmText: hh("general:ok"),
+         cancelText: ""
+       })
```

#### 41. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4343` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L710) · [Before (L4343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4343)

```diff
-   42380: (ZZ, fZ, QZ) => {
+   10686: (hh, bh, Bh) => {
```

#### 42. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4346` → after: `L713-L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L713-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L713-L716) · [Before (L4346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4346)

```diff
-       f: () => NZ
+       e: () => Hh,
+       h: () => Th,
+       l: () => oh,
+       o: () => Wh
```

#### 43. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4348-L4350` → after: `L718-L725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L718-L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L718-L725) · [Before (L4348-L4350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4348-L4350)

```diff
-     var aZ = QZ(116),
-       sZ = QZ(7320);
-     const GZ = "webgpuPipeline";
+     var xh = Bh(10690),
+       Vh = Bh(395),
+       kh = Bh(1965),
+       Oh = Bh(93),
+       vh = Bh(1391),
+       Zh = Bh(10688);
+     const Rh = "~potg",
+       nh = "~start";
```

#### 44. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4352-L4353` → after: `L727-L732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L727-L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L727-L732) · [Before (L4352-L4353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4352-L4353)

```diff
-     function pZ(ZZ) {
-       return ZZ.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
+     function oh(hh, bh) {
+       const {
+         from: Bh,
+         followEntityId: Vh
+       } = bh, kh = null !== Vh && xh.e.test(Vh) ? `~${Vh}` : "";
+       return "start" === Bh ? "" === kh ? hh : `${hh}${nh}${kh}` : `${hh}${Rh}${kh}`
```

#### 45. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4358-L4364` → after: `L736-L758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L736-L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L736-L758) · [Before (L4358-L4364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4358-L4364)

```diff
-       if (null === yZ) try {
-         ZZ = (0, aZ.getBrowserName)(), fZ = (0, aZ.getBrowserVersion)(), QZ = (0, aZ.getOperatingSystem)(), sZ = (0, aZ.getOperatingSystemVersion)(), yZ = `${ZZ.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===fZ?"unknown":pZ(fZ)}-${QZ}${void 0===sZ?"":`_${pZ(sZ)}`}`
-       } catch (GZ) {
-         console.warn("The user agent couldn't be read for its browser code", GZ), yZ = "unknown"
-       }
-       var ZZ, fZ, QZ, sZ;
-       return yZ
+       const hh = Oh.currentUrl.getSearchParam(Oh.MATCH_REPLAY_PARAM);
+       return null === hh ? null : (Oh.currentUrl.removeSearchParam(Oh.MATCH_REPLAY_PARAM), function(hh) {
+         const bh = hh.includes(nh),
+           Bh = bh ? nh : Rh,
+           Vh = hh.indexOf(Bh),
+           kh = Vh < 0 ? hh : hh.slice(0, Vh);
+         if (!(0, xh.k)(kh)) return null;
+         if (Vh < 0) return {
+           key: kh,
+           start: {
+             from: "start",
+             followEntityId: null
+           }
+         };
+         const Oh = hh.slice(Vh + Bh.length);
+         return "" === Oh || Oh.startsWith("~") ? {
+ ... (7 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4368-L4408` → after: `L762-L787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L762-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L762-L787) · [Before (L4368-L4408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4368-L4408)

```diff
-       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
-       const fZ = `WGPU-${rZ()}`,
-         aZ = (ZZ, aZ) => {
-           const {
-             reason: pZ,
-             message: yZ
-           } = aZ, rZ = String(yZ);
-           if ((0, sZ.u)(pZ, rZ)) return;
-           const NZ = {
-             pipeline: null !== ZZ && void 0 !== ZZ ? ZZ : "",
-             reason: String(pZ),
-             browserMessage: rZ
-           };
-           Promise.resolve().then((() => QZ(42360))).then((ZZ => {
-             let {
-               reportCrash: QZ
- ... (25 more removed lines; see GitHub link above)
+       return Oh.currentUrl.getSearchParam(Oh.MATCH_REPLAY_PARAM)
+     }
+ 
+     function Hh(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Th();
+       if (null === bh) return hh;
+       const Bh = new URL(hh, window.location.origin);
+       return Bh.searchParams.set(Oh.MATCH_REPLAY_PARAM, bh), Bh.pathname + Bh.search + Bh.hash
+     }
+     async function th(hh) {
+       (0, Zh.j)(Zh.d.matchDownloading);
+       try {
+         return {
+           bytes: await kh.c.getMatchReplay(await vh.userContextManager.getCurrentUserContext(), hh),
+           source: {
+             fileName: hh.slice(hh.lastIndexOf("/") + 1),
+ ... (10 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4412` → after: `L791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L791) · [Before (L4412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4412)

```diff
-   8518: (ZZ, fZ, QZ) => {
+   10688: (hh, bh, Bh) => {
```

#### 48. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4416-L4418` → after: `L794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L794) · [Before (L4416-L4418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4416-L4418)

```diff
-       e: () => sZ,
-       g: () => IZ,
-       i: () => CZ,
+       h: () => Rh,
```

#### 49. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4420-L4426` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L796) · [Before (L4420-L4426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4420-L4426)

```diff
-       m: () => rZ,
-       n: () => aZ,
-       p: () => KZ,
-       q: () => vZ,
-       s: () => uZ,
-       w: () => GZ,
-       x: () => yZ
+       l: () => Zh
```

#### 50. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4428-L4446` → after: `L798-L800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L798-L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L798-L800) · [Before (L4428-L4446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4428-L4446)

```diff
-     const aZ = ["public", "unlisted", "private"],
-       sZ = {
-         public: "Public",
-         unlisted: "Unlisted",
-         private: "Private"
-       },
-       GZ = 20,
-       pZ = {
-         adminLocked: "Lobby was locked by a Bloxd admin.",
-         banned: "Banned from lobby.",
-         private: "Lobby was locked by owner.",
-         notWhitelisted: "Only players on this world's whitelist can join."
-       },
-       yZ = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
-       rZ = ["default", "customSchematic"],
-       NZ = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
- ... (3 more removed lines; see GitHub link above)
+     var xh = Bh(23);
+     const Vh = 1500,
+       kh = 1e3,
```

#### 51. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4448-L4453` → after: `L802-L907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L802-L907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L802-L907) · [Before (L4448-L4453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4448-L4453)

```diff
-         defaultGamemode: "survival",
-         mapType: "default",
-         plugins: {
-           dayNight: !0,
-           fallDamage: !1,
-           survivalGuns: !1
+         recordingStarted: {
+           text: "Started recording",
+           type: "Success"
+         },
+         recordingStopped: {
+           text: "Stopped recording",
+           type: "Success"
+         },
+         recordingSaved: {
+           text: "Recording saved",
+           type: "Success"
+         },
+         clipSaved: {
+           text: "Clip saved",
+           type: "Success"
+         },
+ ... (90 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4455` → after: `L909-L910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L909-L910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L909-L910) · [Before (L4455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4455)

```diff
-       };
+       },
+       vh = new Set(Object.values(Oh).filter((hh => "Error" === hh.type)).map((hh => hh.text)));
```

#### 53. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4458` → after: `L913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L913) · [Before (L4458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4458)

```diff
-       return gZ.includes(ZZ)
+       return hh instanceof Error && vh.has(hh.message) ? hh.message : void 0
```

#### 54. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4462` → after: `L917-L927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L917-L927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L917-L927) · [Before (L4462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4462)

```diff
-       return IZ.includes(ZZ)
+       xh.i.OW("hideBottomMessage", hh.text)
+     }
+ 
+     function nh(hh) {
+       var bh;
+       const Bh = null !== (bh = hh.timeoutMs) && void 0 !== bh ? bh : "Error" === hh.type ? Vh : kh;
+       xh.i.OW("showBottomMessage", {
+         message: hh.text,
+         timeoutLength: Bh,
+         type: hh.type
+       })
```

#### 55. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4466` → after: `L930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L930) · [Before (L4466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4466)

```diff
-   10866: (ZZ, fZ, QZ) => {
+   13750: (hh, bh, Bh) => {
```

#### 56. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4470-L4471` → after: `L933-L935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L933-L935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L933-L935) · [Before (L4470-L4471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4470-L4471)

```diff
-       e: () => AZ,
-       g: () => bZ
+       h: () => Oh,
+       j: () => vh,
+       l: () => kh
```

#### 57. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4473-L4490` → after: `L937-L938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L937-L938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L937-L938) · [Before (L4473-L4490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4473-L4490)

```diff
-     var aZ = QZ(6282);
-     const sZ = 8,
-       GZ = 3,
-       pZ = 1,
-       yZ = 2,
-       rZ = 4,
-       NZ = 8,
-       gZ = 16,
-       IZ = 32,
-       CZ = 64,
-       KZ = 128,
-       vZ = 256,
-       uZ = 512,
-       qZ = 1024,
-       zZ = 2048,
-       hZ = 16384,
- ... (2 more removed lines; see GitHub link above)
+     let xh = Promise.resolve(),
+       Vh = !1;
```

#### 58. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4493-L4495` → after: `L941-L948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L941-L948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L941-L948) · [Before (L4493-L4495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4493-L4495)

```diff
-       if (!ZZ) return 0;
-       const fZ = nZ.indexOf(ZZ);
-       if (fZ <= 0) throw new Error(`"${ZZ}" is not a shader pack hook function`);
+       xh = hh, Vh = !1;
+       const bh = () => {
+         xh === hh && (Vh = !1)
+       };
+       hh.then(bh, bh)
+     }
+ 
+     function Oh() {
```

#### 59. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4499-L4502` → after: `L952-L956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L952-L956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L952-L956) · [Before (L4499-L4502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4499-L4502)

```diff
-     function cZ(ZZ) {
-       if (0 === ZZ) return null;
-       const fZ = nZ[ZZ];
-       if (void 0 === fZ) throw new Error(`${ZZ} is not a shader pack hook function id`);
+     function vh() {
+       Vh = !0
+     }
+ 
+     function Zh() {
```

#### 60. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4507-L4511` → after: `L974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L974) · [Before (L4507-L4511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4507-L4511)

```diff
-       const fZ = aZ.c.length;
-       return {
-         strict: ZZ >= fZ,
-         program: aZ.c[ZZ % fZ]
-       }
+       return Oh(hh) === xh.e.gameOrPluginOnPlayerAuthRejected.code
```

#### 61. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4515` → after: `L978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L978) · [Before (L4515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4515)

```diff
-       return Number(ZZ.strict) * aZ.c.length + aZ.c.indexOf(ZZ.program)
+       return "object" === typeof hh && null !== hh ? hh.code : void 0
```

#### 62. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4519` → after: `L983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L983) · [Before (L4519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4519)

```diff
-       return "" === ZZ ? [] : ZZ.split(" ")
+       return "refused" === (null === hh || void 0 === hh ? void 0 : hh.at) && vh.has(hh.code)
```

#### 63. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4522-L4526` → after: `L987-L988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L987-L988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L987-L988) · [Before (L4522-L4526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4522-L4526)

```diff
-     function SZ(ZZ) {
-       if (null === ZZ) return 0;
-       if (ZZ === aZ.k) return vZ;
-       if (ZZ === aZ.h) return uZ;
-       throw new Error(`"${ZZ}" is not what bloxdSky calls`)
+     function nh() {
+       return Rh++, 1 === Rh ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
```

#### 64. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4530-L4546` → after: `L992-L993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L992-L993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L992-L993) · [Before (L4530-L4546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4530-L4546)

```diff
-       const fZ = {
-         variantFlags: new Uint16Array(sZ),
-         hooks: new Uint8Array(sZ * GZ),
-         moduleCodes: Array(sZ).fill(""),
-         reads: Array(2 * sZ).fill("")
-       };
-       for (const QZ of ZZ) {
-         const ZZ = AZ(QZ.key),
-           aZ = (ZZ, fZ) => null === QZ.hooks.surface || QZ.reads.fragment.includes(ZZ) ? 0 : fZ;
-         fZ.variantFlags[ZZ] = (QZ.sceneDepth ? pZ : 0) | (QZ.movesVertices ? yZ : 0) | (QZ.sunShadow ? rZ : 0) | (QZ.airShadow ? NZ : 0) | (QZ.discards ? gZ : 0) | aZ("localPosition", IZ) | aZ("enchantSpeed", CZ) | aZ("enchantTier", KZ) | SZ(QZ.sky) | (QZ.noise ? qZ : 0) | (QZ.st … [truncated]
-       }
-       if (ZZ.some((ZZ => void 0 !== ZZ.retryModuleCode))) {
-         const QZ = Array(sZ).fill("");
-         for (const fZ of ZZ) QZ[AZ(fZ.key)] = fZ.retryModuleCode ?? "";
-         fZ.moduleCodes.push(...QZ)
-       }
- ... (1 more removed lines; see GitHub link above)
+       var bh;
+       return null !== (bh = Object.keys(Vh.b).find((bh => Vh.b[bh] === hh))) && void 0 !== bh ? bh : null
```

#### 65. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4550-L4585` → after: `L997-L1003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L997-L1003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L997-L1003) · [Before (L4550-L4585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4550-L4585)

```diff
-       const {
-         hooks: fZ,
-         moduleCodes: QZ,
-         reads: IZ
-       } = ZZ;
-       return Array.from(ZZ.variantFlags, ((ZZ, CZ) => {
-         const KZ = CZ * GZ,
-           nZ = QZ[sZ + CZ];
-         return {
-           key: bZ(CZ),
-           hooks: {
-             vertex: cZ(fZ[KZ]),
-             surface: cZ(fZ[KZ + 1]),
-             light: cZ(fZ[KZ + 2])
-           },
-           moduleCode: QZ[CZ],
- ... (20 more removed lines; see GitHub link above)
+       return "notWhitelisted" === hh ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     }
+     const Th = {
+       private: "customLobby:cantJoinPrivate",
+       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
+       banned: "customLobby:cantJoinBanned",
+       adminLocked: "customLobby:cantJoinAdminLocked"
```

#### 66. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4588` → after: `L1006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR1006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L1006) · [Before (L4588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4588)

```diff
-   42480: (ZZ, fZ, QZ) => {
+   13758: (hh, bh, Bh) => {
```

#### 67. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4590-L4605` → after: `L1008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR1008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L1008) · [Before (L4590-L4605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4590-L4605)

```diff
-       C: () => pZ,
-       G: () => oZ,
-       J: () => qZ,
-       K: () => zZ,
-       O: () => hZ,
-       c: () => sZ,
-       d: () => aZ,
-       e: () => uZ,
-       h: () => KZ,
-       k: () => nZ,
-       l: () => gZ,
-       n: () => IZ,
-       q: () => GZ,
-       s: () => NZ,
-       w: () => yZ,
-       z: () => rZ
+       b: () => Oh
```

#### 68. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4607-L4660` → after: `L1010-L1012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR1010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L1010-L1012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L1010-L1012) · [Before (L4607-L4660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4607-L4660)

```diff
-     const aZ = 3,
-       sZ = 0,
-       GZ = 1,
-       pZ = 2,
-       yZ = {
-         uniform: 3,
-         RK: 4,
-         special: 5,
-         volume: 6,
-         sampler: 7,
-         entities: 8,
-         entityGrids: 9
-       },
-       rZ = 10,
-       NZ = {
-         uniform: 11,
- ... (38 more removed lines; see GitHub link above)
+     var xh = Bh(19),
+       Vh = Bh(1109),
+       kh = Bh(87);
```

#### 69. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4663-L4672` → after: `L1015-L1016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR1015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L1015-L1016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L1015-L1016) · [Before (L4663-L4672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4663-L4672)

```diff
-       const ZZ = vZ.map((ZZ => {
-           let {
-             name: fZ,
-             type: QZ
-           } = ZZ;
-           return `    ${fZ}: ${QZ},\n`
-         })).join(""),
-         fZ = `@group(${aZ})`,
-         QZ = gZ;
-       return `struct ${CZ} {\n${ZZ}}\n${fZ} @binding(${sZ}) var<uniform> ${KZ}: ${CZ};\n${fZ} @binding(${QZ.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${fZ} @binding(${QZ.sampler}) var bloxdNoiseSampler: sampler;\n`
+       const hh = xh.d.get("clientEscMenuOptions");
+       return xh.d.get("isTouchScreen") || (0, kh.isMobile)() ? (0, Vh.v)(hh) : hh.mouseSensitivity
```

#### 70. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4675-L4679` → after: `L1026-L1032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR1026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L1026-L1032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L1026-L1032) · [Before (L4675-L4679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4675-L4679)

```diff
-     function zZ() {
-       const ZZ = new Uint8Array(IZ * IZ * 4);
-       for (let fZ = 0; fZ < ZZ.length; fZ++) {
-         let QZ = fZ ^ fZ >>> 16;
-         QZ = Math.imul(QZ, 2146121005), QZ ^= QZ >>> 15, QZ = Math.imul(QZ, 2221713035), ZZ[fZ] = (QZ ^ QZ >>> 16) >>> 24
+     function Vh(hh) {
+       if (!hh.startsWith("{")) return hh;
+       let bh;
+       try {
+         bh = JSON.parse(hh)
+       } catch {
+         return hh
```

#### 71. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4681` → after: `L1034-L1040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR1034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L1034-L1040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L1034-L1040) · [Before (L4681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4681)

```diff
-       return ZZ
+       return function(hh) {
+         if (null === (0, xh.nd)(hh)) return !1;
+         const {
+           params: bh
+         } = hh;
+         return void 0 === bh || "object" === typeof bh && null !== bh && Object.values(bh).every((hh => "string" === typeof hh))
+       }(bh) ? bh : hh
```

#### 72. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4684-L4688` → after: `L1045-L1046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR1045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L1045-L1046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L1045-L1046) · [Before (L4684-L4688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4684-L4688)

```diff
-     function hZ(ZZ, fZ) {
-       const QZ = new DataView(ZZ, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, uZ),
-         [aZ, sZ, GZ, pZ, yZ, rZ] = vZ;
-       QZ.setFloat32(aZ.offset, fZ.seconds, !0), QZ.setUint32(sZ.offset, fZ.lit ? 1 : 0, !0);
-       for (let NZ = 0; NZ < 3; NZ++) QZ.setInt32(GZ.offset + 4 * NZ, fZ.renderOffset[NZ], !0), QZ.setFloat32(pZ.offset + 4 * NZ, fZ.sunDirection[NZ], !0), QZ.setFloat32(yZ.offset + 4 * NZ, fZ.eyePosition[NZ], !0), QZ.setFloat32(rZ.offset + 4 * NZ, fZ.shadowDirection[NZ], !0)
+     function vh(hh) {
+       return (0, kh.w)(Oh.f.get().getCurrentLanguageCode(), hh.translationKey, hh.params)
```

#### 73. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4692-L4699` → after: `L1050-L1051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR1050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L1050-L1051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L1050-L1051) · [Before (L4692-L4699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4692-L4699)

```diff
-       const fZ = new Uint32Array(Math.max(1, ZZ.length));
-       return ZZ.forEach(((ZZ, QZ) => {
-         let {
-           id: aZ,
-           rotation: sZ
-         } = ZZ;
-         fZ[QZ] = 65535 & aZ | (3 & sZ) << 16
-       })), fZ
+       const bh = Vh(hh);
+       return "string" === typeof bh ? bh : vh(bh)
```

#### 74. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4701-L4704` → after: `L1053-L1061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR1053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L1053-L1061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L1053-L1061) · [Before (L4701-L4704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4701-L4704)

```diff
-     const nZ = {
-       off: 0,
-       strict: 1,
-       allow: 2
+ 
+     function Rh(hh) {
+       const bh = Vh(hh);
+       return "string" === typeof bh ? bh : vh({
+         translationKey: "moderation:kicked",
+         params: {
+           reason: vh(bh)
+         }
+       })
```

#### 75. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4707` → after: `L1064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR1064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L1064) · [Before (L4707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4707)

```diff
-   42540: (ZZ, fZ, QZ) => {
+   10690: (hh, bh, Bh) => {
```

#### 76. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4709-L4710` → after: `L1066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR1066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L1066) · [Before (L4709-L4710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4709-L4710)

```diff
-       b: () => aZ,
-       c: () => GZ,
+       e: () => nh,
```

#### 77. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4712-L4713` → after: `L1068-L1069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR1068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L1068-L1069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L1068-L1069) · [Before (L4712-L4713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4712-L4713)

```diff
-       k: () => pZ,
-       m: () => sZ
+       j: () => Vh,
+       k: () => Wh
```

#### 78. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4715` → after: `L1071-L1073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR1071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L1071-L1073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L1071-L1073) · [Before (L4715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4715)

```diff
-     const aZ = /^alloc_failed (\d+) bytes$/;
+     const xh = {
+       reason: "matchNotKept"
+     };
```

#### 79. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4717-L4718` → after: `L1075-L1076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR1075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L1075-L1076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L1075-L1076) · [Before (L4717-L4718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4717-L4718)

```diff
-     function sZ(ZZ, fZ) {
-       return GZ(ZZ, fZ) ? `trap=alloc_failed ${fZ} bytes` : `trap=${ZZ}`
+     function Vh(hh) {
+       return "object" === typeof hh && null !== hh && hh.reason === xh.reason
```

#### 80. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4721-L4722` → after: `L1083-L1084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR1083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L1083-L1084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L1083-L1084) · [Before (L4721-L4722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4721-L4722)

```diff
-     function GZ(ZZ, fZ) {
-       return "unreachable" === ZZ && fZ > 0
+     function Rh(hh) {
+       return "string" === typeof hh && Zh.test(hh)
```

#### 81. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4725-L4732` → after: `L1090-L1138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR1090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L1090-L1138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L1090-L1138) · [Before (L4725-L4732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4725-L4732)

```diff
-     function pZ(ZZ, fZ, QZ) {
-       const aZ = function(ZZ) {
-         return ZZ instanceof WebAssembly.RuntimeError ? /unreachable/i.test(ZZ.message) ? "unreachable" : /out of bounds/i.test(ZZ.message) ? "out_of_bounds" : "runtime_error" : (ZZ instanceof RangeError || ZZ instanceof Error && "InternalError" === ZZ.name) && /call stack|recurs … [truncated]
-       }(ZZ);
-       if ("unreachable" !== aZ) return {
-         kind: aZ,
-         panic: null,
-         refusedBytes: 0
+     function Wh(hh) {
+       return Rh(hh) || function(hh) {
+         return "string" === typeof hh && oh.test(hh)
+       }(hh)
+     }
+   },
+   8533: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       B: () => Hh,
+       C: () => th,
+       D: () => kh,
+       E: () => vh,
+       H: () => Rh,
+       b: () => Oh,
+       f: () => Vh,
+       j: () => oh,
+ ... (33 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4734-L4740` → after: `L1140-L1142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR1140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L1140-L1142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L1140-L1142) · [Before (L4734-L4740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4734-L4740)

```diff
-       const sZ = fZ(),
-         GZ = QZ();
-       return {
-         kind: aZ,
-         panic: GZ > 0 ? null : sZ,
-         refusedBytes: GZ
-       }
+ 
+     function Hh(hh) {
+       return nh.includes(hh)
```

#### 83. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4745` → after: `L1146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR1146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L1146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L1146) · [Before (L4745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4745)

```diff
-       return ZZ.replace(/\s*\n\s*/g, " / ").slice(0, yZ)
+       return oh.includes(hh)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/152.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/152.js` (98 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f)

#### 1. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L2)

```diff
- export const ids = [149, 152];
+ export const ids = [150, 152];
```

#### 2. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4-L12) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L4-L6)

```diff
-   45140: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       LobbyManageView: () => Jf
+   13696: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => kh,
+       e: () => Zh,
+       i: () => Oh,
+       j: () => nh,
+       m: () => oh,
+       o: () => Th,
+       p: () => Wh
```

#### 3. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L8-L34` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L14-L15) · [Before (L8-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L8-L34)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1937),
-       GZ = QZ(43255),
-       pZ = QZ(4594),
-       yZ = QZ(4598),
-       rZ = QZ(43081),
-       NZ = QZ(1360),
-       gZ = QZ.n(NZ),
-       IZ = QZ(1509),
-       CZ = QZ(39865),
-       KZ = QZ(1829),
-       vZ = QZ(1923),
-       uZ = QZ(1173);
-     var qZ = QZ(2696),
-       zZ = QZ(5978),
-       hZ = QZ(1909),
- ... (11 more removed lines; see GitHub link above)
+     var xh = Bh(889),
+       Vh = Bh(8533);
```

#### 4. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L37-L47` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L18) · [Before (L37-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L37-L47)

```diff
-       let {
-         status: fZ
-       } = ZZ;
-       return (0, MZ.jsx)("span", {
-         className: gZ()("LobbyManageStatus", {
-           LobbyManageStatusRefused: !fZ.ok
-         }),
-         children: (0, MZ.jsx)(LZ.c, {
-           text: fZ.text
-         })
-       })
+       return Oh(hh) === xh.e.gameOrPluginOnPlayerAuthRejected.code
```

#### 5. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L51-L87` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L22) · [Before (L51-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L51-L87)

```diff
-       let {
-         names: fZ,
-         cap: QZ,
-         filterFrom: sZ,
-         moreLabel: GZ,
-         reveal: pZ = null,
-         renderRow: yZ
-       } = ZZ;
-       const {
-         t: rZ
-       } = (0, IZ.J)(), [NZ, gZ] = (0, aZ.useState)(!1), [CZ, vZ] = (0, aZ.useState)(""), uZ = NZ || null !== pZ && fZ.indexOf(pZ) >= QZ, qZ = (uZ || fZ.length <= QZ) && null !== sZ && fZ.length > sZ, hZ = CZ.trim().toLowerCase();
-       let oZ = uZ ? fZ : fZ.slice(0, QZ);
-       return qZ && "" !== hZ && (oZ = oZ.filter((ZZ => ZZ.toLowerCase().includes(hZ)))), (0, MZ.jsxs)(MZ.Fragment, {
-         children: [qZ && (0, MZ.jsx)(eZ.e, {
-           className: "LobbyManageFilter",
-           placeholderText: rZ("lobbyManage:findName"),
- ... (21 more removed lines; see GitHub link above)
+       return "object" === typeof hh && null !== hh ? hh.code : void 0
```

#### 6. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L91-L109` → after: `L27-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L27-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L27-L176) · [Before (L91-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L91-L109)

```diff
-       let {
-         value: fZ,
-         placeholder: QZ,
-         ariaLabel: sZ,
-         maxLength: GZ,
-         wide: pZ = !1,
-         onSave: yZ
-       } = ZZ;
-       const rZ = (0, aZ.useRef)(null),
-         [NZ, IZ] = (0, aZ.useState)(0),
-         CZ = (0, aZ.useRef)(!0),
-         KZ = (0, aZ.useRef)(null),
-         vZ = (0, aZ.useRef)({
-           value: fZ,
-           onSave: yZ
-         });
- ... (3 more removed lines; see GitHub link above)
+       return "refused" === (null === hh || void 0 === hh ? void 0 : hh.at) && vh.has(hh.code)
+     }
+     let Rh = 0;
+ 
+     function nh() {
+       return Rh++, 1 === Rh ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+     }
+ 
+     function oh(hh) {
+       var bh;
+       return null !== (bh = Object.keys(Vh.b).find((bh => Vh.b[bh] === hh))) && void 0 !== bh ? bh : null
+     }
+ 
+     function Wh(hh) {
+       return "notWhitelisted" === hh ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     }
+ ... (134 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L111-L114` → after: `L178-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L178-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L178-L241) · [Before (L111-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L111-L114)

```diff
-       const uZ = () => {
-         const ZZ = KZ.current;
-         KZ.current = null, null !== ZZ && ZZ !== vZ.current.value && vZ.current.onSave(ZZ).then((() => {
-           CZ.current && IZ((ZZ => ZZ + 1))
+       const {
+         text: vh,
+         canReconnect: Rh = !1
+       } = xh.e[kh], nh = hh === xh.e.outdatedVersion.code || hh === xh.e.loadRecaptchaError.code;
+       return {
+         code: hh,
+         name: kh,
+         reason: "" !== vh ? vh : null !== Bh && void 0 !== Bh ? Bh : hh === xh.e.gameOrPluginKick.code ? Zh : `Code: ${hh}`,
+         canReconnect: Rh,
+         automaticallyReconnect: (0, Vh.t)(hh),
+         requiresRefresh: nh
+       }
+     }
+   },
+   42461: (hh, bh, Bh) => {
+     Bh.d(bh, {
+ ... (48 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L117-L123` → after: `L261-L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L261-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L261-L532) · [Before (L117-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L117-L123)

```diff
-       return (0, aZ.useEffect)((() => {
-         null === KZ.current && rZ.current && (rZ.current.value = fZ)
-       }), [fZ, NZ]), (0, aZ.useEffect)((() => () => {
-         CZ.current = !1, uZ()
-       }), []), (0, MZ.jsx)("div", {
-         className: gZ()("LobbyManageRuleInput", {
-           LobbyManageRuleInputWide: pZ
+       const {
+         fingerprint: kh
+       } = hh.clientErrorKey(bh, Bh, xh);
+       return {
+         errorKind: bh,
+         fingerprint: kh,
+         dedupe: kh
+       }
+     }
+ 
+     function Hh(hh, bh, Bh, xh) {
+       return null === vh ? xh ? (oh(), Th(null, hh, bh, Bh)) : null : Th(vh, hh, bh, Bh)
+     }
+     async function th(hh, bh, Bh) {
+       let Vh;
+       const kh = new Promise((hh => {
+ ... (256 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L125-L135` → after: `L534-L538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L534-L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L534-L538) · [Before (L125-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L125-L135)

```diff
-         onBlur: uZ,
-         children: (0, MZ.jsx)(eZ.e, {
-           domRef: rZ,
-           defaultValue: fZ,
-           placeholderText: QZ,
-           ariaLabel: sZ,
-           maxLength: GZ,
-           onValueChange: ZZ => {
-             KZ.current = ZZ
-           },
-           onEnter: uZ
+         plain: xh("webgl2", {
+           antialias: !1
+         }),
+         webgl1: xh("webgl", {
+           antialias: !1
```

#### 10. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L137` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L540) · [Before (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L137)

```diff
-       })
+       }
```

#### 11. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L139-L144` → after: `L542-L585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L542-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L542-L585) · [Before (L139-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L139-L144)

```diff
-     const tZ = ["mod", "coOwner"],
-       iZ = {
-         coOwner: "lobbyManage:roleCanCoOwner",
-         mod: "lobbyManage:roleCanMod",
-         coder: "lobbyManage:roleCanCoder",
-         builder: "lobbyManage:roleCanBuilder"
+     var Tb = Bh(42476),
+       Hb = Bh(42224),
+       tb = Bh(42485),
+       fb = Bh(6751),
+       Xb = Bh(42494),
+       Kb = Bh(42221),
+       mb = Bh(42001),
+       wb = Bh(42500);
+     const lb = "[bloxd-wasm-client]",
+       Cb = "coreErrors",
+       ib = "wasmLoad",
+       Yb = "join",
+       Qb = "leave",
+       Lb = "modelFeed",
+       pb = "modelWorkerPool",
+       db = "textureNames",
+ ... (28 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L147-L148` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L588) · [Before (L147-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L147-L148)

```diff
-     function HZ(ZZ) {
-       var fZ, QZ, GZ, pZ;
+     function rb(hh, bh, Bh, xh) {
```

#### 13. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L150-L156` → after: `L590-L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L590-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L590-L592) · [Before (L150-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L150-L156)

```diff
-         name: yZ,
-         place: NZ,
-         openedIn: gZ,
-         isYou: CZ,
-         manage: vZ,
-         hiddenNames: uZ,
-         zIndex: qZ
+         backend: Vh,
+         adPreload: kh,
+         coreRecycles: Oh
```

#### 14. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L159-L176` → after: `L595-L612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L595-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L595-L612) · [Before (L159-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L159-L176)

```diff
-         t: zZ,
-         selectedLanguage: LZ
-       } = (0, IZ.J)(), [eZ, dZ] = (0, aZ.useState)(null), {
-         state: EZ
-       } = vZ, HZ = `player:${yZ}`, PZ = (0, oZ.h)(NZ, null !== EZ.gamemodes), UZ = vZ.statusOf(HZ), kZ = vZ.isPending(HZ), VZ = (0, rZ.g)(), DZ = Date.now(), YZ = ZZ => {
-         var fZ, QZ;
-         return null !== (fZ = null === (QZ = (ZZ => EZ.roles.find((fZ => fZ.role === ZZ)))(ZZ)) || void 0 === QZ ? void 0 : QZ.label) && void 0 !== fZ ? fZ : ZZ
-       }, OZ = ZZ => {
-         const fZ = iZ[ZZ];
-         return void 0 === fZ ? void 0 : zZ(fZ)
-       }, FZ = "here" === NZ.section || "away" === NZ.section ? NZ.player : null, TZ = null !== (fZ = VZ.get("role")) && void 0 !== fZ ? fZ : null === FZ || void 0 === FZ ? void 0 : FZ.role, RZ = "here" === NZ.section ? NZ.player.id : null, mZ = (0, cZ.b)(yZ), lZ = null === RZ ? n … [truncated]
-         vZ.send(...arguments)
-       }, wZ = (ZZ, fZ) => {
-         VZ.hold("role", ZZ, vZ.send({
-           type: "setRole",
-           name: yZ,
- ... (2 more removed lines; see GitHub link above)
+         kind: Zh,
+         code: Rh,
+         site: nh,
+         fatal: Wh,
+         details: Th
+       } = hh;
+       if (!Wh)
+         if (null === xh || (0, oh.e)(xh.errorKind) || yb.has(xh.dedupe)) {
+           if (Gb >= eb) return;
+           Gb++
+         } else yb.add(xh.dedupe);
+       const Hh = {
+         ...Th,
+         kind: Zh,
+         code: Rh,
+         site: nh,
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L178-L352` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L614) · [Before (L178-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L178-L352)

```diff
-       let jZ = null;
-       if ("ban" === (null === eZ || void 0 === eZ ? void 0 : eZ.kind)) jZ = zZ("lobbyManageEntry:banConfirm", {
-         playerName: yZ
-       });
-       else if ("role" === (null === eZ || void 0 === eZ ? void 0 : eZ.kind)) {
-         var BZ;
-         jZ = `${zZ("lobbyManage:roleConfirm",{playerName:yZ,role:YZ(eZ.role)})} ${null!==(BZ=OZ(eZ.role))&&void 0!==BZ?BZ:""}`
-       } else if (UZ) jZ = (0, MZ.jsx)(XZ, {
-         status: UZ
-       });
-       else if (CZ) jZ = zZ("lobbyManage:you");
-       else if ("here" === NZ.section) "none" === NZ.player.role && DZ - NZ.player.at < 6e5 && (jZ = (0, SZ.f)(zZ, LZ.code, "lobbyManage:joinedAgo", NZ.player.at, DZ));
-       else if ("away" === NZ.section) {
-         if (NZ.player.at > 0) {
-           const ZZ = "kicked" === NZ.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
-           jZ = (0, SZ.f)(zZ, LZ.code, ZZ, NZ.player.at, DZ)
- ... (159 more removed lines; see GitHub link above)
+       kh && (Hh.adPreload = "true"), Oh > 0 && (Hh.coreRecycles = String(Oh)), null !== xh && (Hh.errorKind = xh.errorKind, Hh.fingerprint = xh.fingerprint), bh instanceof Error && "string" === typeof bh.stack && (Hh.causeStack = bh.stack.slice(0, 2e3)), (0, vh.hC)(KB(hh, bh), Hh … [truncated]
```

#### 16. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L354` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L616) · [Before (L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L354)

```diff
-     var PZ = QZ(6073);
+     let Ub = Pb;
```

#### 17. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L357-L479` → after: `L619-L620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L619-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L619-L620) · [Before (L357-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L357-L479)

```diff
-       var fZ, QZ, sZ, GZ;
-       let {
-         manage: pZ,
-         focusRequest: yZ,
-         onFocused: rZ
-       } = ZZ;
-       const {
-         t: NZ
-       } = (0, IZ.J)(), gZ = (0, qZ.i)("players"), CZ = (0, qZ.i)("hiddenPlayerNames"), vZ = (0, aZ.useRef)(null), {
-         state: uZ
-       } = pZ, nZ = null === gZ.localId ? null : null !== (fZ = null === (QZ = gZ.byId[gZ.localId]) || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : null, [JZ] = (0, aZ.useState)((() => (0, oZ.q)(uZ, nZ))), cZ = (0, oZ.m)(JZ, uZ, nZ), [bZ, AZ] = (0, aZ.useState)(!1), W … [truncated]
-       (0, aZ.useEffect)((() => {
-         var ZZ, fZ;
-         if (null === yZ) return;
-         const QZ = null === (ZZ = vZ.current) || void 0 === ZZ ? void 0 : ZZ.querySelector(`[data-lobby-manage-row="${CSS.escape(yZ.name)}"]`);
-         null === QZ || void 0 === QZ || QZ.scrollIntoView({
- ... (107 more removed lines; see GitHub link above)
+       const bh = Ub;
+       return Ub = hh, bh
```

#### 18. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L481-L488` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L622) · [Before (L481-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L481-L488)

```diff
-     var kZ = QZ(8518),
-       VZ = QZ(42946),
-       DZ = QZ(42967),
-       YZ = QZ(42958),
-       OZ = QZ(42951),
-       FZ = QZ(3115),
-       TZ = QZ(42979),
-       RZ = QZ(42984);
+     let Mb = () => {};
```

#### 19. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L491-L493` → after: `L625-L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L625-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L625-L702) · [Before (L491-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L491-L493)

```diff
-       const fZ = new Set;
-       for (const QZ of ZZ) fZ.add(QZ.toLowerCase());
-       return fZ
+       const bh = Mb;
+       return Mb = hh, bh
+     }
+     let ub = "unpicked",
+       hB = !1,
+       bB = 0;
+ 
+     function BB(hh) {
+       ub = hh
+     }
+ 
+     function xB(hh) {
+       hB = hh
+     }
+ 
+     function VB(hh) {
+ ... (62 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L508-L521` → after: `L708-L743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L708-L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L708-L743) · [Before (L508-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L508-L521)

```diff
-         t: CZ,
-         selectedLanguage: KZ
-       } = (0, IZ.J)(), vZ = (0, AZ.k)(), uZ = (0, qZ.i)("players"), hZ = null === uZ.localId ? null : null !== (fZ = null === (QZ = uZ.byId[uZ.localId]) || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : null, oZ = (0, aZ.useMemo)((() => (0, OZ.l)(vZ.friends, GZ, sZ.her … [truncated]
-         let {
-           refused: fZ,
-           listed: QZ,
-           here: aZ,
-           friends: sZ,
-           excluded: GZ
-         } = ZZ;
-         const pZ = mZ(GZ),
-           yZ = ZZ => ZZ.filter((ZZ => {
-             const fZ = ZZ.toLowerCase();
-             return !pZ.has(fZ) && (pZ.add(fZ), !0)
+         kind: Vh,
+         code: kh,
+         site: Oh,
+         fatal: vh,
+         message: Rh,
+         error: nh
+       } = hh, oh = !1 !== hh.toTransport && !vB.has(Vh), Wh = !vh && oh && !ZB.has(Vh), Th = {
+         kind: Vh,
+         code: kh,
+         site: Oh,
+         fatal: vh,
+         message: Rh,
+         details: null !== (bh = hh.details) && void 0 !== bh ? bh : {}
+       };
+       void 0 !== hh.countContext && (Th.countContext = hh.countContext);
+       const Hh = `${kh}@${Oh}${void 0===hh.instance?"":`#${hh.instance}`}${vh?"!":""}`,
+ ... (20 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L523-L607` → after: `L745-L806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L745-L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L745-L806) · [Before (L523-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L523-L607)

```diff
-         return {
-           added: [],
-           refused: yZ(fZ),
-           listed: yZ(QZ),
-           suggested: yZ([...aZ, ...sZ])
-         }
-       }({
-         refused: sZ.refused.map((ZZ => ZZ.name)),
-         listed: pZ,
-         here: sZ.here.map((ZZ => ZZ.name)),
-         friends: oZ.flatMap((ZZ => "here" === ZZ.place ? [] : [ZZ.friend.name])),
-         excluded: [...null === hZ ? [] : [hZ], ...[...sZ.here, ...sZ.away].flatMap((ZZ => "none" === ZZ.role || (0, OZ.n)(pZ, ZZ.name) ? [] : [ZZ.name]))]
-       }), [WZ] = (0, aZ.useState)(cZ), [LZ, eZ] = (0, aZ.useState)([]), EZ = function(ZZ, fZ, QZ) {
-         const aZ = mZ(QZ),
-           sZ = mZ([...QZ, ...ZZ.refused, ...ZZ.listed, ...ZZ.suggested]),
-           GZ = QZ => [...ZZ[QZ].filter((ZZ => !aZ.has(ZZ.toLowerCase()))), ...fZ[QZ].filter((ZZ => {
- ... (69 more removed lines; see GitHub link above)
+           const Hh = OB[vh],
+             th = null !== (kh = null !== (Oh = kB[vh]) && void 0 !== Oh ? Oh : Hh) && void 0 !== kh ? kh : null;
+           Vh || null === th || wB((async () => {
+             const {
+               reportCappedWasmFailure: bh,
+               reportUncappedWasmFailure: xh,
+               reportWasmFailure: Vh
+             } = await Bh.e(304).then((() => Bh(41994))), kh = ZB.has(vh) ? xh : void 0 === Hh ? Vh : bh, Oh = function(hh) {
+               let {
+                 kind: bh,
+                 site: Bh,
+                 fatal: xh,
+                 details: Vh,
+                 countContext: kh
+               } = hh;
+               if ("crash" !== bh) return kh;
+ ... (46 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L610-L631` → after: `L809-L3372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L809-L3372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L809-L3372) · [Before (L610-L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L610-L631)

```diff
-     function xZ(ZZ) {
-       let {
-         manage: fZ,
-         listing: QZ
-       } = ZZ;
-       const {
-         t: aZ
-       } = (0, IZ.J)(), GZ = (ZZ, QZ) => ((0, sZ.reportAnalyticsClick)({
-         id: "lobby_manage.set_listing",
-         value: ZZ
-       }), fZ.send({
-         type: "setListing",
-         field: ZZ,
-         value: QZ
-       }, `listing:${ZZ}`)), pZ = ZZ => {
-         const QZ = fZ.statusOf(`listing:${ZZ}`);
- ... (6 more removed lines; see GitHub link above)
+     function iB(hh, bh) {
+       aB("render_lost", (async () => {
+         const [{
+           reportClientError: xh
+         }, {
+           CAPPED_COUNTS_VISIT_CAP: Vh
+         }] = await Promise.all([Promise.resolve().then((() => Bh(2419))), Bh.e(304).then((() => Bh(41994)))]);
+         xh("render_lost", bh, hh, !0, Vh)
+       }))
+     }
+ 
+     function YB(hh, bh) {
+       const {
+         noGraphics: xh
+       } = hh;
+       if (void 0 === xh) return;
+ ... (2548 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L633-L671` → after: `L3374-L3376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3374-L3376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3374-L3376) · [Before (L633-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L633-L671)

```diff
-       return (0, MZ.jsxs)(PZ.e, {
-         className: "LobbyManageBox LobbyManageListing",
-         children: [(0, MZ.jsx)(zZ.i, {
-           label: aZ("lobbyManage:inWorldsList")
-         }), (0, MZ.jsxs)("div", {
-           className: "LobbyManageRuleRow",
-           children: [(0, MZ.jsx)("div", {
-             className: "SliderText",
-             children: aZ("lobbyManage:description")
-           }), (0, MZ.jsx)(EZ, {
-             value: QZ.description,
-             ariaLabel: aZ("lobbyManage:description"),
-             wide: !0,
-             onSave: ZZ => GZ("description", ZZ)
-           })]
-         }), pZ("description"), (0, MZ.jsxs)("div", {
- ... (23 more removed lines; see GitHub link above)
+ 
+     function lh(hh, bh) {
+       return hh !== Vh.G.RenderInternal ? null : bh === Kh ? "recovered" : bh === mh ? "failed" : null
```

#### 24. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L674-L716` → after: `L3379-L3380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3379-L3380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3379-L3380) · [Before (L674-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L674-L716)

```diff
-     function wZ(ZZ) {
-       let {
-         value: fZ,
-         ariaLabel: QZ,
-         onSave: sZ
-       } = ZZ;
-       const GZ = (0, aZ.useRef)(null),
-         pZ = (0, aZ.useRef)({
-           value: fZ,
-           onSave: sZ
-         });
-       pZ.current = {
-         value: fZ,
-         onSave: sZ
-       };
-       const yZ = (0, aZ.useRef)(null),
- ... (27 more removed lines; see GitHub link above)
+     function Ch(hh, bh) {
+       return void 0 !== hh && null !== bh && hh.includes("model code") ? `${bh} pack: ${hh}` : hh
```

#### 25. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L720-L734` → after: `L3384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3384) · [Before (L720-L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L720-L734)

```diff
-       let {
-         manage: fZ
-       } = ZZ;
-       const {
-         lobbyName: QZ,
-         shownLobbyName: aZ
-       } = (0, qZ.i)("connectedGame");
-       return fZ.state.you.canSetVisibility && null !== QZ ? (0, MZ.jsx)(Zf, {
-         manage: fZ,
-         lobbyName: QZ,
-         worldCode: null !== aZ && void 0 !== aZ ? aZ : QZ
-       }, QZ) : (0, MZ.jsx)(ff, {
-         manage: fZ,
-         lobbyName: null !== QZ && void 0 !== QZ ? QZ : ""
-       })
+       return "recovered" === hh ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
```

#### 26. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L738` → after: `L3415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3415) · [Before (L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L738)

```diff
-       return ZZ.map((ZZ => ZZ.toLowerCase())).sort().join(",")
+       return hh >>> 8 & 15
```

#### 27. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L743-L881` → after: `L3420-L3428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3420-L3428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3420-L3428) · [Before (L743-L881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L743-L881)

```diff
-       let {
-         manage: QZ,
-         lobbyName: GZ,
-         worldCode: pZ
-       } = ZZ;
-       const {
-         t: yZ
-       } = (0, IZ.J)(), {
-         settings: rZ,
-         loading: NZ,
-         change: gZ,
-         retry: CZ,
-         refresh: KZ
-       } = (0, VZ.m)(GZ), uZ = (0, AZ.k)(), {
-         state: qZ
-       } = QZ, oZ = (0, aZ.useRef)(rZ);
- ... (123 more removed lines; see GitHub link above)
+       return null !== (bh = xh.Bc[hh - 1]) && void 0 !== bh ? bh : null
+     }
+ 
+     function ah(hh, bh) {
+       if (hh !== Vh.G.RenderSerialLinks || (255 & bh) !== Lh) return null;
+       const Bh = Jh(bh);
+       if (0 === Bh) return "twins_on";
+       const xh = Sh(Bh);
+       return null === xh ? null : `twins_off_${xh}`
```

#### 28. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L886-L952` → after: `L3433-L3434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3433-L3434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3433-L3434) · [Before (L886-L952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L886-L952)

```diff
-       let {
-         manage: QZ,
-         lobbyName: aZ
-       } = ZZ;
-       const {
-         t: GZ
-       } = (0, IZ.J)(), {
-         state: pZ
-       } = QZ, yZ = (0, rZ.g)(), NZ = null !== (fZ = pZ.whitelist) && void 0 !== fZ ? fZ : [];
-       return (0, MZ.jsxs)("div", {
-         className: "LobbyManagePage",
-         children: [(0, MZ.jsxs)(PZ.e, {
-           className: "LobbyManageBox",
-           children: [(0, MZ.jsx)(zZ.i, {
-             label: GZ("worldSocial:whoCanJoin")
-           }), (0, MZ.jsx)("div", {
- ... (51 more removed lines; see GitHub link above)
+       const Bh = null === (bh = /\(([A-Za-z0-9_.:+-]{1,64}) \d+ ms\)$/.exec(null !== hh && void 0 !== hh ? hh : "")) || void 0 === bh ? void 0 : bh[1];
+       return null !== Bh && void 0 !== Bh ? Bh : null
```

#### 29. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L954-L1066` → after: `L3436-L3454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3436-L3454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3436-L3454) · [Before (L954-L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L954-L1066)

```diff
-     var Qf = QZ(10927),
-       af = QZ(1794);
-     const sf = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
-     const Gf = (0, aZ.memo)((function(ZZ) {
-       var fZ;
-       let {
-         rule: QZ,
-         value: aZ,
-         status: sZ,
-         pending: GZ,
-         hiddenNames: pZ,
-         YF: yZ,
-         onAction: rZ
-       } = ZZ;
-       const {
-         t: NZ
- ... (97 more removed lines; see GitHub link above)
+     const gh = {
+         11: "none read after view",
+         12: "some read after view"
+       },
+       Fh = {
+         1: "view waited drained",
+         2: "view waited capped",
+         3: "none after view",
+         4: "some after view",
+         5: "no wait no clock",
+         6: "no wait parallel links",
+         7: "view shown unheld",
+         ...gh,
+         ...Ih,
+         [ph]: "underwater twins tripped"
+       },
+ ... (3 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1068-L1118` → after: `L3456-L3457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3456-L3457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3456-L3457) · [Before (L1068-L1118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1068-L1118)

```diff
-     function pf(ZZ) {
-       let {
-         names: fZ,
-         pending: QZ,
-         onAction: sZ
-       } = ZZ;
-       const {
-         t: GZ
-       } = (0, IZ.J)(), pZ = (0, aZ.useRef)(null), [yZ, rZ] = (0, aZ.useState)(""), NZ = () => {
-         const ZZ = yZ.trim();
-         "" !== ZZ && (sZ(ZZ, "add"), pZ.current && (pZ.current.value = ""), rZ(""))
-       };
-       return (0, MZ.jsxs)("div", {
-         className: "LobbyManageNames",
-         children: [fZ.map((ZZ => (0, MZ.jsxs)("div", {
-           className: "LobbyManageName",
- ... (35 more removed lines; see GitHub link above)
+     function ch(hh, bh, Bh) {
+       return hh === Vh.G.RenderSerialLinks && (bh & (1 << zh) - 1) === Bh ? bh >>> zh : null
```

#### 31. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1129-L1146` → after: `L3461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3461) · [Before (L1129-L1146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1129-L1146)

```diff
-       return yf.map((QZ => {
-         let {
-           group: aZ,
-           title: sZ
-         } = QZ;
-         const GZ = ZZ.filter((ZZ => ZZ.group === aZ && void 0 === ZZ.parent)).map((QZ => {
-           const aZ = !0 === fZ(QZ) ? ZZ.filter((ZZ => ZZ.parent === QZ.key)) : [];
-           return {
-             rule: QZ,
-             children: aZ
-           }
-         }));
-         return {
-           group: aZ,
-           title: sZ,
-           items: GZ
- ... (2 more removed lines; see GitHub link above)
+       return hh === Vh.G.RenderSerialLinks && (255 & bh) === ph
```

#### 32. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1149-L1161` → after: `L3464-L3465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3464-L3465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3464-L3465) · [Before (L1149-L1161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1149-L1161)

```diff
-     function Nf(ZZ) {
-       return ZZ.flatMap((ZZ => {
-         let {
-           items: fZ
-         } = ZZ;
-         return fZ.flatMap((ZZ => {
-           let {
-             rule: fZ,
-             children: QZ
-           } = ZZ;
-           return [fZ, ...QZ]
-         }))
-       }))
+     function jh(hh, bh) {
+       return hh === Vh.G.RenderSerialLinks && (void 0 !== Ih[255 & bh] || null !== ch(hh, bh, sh) || null !== ch(hh, bh, qh))
```

#### 33. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1164-L1244` → after: `L3473-L3474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3473-L3474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3473-L3474) · [Before (L1164-L1244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1164-L1244)

```diff
-     function gf(ZZ) {
-       let {
-         manage: fZ,
-         rowsShown: QZ
-       } = ZZ;
-       const {
-         t: GZ
-       } = (0, IZ.J)(), pZ = (0, qZ.i)("hiddenPlayerNames"), {
-         rules: yZ
-       } = fZ.state, NZ = (0, rZ.g)(), gZ = ZZ => {
-         const fZ = NZ.get(ZZ.key);
-         return void 0 === fZ ? ZZ.value : fZ
-       }, CZ = rf(yZ, gZ), [KZ] = (0, aZ.useState)((() => Nf(CZ).map((ZZ => ZZ.key)))), vZ = QZ === 1 / 0 ? null : new Set(KZ.slice(0, QZ)), uZ = ZZ => null === vZ || vZ.has(ZZ.key), {
-         hold: hZ
-       } = NZ, oZ = (0, aZ.useCallback)(((ZZ, QZ) => {
-         (0, sZ.reportAnalyticsClick)({
- ... (65 more removed lines; see GitHub link above)
+     function Gh(hh, bh) {
+       return hh === Vh.G.RenderSerialLinks && void 0 !== gh[bh]
```

#### 34. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1249-L1268` → after: `L3477-L3478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3477-L3478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3477-L3478) · [Before (L1249-L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1249-L1268)

```diff
-     function Kf(ZZ) {
-       let {
-         sectionRef: fZ,
-         held: QZ,
-         heading: aZ,
-         children: sZ
-       } = ZZ;
-       return (0, MZ.jsxs)("section", {
-         ref: fZ,
-         className: "ScrollSection",
-         "data-pad-initial-area": QZ || void 0,
-         children: [aZ && (0, MZ.jsx)("div", {
-           className: "ScrollSectionHeading",
-           "data-pad-focusable": QZ || void 0,
-           "data-pad-unavailable": QZ || void 0,
-           children: (0, MZ.jsx)(zZ.i, {
- ... (4 more removed lines; see GitHub link above)
+     function yh(hh, bh) {
+       return hh === Vh.G.RenderInternal && (bh >>> 8 & 255) === Wh
```

#### 35. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1317-L1328` → after: `L3481-L3482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3481-L3482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3481-L3482) · [Before (L1317-L1328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1317-L1328)

```diff
-     function hf(ZZ) {
-       let {
-         page: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, IZ.J)(), aZ = uf[fZ];
-       return (0, MZ.jsxs)(MZ.Fragment, {
-         children: [(0, MZ.jsx)(KZ.d, {
-           name: aZ.icon
-         }), " ", QZ(aZ.title)]
-       })
+     function Ph(hh, bh) {
+       return hh === Vh.G.RenderInternal && (bh >>> 8 & 255) === Th
```

#### 36. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1331` → after: `L3485-L3497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3485-L3497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3485-L3497) · [Before (L1331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1331)

```diff
-     function of(ZZ) {
+     function rh(hh, bh) {
+       return hh === Vh.G.RenderSerialLinks && void 0 !== eh[15 & bh]
+     }
+     const Uh = {
+       1280: "invalid enum",
+       1281: "invalid value",
+       1282: "invalid operation",
+       1285: "out of memory",
+       1286: "invalid framebuffer operation",
+       37442: "context lost"
+     };
+ 
+     function Ah(hh, bh) {
```

#### 37. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1333-L1424` → after: `L3499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3499) · [Before (L1333-L1424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1333-L1424)

```diff
-       const {
-         t: QZ
-       } = (0, IZ.J)(), {
-         pages: GZ,
-         landing: pZ
-       } = ZZ, yZ = (0, aZ.useRef)(null), rZ = (0, aZ.useRef)(null), NZ = (0, aZ.useRef)(null), [KZ] = (0, aZ.useState)(null !== (fZ = null === pZ || void 0 === pZ ? void 0 : pZ.page) && void 0 !== fZ ? fZ : null), vZ = null !== KZ && GZ.includes(KZ) ? [KZ, ...GZ.filter((ZZ => ZZ  … [truncated]
-         const fZ = Nf(rf(ZZ.manage.state.rules, (ZZ => ZZ.value)));
-         return Math.max(1, Math.ceil(fZ.length / qf))
-       })), zZ = vZ.flatMap((ZZ => "rules" === ZZ ? Array(qZ).fill(ZZ) : [ZZ])), hZ = function(ZZ, fZ) {
-         const [QZ, sZ] = (0, aZ.useState)(ZZ), GZ = QZ >= fZ;
-         return GZ && QZ !== 1 / 0 && sZ(1 / 0), (0, aZ.useLayoutEffect)((() => {
-           if (GZ) return;
-           let ZZ = !0;
-           return (0, uZ.c)().then((() => {
-             ZZ && sZ((ZZ => ZZ + 1))
-           })), () => {
- ... (76 more removed lines; see GitHub link above)
+       return null !== (Bh = hh[bh]) && void 0 !== Bh ? Bh : (0, Oh.b)(bh)
```

#### 38. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1427-L1430` → after: `L3502-L3619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3502-L3619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3502-L3619) · [Before (L1427-L1430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1427-L1430)

```diff
-     function nf(ZZ) {
-       return void 0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.page) ? null : {
-         page: ZZ.page,
-         seq: ZZ.seq
+     function Mh() {
+       return (0, Oh.b)((0, kh.e)())
+     }
+ 
+     function Eh(hh, bh) {
+       switch (hh) {
+         case Vh.G.RenderSceneRowNotDrawn:
+           return {
+             words: ` ${Ah(Yh,bh)}`, instance: String(bh), group: String(hh)
+           };
+         case Vh.G.RenderChunkMeshNotDrawn: {
+           const Bh = 0 === (128 & bh) ? "" : " shortage",
+             xh = bh >>> 8;
+           return {
+             words: ` ${Ah(Qh,127&bh)}${Bh}${0===xh?"":` kind ${(0,Oh.b)(xh)}`}`,
+             instance: String(bh),
+ ... (102 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1436-L1460` → after: `L3627-L3638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3627-L3638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3627-L3638) · [Before (L1436-L1460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1436-L1460)

```diff
-         leaderboard: fZ
-       } = ZZ;
-       const QZ = (0, rZ.e)(),
-         NZ = (0, yZ.j)((0, GZ.d)()),
-         gZ = (0, pZ.k)(),
-         [IZ, CZ] = (0, aZ.useState)((() => nf(gZ))),
-         [KZ, vZ] = (0, aZ.useState)(null);
-       return (0, aZ.useEffect)((() => {
-         null === gZ && (0, sZ.reportAnalyticsClick)({
-           id: "lobby_manage.open",
-           value: "menu_tab"
-         })
-       }), []), (0, aZ.useEffect)((() => {
-         null !== gZ && (CZ((ZZ => (null === ZZ || void 0 === ZZ ? void 0 : ZZ.seq) === gZ.seq ? ZZ : nf(gZ))), void 0 !== gZ.focusName && "players" === gZ.page ? vZ({
-           name: gZ.focusName,
-           seq: gZ.seq
- ... (9 more removed lines; see GitHub link above)
+         group: bh,
+         instance: Bh
+       } = hh, xh = hb.get(bh);
+       return void 0 === xh && (xh = [], hb.set(bh, xh)), !xh.includes(Bh) && (xh.length >= uh || (xh.push(Bh), !1))
+     }
+ 
+     function Bb() {
+       return hb.size > 0
+     }
+ 
+     function xb() {
+       hb.clear()
```

#### 40. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1463` → after: `L3641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3641) · [Before (L1463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1463)

```diff
-   42838: (ZZ, fZ, QZ) => {
+   42410: (hh, bh, Bh) => {
```

#### 41. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1465-L1466` → after: `L3643-L3644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3643-L3644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3643-L3644) · [Before (L1465-L1466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1465-L1466)

```diff
-       e: () => gZ,
-       h: () => rZ
+       b: () => Lh,
+       f: () => Nh
```

#### 42. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1468-L1472` → after: `L3646-L3693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3646-L3693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3646-L3693) · [Before (L1468-L1472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1468-L1472)

```diff
-     var aZ = QZ(1937),
-       sZ = QZ(2671),
-       GZ = QZ(2637);
-     const pZ = 1e4;
-     let yZ = 0;
+     var xh = Bh(6316),
+       Vh = Bh(6322),
+       kh = Bh(2329),
+       Oh = Bh(23),
+       vh = Bh(7197),
+       Zh = Bh(6256),
+       Rh = Bh(933),
+       nh = Bh(34),
+       oh = (Bh(6290), Bh(6298));
+     const Wh = "lowFullModelDraw";
+ 
+     function Th() {
+       const hh = (0, Rh.x)(),
+         bh = null === hh ? void 0 : function(hh) {
+           return "adreno_6" === hh ? (0, oh.f)() ? .1 : 1 : "adreno_7" === hh ? .1 : void 0
+         }(hh);
+ ... (32 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1475-L1497` → after: `L3696-L3697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3696-L3697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3696-L3697) · [Before (L1475-L1497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1475-L1497)

```diff
-       const fZ = ++yZ;
-       return new Promise((QZ => {
-         const yZ = fZ => {
-             rZ(), clearTimeout(NZ), !1 === (null === fZ || void 0 === fZ ? void 0 : fZ.ok) && (0, aZ.reportAnalyticsClick)({
-               id: "lobby_manage.refused",
-               value: ZZ.type
-             }), QZ(fZ)
-           },
-           rZ = sZ.c.subscribe("lobbyManage", (ZZ => {
-             const QZ = function(ZZ, fZ) {
-               var QZ;
-               return null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.results.find((ZZ => ZZ.requestId === fZ))) && void 0 !== QZ ? QZ : null
-             }(ZZ, fZ);
-             null !== QZ && yZ(QZ)
-           })),
-           NZ = setTimeout((() => {
- ... (7 more removed lines; see GitHub link above)
+       var bh;
+       return null !== (bh = hh.harnessPolicy) && void 0 !== bh ? bh : dh
```

#### 44. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1504-L1505` → after: `L3701-L3747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3701-L3747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3701-L3747) · [Before (L1504-L1505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1504-L1505)

```diff
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rZ;
-         this.onChange = ZZ, this.sendAction = fZ, this.pending = new Map, this.statuses = new Map
+         this.deps = hh, this.pagePack = void 0, this.loaded = null, this.policy = dh, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this. … [truncated]
+           status: "none"
+         }))).then((async hh => (this.loaded = hh, "active" === hh.status && (this.handOverToPreviews(hh.pack, Ih(hh)), this.policy = await this.homePolicy(hh), this.handOver()), hh)))
+       }
+       async join(hh) {
+         this.leave();
+         const bh = this.game,
+           [Bh, kh] = await Promise.all([this.pagePack, this.policyOf(hh)]);
+         if (bh !== this.game || "none" === Bh.status || ph) return null;
+         const Oh = "active" === Bh.status ? (0, xh.o)(Bh.pack, kh) : (0, Vh.p)(Bh.variants, kh);
+         if (Oh && "active" === Bh.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
+         if (Oh) {
+           const hh = this.cantRun(Bh, kh);
+           if (null !== hh) return hh
+         } else if ("blocked" === Bh.status || null === this.packCore()) return null;
+         return this.policy = kh, this.handOver(), Oh && this.refused ? Qh : (this.joined = !0, this.offInThisGame = !Oh, null)
+ ... (31 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1507` → after: `L3749-L3757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3749-L3757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3749-L3757) · [Before (L1507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1507)

```diff
-       send(ZZ, fZ, QZ) {
+       reachInJoinedGame() {
+         const hh = this.codeInJoinedGame();
+         return null === hh ? null : (0, mh.e)(hh, this.policy)
+       }
+       implInJoinedGame() {
+         const hh = this.codeInJoinedGame();
+         return null === hh ? null : (0, mh.b)(hh)
+       }
+       codeInJoinedGame() {
```

#### 46. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1509-L1524` → after: `L3759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3759) · [Before (L1509-L1524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1509-L1524)

```diff
-         return this.statuses.delete(fZ), this.pending.set(fZ, (null !== (aZ = this.pending.get(fZ)) && void 0 !== aZ ? aZ : 0) + 1), this.sendAction(ZZ).then((ZZ => {
-           var aZ;
-           const sZ = null !== ZZ && void 0 !== ZZ ? ZZ : {
-               requestId: -1,
-               ok: !1,
-               message: NZ
-             },
-             GZ = (null !== (aZ = this.pending.get(fZ)) && void 0 !== aZ ? aZ : 1) - 1;
-           GZ > 0 ? this.pending.set(fZ, GZ) : this.pending.delete(fZ);
-           const pZ = !sZ.ok || sZ.message.length > 0 ? sZ.message : null === QZ ? null : [QZ];
-           return null !== pZ && this.statuses.set(fZ, {
-             ok: sZ.ok,
-             text: pZ,
-             until: Date.now() + 4e3
-           }), this.onChange(), sZ
-         }))
+         return this.runsInJoinedGame() && "active" === (null === (hh = this.loaded) || void 0 === hh ? void 0 : hh.status) ? this.loaded.pack : null
```

#### 47. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1526-L1530` → after: `L3761-L3762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3761-L3762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3761-L3762) · [Before (L1526-L1530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1526-L1530)

```diff
-       show(ZZ, fZ) {
-         this.statuses.set(ZZ, {
-           ...fZ,
-           until: Date.now() + 4e3
-         }), this.onChange()
+       couldntRunInJoinedGame() {
+         return this.couldntRun
```

#### 48. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1532-L1533` → after: `L3764-L3770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3764-L3770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3764-L3770) · [Before (L1532-L1533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1532-L1533)

```diff
-       expire(ZZ) {
-         for (const [fZ, QZ] of this.statuses) QZ.until <= ZZ && this.statuses.delete(fZ)
+       playable() {
+         if (this.joined && !this.playing)
+           if (this.playing = !0, this.failedWhileJoining) this.fail(Qh);
+           else {
+             null !== this.couldntRun ? this.notify(vh.c, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
+             for (const [hh, bh] of this.fallbackPolicies) bh.has(this.policy) && this.notifyFallback(hh)
+           }
```

#### 49. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1535-L1541` → after: `L3772-L3773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3772-L3773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3772-L3773) · [Before (L1535-L1541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1535-L1541)

```diff
-       nextDeadline() {
-         let ZZ = null;
-         for (const QZ of this.statuses.values()) {
-           var fZ;
-           ZZ = Math.min(null !== (fZ = ZZ) && void 0 !== fZ ? fZ : 1 / 0, QZ.until)
-         }
-         return ZZ
+       leave() {
+         this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
```

#### 50. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1543-L1547` → after: `L3775-L3797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3775-L3797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3775-L3797) · [Before (L1543-L1547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1543-L1547)

```diff
-       statusOf(ZZ, fZ) {
-         const QZ = this.statuses.get(ZZ);
-         return !QZ || QZ.until <= fZ ? null : {
-           ok: QZ.ok,
-           text: QZ.text
+       coreErrors(hh) {
+         for (const {
+             code: bh,
+             detail: Bh
+           }
+           of hh) {
+           if (bh !== Hh.G.RenderShaderPackNotRun) continue;
+           const hh = 255 & Bh;
+           if (null === this.deps.looks || hh === ih) switch (hh) {
+             case wh:
+               this.refused = !0, this.failed();
+               break;
+             case lh:
+               this.failedPolicies.add(this.policy), this.failed();
+               break;
+             case Ch:
+ ... (7 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1550-L1551` → after: `L3800-L3825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3800-L3825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3800-L3825) · [Before (L1550-L1551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1550-L1551)

```diff
-       isPending(ZZ) {
-         return this.pending.has(ZZ)
+       dropToClassic() {
+         if (ph) return;
+         ph = !0, this.deps.droppedToClassic();
+         const {
+           looks: hh,
+           core: bh,
+           previews: Bh
+         } = this.deps, xh = () => {
+           for (const hh of [bh, Bh]) null !== hh && hh.setShaderPack(void 0, new Uint8Array, [], new Uint32Array, 0, !1)
+         };
+         if (null === hh) return void xh();
+         (async () => {
+           for (let Bh = 1;; Bh++) try {
+             return void await hh.ensure("classic")
+           } catch (bh) {
+             if (3 === Bh) return void this.deps.warn("the default's WebGL2 look did not load: terrain waits for it", bh);
+ ... (10 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1555` → after: `L3983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3983) · [Before (L1555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1555)

```diff
-   43246: (ZZ, fZ, QZ) => {
+   42335: (hh, bh, Bh) => {
```

#### 53. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1558` → after: `L3986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3986) · [Before (L1558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1558)

```diff
-       f: () => pZ
+       e: () => kh
```

#### 54. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1560-L1561` → after: `L3988-L3999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3988-L3999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L3988-L3999) · [Before (L1560-L1561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1560-L1561)

```diff
-     var aZ = QZ(167),
-       sZ = QZ(1509);
+     var xh = Bh(8389);
+     const Vh = new Map([
+       [1, "entities"],
+       [2, "particle bursts"],
+       [3, "particle systems"],
+       [4, "particle rings"],
+       [5, "particle opts"],
+       [6, "particle updates"],
+       [7, "view model"],
+       [8, "animations"],
+       [9, "text"]
+     ]);
```

#### 55. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1563-L1568` → after: `L4001-L4003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4001-L4003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4001-L4003) · [Before (L1563-L1568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1563-L1568)

```diff
-     function GZ(ZZ, fZ, QZ) {
-       return fZ.map((fZ => {
-         if ("string" === typeof fZ) return fZ;
-         const aZ = "str" in fZ ? fZ.str : fZ;
-         return "string" === typeof aZ ? aZ : "entityName" in aZ ? aZ.entityName : "translationKey" in aZ ? ZZ(aZ.translationKey, (0, sZ.v)(aZ.params, QZ)) : ""
-       })).join("")
+     function kh(hh) {
+       const bh = Vh.get(hh >>> xh.Fd.STORE_SHIFT);
+       return void 0 === bh ? "unnamed store full" : `${bh} full at ${hh&xh.Fd.ROWS}`
```

#### 56. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1571-L1574` → after: `L4006-L4007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4006-L4007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4006-L4007) · [Before (L1571-L1574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1571-L1574)

```diff
-     function pZ(ZZ, fZ, QZ, GZ, pZ) {
-       return pZ - GZ < 6e4 ? ZZ(`${QZ}JustNow`) : ZZ(QZ, {
-         time: (0, aZ.W)((0, sZ.r)(fZ, QZ), GZ, pZ)
-       })
+     function Oh(hh) {
+       return "store " + (hh >>> xh.Fd.STORE_SHIFT)
```

#### 57. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1577` → after: `L4010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4010) · [Before (L1577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1577)

```diff
-   42843: (ZZ, fZ, QZ) => {
+   42454: (hh, bh, Bh) => {
```

#### 58. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1582-L1585` → after: `L4014-L4017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4014-L4017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4014-L4017) · [Before (L1582-L1585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1582-L1585)

```diff
-       k: () => NZ,
-       m: () => pZ,
-       o: () => aZ,
-       q: () => GZ
+       l: () => Zh,
+       n: () => Rh,
+       r: () => nh,
+       u: () => Wh
```

#### 59. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1587-L1602` → after: `L4019-L4025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4019-L4025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4019-L4025) · [Before (L1587-L1602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1587-L1602)

```diff
-     const aZ = 2;
- 
-     function sZ(ZZ, fZ, QZ) {
-       const aZ = ZZ.filter((ZZ => ZZ.name !== fZ)),
-         sZ = aZ.filter((ZZ => "none" === ZZ.role)).sort(((ZZ, fZ) => fZ.at - ZZ.at)),
-         GZ = aZ.filter((ZZ => "none" !== ZZ.role)).sort(((ZZ, fZ) => QZ.indexOf(ZZ.role) - QZ.indexOf(fZ.role) || fZ.at - ZZ.at));
-       return [...ZZ.some((ZZ => ZZ.name === fZ)) && null !== fZ ? [fZ] : [], ...[...sZ, ...GZ].map((ZZ => ZZ.name))]
-     }
- 
-     function GZ(ZZ, fZ) {
-       const QZ = ZZ.banned.map((ZZ => ZZ.name)),
-         aZ = new Set(QZ);
-       return {
-         here: sZ(ZZ.here, fZ, ZZ.roles.map((ZZ => ZZ.role))),
-         away: ZZ.away.filter((ZZ => !aZ.has(ZZ.name))).map((ZZ => ZZ.name)),
-         banned: QZ
+     var xh = Bh(42076),
+       Vh = Bh(42461);
+     const kh = "atlas:",
+       Oh = 3e4;
+     class vh extends Error {
+       constructor(hh, bh) {
+         super(`fetching ${hh} answered HTTP ${bh}`), this.url = hh, this.status = bh, this.name = "TerrainTextureFetchError"
```

#### 60. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1606-L1613` → after: `L4029-L4035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4029-L4035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4029-L4035) · [Before (L1606-L1613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1606-L1613)

```diff
-     function pZ(ZZ, fZ, QZ) {
-       const aZ = new Set([...ZZ.here, ...ZZ.away, ...ZZ.banned]),
-         sZ = GZ(fZ, QZ),
-         pZ = fZ => {
-           const QZ = sZ[fZ].filter((ZZ => !aZ.has(ZZ)));
-           for (const ZZ of QZ) aZ.add(ZZ);
-           return [...ZZ[fZ], ...QZ]
-         };
+     function Zh(hh) {
+       if (!hh.startsWith(kh)) return null;
+       const bh = Number(hh.slice(kh.length));
+       return Number.isInteger(bh) && bh >= 0 ? bh : null
+     }
+     async function Rh() {
+       const hh = await Bh.e(9).then((() => Bh(40021)));
```

#### 61. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1615-L1617` → after: `L4037-L4041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4037-L4041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4037-L4041) · [Before (L1615-L1617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1615-L1617)

```diff
-         here: pZ("here"),
-         away: pZ("away"),
-         banned: pZ("banned")
+         atlasSheets: hh.blockAtlasUrls,
+         texture: bh => {
+           var Bh, xh, kh;
+           return null !== (Bh = null !== (xh = null !== (kh = hh.animatedBlockTextures[bh]) && void 0 !== kh ? kh : hh.rotatedBlockTextures[bh]) && void 0 !== xh ? xh : Vh.b[bh]) && void 0 !== Bh ? Bh : null
+         }
```

#### 62. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1620-L1637` → after: `L4044-L4066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4044-L4066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4044-L4066) · [Before (L1620-L1637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1620-L1637)

```diff
- 
-     function yZ(ZZ, fZ) {
-       const QZ = ZZ.here.find((ZZ => ZZ.name === fZ));
-       if (QZ) return {
-         section: "here",
-         player: QZ
-       };
-       const aZ = ZZ.banned.find((ZZ => ZZ.name === fZ));
-       if (aZ) return {
-         section: "banned",
-         bannedAt: aZ.at
-       };
-       const sZ = ZZ.away.find((ZZ => ZZ.name === fZ));
-       return sZ ? {
-         section: "away",
-         player: sZ
- ... (2 more removed lines; see GitHub link above)
+     async function nh(hh) {
+       const bh = new AbortController,
+         Bh = setTimeout((() => {
+           bh.abort(new DOMException(`${hh} took over ${Oh} ms`, "TimeoutError"))
+         }), Oh);
+       let xh;
+       try {
+         const Bh = await fetch(hh, {
+           signal: bh.signal
+         });
+         if (!Bh.ok) throw new vh(hh, Bh.status);
+         xh = await Bh.blob()
+       } finally {
+         clearTimeout(Bh)
+       }
+       const Vh = await createImageBitmap(xh, {
+ ... (7 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1640-L1647` → after: `L4069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4069) · [Before (L1640-L1647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1640-L1647)

```diff
-     const rZ = {
-       gamemode: !1,
-       roles: [],
-       fixedRole: null,
-       kick: !1,
-       ban: !1,
-       unban: !1
-     };
+     const oh = 8192;
```

#### 64. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1661-L1662` → after: `L4073-L4084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4073-L4084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4073-L4084) · [Before (L1661-L1662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1661-L1662)

```diff
-         player: QZ
-       } = ZZ, aZ = "here" === ZZ.section, sZ = NZ(QZ), GZ = aZ && fZ && null !== QZ.gamemode && QZ.can.gamemode;
+         width: bh,
+         height: Bh
+       } = hh, Vh = Math.max(1, Math.min(Bh, oh)), kh = (0, xh.f)(bh, Vh, {
+         willReadFrequently: !0
+       });
+       if (!kh) throw new Error("no 2D context to read the texture back");
+       kh.globalCompositeOperation = "copy";
+       const Oh = new Uint8Array(bh * Bh * 4);
+       for (let xh = 0; xh < Bh; xh += Vh) {
+         const vh = Math.min(Vh, Bh - xh);
+         kh.drawImage(hh, 0, xh, bh, vh, 0, 0, bh, vh), Oh.set(kh.getImageData(0, 0, bh, vh).data, xh * bh * 4)
+       }
```

#### 65. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1664-L1669` → after: `L4086-L4088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4086-L4088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4086-L4088) · [Before (L1664-L1669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1664-L1669)

```diff
-         gamemode: GZ,
-         roles: sZ,
-         fixedRole: 0 !== sZ.length || "none" === QZ.role && !GZ ? null : QZ.role,
-         kick: aZ && QZ.can.kick,
-         ban: QZ.can.ban,
-         unban: !1
+         width: bh,
+         height: Bh,
+         pixels: Oh
```

#### 66. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1672-L1714` → after: `L4091-L4133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4091-L4133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4091-L4133) · [Before (L1672-L1714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1672-L1714)

```diff
- 
-     function IZ(ZZ, fZ) {
-       return ZZ.here.filter((ZZ => ZZ.name !== fZ && "none" === ZZ.role && ZZ.can.kick)).length
-     }
-   },
-   43081: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => pZ,
-       g: () => yZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(4573),
-       GZ = QZ(42838);
- 
-     function pZ() {
-       const ZZ = (0, sZ.i)("lobbyManage"),
- ... (27 more removed lines; see GitHub link above)
+     async function Th(hh, bh) {
+       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nh;
+       const xh = [],
+         Vh = await Promise.all(hh.map((async hh => {
+           var Vh, Oh;
+           const vh = null !== (Vh = null === (Oh = bh.decoded) || void 0 === Oh ? void 0 : Oh.call(bh, hh)) && void 0 !== Vh ? Vh : null,
+             Rh = null === vh ? function(hh, bh) {
+               if (hh.startsWith(kh)) {
+                 var Bh;
+                 const xh = Zh(hh);
+                 return null === xh ? null : null !== (Bh = bh.atlasSheets[xh]) && void 0 !== Bh ? Bh : null
+               }
+               return bh.texture(hh)
+             }(hh, bh) : null,
+             nh = null !== vh && void 0 !== vh ? vh : null === Rh ? null : Bh(Rh);
+           if (null === nh) return xh.push({
+ ... (27 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1716-L1724` → after: `L4135-L4150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4135-L4150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4135-L4150) · [Before (L1716-L1724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1716-L1724)

```diff
-         get: fZ => ZZ.get(fZ),
-         hold: (0, aZ.useCallback)(((ZZ, QZ, aZ) => {
-           fZ((fZ => new Map(fZ).set(ZZ, QZ))), aZ.then((() => {
-             fZ((fZ => {
-               const QZ = new Map(fZ);
-               return QZ.delete(ZZ), QZ
-             }))
-           }))
-         }), [])
+         handOver: {
+           names: Oh.map((hh => {
+             let {
+               name: bh
+             } = hh;
+             return bh
+           })),
+           textures: Oh.map((hh => {
+             let {
+               texture: bh
+             } = hh;
+             return bh.pixels
+           })),
+           sizes: vh
+         },
+         failures: xh
```

#### 68. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1727-L1732` → after: `L4153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4153) · [Before (L1727-L1732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1727-L1732)

```diff
-   },
-   45070: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => sZ
-     });
-     var aZ = QZ(74);
+     const Hh = [2e3, 1e4, 3e4, 6e4, 12e4];
```

#### 69. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1734-L1755` → after: `L4155-L4170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4155-L4170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4155-L4170) · [Before (L1734-L1755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1734-L1755)

```diff
-     function sZ(ZZ) {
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
- ... (6 more removed lines; see GitHub link above)
+     function th() {}
+     class fh {
+       constructor(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hh,
+           Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
+         this.core = hh, this.retryMs = bh, this.keepBelow = Bh, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
+       }
+       async swap(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rh,
+           Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const xh = ++this.started,
+           Vh = {
+             decode: Bh.decode,
+             wholeAtlas: Bh.wholeAtlas
+           };
+         return this.loadAndHandOver(bh, Vh, hh, (() => {
```

#### 70. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1757-L1819` → after: `L4172-L4181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4172-L4181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4172-L4181) · [Before (L1757-L1819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1757-L1819)

```diff
-           const aZ = QZ.current,
-             sZ = NZ.current.get(ZZ);
-           void 0 !== sZ && (!0 !== (null === (fZ = zZ.current) || void 0 === fZ ? void 0 : fZ.call(zZ, sZ)) && (null === sZ.previousElementSibling ? aZ.scrollTop = 0 : sZ.scrollIntoView({
-             block: "start"
-           })), KZ.current = aZ.scrollTop)
-         },
-         nZ = () => {
-           null !== CZ.current && oZ(CZ.current)
-         },
-         JZ = () => {
-           const ZZ = QZ.current,
-             aZ = ZZ.getBoundingClientRect().top,
-             sZ = fZ.map((ZZ => {
-               var fZ, QZ;
-               return (null !== (fZ = null === (QZ = NZ.current.get(ZZ)) || void 0 === QZ ? void 0 : QZ.getBoundingClientRect().top) && void 0 !== fZ ? fZ : 1 / 0) - aZ
-             })),
- ... (47 more removed lines; see GitHub link above)
+           return xh < this.landed || !1 === (null === (hh = Bh.wanted) || void 0 === hh ? void 0 : hh.call(Bh))
+         }), {
+           onTaken: (hh, Bh) => {
+             this.landed = xh, this.current = {
+               mine: xh,
+               sources: bh,
+               load: Vh,
+               ZW: hh,
+               failed: Bh
+             }
```

#### 71. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1823-L1855` → after: `L4217-L4234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4217-L4234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4217-L4234) · [Before (L1823-L1855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1823-L1855)

```diff
-     }
-   },
-   42984: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => IZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ),
-       pZ = QZ(2253),
-       yZ = QZ(1909),
-       rZ = QZ(1923),
-       NZ = QZ(1829),
-       gZ = QZ(1395);
- 
-     function IZ(ZZ) {
- ... (17 more removed lines; see GitHub link above)
+       stopped() {
+         return !0 === this.core.isStopped
+       }
+       async loadAndHandOver(hh, bh, Bh, xh) {
+         let Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+         if (this.stopped()) return null;
+         const kh = this.core.terrainTextureNames();
+         var Oh;
+         if (0 === kh.length) return null === (Oh = Vh.onTaken) || void 0 === Oh || Oh.call(Vh, null, new Set), !0;
+         let vh, Rh;
+         try {
+           vh = await hh(), Rh = await Th(kh, vh, bh.decode)
+         } catch (fh) {
+           return xh() ? null : (Bh({
+             name: null,
+             url: null,
+ ... (2 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1857-L1891` → after: `L4236-L4240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4236-L4240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4236-L4240) · [Before (L1857-L1891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1857-L1891)

```diff
-       }), [uZ]);
-       const oZ = () => {
-         const ZZ = KZ.trim();
-         "" !== ZZ && "Enter" === uZ && (qZ("Loading"), IZ(ZZ).then((ZZ => {
-           CZ.current && ("error" in ZZ ? null === ZZ.error ? qZ("Enter") : (hZ(ZZ.error), qZ("Error")) : qZ("Success"))
-         })))
-       };
-       return (0, gZ.jsxs)("div", {
-         className: "PlayerNameField",
-         onKeyDown: ZZ => {
-           ZZ.target === CZ.current && "Escape" !== ZZ.key && ZZ.stopPropagation()
-         },
-         children: [(0, gZ.jsxs)("div", {
-           className: GZ()("AddFriendBodyOverlay", `AddFriendBodyOverlay${uZ}`),
-           children: ["Loading" === uZ && (0, gZ.jsx)(rZ.d, {}), "Success" === uZ && (0, gZ.jsx)(NZ.d, {
-             name: "check"
- ... (19 more removed lines; see GitHub link above)
+         if (xh() || this.stopped()) return null;
+         for (const Zh of Rh.failures) Bh(Zh);
+         const nh = Vh.allOrNothingExcept;
+         if (void 0 !== nh && Rh.failures.some((hh => {
+             let {
```

#### 73. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1893-L1896` → after: `L4242-L4278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4242-L4278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4242-L4278) · [Before (L1893-L1896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1893-L1896)

```diff
-             }), " ", fZ]
-           })]
-         })]
-       })
+             } = hh;
+             return null === bh || !nh.has(bh)
+           })) || !0 === bh.wholeAtlas && Rh.failures.some((hh => {
+             let {
+               name: bh
+             } = hh;
+             return null === bh || null !== Zh(bh)
+           }))) return !1;
+         const {
+           handOver: oh
+         } = Rh, Wh = function(hh) {
+           return hh.textures.reduce(((hh, bh) => hh + bh.byteLength), 0)
+         }(oh) < this.keepBelow, Hh = this.core.setTerrainTextures(oh.names, oh.textures, oh.sizes, Wh ? void 0 : () => {
+           !async function(hh, bh) {
+             await bh;
+             for (const {
+ ... (21 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1899-L1916` → after: `L4281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4281) · [Before (L1899-L1916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1899-L1916)

```diff
-   42967: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => IZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ),
-       pZ = QZ(1509),
-       yZ = QZ(1829),
-       rZ = QZ(1395);
-     const NZ = {
-         unlisted: "link",
-         public: "globe",
-         whitelist: "user-check",
-         private: "lock"
-       },
- ... (2 more removed lines; see GitHub link above)
+   42485: (hh, bh, Bh) => {
```

#### 75. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1918-L1968` → after: `L4283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4283) · [Before (L1918-L1968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1918-L1968)

```diff
-       let {
-         visibility: fZ,
-         onPick: QZ
-       } = ZZ;
-       const {
-         t: sZ
-       } = (0, pZ.J)(), IZ = (0, aZ.useRef)([]);
-       return (0, rZ.jsx)("div", {
-         className: "WorldSocialTiles",
-         role: "group",
-         "aria-label": sZ("worldSocial:whoCanJoin"),
-         children: gZ.map(((ZZ, aZ) => {
-           const pZ = ZZ === fZ;
-           return (0, rZ.jsxs)("button", {
-             ref: ZZ => {
-               IZ.current[aZ] = ZZ
- ... (35 more removed lines; see GitHub link above)
+       return "fetch" === hh || "timeout" === hh || "integrity" === hh ? "download" : "browser"
```

#### 76. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1973` → after: `L4286-L4294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4286-L4294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4286-L4294) · [Before (L1973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1973)

```diff
-       e: () => yZ
+       b: () => Vh,
+       d: () => Wh,
+       g: () => Th,
+       h: () => th,
+       i: () => oh,
+       k: () => nh,
+       l: () => Hh,
+       m: () => xh,
+       p: () => Rh
```

#### 77. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1975-L1992` → after: `L4296-L4300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4296-L4300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4296-L4300) · [Before (L1975-L1992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1975-L1992)

```diff
-     var aZ = QZ(1509),
-       sZ = QZ(5824),
-       GZ = QZ(7242),
-       pZ = QZ(1395);
- 
-     function yZ(ZZ) {
-       let {
-         oC: fZ,
-         children: QZ,
-         ...yZ
-       } = ZZ;
-       const {
-         t: rZ
-       } = (0, aZ.J)();
-       return (0, pZ.jsx)("div", {
-         className: "WhitelistTickRow",
- ... (2 more removed lines; see GitHub link above)
+     const Vh = "https://discord.gg/playbloxd",
+       kh = {
+         app: {
+           first: "wasmUnsupported:noContextHelpApp",
+           still: "wasmUnsupported:noContextStillHelpApp"
```

#### 78. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1994-L2097` → after: `L4302-L4343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4302-L4343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4302-L4343) · [Before (L1994-L2097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L1994-L2097)

```diff
-         children: (0, pZ.jsx)(sZ.e, {
-           ...yZ,
-           opensProfileCard: !1,
-           children: (0, pZ.jsxs)("div", {
-             className: "WhitelistTickRowActions",
-             onClick: ZZ => {
-               ZZ.stopPropagation()
-             },
-             children: [QZ, (0, pZ.jsx)("label", {
-               className: "WhitelistTickRowTick",
-               children: (0, pZ.jsx)(GZ.c, {
-                 checked: fZ.on,
-                 disabled: !1,
-                 ariaLabel: rZ("worldSocial:letJoin", {
-                   playerName: yZ.playerSocialPreview.name
-                 }),
- ... (88 more removed lines; see GitHub link above)
+         graphicsSetting: {
+           first: "wasmUnsupported:noContextHelpGraphics",
+           still: "wasmUnsupported:noContextStillHelpGraphics"
+         },
+         hardwareSetting: {
+           first: "wasmUnsupported:noContextHelp",
+           still: "wasmUnsupported:noContextStillHelp"
+         },
+         openBrowser: {
+           first: "wasmUnsupported:noContextHelpOpenBrowser",
+           still: "wasmUnsupported:noContextStillHelpOpenBrowser"
+         },
+         otherBrowser: {
+           first: "wasmUnsupported:noContextHelpOtherBrowser",
+           still: "wasmUnsupported:noContextStillHelpOtherBrowser"
+         },
+ ... (26 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2099-L2103` → after: `L4345-L4357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4345-L4357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4345-L4357) · [Before (L2099-L2103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L2099-L2103)

```diff
-         }), (0, zZ.jsxs)(vZ.d, {
-           className: "WorldSocialCopy",
-           disabled: hZ || null === LZ,
-           onClick: () => {
-             MZ(!1)
+         },
+         framed: {
+           closeBrowser: {
+             first: "wasmUnsupported:graphicsLostHelp",
+             still: "wasmUnsupported:graphicsLostStillHelp"
+           },
+           iphone: kh.iphone,
+           chromebook: kh.chromebook
+         },
+         last: {
+           closeBrowser: {
+             first: "wasmUnsupported:graphicsLostHelpTryAgain",
+             still: "wasmUnsupported:graphicsLostStillHelpTryAgain"
```

#### 80. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2105-L2119` → after: `L4359-L4361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4359-L4361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4359-L4361) · [Before (L2105-L2119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L2105-L2119)

```diff
-           children: [(0, zZ.jsx)(uZ.d, {
-             name: AZ ? "check" : "copy"
-           }), " ", oZ(AZ ? "general:copied" : "general:copy")]
-         }), sZ && (0, zZ.jsxs)(vZ.d, {
-           className: "WorldSocialCopy",
-           disabled: hZ,
-           onClick: CZ.openDiscordInvite,
-           children: [(0, zZ.jsx)(uZ.d, {
-             name: "user-plus"
-           }), " ", oZ("general:invite")]
-         }), eZ && (0, zZ.jsxs)(vZ.d, {
-           className: "WorldSocialShare",
-           disabled: hZ || null === LZ,
-           onClick: () => {
-             MZ(!0)
+           iphone: {
+             first: "wasmUnsupported:graphicsLostHelpTryAgainDevice",
+             still: "wasmUnsupported:graphicsLostStillHelpTryAgainIphone"
```

#### 81. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2121-L2125` → after: `L4363-L4371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4363-L4371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4363-L4371) · [Before (L2121-L2125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L2121-L2125)

```diff
-           children: [(0, zZ.jsx)(uZ.d, {
-             name: "up-from-bracket"
-           }), " ", oZ("worldSocial:share")]
-         })]
-       })
+           chromebook: {
+             first: "wasmUnsupported:graphicsLostHelpTryAgainDevice",
+             still: "wasmUnsupported:graphicsLostStillHelpTryAgainChromebook"
+           }
+         }
+       };
+ 
+     function Zh(hh, bh, Bh) {
+       return "noContext" === hh || "openBrowser" === bh ? kh[bh] : "app" === bh ? Oh : vh[Bh]["iphone" === bh || "chromebook" === bh ? bh : "closeBrowser"]
```

#### 82. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2144-L2152` → after: `L4375-L4393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4375-L4393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4375-L4393) · [Before (L2144-L2152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L2144-L2152)

```diff
-       var QZ;
-       return {
-         isError: !1,
-         name: ZZ,
-         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
-         cosmetics: null !== fZ && void 0 !== fZ ? fZ : {},
-         nameColour: null !== (QZ = null === fZ || void 0 === fZ ? void 0 : fZ.nameColour) && void 0 !== QZ ? QZ : aZ.e,
-         location: {
-           status: "offline"
+       const Bh = "app" === bh;
+       return "download" === hh ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === hh || "noContext" === hh || "graphicsLost" === hh ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${hh}Title`,
+         help: "memory" === hh ? "wasmUnsupported:memory" + (Bh ? "HelpApp" : "Help") : Zh(hh, bh, "last").first,
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+ ... (3 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2157-L2200` → after: `L4406-L4410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4406-L4410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4406-L4410) · [Before (L2157-L2200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L2157-L2200)

```diff
-     function CZ(ZZ) {
-       let {
-         player: fZ,
-         isFriend: QZ = !1,
-         status: aZ,
-         showLocation: rZ = void 0 === aZ,
-         oC: IZ,
-         onSendFriendRequest: CZ,
-         actions: KZ,
-         zIndex: vZ
-       } = ZZ;
-       const {
-         t: uZ
-       } = (0, sZ.J)();
-       let qZ = aZ;
-       null !== IZ && void 0 !== IZ && IZ.on && (qZ = (0, gZ.jsxs)(gZ.Fragment, {
- ... (28 more removed lines; see GitHub link above)
+     function nh(hh, bh) {
+       return {
+         ...Rh(hh, bh),
+         help: Zh(hh, bh, "last").still
+       }
```

#### 84. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2203` → after: `L4413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4413) · [Before (L2203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L2203)

```diff
-     function KZ(ZZ) {
+     function oh(hh, bh, Bh) {
```

#### 85. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2205-L2211` → after: `L4415-L4417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4415-L4417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4415-L4417) · [Before (L2205-L2211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L2205-L2211)

```diff
-         row: fZ,
-         oC: QZ,
-         canInvite: aZ,
-         pending: GZ,
-         invited: pZ,
-         onInvite: yZ,
-         zIndex: NZ
+         stillNone: xh,
+         keepsTrying: Vh,
+         framed: kh
```

#### 86. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2213-L2230` → after: `L4419-L4427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4419-L4427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4419-L4427) · [Before (L2213-L2230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L2213-L2230)

```diff
-       const {
-         t: IZ
-       } = (0, sZ.J)(), KZ = "online" === fZ.place ? rZ.d : rZ.g;
-       return (0, gZ.jsx)(CZ, {
-         player: fZ.friend,
-         isFriend: !0,
-         status: "here" === fZ.place ? IZ("worldSocial:inThisWorld") : void 0,
-         showLocation: !0,
-         oC: QZ,
-         zIndex: NZ,
-         actions: aZ && (0, gZ.jsx)(KZ, {
-           className: "WorldSocialInvite SmallTextLight",
-           disabled: GZ || pZ,
-           onClick: yZ,
-           ariaLabel: `${IZ("worldSocial:invite")} ${fZ.friend.name}`,
-           children: IZ(pZ ? "worldSocial:invited" : "worldSocial:invite")
- ... (2 more removed lines; see GitHub link above)
+       const Oh = Zh(hh, bh, kh ? "framed" : "waiting"),
+         vh = {
+           ...Rh(hh, bh),
+           help: xh ? Oh.still : Oh.first
+         };
+       return Vh ? {
+         ...vh,
+         note: "wasmUnsupported:keepsTrying"
+       } : vh
```

#### 87. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2245-L2253` → after: `L4430-L4441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4430-L4441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4430-L4441) · [Before (L2245-L2253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L2245-L2253)

```diff
-     function rZ(ZZ) {
-       const fZ = {
-         lobbyName: ZZ,
-         answer: null,
-         response: sZ.c.getSocialSettings(ZZ)
-       };
-       return fZ.response.then((ZZ => {
-         fZ.answer = ZZ
-       })), fZ
+     function Wh(hh, bh) {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: bh ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: hh.code
+         },
+         discordLink: bh,
+         confirm: "general:reload",
+         cancel: "general:back"
+       }
```

#### 88. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2257-L2258` → after: `L4444-L4449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4444-L4449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4444-L4449) · [Before (L2257-L2258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L2257-L2258)

```diff
-     function gZ(ZZ) {
-       NZ.set(ZZ.lobbyName, ZZ)
+     function Th(hh, bh, Bh) {
+       const xh = bh ? "wasmScreens:glOpenLostHelpApp" : Bh ? "wasmScreens:glOpenLostHelp" : "wasmScreens:glOpenLostHelpNoDiscord";
+       return {
+         ...Wh(hh, Bh),
+         help: xh
+       }
```

#### 89. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2330-L2362` → after: `L4454-L4460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4454-L4460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4454-L4460) · [Before (L2330-L2362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L2330-L2362)

```diff
-         settings: pZ,
-         unconfirmed: gZ,
-         loading: vZ,
-         retry: AZ,
-         refresh: WZ,
-         change: async function(fZ, QZ) {
-           let {
-             quiet: aZ = !1,
-             onAnswer: GZ
-           } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-           const pZ = qZ.current;
-           if (null === pZ) return !1;
-           const rZ = CZ();
-           SZ(QZ(pZ)), oZ.current > 0 && (nZ.current = !0), oZ.current++;
-           const NZ = await sZ.c.setSocialSettings(ZZ, fZ);
-           oZ.current--;
- ... (17 more removed lines; see GitHub link above)
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
```

#### 90. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2392-L2399` → after: `L4465-L4475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4465-L4475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4465-L4475) · [Before (L2392-L2399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L2392-L2399)

```diff
-       const sZ = [],
-         GZ = ZZ.flatMap((ZZ => "here" === ZZ.place ? [ZZ.friend.name] : []));
-       for (const pZ of [...GZ, ...fZ]) aZ(sZ, pZ) || aZ(QZ, pZ) || sZ.push(pZ);
-       return sZ
-     }
- 
-     function pZ(ZZ, fZ) {
-       return null === ZZ || void 0 === ZZ || !ZZ.canManage || aZ(ZZ.whitelist, fZ) ? "none" : "whitelist" === ZZ.visibility ? "required" : "quiet"
+       return {
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: Bh ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: hh.reason
+         },
+         discordLink: null === hh.name,
+         confirm: bh ? "general:reconnect" : hh.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
+       }
```

#### 91. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2403-L2407` → after: `L4488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4488) · [Before (L2403-L2407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L2403-L2407)

```diff
-       if (null === ZZ) return !0;
-       const {
-         visibility: fZ
-       } = ZZ;
-       return "public" === fZ || "unlisted" === fZ || "whitelist" === fZ && ZZ.canManage
+       return hh.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
```

#### 92. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2410-L2420` → after: `L4492-L4496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4492-L4496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4492-L4496) · [Before (L2410-L2420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L2410-L2420)

```diff
-     function rZ(ZZ, fZ, QZ) {
-       if (QZ) {
-         const QZ = fZ.filter((fZ => !aZ(ZZ.whitelist, fZ)));
-         return {
-           ...ZZ,
-           whitelist: [...ZZ.whitelist, ...QZ]
-         }
-       }
-       return {
-         ...ZZ,
-         whitelist: ZZ.whitelist.filter((ZZ => !aZ(fZ, ZZ)))
+     function Zh() {
+       if (null === vh) try {
+         hh = (0, xh.getBrowserName)(), bh = (0, xh.getBrowserVersion)(), Bh = (0, xh.getOperatingSystem)(), Vh = (0, xh.getOperatingSystemVersion)(), vh = `${hh.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===bh?"unknown":Oh(bh)}-${Bh}${void 0===Vh?"":`_${Oh(Vh)}`}`
+       } catch (kh) {
+         console.warn("The user agent couldn't be read for its browser code", kh), vh = "unknown"
```

#### 93. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2422-L2426` → after: `L4498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4498) · [Before (L2422-L2426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L2422-L2426)

```diff
-     }
- 
-     function NZ(ZZ, fZ) {
-       const QZ = [];
-       for (let aZ = 0; aZ < ZZ.length; aZ += fZ) QZ.push(ZZ.slice(aZ, aZ + fZ));
+       var hh, bh, Bh, Vh;
```

#### 94. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2447-L2459` → after: `L4503-L4544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4503-L4544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4503-L4544) · [Before (L2447-L2459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L2447-L2459)

```diff
-       const ZZ = (0, sZ.i)("lobbyLeaderboardInfo");
-       return (0, aZ.useMemo)((() => function(ZZ) {
-         if (null === ZZ) return null;
-         const fZ = Object.entries(ZZ),
-           QZ = fZ.filter((ZZ => {
-             let [, fZ] = ZZ;
-             return void 0 !== fZ
-           }));
-         if (QZ.length === fZ.length) return ZZ;
-         const aZ = Object.fromEntries(QZ),
-           sZ = Object.keys(ZZ).filter((ZZ => !Object.hasOwn(aZ, ZZ)));
-         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${sZ.join(", ")}`), aZ
-       }(ZZ)), [ZZ])
+       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
+       const bh = `WGPU-${Zh()}`,
+         xh = (hh, xh) => {
+           const {
+             reason: Oh,
+             message: vh
+           } = xh, Zh = String(vh);
+           if ((0, Vh.u)(Oh, Zh)) return;
+           const Rh = {
+             pipeline: null !== hh && void 0 !== hh ? hh : "",
+             reason: String(Oh),
+             browserMessage: Zh
+           };
+           Promise.resolve().then((() => Bh(42302))).then((hh => {
+             let {
+               reportCrash: Bh
+ ... (26 more added lines; see GitHub link above)
```

#### 95. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2462` → after: `L4547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4547) · [Before (L2462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L2462)

```diff
-   8518: (ZZ, fZ, QZ) => {
+   8533: (hh, bh, Bh) => {
```

#### 96. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2465-L2468` → after: `L4550-L4555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4550-L4555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4550-L4555) · [Before (L2465-L2468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L2465-L2468)

```diff
-       d: () => pZ,
-       e: () => sZ,
-       g: () => IZ,
-       i: () => CZ,
+       C: () => th,
+       D: () => kh,
+       E: () => vh,
+       H: () => Rh,
+       b: () => Oh,
+       f: () => Vh,
```

#### 97. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2470-L2471` → after: `L4557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4557) · [Before (L2470-L2471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L2470-L2471)

```diff
-       m: () => rZ,
-       n: () => aZ,
+       l: () => Wh,
```

#### 98. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2474-L2476` → after: `L4560-L4561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4560-L4561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/152.js#L4560-L4561) · [Before (L2474-L2476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/152.js#L2474-L2476)

```diff
-       s: () => uZ,
-       w: () => GZ,
-       x: () => yZ
+       u: () => xh,
+       y: () => Th
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/153.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/153.js` (118 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3)

#### 1. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L2)

```diff
- export const ids = [153];
+ export const ids = [150, 153];
```

#### 2. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L4)

```diff
-   10199: (ZZ, fZ, QZ) => {
+   45044: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L6)

```diff
-       default: () => gQ
+       LobbyManageView: () => lb
```

#### 4. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L8-L50` → after: `L8-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L8-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L8-L47) · [Before (L8-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L8-L50)

```diff
-     QZ(8472);
-     var aZ = QZ(74),
-       sZ = QZ(1979),
-       GZ = QZ(1509),
-       pZ = QZ(1829),
-       yZ = QZ(1923),
-       rZ = QZ(1909),
-       NZ = QZ(1415),
-       gZ = QZ(1422),
-       IZ = QZ(1167),
-       CZ = QZ(10207),
-       KZ = QZ(10212),
-       vZ = QZ(7784),
-       uZ = QZ(10220),
-       qZ = QZ(10165),
-       zZ = QZ(10172),
- ... (27 more removed lines; see GitHub link above)
+     var xh = Bh(52),
+       Vh = Bh(1950),
+       kh = Bh(43155),
+       Oh = Bh(4893),
+       vh = Bh(4901),
+       Zh = Bh(43002),
+       Rh = Bh(1326),
+       nh = Bh.n(Rh),
+       oh = Bh(1467),
+       Wh = Bh(39827),
+       Th = Bh(1835),
+       Hh = Bh(1937),
+       th = Bh(1123);
+     var fh = Bh(2706),
+       Xh = Bh(3867),
+       Kh = Bh(1924),
+ ... (24 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L56-L60` → after: `L52-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L52-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L52-L57) · [Before (L56-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L56-L60)

```diff
-         game: aZ,
-         opening: sZ,
-         dimmed: rZ,
-         failed: NZ,
-         onOpen: gZ
+         names: bh,
+         cap: Bh,
+         filterFrom: Vh,
+         moreLabel: kh,
+         reveal: Oh = null,
+         renderRow: vh
```

#### 6. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L64-L92` → after: `L61-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L61-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L61-L79) · [Before (L64-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L64-L92)

```diff
-       } = (0, GZ.J)();
-       return (0, MZ.jsxs)("li", {
-         children: [(0, MZ.jsxs)("button", {
-           type: "button",
-           className: "StudioMonetiseGame",
-           "aria-disabled": sZ || rZ,
-           "aria-busy": sZ,
-           onClick: gZ,
-           children: [(0, MZ.jsx)("span", {
-             className: "StudioMonetiseFoundThumbnail",
-             children: (0, MZ.jsx)(AZ.e, {
-               game: aZ
-             })
-           }), (0, MZ.jsxs)("span", {
-             className: "StudioMonetiseGameText",
-             children: [(0, MZ.jsx)("span", {
- ... (13 more removed lines; see GitHub link above)
+       } = (0, oh.D)(), [Rh, nh] = (0, xh.useState)(!1), [Wh, Hh] = (0, xh.useState)(""), th = Rh || null !== Oh && bh.indexOf(Oh) >= Bh, fh = (th || bh.length <= Bh) && null !== Vh && bh.length > Vh, Kh = Wh.trim().toLowerCase();
+       let mh = th ? bh : bh.slice(0, Bh);
+       return fh && "" !== Kh && (mh = mh.filter((hh => hh.toLowerCase().includes(Kh)))), (0, Ih.jsxs)(Ih.Fragment, {
+         children: [fh && (0, Ih.jsx)(dh.b, {
+           className: "LobbyManageFilter",
+           placeholderText: Zh("lobbyManage:findName"),
+           ariaLabel: Zh("lobbyManage:findName"),
+           onValueChange: hh => {
+             Hh(hh)
+           }
+         }), mh.length > 0 && (0, Ih.jsx)("div", {
+           className: "PlayerRows",
+           children: mh.map(((hh, bh) => vh(hh, mh.length - bh)))
+         }), !th && bh.length > Bh && (0, Ih.jsx)("div", {
+           className: "LobbyManageMore",
+           children: (0, Ih.jsx)(Xh.e, {
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L94-L103` → after: `L81-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L81-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L81-L85) · [Before (L94-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L94-L103)

```diff
-             })]
-           }), sZ ? (0, MZ.jsx)(yZ.d, {
-             loaderType: "Secondary"
-           }) : (0, MZ.jsx)(pZ.d, {
-             name: "arrow-right"
-           })]
-         }), (0, MZ.jsx)("div", {
-           className: "StudioMonetiseFoundFailed",
-           role: "status",
-           children: NZ && IZ("creatorMonetise:findOpenFailed")
+             }),
+             onClick: () => {
+               nh(!0)
+             }
+           })
```

#### 8. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L110` → after: `L92-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L92-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L92-L97) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L110)

```diff
-         games: fZ
+         value: bh,
+         placeholder: Bh,
+         ariaLabel: Vh,
+         maxLength: kh,
+         wide: Oh = !1,
+         onSave: vh
```

#### 9. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L112-L136` → after: `L99-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L99-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L99-L136) · [Before (L112-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L112-L136)

```diff
-       const {
-         userContext: QZ
-       } = (0, gZ.d)(), sZ = (0, bZ.useNavigatePreserveSearch)(), [GZ, pZ] = (0, aZ.useState)(null), [yZ, rZ] = (0, aZ.useState)(null), NZ = (0, eZ.b)();
-       return (0, MZ.jsx)(MZ.Fragment, {
-         children: fZ.map((ZZ => (0, MZ.jsx)(tZ, {
-           game: ZZ,
-           opening: GZ === ZZ.schematicId,
-           dimmed: null !== GZ && GZ !== ZZ.schematicId,
-           failed: yZ === ZZ.schematicId,
-           onOpen: () => {
-             (async ZZ => {
-               if (null === GZ) {
-                 pZ(ZZ), rZ(null);
-                 try {
-                   const {
-                     ownerDbId: fZ
- ... (9 more removed lines; see GitHub link above)
+       const Zh = (0, xh.useRef)(null),
+         [Rh, oh] = (0, xh.useState)(0),
+         Wh = (0, xh.useRef)(!0),
+         Th = (0, xh.useRef)(null),
+         Hh = (0, xh.useRef)({
+           value: bh,
+           onSave: vh
+         });
+       Hh.current = {
+         value: bh,
+         onSave: vh
+       };
+       const th = () => {
+         const hh = Th.current;
+         Th.current = null, null !== hh && hh !== Hh.current.value && Hh.current.onSave(hh).then((() => {
+           Wh.current && oh((hh => hh + 1))
+ ... (22 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L139-L140` → after: `L139-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L139-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L139-L148) · [Before (L139-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L139-L140)

```diff
-     const HZ = (0, aZ.memo)((function(ZZ) {
-       var fZ;
+     const Nh = ["mod", "coOwner"],
+       gh = {
+         coOwner: "lobbyManage:roleCanCoOwner",
+         mod: "lobbyManage:roleCanMod",
+         coder: "lobbyManage:roleCanCoder",
+         builder: "lobbyManage:roleCanBuilder"
+       };
+ 
+     function Fh(hh) {
+       var bh, Bh, kh, Oh;
```

#### 11. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L142-L143` → after: `L150-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L150-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L150-L156) · [Before (L142-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L142-L143)

```diff
-         player: QZ,
-         games: aZ
+         name: vh,
+         place: Rh,
+         openedIn: nh,
+         isYou: Wh,
+         manage: Hh,
+         hiddenNames: th,
+         zIndex: fh
```

#### 12. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L146-L160` → after: `L159-L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L159-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L159-L343) · [Before (L146-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L146-L160)

```diff
-         t: sZ
-       } = (0, GZ.J)(), yZ = "fulfilled" === QZ.status ? QZ.value : null, rZ = "fulfilled" === aZ.status ? aZ.value : [], NZ = null === yZ && 0 === rZ.length, gZ = "rejected" === QZ.status && "rejected" === aZ.status, IZ = [NZ && !gZ ? (CZ = "rejected" === QZ.status, KZ = "rejecte … [truncated]
-       var CZ, KZ;
-       return (0, MZ.jsxs)(MZ.Fragment, {
-         children: [!NZ && (0, MZ.jsxs)("ul", {
-           className: "StudioMonetiseGames",
-           children: [null !== yZ && (0, MZ.jsx)("li", {
-             children: (0, MZ.jsxs)(bZ.LinkPreserveSearch, {
-               className: "StudioMonetiseGame",
-               to: (0, zZ.e)(yZ.dbId, !0),
-               children: [(0, MZ.jsxs)("span", {
-                 className: "StudioMonetiseGameText",
-                 children: [(0, MZ.jsx)("span", {
-                   className: "StudioMonetiseGameTitle",
-                   children: null !== (fZ = yZ.name) && void 0 !== fZ ? fZ : yZ.dbId
+         t: Xh,
+         selectedLanguage: ph
+       } = (0, oh.D)(), [dh, Sh] = (0, xh.useState)(null), {
+         state: ah
+       } = Hh, Fh = `player:${vh}`, sh = (0, mh.d)(Rh, null !== ah.gamemodes), qh = Hh.statusOf(Fh), zh = Hh.isPending(Fh), ch = (0, Zh.f)(), Dh = Date.now(), jh = hh => {
+         var bh, Bh;
+         return null !== (bh = null === (Bh = (hh => ah.roles.find((bh => bh.role === hh)))(hh)) || void 0 === Bh ? void 0 : Bh.label) && void 0 !== bh ? bh : hh
+       }, eh = hh => {
+         const bh = gh[hh];
+         return void 0 === bh ? void 0 : Xh(bh)
+       }, Gh = "here" === Rh.section || "away" === Rh.section ? Rh.player : null, yh = null !== (bh = ch.get("role")) && void 0 !== bh ? bh : null === Gh || void 0 === Gh ? void 0 : Gh.role, Ph = "here" === Rh.section ? Rh.player.id : null, rh = (0, Ch.b)(vh), Uh = null === Ph ? n … [truncated]
+         Hh.send(...arguments)
+       }, Mh = (hh, bh) => {
+         ch.hold("role", hh, Hh.send({
+           type: "setRole",
+           name: vh,
+ ... (169 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L162-L163` → after: `L345-L346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L345-L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L345-L346) · [Before (L162-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L162-L163)

```diff
-                   className: "StudioMonetiseGameCounts",
-                   children: sZ("creatorMonetise:findPlayer")
+                   className: "LobbyManageButtonLabel",
+                   children: Xh("lobbyManageEntry:unban")
```

#### 14. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L168-L170` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L349) · [Before (L168-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L168-L170)

```diff
-             })
-           }), (0, MZ.jsx)(iZ, {
-             games: rZ
+             })]
```

#### 15. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L172-L175` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L351) · [Before (L172-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L172-L175)

```diff
-         }), IZ.map((ZZ => null !== ZZ && (0, MZ.jsx)("div", {
-           className: "StudioMonetiseSectionNone",
-           children: sZ(ZZ)
-         }, ZZ)))]
+         })
```

#### 16. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L177` → after: `L353-L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L353-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L353-L354) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L177)

```diff
-     }));
+     }
+     var sh = Bh(3880);
```

#### 17. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L179-L180` → after: `L356-L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L356-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L356-L362) · [Before (L179-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L179-L180)

```diff
-     function PZ() {
-       var ZZ, fZ;
+     function qh(hh) {
+       var bh, Bh, Vh, kh;
+       let {
+         manage: Oh,
+         focusRequest: vh,
+         onFocused: Zh
+       } = hh;
```

#### 18. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L183-L219` → after: `L365-L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L365-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L365-L449) · [Before (L183-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L183-L219)

```diff
-       } = (0, GZ.J)(), {
-         userContext: sZ
-       } = (0, gZ.d)(), [yZ, NZ] = (0, cZ.m)(), IZ = null !== (ZZ = null === (fZ = yZ.get(dZ)) || void 0 === fZ ? void 0 : fZ.trim()) && void 0 !== ZZ ? ZZ : "", [CZ, KZ] = (0, aZ.useState)(IZ), [uZ, qZ] = (0, aZ.useState)(!1), [zZ, hZ] = (0, aZ.useState)(null), nZ = (0, aZ.useRef … [truncated]
-         const fZ = ++nZ.current;
-         qZ(!0), async function(ZZ, fZ) {
-           const [QZ, aZ] = await Promise.allSettled([fZ.length > oZ.k ? null : (0, vZ.q)(ZZ, fZ), EZ(ZZ, fZ)]);
-           for (const sZ of [QZ, aZ]) "rejected" === sZ.status && console.error("Failed to search for a creator", sZ.reason);
-           return {
-             player: QZ,
-             games: aZ
-           }
-         }(sZ, ZZ).then((ZZ => {
-           fZ === nZ.current && (hZ({
-             ...ZZ,
-             search: fZ
-           }), qZ(!1))
- ... (21 more removed lines; see GitHub link above)
+       } = (0, oh.D)(), nh = (0, fh.m)("players"), Wh = (0, fh.m)("hiddenPlayerNames"), Hh = (0, xh.useRef)(null), {
+         state: th
+       } = Oh, wh = null === nh.localId ? null : null !== (bh = null === (Bh = nh.byId[nh.localId]) || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : null, [lh] = (0, xh.useState)((() => (0, mh.k)(th, wh))), Ch = (0, mh.g)(lh, th, wh), [ih, Yh] = (0, xh.useState)(!1), Q … [truncated]
+       (0, xh.useEffect)((() => {
+         var hh, bh;
+         if (null === vh) return;
+         const Bh = null === (hh = Hh.current) || void 0 === hh ? void 0 : hh.querySelector(`[data-lobby-manage-row="${CSS.escape(vh.name)}"]`);
+         null === Bh || void 0 === Bh || Bh.scrollIntoView({
+           block: "center"
+         }), null === Bh || void 0 === Bh || null === (bh = Bh.querySelector(".ProfilePreview")) || void 0 === bh || bh.focus({
+           preventScroll: !0
+         }), Zh(vh.seq)
+       }), [null === vh || void 0 === vh ? void 0 : vh.seq]);
+       const ph = hh => (bh, Bh) => (0, Ih.jsx)(Fh, {
+         name: bh,
+         place: (0, mh.b)(th, bh),
+ ... (69 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L221-L232` → after: `L451-L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L451-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L451-L476) · [Before (L221-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L221-L232)

```diff
-             domRef: JZ,
-             defaultValue: IZ,
-             placeholderText: QZ("creatorMonetise:findPlaceholder"),
-             ariaLabel: QZ("creatorMonetise:findPlaceholder"),
-             onValueChange: KZ,
-             onEnter: eZ,
-             enterKeyHint: "search"
-           }), (0, MZ.jsx)(rZ.d, {
-             disabled: "" === CZ.trim() && "" === IZ,
-             loading: uZ,
-             onClick: eZ,
-             children: QZ("general:search")
+             label: Rh("lobbyManage:notHere"),
+             meta: Ch.away.length
+           }), (0, Ih.jsx)(Sh, {
+             names: Ch.away,
+             cap: 5,
+             filterFrom: null,
+             moreLabel: Rh("lobbyManage:allCount", {
+               count: Ch.away.length
+             }),
+             reveal: null !== (Vh = null === vh || void 0 === vh ? void 0 : vh.name) && void 0 !== Vh ? Vh : null,
+             renderRow: ph("away")
+           })]
+         }), Ch.banned.length > 0 && (0, Ih.jsxs)(sh.e, {
+           className: "LobbyManageBox",
+           children: [(0, Ih.jsx)(Xh.e, {
+             label: Rh("lobbyManage:banned"),
+ ... (10 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L244-L249` → after: `L481-L494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L481-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L481-L494) · [Before (L244-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L244-L249)

```diff
-     var UZ = QZ(10230),
-       kZ = QZ(1994),
-       VZ = QZ(10236),
-       DZ = QZ(10223),
-       YZ = QZ(10409);
-     const OZ = UZ.j - 5;
+     var zh = Bh(8533),
+       ch = Bh(42899),
+       Dh = Bh(42911),
+       jh = Bh(42908),
+       eh = Bh(42905),
+       Gh = Bh(3118),
+       yh = Bh(42916),
+       Ph = Bh(42921);
+ 
+     function rh(hh) {
+       const bh = new Set;
+       for (const Bh of hh) bh.add(Bh.toLowerCase());
+       return bh
+     }
```

#### 21. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L253` → after: `L499-L505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L499-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L499-L505) · [Before (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L253)

```diff
-         canEdit: fZ
+         state: Vh,
+         lobbyName: kh,
+         listed: Oh,
+         isListed: vh,
+         ZC: Zh,
+         kS: Rh,
+         statusOf: nh
```

#### 22. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L256-L276` → after: `L508-L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L508-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L508-L605) · [Before (L256-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L256-L276)

```diff
-         t: QZ
-       } = (0, GZ.J)(), aZ = (0, qZ.k)(), sZ = (0, MZ.jsxs)(MZ.Fragment, {
-         children: [QZ("creatorMonetise:noGamesLink"), (0, MZ.jsx)(pZ.d, {
-           name: "arrow-right"
-         })]
-       });
-       return (0, MZ.jsxs)(WZ.d, {
-         level: 2,
-         surface: "panel",
-         className: "StudioMonetiseSection StudioMonetiseNoGames",
-         children: [(0, MZ.jsx)(pZ.d, {
-           name: "gamepad"
-         }), (0, MZ.jsx)("p", {
-           children: QZ(fZ ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
-         }), fZ && aZ && (0, MZ.jsx)("span", {
-           className: "StudioMonetiseLink StudioMonetiseLinkOff StudioMonetiseNoGamesLink",
- ... (5 more removed lines; see GitHub link above)
+         t: Wh,
+         selectedLanguage: Th
+       } = (0, oh.D)(), Hh = (0, Yh.n)(), th = (0, fh.m)("players"), Kh = null === th.localId ? null : null !== (bh = null === (Bh = th.byId[th.localId]) || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : null, mh = (0, xh.useMemo)((() => (0, eh.j)(Hh.friends, kh, Vh.her … [truncated]
+         let {
+           refused: bh,
+           listed: Bh,
+           here: xh,
+           friends: Vh,
+           excluded: kh
+         } = hh;
+         const Oh = rh(kh),
+           vh = hh => hh.filter((hh => {
+             const bh = hh.toLowerCase();
+             return !Oh.has(bh) && (Oh.add(bh), !0)
+           }));
+         return {
+ ... (82 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L283` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L612-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L612-L613) · [Before (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L283)

```diff
-         game: fZ
+         manage: bh,
+         listing: Bh
```

#### 24. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L287-L318` → after: `L617-L630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L617-L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L617-L630) · [Before (L287-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L287-L318)

```diff
-       } = (0, GZ.J)(), aZ = (0, qZ.k)(), sZ = fZ.products.filter((ZZ => "membership" === ZZ.kind)).length, yZ = fZ.products.filter(UZ.e).length, rZ = fZ.products.filter(YZ.w).length;
-       return (0, MZ.jsx)("li", {
-         children: (0, MZ.jsxs)(bZ.LinkPreserveSearch, {
-           className: "StudioMonetiseGame",
-           to: (0, zZ.g)(fZ.schematicId, aZ),
-           children: [(0, MZ.jsxs)("span", {
-             className: "StudioMonetiseGameText",
-             children: [(0, MZ.jsx)("span", {
-               className: "StudioMonetiseGameTitle",
-               children: fZ.published ? fZ.name : QZ("creatorMonetise:gameDraft", {
-                 name: fZ.name
-               })
-             }), (0, MZ.jsxs)("span", {
-               className: "StudioMonetiseGameCounts",
-               children: [QZ("creatorMonetise:gameCounts", {
-                 products: fZ.products.length - sZ,
- ... (16 more removed lines; see GitHub link above)
+       } = (0, oh.D)(), kh = (hh, Bh) => ((0, Vh.reportAnalyticsClick)({
+         id: "lobby_manage.set_listing",
+         value: hh
+       }), bh.send({
+         type: "setListing",
+         field: hh,
+         value: Bh
+       }, `listing:${hh}`)), Oh = hh => {
+         const Bh = bh.statusOf(`listing:${hh}`);
+         return Bh && !Bh.ok && (0, Ih.jsx)("div", {
+           className: "LobbyManageFieldError",
+           children: (0, Ih.jsx)(Jh, {
+             status: Bh
+           })
```

#### 25. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L325-L327` → after: `L676-L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L676-L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L676-L678) · [Before (L325-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L325-L327)

```diff
-         owner: fZ,
-         justAccepted: QZ,
-         state: aZ
+         value: bh,
+         ariaLabel: Bh,
+         onSave: Vh
```

#### 26. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L329-L375` → after: `L680-L715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L680-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L680-L715) · [Before (L329-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L329-L375)

```diff
-       const {
-         t: sZ
-       } = (0, GZ.J)(), rZ = null === fZ, NZ = "loaded" === aZ.status ? aZ.data : null, gZ = null === NZ ? 0 : (0, DZ.d)(NZ);
-       return (0, MZ.jsxs)(MZ.Fragment, {
-         children: [QZ && (0, MZ.jsxs)("div", {
-           className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
-           children: [(0, MZ.jsx)(pZ.d, {
-             name: "circle-check"
-           }), sZ("creatorMonetise:accepted")]
-         }), "monetiseRevoked" === (null === fZ || void 0 === fZ ? void 0 : fZ.tab) && (0, MZ.jsxs)("div", {
-           className: "StudioMonetiseNotice",
-           children: [(0, MZ.jsx)(pZ.d, {
-             name: "ban"
-           }), sZ("creatorMonetise:offForCreator")]
-         }), "loading" === aZ.status && (0, MZ.jsx)("div", {
-           className: "StudioPageLoader",
- ... (31 more removed lines; see GitHub link above)
+       const kh = (0, xh.useRef)(null),
+         Oh = (0, xh.useRef)({
+           value: bh,
+           onSave: Vh
+         });
+       Oh.current = {
+         value: bh,
+         onSave: Vh
+       };
+       const vh = (0, xh.useRef)(null),
+         Zh = (0, xh.useRef)(!1),
+         Rh = hh => {
+           Zh.current && hh.value !== Oh.current.value && hh.value !== vh.current && (vh.current = hh.value, Oh.current.onSave(hh.value))
+         };
+       return (0, xh.useEffect)((() => {
+         kh.current && document.activeElement !== kh.current && (kh.current.value = bh)
+ ... (20 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L389-L390` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L721) · [Before (L389-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L389-L390)

```diff
-         items: fZ,
-         games: QZ
+         manage: bh
```

#### 28. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L392-L398` → after: `L723-L734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L723-L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L723-L734) · [Before (L392-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L392-L398)

```diff
-       return QZ.flatMap((ZZ => {
-         const QZ = fZ.filter((fZ => fZ.product.schematicId === ZZ));
-         return 0 === QZ.length ? [] : [{
-           schematicId: ZZ,
-           items: QZ
-         }]
-       }))
+       const {
+         lobbyName: Bh,
+         shownLobbyName: xh
+       } = (0, fh.m)("connectedGame");
+       return bh.state.you.canSetVisibility && null !== Bh ? (0, Ih.jsx)(hb, {
+         manage: bh,
+         lobbyName: Bh,
+         worldCode: null !== xh && void 0 !== xh ? xh : Bh
+       }, Bh) : (0, Ih.jsx)(bb, {
+         manage: bh,
+         lobbyName: null !== Bh && void 0 !== Bh ? Bh : ""
+       })
```

#### 29. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L402-L407` → after: `L738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L738) · [Before (L402-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L402-L407)

```diff
-       var fZ;
-       let {
-         schematicId: QZ,
-         items: aZ
-       } = ZZ;
-       return null !== (fZ = aZ[0].gameName) && void 0 !== fZ ? fZ : QZ
+       return hh.map((hh => hh.toLowerCase())).sort().join(",")
```

#### 30. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L412-L414` → after: `L744-L746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L744-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L744-L746) · [Before (L412-L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L412-L414)

```diff
-         items: fZ,
-         gamesWithMore: QZ,
-         cursor: aZ
+         manage: Bh,
+         lobbyName: kh,
+         worldCode: Oh
```

#### 31. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L416-L427` → after: `L748-L881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L748-L881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L748-L881) · [Before (L416-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L416-L427)

```diff
-       return {
-         games: wZ({
-           items: fZ,
-           games: xZ([], fZ)
-         }).map((ZZ => ({
-           ...ZZ,
-           more: QZ.includes(ZZ.schematicId) ? {
-             from: null
-           } : null
-         }))),
-         cursor: aZ
-       }
+       const {
+         t: vh
+       } = (0, oh.D)(), {
+         settings: Zh,
+         loading: Rh,
+         change: nh,
+         retry: Wh,
+         refresh: Th
+       } = (0, ch.k)(kh), th = (0, Yh.n)(), {
+         state: fh
+       } = Bh, mh = (0, xh.useRef)(Zh);
+       mh.current = Zh;
+       const wh = uh(null !== (bh = fh.whitelist) && void 0 !== bh ? bh : []),
+         lh = null !== fh.whitelist;
+       (0, xh.useEffect)((() => {
+         const hh = mh.current;
+ ... (118 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L431-L432` → after: `L884-L885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L884-L885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L884-L885) · [Before (L431-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L431-L432)

```diff
-     function ff() {}
-     const Qf = (0, aZ.memo)((function(ZZ) {
+     function bb(hh) {
+       var bh;
```

#### 33. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L434-L437` → after: `L887-L888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L887-L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L887-L888) · [Before (L434-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L434-L437)

```diff
-         game: fZ,
-         assets: QZ,
-         review: aZ,
-         footer: sZ
+         manage: Bh,
+         lobbyName: xh
```

#### 34. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L441-L457` → after: `L892-L903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L892-L903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L892-L903) · [Before (L441-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L441-L457)

```diff
-       } = (0, GZ.J)(), {
-         schematicId: rZ,
-         items: NZ
-       } = fZ, [{
-         product: gZ,
-         ownerName: IZ
-       }] = NZ, CZ = void 0 !== aZ;
-       return (0, MZ.jsxs)("li", {
-         className: "StudioMonetiseProductGame",
-         children: [(0, MZ.jsxs)(bZ.LinkPreserveSearch, {
-           className: "StudioMonetiseLink StudioMonetiseArrowLink",
-           to: (0, zZ.g)(rZ),
-           children: [yZ("creatorMonetise:queueOpen", {
-             game: jZ(fZ),
-             creator: null !== IZ && void 0 !== IZ ? IZ : gZ.ownerDbId
-           }), (0, MZ.jsx)(pZ.d, {
- ... (1 more removed lines; see GitHub link above)
+       } = (0, oh.D)(), {
+         state: Oh
+       } = Bh, vh = (0, Zh.f)(), Rh = null !== (bh = Oh.whitelist) && void 0 !== bh ? bh : [];
+       return (0, Ih.jsxs)("div", {
+         className: "LobbyManagePage",
+         children: [(0, Ih.jsxs)(sh.e, {
+           className: "LobbyManageBox",
+           children: [(0, Ih.jsx)(Xh.e, {
+             label: kh("worldSocial:whoCanJoin")
+           }), (0, Ih.jsx)("div", {
+             className: "LobbyManageModeText",
+             children: kh(`worldSocial:${Oh.visibility}`)
```

#### 35. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L459-L473` → after: `L905-L951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L905-L951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L905-L951) · [Before (L459-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L459-L473)

```diff
-         }), (0, MZ.jsx)("ul", {
-           className: "CreatorProductRows",
-           children: NZ.map((ZZ => {
-             var fZ, sZ;
-             return (0, MZ.jsx)(Zf.c, {
-               product: ZZ.product,
-               count: null,
-               assets: QZ,
-               isDeveloper: CZ,
-               onProduct: null !== (fZ = null === aZ || void 0 === aZ ? void 0 : aZ.onProduct) && void 0 !== fZ ? fZ : ff,
-               onDeleted: null !== (sZ = null === aZ || void 0 === aZ ? void 0 : aZ.onDeleted) && void 0 !== sZ ? sZ : ff,
-               inReviewQueue: CZ
-             }, ZZ.product.sku)
-           }))
-         }), sZ]
+         }), "whitelist" === Oh.visibility && Oh.you.canEditWhitelist && (0, Ih.jsx)(Uh, {
+           state: Oh,
+           lobbyName: xh,
+           listed: Rh,
+           isListed: hh => {
+             var bh;
+             return null !== (bh = vh.get(hh.toLowerCase())) && void 0 !== bh ? bh : (0, eh.l)(Rh, hh)
+           },
+           ZC: (hh, bh) => {
+             (0, Vh.reportAnalyticsClick)(bh ? {
+               id: "lobby_manage.whitelist_add",
+               value: "pW"
+             } : {
+               id: "lobby_manage.whitelist_remove"
+             });
+             const xh = hh.toLowerCase();
+ ... (31 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L475-L477` → after: `L953-L958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L953-L958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L953-L958) · [Before (L475-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L475-L477)

```diff
-     }));
- 
-     function af(ZZ) {
+     }
+     var Bb = Bh(10949),
+       xb = Bh(1815);
+     const Vb = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
+     const kb = (0, xh.memo)((function(hh) {
+       var bh;
```

#### 37. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L479-L483` → after: `L960-L961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L960-L961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L960-L961) · [Before (L479-L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L479-L483)

```diff
-         icon: fZ,
-         title: QZ,
-         failed: aZ,
-         empty: sZ,
-         more: GZ,
+         rule: Bh,
+         value: xh,
```

#### 38. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L485-L488` → after: `L963-L966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L963-L966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L963-L966) · [Before (L485-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L485-L488)

```diff
-         hasGames: gZ,
-         loadingMore: IZ,
-         onMore: CZ,
-         children: KZ
+         pending: kh,
+         hiddenNames: Oh,
+         rM: vh,
+         onAction: Zh
```

#### 39. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L490-L516` → after: `L968-L988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L968-L988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L968-L988) · [Before (L490-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L490-L516)

```diff
-       return (0, MZ.jsxs)(WZ.d, {
-         level: 2,
-         surface: "panel",
-         as: "section",
-         className: "StudioMonetiseSection StudioMonetiseProductsByGame",
-         children: [(0, MZ.jsxs)("h2", {
-           className: "StudioMonetiseSectionTitle",
-           children: [(0, MZ.jsx)(pZ.d, {
-             name: fZ
-           }), QZ]
-         }), "loading" === NZ && (0, MZ.jsx)("div", {
-           className: "StudioPageLoader",
-           children: (0, MZ.jsx)(yZ.d, {})
-         }), "error" === NZ && (0, MZ.jsx)("div", {
-           className: "StudioMonetiseSectionNone",
-           children: aZ
- ... (11 more removed lines; see GitHub link above)
+       const {
+         t: Rh
+       } = (0, oh.D)(), nh = hh => vh(Bh, hh), Wh = (hh, bh) => {
+         Zh(Bh, hh, bh)
+       }, Th = (0, Lh.c)(Rh, Bh.label, Oh), Hh = Bh.info ? (0, Lh.c)(Rh, Bh.info, Oh) : void 0, th = Bh.placeholder ? (0, Lh.c)(Rh, Bh.placeholder, Oh) : void 0, fh = (null !== (bh = Bh.options) && void 0 !== bh ? bh : []).map((hh => ({
+         value: hh.value,
+         label: (0, Lh.c)(Rh, hh.label, Oh)
+       }))), Xh = Math.max(0, ...fh.map((hh => function(hh) {
+         let bh = 0;
+         for (const Bh of hh) bh += Vb.test(Bh) ? 2 : 1;
+         return bh
+       }(hh.label)))), mh = Vh && (0, Ih.jsx)("div", {
+         className: "LobbyManageRuleStatus",
+         children: (0, Ih.jsx)(Jh, {
+           status: Vh
+         })
+ ... (5 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L518-L527` → after: `L990-L1021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L990-L1021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L990-L1021) · [Before (L518-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L518-L527)

```diff
-       })
-     }
-     var sf = QZ(1782);
- 
-     function Gf(ZZ) {
-       const [fZ, QZ] = (0, aZ.useState)(!1);
-       return [fZ, (0, aZ.useCallback)((fZ => {
-         QZ(!0), fZ.catch((fZ => {
-           console.error(`Failed to load more: ${ZZ}`, fZ), sf.NotificationProvider.showAlertPopup({
-             title: ZZ
+       });
+       return "toggle" === Bh.kind ? (0, Ih.jsxs)(Ih.Fragment, {
+         children: [(0, Ih.jsx)(Bb.b, {
+           label: Th,
+           checked: !0 === xh,
+           circleInfoText: Hh,
+           disabled: kh,
+           onClick: nh
+         }), mh]
+       }) : "choice" === Bh.kind && fh.length <= 3 ? (0, Ih.jsxs)(Ih.Fragment, {
+         children: [(0, Ih.jsx)(Bb.f, {
+           label: Th,
+           options: fh,
+           value: String(xh),
+           circleInfoText: Hh,
+           onChange: nh
+ ... (16 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L529-L534` → after: `L1023-L1066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1023-L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1023-L1066) · [Before (L529-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L529-L534)

```diff
-         })).finally((() => {
-           QZ(!1)
-         }))
-       }), [ZZ])]
-     }
-     const pf = 1500;
+         }), ("number" === Bh.kind || "text" === Bh.kind) && (0, Ih.jsx)(ah, {
+           value: null === xh ? "" : String(xh),
+           placeholder: th,
+           ariaLabel: Th,
+           onSave: hh => {
+             const bh = hh.trim(),
+               xh = Number(bh);
+             return nh("number" === Bh.kind && "" !== bh && Number.isFinite(xh) ? xh : bh)
+           }
+         }), "action" === Bh.kind && (0, Ih.jsxs)("div", {
+           className: "LobbyManageRuleInput",
+           children: [fh.length > 3 && (0, Ih.jsx)(Qh.e, {
+             options: fh,
+             value: {
+               value: "",
+               label: null !== th && void 0 !== th ? th : Th
+ ... (28 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L538-L612` → after: `L1075-L1092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1075-L1092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1075-L1092) · [Before (L538-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L538-L612)

```diff
-         userContext: fZ,
-         isUserContextUpdating: QZ
-       } = (0, gZ.d)(), [sZ, GZ] = (0, aZ.useState)(0), [pZ, yZ] = (0, aZ.useState)(0);
-       (0, aZ.useEffect)((() => {
-         const ZZ = setTimeout((() => {
-           yZ(sZ)
-         }), pf);
-         return () => {
-           clearTimeout(ZZ)
-         }
-       }), [sZ]);
-       const [rZ, NZ] = (0, lZ.k)((async () => BZ(await (0, uZ.j)(fZ, null))), [fZ, pZ], ZZ && !QZ, "Failed to load creator products on sale", {
-         keepOnReload: () => !0,
-         keepOnFailedReload: !0
-       }), IZ = (0, aZ.useCallback)((async ZZ => {
-         const QZ = await (0, uZ.j)(fZ, ZZ);
- ... (59 more removed lines; see GitHub link above)
+         t: kh
+       } = (0, oh.D)(), Oh = (0, xh.useRef)(null), [vh, Zh] = (0, xh.useState)(""), Rh = () => {
+         const hh = vh.trim();
+         "" !== hh && (Vh(hh, "add"), Oh.current && (Oh.current.value = ""), Zh(""))
+       };
+       return (0, Ih.jsxs)("div", {
+         className: "LobbyManageNames",
+         children: [bh.map((hh => (0, Ih.jsxs)("div", {
+           className: "LobbyManageName",
+           children: [(0, Ih.jsx)("span", {
+             className: "LobbyManageNameText",
+             children: hh
+           }), (0, Ih.jsx)(Kh.f, {
+             className: "LobbyManageIconButton SmallTextLight",
+             ariaLabel: kh("lobbyManage:removeName", {
+               name: hh
+ ... (2 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L614` → after: `L1094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1094) · [Before (L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L614)

```diff
-               yZ(aZ(NZ, gZ.from))
+               Vh(hh, "remove")
```

#### 44. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L616-L617` → after: `L1096-L1097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1096-L1097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1096-L1097) · [Before (L616-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L616-L617)

```diff
-             children: sZ("creatorMonetise:onSaleMoreOfGame", {
-               game: jZ(fZ)
+             children: (0, Ih.jsx)(Th.b, {
+               name: "xmark"
```

#### 45. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L619-L657` → after: `L1099-L1119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1099-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1099-L1119) · [Before (L619-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L619-L657)

```diff
-           })
-         })
-       })),
-       Nf = (0, aZ.memo)((function(ZZ) {
-         let {
-           load: {
-             state: fZ,
-             loadMoreGames: QZ,
-             loadMoreOfGame: aZ
-           }
-         } = ZZ;
-         const {
-           t: sZ
-         } = (0, GZ.J)(), pZ = (0, mZ.d)(), [yZ, rZ] = Gf("creatorMonetise:onSaleFailed"), NZ = "loaded" === fZ.status ? fZ.data.games : [], gZ = "loaded" === fZ.status ? fZ.data.cursor : null;
-         return (0, MZ.jsx)(af, {
-           icon: "store",
- ... (23 more removed lines; see GitHub link above)
+           })]
+         }, hh))), (0, Ih.jsxs)("div", {
+           className: "LobbyManageRuleInput",
+           children: [(0, Ih.jsx)(dh.b, {
+             domRef: Oh,
+             placeholderText: kh("lobbyManage:namePlaceholder"),
+             ariaLabel: kh("lobbyManage:namePlaceholder"),
+             maxLength: 32,
+             onValueChange: hh => {
+               Zh(hh)
+             },
+             onEnter: Rh
+           }), (0, Ih.jsx)(Kh.f, {
+             className: "SmallTextLight",
+             disabled: Bh || "" === vh.trim(),
+             onClick: Rh,
+ ... (5 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L659-L666` → after: `L1121-L1122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1121-L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1121-L1122) · [Before (L659-L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L659-L666)

```diff
-       id: "Products",
-       icon: (0, MZ.jsx)("img", {
-         src: uf.e[0],
-         alt: "",
-         draggable: !1
-       }),
-       titleKey: "creatorMonetise:productsTitle",
-       bodyKey: "creatorMonetise:productsBody"
+       group: "gameplay",
+       title: "lobbyManage:gameplay"
```

#### 47. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L668-L671` → after: `L1124-L1125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1124-L1125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1124-L1125) · [Before (L668-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L668-L671)

```diff
-       id: "Memberships",
-       icon: (0, MZ.jsx)(vf.e, {}),
-       titleKey: "creatorMonetise:membershipsTitle",
-       bodyKey: "creatorMonetise:membershipsBody"
+       group: "world",
+       title: "lobbyManage:world"
```

#### 48. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L674-L689` → after: `L1128-L1146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1128-L1146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1128-L1146) · [Before (L674-L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L674-L689)

```diff
-     function zf() {
-       const {
-         t: ZZ
-       } = (0, GZ.J)(), {
-         userContext: fZ
-       } = (0, gZ.d)(), QZ = (0, qZ.k)(), aZ = fZ.isLoggedIn();
-       return (0, MZ.jsx)(rZ.U, {
-         className: "StudioMonetiseFix",
-         disabled: QZ,
-         onClick: QZ ? void 0 : () => {
-           aZ ? Cf.f.openAccountSettings() : (0, Kf.e)({
-             titleKey: "creatorMonetise:logInTitle"
-           })
-         },
-         children: ZZ(aZ ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
-       })
+     function Zb(hh, bh) {
+       return vb.map((Bh => {
+         let {
+           group: xh,
+           title: Vh
+         } = Bh;
+         const kh = hh.filter((hh => hh.group === xh && void 0 === hh.parent)).map((Bh => {
+           const xh = !0 === bh(Bh) ? hh.filter((hh => hh.parent === Bh.key)) : [];
+           return {
+             rule: Bh,
+             children: xh
+           }
+         }));
+         return {
+           group: xh,
+           title: Vh,
+ ... (3 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L692-L704` → after: `L1149-L1161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1149-L1161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1149-L1161) · [Before (L692-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L692-L704)

```diff
-     function hf() {
-       const {
-         t: ZZ
-       } = (0, GZ.J)(), fZ = (0, qZ.k)();
-       return (0, MZ.jsx)(rZ.U, {
-         className: "StudioMonetiseFix",
-         disabled: fZ,
-         href: kZ.A.myGames,
-         onClick: () => {
-           (0, bZ.navigatePreserveSearch)(kZ.A.myGames)
-         },
-         children: ZZ("studio:myGames")
-       })
+     function Rb(hh) {
+       return hh.flatMap((hh => {
+         let {
+           items: bh
+         } = hh;
+         return bh.flatMap((hh => {
+           let {
+             rule: bh,
+             children: Bh
+           } = hh;
+           return [bh, ...Bh]
+         }))
+       }))
```

#### 50. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L707` → after: `L1164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1164) · [Before (L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L707)

```diff
-     function of(ZZ) {
+     function nb(hh) {
```

#### 51. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L709-L710` → after: `L1166-L1167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1166-L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1166-L1167) · [Before (L709-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L709-L710)

```diff
-         status: fZ,
-         isOwn: QZ
+         manage: bh,
+         rowsShown: Bh
```

#### 52. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L714-L740` → after: `L1171-L1241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1171-L1241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1171-L1241) · [Before (L714-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L714-L740)

```diff
-       } = (0, GZ.J)();
-       return (0, MZ.jsx)("ul", {
-         className: "StudioMonetiseRequirementList",
-         children: vZ.j.map((ZZ => {
-           const sZ = fZ.requirements[ZZ];
-           return (0, MZ.jsxs)(WZ.d, {
-             level: 2,
-             surface: "card",
-             as: "li",
-             className: If()("StudioMonetiseRequirement", {
-               StudioMonetiseRequirementMet: sZ
-             }),
-             children: [(0, MZ.jsx)("span", {
-               className: "StudioMonetiseRequirementIcon",
-               children: (0, MZ.jsx)(pZ.d, {
-                 name: sZ ? "check" : "xmark"
- ... (11 more removed lines; see GitHub link above)
+       } = (0, oh.D)(), Oh = (0, fh.m)("hiddenPlayerNames"), {
+         rules: vh
+       } = bh.state, Rh = (0, Zh.f)(), nh = hh => {
+         const bh = Rh.get(hh.key);
+         return void 0 === bh ? hh.value : bh
+       }, Wh = Zb(vh, nh), [Th] = (0, xh.useState)((() => Rb(Wh).map((hh => hh.key)))), Hh = Bh === 1 / 0 ? null : new Set(Th.slice(0, Bh)), th = hh => null === Hh || Hh.has(hh.key), {
+         hold: Kh
+       } = Rh, mh = (0, xh.useCallback)(((hh, Bh) => {
+         (0, Vh.reportAnalyticsClick)({
+           id: "lobby_manage.set_rule",
+           value: hh.key
+         });
+         const xh = bh.send({
+           type: "setRule",
+           key: hh.key,
+           value: Bh
+ ... (55 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L748-L750` → after: `L1251-L1254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1251-L1254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1251-L1254) · [Before (L748-L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L748-L750)

```diff
-         status: fZ,
-         isOwn: QZ,
-         onAccepted: sZ
+         sectionRef: bh,
+         held: Bh,
+         heading: xh,
+         children: Vh
```

#### 54. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L752-L830` → after: `L1256-L1267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1256-L1267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1256-L1267) · [Before (L752-L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L752-L830)

```diff
-       const {
-         t: yZ
-       } = (0, GZ.J)(), [NZ, gZ] = (0, aZ.useState)(!1), IZ = null !== fZ.agreement, KZ = (0, qZ.k)(), {
-         unmetCount: uZ,
-         canAccept: zZ
-       } = (0, vZ.x)(fZ, QZ && !KZ), hZ = function(ZZ) {
-         return 0 === ZZ ? null : 1 === ZZ ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
-       }(uZ);
-       return (0, MZ.jsxs)(MZ.Fragment, {
-         children: [(0, MZ.jsxs)(WZ.d, {
-           level: 2,
-           surface: "panel",
-           as: "section",
-           className: "StudioMonetiseOnboarding",
-           children: [(0, MZ.jsx)(rZ.H, {}), (0, MZ.jsxs)("header", {
-             className: "StudioMonetiseHero",
- ... (63 more removed lines; see GitHub link above)
+       return (0, Ih.jsxs)("section", {
+         ref: bh,
+         className: "ScrollSection",
+         "data-pad-initial-area": Bh || void 0,
+         children: [xh && (0, Ih.jsx)("div", {
+           className: "ScrollSectionHeading",
+           "data-pad-focusable": Bh || void 0,
+           "data-pad-unavailable": Bh || void 0,
+           children: (0, Ih.jsx)(Xh.e, {
+             label: xh
+           })
+         }), Vh]
```

#### 55. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L833-L847` → after: `L1270-L1315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1270-L1315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1270-L1315) · [Before (L833-L847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L833-L847)

```diff
-     var Jf = QZ(1791),
-       bf = QZ(8533);
-     const Af = [{
-       icon: "store",
-       key: "creatorPayout:helpStores"
-     }, {
-       icon: "globe",
-       key: "creatorPayout:helpServers"
-     }, {
-       icon: "rocket-launch",
-       key: "creatorPayout:helpMarketing"
-     }, {
-       icon: "house",
-       key: "creatorPayout:helpTeam"
-     }];
+     var Hb = Bh(44987);
+     const tb = {
+         players: {
+           icon: "user-group",
+           title: "lobbyManage:players"
+         },
+         joining: {
+           icon: "door-open",
+           title: "lobbyManage:joining"
+         },
+         rules: {
+           icon: "list",
+           title: "lobbyManage:rules"
+         },
+         leaderboard: {
+           icon: "trophy",
+ ... (30 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L849` → after: `L1317-L1320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1317-L1320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1317-L1320) · [Before (L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L849)

```diff
-     function Wf() {
+     function Kb(hh) {
+       let {
+         page: bh
+       } = hh;
```

#### 57. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L852-L854` → after: `L1323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1323) · [Before (L852-L854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L852-L854)

```diff
-       } = (0, GZ.J)(), [fZ, QZ] = (0, aZ.useState)(!1), sZ = () => {
-         QZ(!1)
-       };
+       } = (0, oh.D)(), xh = tb[bh];
```

#### 58. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L856-L900` → after: `L1325-L1327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1325-L1327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1325-L1327) · [Before (L856-L900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L856-L900)

```diff
-         children: [(0, MZ.jsx)("button", {
-           type: "button",
-           className: "CreatorPayoutHelpButton",
-           "aria-label": ZZ("creatorPayout:help"),
-           onClick: () => {
-             QZ(!0)
-           },
-           children: (0, MZ.jsx)(pZ.d, {
-             name: "circle-question"
-           })
-         }), fZ && (0, MZ.jsx)(Jf.f, {
-           close: sZ,
-           exitButton: !0,
-           tone: "neutral",
-           title: "creatorPayout:helpTitle",
-           className: "CreatorPayoutHelpPopup",
- ... (29 more removed lines; see GitHub link above)
+         children: [(0, Ih.jsx)(Th.b, {
+           name: xh.icon
+         }), " ", Bh(xh.title)]
```

#### 59. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L917-L918` → after: `L1332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1332) · [Before (L917-L918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L917-L918)

```diff
-       const fZ = Xf.find((fZ => fZ > ZZ));
-       if (void 0 !== fZ) return fZ;
+       var bh;
```

#### 60. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L920-L927` → after: `L1334-L1424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1334-L1424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1334-L1424) · [Before (L920-L927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L920-L927)

```diff
-         fromUsd: QZ,
-         stepUsd: aZ
-       } = df.reduce(((fZ, QZ) => QZ.fromUsd <= ZZ ? QZ : fZ));
-       return QZ + (Math.floor((ZZ - QZ) / aZ) + 1) * aZ
-     }
- 
-     function tf(ZZ) {
-       return Math.round(ZZ * ef)
+         t: Bh
+       } = (0, oh.D)(), {
+         pages: kh,
+         landing: Oh
+       } = hh, vh = (0, xh.useRef)(null), Zh = (0, xh.useRef)(null), Rh = (0, xh.useRef)(null), [Th] = (0, xh.useState)(null !== (bh = null === Oh || void 0 === Oh ? void 0 : Oh.page) && void 0 !== bh ? bh : null), Hh = null !== Th && kh.includes(Th) ? [Th, ...kh.filter((hh => hh  … [truncated]
+         const bh = Rb(Zb(hh.manage.state.rules, (hh => hh.value)));
+         return Math.max(1, Math.ceil(bh.length / fb))
+       })), Xh = Hh.flatMap((hh => "rules" === hh ? Array(fh).fill(hh) : [hh])), Kh = function(hh, bh) {
+         const [Bh, Vh] = (0, xh.useState)(hh), kh = Bh >= bh;
+         return kh && Bh !== 1 / 0 && Vh(1 / 0), (0, xh.useLayoutEffect)((() => {
+           if (kh) return;
+           let hh = !0;
+           return (0, th.g)().then((() => {
+             hh && Vh((hh => hh + 1))
+           })), () => {
+             hh = !1
+ ... (75 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L931-L939` → after: `L1428-L1430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1428-L1430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1428-L1430) · [Before (L931-L939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L931-L939)

```diff
-       const fZ = [];
-       for (let QZ = Ef(0);; QZ = Ef(QZ)) {
-         const aZ = tf(QZ),
-           sZ = ZZ >= aZ;
-         if (fZ.push({
-             payoutUsd: QZ,
-             barSuperGems: aZ,
-             reached: sZ
-           }), !sZ) return fZ
+       return void 0 === (null === hh || void 0 === hh ? void 0 : hh.page) ? null : {
+         page: hh.page,
+         seq: hh.seq
```

#### 62. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L954` → after: `L1434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1434) · [Before (L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L954)

```diff
-     function Vf(ZZ, fZ) {
+     function lb(hh) {
```

#### 63. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L956-L957` → after: `L1436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1436) · [Before (L956-L957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L956-L957)

```diff
-         visible: QZ,
-         fading: aZ
+         leaderboard: bh
```

#### 64. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L959-L974` → after: `L1438-L1446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1438-L1446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1438-L1446) · [Before (L959-L974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L959-L974)

```diff
-       const {
-         milestones: sZ,
-         rolledOver: GZ,
-         barPosition: pZ
-       } = ZZ, yZ = sZ.length - 1, rZ = Math.max(0, yZ - (QZ - 1)), NZ = 0 === rZ ? 0 : sZ[rZ - 1].payoutUsd, gZ = 0 === rZ ? 0 : sZ[rZ - 1].barSuperGems, IZ = QZ + aZ, CZ = [];
-       for (let bZ = rZ, AZ = NZ; CZ.length < IZ; bZ++) {
-         var KZ, vZ;
-         const ZZ = bZ < sZ.length ? sZ[bZ] : null;
-         AZ = null !== (KZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.payoutUsd) && void 0 !== KZ ? KZ : Ef(AZ);
-         const fZ = bZ < yZ ? "reached" : bZ === yZ ? "next" : "ahead",
-           aZ = Math.max(0, CZ.length + 1 - QZ);
-         CZ.push({
-           usd: AZ,
-           barSuperGems: null !== (vZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.barSuperGems) && void 0 !== vZ ? vZ : tf(AZ),
-           state: fZ,
-           distance: aZ
+       const Bh = (0, Zh.b)(),
+         Rh = (0, vh.l)((0, kh.d)()),
+         nh = (0, Oh.j)(),
+         [oh, Wh] = (0, xh.useState)((() => wb(nh))),
+         [Th, Hh] = (0, xh.useState)(null);
+       return (0, xh.useEffect)((() => {
+         null === nh && (0, Vh.reportAnalyticsClick)({
+           id: "lobby_manage.open",
+           value: "menu_tab"
```

#### 65. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L977-L1003` → after: `L1507-L1551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1507-L1551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1507-L1551) · [Before (L977-L1003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L977-L1003)

```diff
-       const uZ = ZZ => {
-           let fZ = gZ;
-           for (const [QZ, aZ] of CZ.entries()) {
-             if (ZZ < aZ.barSuperGems) return (0, Pf.e)((QZ + (ZZ - fZ) / (aZ.barSuperGems - fZ)) / IZ, 0, 1);
-             fZ = aZ.barSuperGems
-           }
-           return 1
-         },
-         qZ = uZ(pZ),
-         zZ = Math.min(qZ, uZ(GZ)),
-         hZ = Math.max(0, ZZ.superGems),
-         oZ = (nZ = ZZ.memberCoreDays, Math.round(nZ * Mf * Lf / 7));
-       var nZ;
-       const JZ = hZ + oZ === 0 ? 0 : oZ / (hZ + oZ),
-         cZ = qZ - zZ;
-       return {
- ... (11 more removed lines; see GitHub link above)
+       send(hh, bh, Bh) {
+         var xh;
+         return this.statuses.delete(bh), this.pending.set(bh, (null !== (xh = this.pending.get(bh)) && void 0 !== xh ? xh : 0) + 1), this.sendAction(hh).then((hh => {
+           var xh;
+           const Vh = null !== hh && void 0 !== hh ? hh : {
+               requestId: -1,
+               ok: !1,
+               message: Rh
+             },
+             kh = (null !== (xh = this.pending.get(bh)) && void 0 !== xh ? xh : 1) - 1;
+           kh > 0 ? this.pending.set(bh, kh) : this.pending.delete(bh);
+           const Oh = !Vh.ok || Vh.message.length > 0 ? Vh.message : null === Bh ? null : [Bh];
+           return null !== Oh && this.statuses.set(bh, {
+             ok: Vh.ok,
+             text: Oh,
+             until: Date.now() + 4e3
+ ... (29 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1007-L1008` → after: `L1563-L1568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1563-L1568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1563-L1568) · [Before (L1007-L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1007-L1008)

```diff
-     function Df(ZZ) {
-       return ZZ < 1e4 ? ZZ.toLocaleString() : (0, Uf.d)(ZZ)
+     function kh(hh, bh, Bh) {
+       return bh.map((bh => {
+         if ("string" === typeof bh) return bh;
+         const xh = "str" in bh ? bh.str : bh;
+         return "string" === typeof xh ? xh : "entityName" in xh ? xh.entityName : "translationKey" in xh ? hh(xh.translationKey, (0, Vh.t)(xh.params, Bh)) : ""
+       })).join("")
```

#### 67. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1013-L1032` → after: `L1571-L1573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1571-L1573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1571-L1573) · [Before (L1013-L1032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1013-L1032)

```diff
-     function Ff(ZZ) {
-       let {
-         line: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, GZ.J)(), aZ = function(ZZ) {
-         return null !== ZZ.priceSuperGems && ZZ.barSuperGems < ZZ.priceSuperGems ? ZZ.priceSuperGems : null
-       }(fZ);
-       return (0, MZ.jsxs)("span", {
-         className: If()("CreatorPayoutLineCount", {
-           CreatorPayoutLineCountLost: null !== aZ && fZ.barSuperGems <= 0
-         }),
-         children: [(0, MZ.jsx)(vf.g, {}), null !== aZ && (0, MZ.jsx)("s", {
-           className: "CreatorPayoutLineStruck",
-           children: aZ.toLocaleString()
- ... (4 more removed lines; see GitHub link above)
+     function Oh(hh, bh, Bh, kh, Oh) {
+       return Oh - kh < 6e4 ? hh(`${Bh}JustNow`) : hh(Bh, {
+         time: (0, xh.R)((0, Vh.p)(bh, Bh), kh, Oh)
```

#### 68. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1036-L1043` → after: `L1589-L1593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1589-L1593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1589-L1593) · [Before (L1036-L1043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1036-L1043)

```diff
-     function Tf(ZZ, fZ) {
-       var QZ, aZ;
-       switch (fZ.kind) {
-         case "adjustment":
-           return null !== (QZ = fZ.note) && void 0 !== QZ ? QZ : ZZ("creatorPayout:lineAdjustment");
-         case "superGemSale":
-           return null !== (aZ = fZ.productName) && void 0 !== aZ ? aZ : fZ.sku
-       }
+     function Vh(hh, bh, Bh) {
+       const xh = hh.filter((hh => hh.name !== bh)),
+         Vh = xh.filter((hh => "none" === hh.role)).sort(((hh, bh) => bh.at - hh.at)),
+         kh = xh.filter((hh => "none" !== hh.role)).sort(((hh, bh) => Bh.indexOf(hh.role) - Bh.indexOf(bh.role) || bh.at - hh.at));
+       return [...hh.some((hh => hh.name === bh)) && null !== bh ? [bh] : [], ...[...Vh, ...kh].map((hh => hh.name))]
```

#### 69. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1089-L1095` → after: `L1596-L1603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1596-L1603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1596-L1603) · [Before (L1089-L1095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1089-L1095)

```diff
-     function xf(ZZ) {
-       let {
-         children: fZ
-       } = ZZ;
-       return (0, MZ.jsx)(MZ.Fragment, {
-         children: (0, Sf.c)() && fZ
-       })
+     function kh(hh, bh) {
+       const Bh = hh.banned.map((hh => hh.name)),
+         xh = new Set(Bh);
+       return {
+         here: Vh(hh.here, bh, hh.roles.map((hh => hh.role))),
+         away: hh.away.filter((hh => !xh.has(hh.name))).map((hh => hh.name)),
+         banned: Bh
+       }
```

#### 70. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1099-L1102` → after: `L1607-L1618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1607-L1618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1607-L1618) · [Before (L1099-L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1099-L1102)

```diff
-       return (0, MZ.jsx)(Rf, {
-         line: ZZ,
-         isOwn: QZ
-       }, fZ)
+       const xh = new Set([...hh.here, ...hh.away, ...hh.banned]),
+         Vh = kh(bh, Bh),
+         Oh = bh => {
+           const Bh = Vh[bh].filter((hh => !xh.has(hh)));
+           for (const hh of Bh) xh.add(hh);
+           return [...hh[bh], ...Bh]
+         };
+       return {
+         here: Oh("here"),
+         away: Oh("away"),
+         banned: Oh("banned")
+       }
```

#### 71. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1105-L1145` → after: `L1621-L1638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1621-L1638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1621-L1638) · [Before (L1105-L1145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1105-L1145)

```diff
-     function jf(ZZ) {
-       let {
-         progress: fZ,
-         isOwn: QZ
-       } = ZZ;
-       const {
-         t: sZ
-       } = (0, GZ.J)(), [yZ, rZ] = (0, aZ.useState)(!1), {
-         transactions: NZ
-       } = fZ, gZ = NZ.slice(0, yZ ? lf : mf);
-       return (0, MZ.jsxs)("div", {
-         className: "CreatorPayoutSales",
-         children: [(0, MZ.jsx)("h3", {
-           className: "CreatorPayoutSubTitle",
-           children: sZ(null === fZ.periodStart ? "creatorPayout:salesTitle" : "creatorPayout:salesTitleMonth")
-         }), 0 === NZ.length && (0, MZ.jsx)("p", {
- ... (25 more removed lines; see GitHub link above)
+     function vh(hh, bh) {
+       const Bh = hh.here.find((hh => hh.name === bh));
+       if (Bh) return {
+         section: "here",
+         player: Bh
+       };
+       const xh = hh.banned.find((hh => hh.name === bh));
+       if (xh) return {
+         section: "banned",
+         bannedAt: xh.at
+       };
+       const Vh = hh.away.find((hh => hh.name === bh));
+       return Vh ? {
+         section: "away",
+         player: Vh
+       } : {
+ ... (2 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1148-L1150` → after: `L1641-L1646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1641-L1646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1641-L1646) · [Before (L1148-L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1148-L1150)

```diff
-       rolledOver: "CreatorPayoutSwatch CreatorPayoutSwatchRolledOver",
-       gems: "CreatorPayoutSwatch CreatorPayoutSwatchGems",
-       cores: "CreatorPayoutSwatch CreatorPayoutSwatchCores"
+       gamemode: !1,
+       roles: [],
+       fixedRole: null,
+       kick: !1,
+       ban: !1,
+       unban: !1
```

#### 73. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1154-L1159` → after: `L1650-L1651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1650-L1651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1650-L1651) · [Before (L1154-L1159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1154-L1159)

```diff
-       let {
-         part: fZ
-       } = ZZ;
-       return (0, MZ.jsx)("span", {
-         className: Bf[fZ]
-       })
+       const bh = hh.can.roles.filter((bh => "none" !== bh || "none" !== hh.role));
+       return bh.some((bh => bh !== hh.role)) ? bh : []
```

#### 74. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1161-L1169` → after: `L1653-L1657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1653-L1657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1653-L1657) · [Before (L1161-L1169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1161-L1169)

```diff
-     var fQ = QZ(1932);
-     const QQ = 4,
-       aQ = {
-         visible: 7,
-         fading: 2
-       },
-       sQ = {
-         visible: 3,
-         fading: 1
+ 
+     function nh(hh, bh) {
+       if ("banned" === hh.section) return {
+         ...Zh,
+         unban: !0
```

#### 75. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1171-L1178` → after: `L1659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1659) · [Before (L1171-L1178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1171-L1178)

```diff
-     const GQ = (0, aZ.memo)((function(ZZ) {
-       let {
-         usd: fZ,
-         barSuperGems: QZ,
-         state: sZ,
-         leftPercent: yZ,
-         distance: rZ
-       } = ZZ;
+       if ("gone" === hh.section) return Zh;
```

#### 76. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1180-L1186` → after: `L1661-L1703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1661-L1703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1661-L1703) · [Before (L1180-L1186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1180-L1186)

```diff
-         t: NZ
-       } = (0, GZ.J)(), gZ = (0, aZ.useRef)(null), IZ = "next" === sZ;
-       return (0, fQ.e)(gZ, IZ), (0, MZ.jsxs)("li", {
-         ref: gZ,
-         className: If()("CreatorPayoutTrackMilestone", `CreatorPayoutTrackMilestone_${sZ}`, rZ > 0 && `CreatorPayoutTrackMilestone_far${rZ}`),
-         style: {
-           left: `${yZ}%`
+         player: Bh
+       } = hh, xh = "here" === hh.section, Vh = Rh(Bh), kh = xh && bh && null !== Bh.gamemode && Bh.can.gamemode;
+       return {
+         gamemode: kh,
+         roles: Vh,
+         fixedRole: 0 !== Vh.length || "none" === Bh.role && !kh ? null : Bh.role,
+         kick: xh && Bh.can.kick,
+         ban: Bh.can.ban,
+         unban: !1
+       }
+     }
+ 
+     function oh(hh, bh) {
+       return hh.here.filter((hh => hh.name !== bh && "none" === hh.role && hh.can.kick)).length
+     }
+   },
+ ... (27 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1188-L1205` → after: `L1705-L1732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1705-L1732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1705-L1732) · [Before (L1188-L1205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1188-L1205)

```diff
-         children: [IZ && (0, MZ.jsx)("span", {
-           className: "CreatorPayoutTrackRays"
-         }), (0, MZ.jsx)("span", {
-           className: "CreatorPayoutTrackUsd",
-           children: NZ("creatorPayout:usd", {
-             amount: Df(fZ)
-           })
-         }), (0, MZ.jsx)("span", {
-           className: "CreatorPayoutTrackMarker",
-           children: "reached" === sZ && (0, MZ.jsx)(pZ.d, {
-             name: "check"
-           })
-         }), (0, MZ.jsxs)("span", {
-           className: "CreatorPayoutTrackGems",
-           children: [(0, MZ.jsx)(vf.g, {}), (0, Uf.d)(QZ)]
-         })]
- ... (2 more removed lines; see GitHub link above)
+         statusOf: hh => Oh.statusOf(hh, Date.now()),
+         showStatus: (hh, bh) => {
+           Oh.show(hh, bh)
+         },
+         isPending: hh => Oh.isPending(hh)
+       }), [hh, bh, Oh])
+     }
+ 
+     function vh() {
+       const [hh, bh] = (0, xh.useState)(new Map);
+       return {
+         get: bh => hh.get(bh),
+         hold: (0, xh.useCallback)(((hh, Bh, xh) => {
+           bh((bh => new Map(bh).set(hh, Bh))), xh.then((() => {
+             bh((bh => {
+               const Bh = new Map(bh);
+ ... (12 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1209` → after: `L1736-L1742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1736-L1742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1736-L1742) · [Before (L1209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1209)

```diff
-         track: fZ
+         pages: bh,
+         bodyRef: Bh,
+         innerRef: Vh,
+         tabsRef: kh,
+         mountedCount: Oh,
+         lastMounted: vh,
+         placeFocused: Zh
```

#### 79. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1211-L1305` → after: `L1744-L1822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1744-L1822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1744-L1822) · [Before (L1211-L1305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1211-L1305)

```diff
-       const {
-         t: QZ
-       } = (0, GZ.J)(), {
-         milestones: aZ,
-         fill: sZ,
-         filled: yZ,
-         startUsd: rZ,
-         fadeFrom: NZ,
-         nextUsd: gZ
-       } = fZ, IZ = aZ.length, CZ = {
-         transform: `translateX(${0===yZ?"-100%":`max(${100*(yZ-1)}%, -100% + ${QQ}px)`})`
-       };
-       return (0, MZ.jsx)("div", {
-         className: "CreatorPayoutTrack",
-         children: (0, MZ.jsxs)("div", {
-           className: "CreatorPayoutTrackRoad",
- ... (79 more removed lines; see GitHub link above)
+       const Rh = (0, xh.useRef)(new Map),
+         [nh, oh] = (0, xh.useState)(null),
+         Wh = (0, xh.useRef)(nh),
+         Th = (0, xh.useRef)(0),
+         [Hh, th] = (0, xh.useState)(bh[0]),
+         fh = null !== nh && void 0 !== nh ? nh : bh.includes(Hh) ? Hh : bh[0],
+         Xh = (0, xh.useRef)(Zh);
+       Xh.current = Zh;
+       const Kh = hh => {
+           Wh.current = hh, oh(hh)
+         },
+         mh = hh => {
+           var bh;
+           const xh = Bh.current,
+             Vh = Rh.current.get(hh);
+           void 0 !== Vh && (!0 !== (null === (bh = Xh.current) || void 0 === bh ? void 0 : bh.call(Xh, Vh)) && (null === Vh.previousElementSibling ? xh.scrollTop = 0 : Vh.scrollIntoView({
+ ... (63 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1310-L1317` → after: `L1840-L1843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1840-L1843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1840-L1843) · [Before (L1310-L1317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1310-L1317)

```diff
-         progress: fZ,
-         joined: QZ
-       } = ZZ;
-       const {
-         t: aZ
-       } = (0, GZ.J)(), sZ = Vf(fZ, (0, IZ.o)(NZ.p) ? sQ : aQ), {
-         fill: yZ,
-         unlockedUsd: gZ
+         label: bh,
+         icon: Bh,
+         placeholder: Vh,
+         onSubmit: oh
```

#### 81. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1319-L1361` → after: `L1845-L1893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1845-L1893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1845-L1893) · [Before (L1319-L1361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1319-L1361)

```diff
-       return (0, MZ.jsxs)(MZ.Fragment, {
-         children: [(0, MZ.jsx)(pQ, {
-           track: sZ
-         }), QZ && (0, MZ.jsxs)("div", {
-           className: "CreatorPayoutFoot",
-           children: [(0, MZ.jsxs)("span", {
-             className: "CreatorPayoutLegend",
-             children: [yZ.rolledOver > 0 && (0, MZ.jsxs)("span", {
-               className: "CreatorPayoutLegendItem",
-               children: [(0, MZ.jsx)(ZQ, {
-                 part: "rolledOver"
-               }), aZ("creatorPayout:legendRolledOver")]
-             }), (0, MZ.jsxs)("span", {
-               className: "CreatorPayoutLegendItem",
-               children: [(0, MZ.jsx)(ZQ, {
-                 part: "gems"
- ... (27 more removed lines; see GitHub link above)
+       const Wh = (0, xh.useRef)(null),
+         [Th, Hh] = (0, xh.useState)(""),
+         [th, fh] = (0, xh.useState)("Enter"),
+         [Xh, Kh] = (0, xh.useState)(null);
+       (0, xh.useEffect)((() => {
+         if ("Success" !== th && "Error" !== th) return;
+         const hh = setTimeout((() => {
+           "Success" === th && Wh.current && (Wh.current.value = "", Hh("")), fh("Enter")
+         }), "Success" === th ? 1e3 : 4e3);
+         return () => {
+           clearTimeout(hh)
+         }
+       }), [th]);
+       const mh = () => {
+         const hh = Th.trim();
+         "" !== hh && "Enter" === th && (fh("Loading"), oh(hh).then((hh => {
+ ... (33 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1369-L1371` → after: `L1919-L1920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1919-L1920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1919-L1920) · [Before (L1369-L1371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1369-L1371)

```diff
-         isOwn: fZ,
-         joined: QZ,
-         state: aZ
+         visibility: bh,
+         onPick: Bh
```

#### 83. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1375-L1407` → after: `L1924-L1967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1924-L1967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1924-L1967) · [Before (L1375-L1407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1375-L1407)

```diff
-       } = (0, GZ.J)();
-       let rZ = kf;
-       return QZ && (rZ = "loaded" === aZ.status ? aZ.data : null), (0, MZ.jsxs)(WZ.d, {
-         level: 2,
-         surface: "panel",
-         as: "section",
-         className: "StudioMonetiseSection StudioMonetisePayout",
-         children: [(0, MZ.jsxs)("div", {
-           className: "CreatorPayoutTitleRow",
-           children: [(0, MZ.jsxs)("h2", {
-             className: "StudioMonetiseSectionTitle",
-             children: [(0, MZ.jsx)(pZ.d, {
-               name: "coins"
-             }), sZ(fZ ? "creatorPayout:title" : "creatorPayout:titleDev")]
-           }), (0, MZ.jsx)(Wf, {})]
-         }), (0, MZ.jsx)("p", {
- ... (17 more removed lines; see GitHub link above)
+       } = (0, Oh.D)(), oh = (0, xh.useRef)([]);
+       return (0, Zh.jsx)("div", {
+         className: "WorldSocialTiles",
+         role: "group",
+         "aria-label": Vh("worldSocial:whoCanJoin"),
+         children: nh.map(((hh, xh) => {
+           const Oh = hh === bh;
+           return (0, Zh.jsxs)("button", {
+             ref: hh => {
+               oh.current[xh] = hh
+             },
+             type: "button",
+             className: kh()("WorldSocialTile", {
+               WorldSocialTileSelected: Oh
+             }),
+             "aria-pressed": Oh,
+ ... (28 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1414-L1420` → after: `L1982-L1984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1982-L1984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1982-L1984) · [Before (L1414-L1420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1414-L1420)

```diff
-         load: {
-           state: QZ,
-           loadingMore: sZ,
-           loadMore: pZ,
-           onProduct: yZ,
-           onDeleted: rZ
-         }
+         pW: bh,
+         children: Bh,
+         ...vh
```

#### 85. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1424-L1438` → after: `L1988-L1993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1988-L1993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1988-L1993) · [Before (L1424-L1438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1424-L1438)

```diff
-       } = (0, GZ.J)(), gZ = (0, mZ.d)(), IZ = "loaded" === QZ.status ? QZ.data : null, CZ = (0, aZ.useMemo)((() => null === IZ ? [] : wZ(IZ)), [IZ]), KZ = (0, aZ.useMemo)((() => ({
-         onProduct: yZ,
-         onDeleted: rZ
-       })), [yZ, rZ]), vZ = null !== (fZ = null === IZ || void 0 === IZ ? void 0 : IZ.cursor) && void 0 !== fZ ? fZ : null;
-       return (0, MZ.jsx)(af, {
-         icon: "shield-halved",
-         title: NZ("creatorMonetise:queueTitle"),
-         failed: NZ("creatorMonetise:queueFailed"),
-         empty: NZ("creatorMonetise:queueEmpty"),
-         more: NZ("creatorMonetise:queueMore"),
-         status: QZ.status,
-         hasGames: CZ.length > 0,
-         loadingMore: sZ,
-         onMore: null === vZ ? null : () => {
-           pZ(vZ)
+       } = (0, xh.D)();
+       return (0, Oh.jsx)("div", {
+         className: "WhitelistTickRow",
+         "data-click-sound": "on",
+         onClick: () => {
+           bh.onChange(!bh.on)
```

#### 86. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1440-L1456` → after: `L1995-L2018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1995-L2018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L1995-L2018) · [Before (L1440-L1456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1440-L1456)

```diff
-         children: CZ.map((ZZ => (0, MZ.jsx)(Qf, {
-           game: ZZ,
-           assets: gZ,
-           review: KZ
-         }, ZZ.schematicId)))
-       })
-     }
- 
-     function gQ() {
-       const {
-         dbId: ZZ
-       } = (0, sZ.H)(), fZ = (0, qZ.h)() && void 0 !== ZZ;
-       return (0, MZ.jsx)(qZ.d.Provider, {
-         value: fZ,
-         children: (0, MZ.jsx)(IQ, {
-           dbId: ZZ
- ... (1 more removed lines; see GitHub link above)
+         children: (0, Oh.jsx)(Vh.g, {
+           ...vh,
+           opensProfileCard: !1,
+           children: (0, Oh.jsxs)("div", {
+             className: "WhitelistTickRowActions",
+             "data-click-sound": "off",
+             onClick: hh => {
+               hh.stopPropagation()
+             },
+             children: [Bh, (0, Oh.jsx)("label", {
+               className: "WhitelistTickRowTick",
+               children: (0, Oh.jsx)(kh.c, {
+                 checked: bh.on,
+                 disabled: !1,
+                 ariaLabel: Zh("worldSocial:letJoin", {
+                   playerName: vh.playerSocialPreview.name
+ ... (8 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1462` → after: `L2044-L2047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2044-L2047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2044-L2047) · [Before (L1462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1462)

```diff
-         dbId: fZ
+         worldCode: bh,
+         message: Bh,
+         discordInvite: Vh,
+         pending: Kh
```

#### 88. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1466-L1570` → after: `L2051-L2059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2051-L2059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2051-L2059) · [Before (L1466-L1570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1466-L1570)

```diff
-       } = (0, GZ.J)(), sZ = (0, qZ.k)(), {
-         userContext: hZ
-       } = (0, gZ.d)(), oZ = (0, vZ.A)(fZ, {
-         refresh: !0
-       }), [nZ, JZ] = (0, aZ.useState)(!1), [cZ, bZ] = (0, aZ.useState)(!1), AZ = (0, aZ.useRef)(null), WZ = () => {
-         AZ.current ??= vZ.h.prefetch(hZ)
-       };
-       (0, aZ.useEffect)((() => () => {
-         var ZZ;
-         null === (ZZ = AZ.current) || void 0 === ZZ || ZZ.call(AZ)
-       }), []);
-       const SZ = void 0 === fZ,
-         LZ = SZ || sZ,
-         eZ = "loaded" === oZ.kind ? oZ.status.tab : null,
-         XZ = "loaded" === oZ.kind && "monetiseOnboarding" === eZ && null !== oZ.status.agreement,
-         dZ = "monetiseManage" === eZ || "monetiseRevoked" === eZ || XZ,
- ... (89 more removed lines; see GitHub link above)
+       } = (0, Oh.D)(), {
+         isTouchScreen: wh
+       } = (0, Rh.m)(["isTouchScreen"]), [lh] = (0, xh.useState)(wh), Ch = Zh.featureFlags.canUseInviteLinks || (0, oh.c)(), ih = (0, Th.j)(Ch && null === Bh), [Yh, Qh] = (0, oh.k)(), Lh = (0, xh.useRef)(null);
+       if (null !== Bh) return (0, Xh.jsxs)("div", {
+         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
+         children: [(0, Xh.jsx)(th.b, {
+           name: "lock"
+         }), (0, Xh.jsx)("span", {
+           children: Bh
```

#### 89. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1573-L1591` → after: `L2062-L2081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2062-L2081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2062-L2081) · [Before (L1573-L1591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1573-L1591)

```diff
-       const {
-         status: Qf
-       } = oZ, af = LZ && "monetiseManage" === Qf.tab ? Qf.agreement : null, sf = {
-         onPointerEnter: WZ,
-         onPointerDown: WZ,
-         onClick: () => {
-           WZ(), AZ.current = null, bZ(!0)
-         }
-       }, pf = (0, MZ.jsxs)(MZ.Fragment, {
-         children: [(0, MZ.jsx)(pZ.d, {
-           name: "file-lines"
-         }), QZ("creatorMonetise:agreementTitle")]
-       }), rf = (0, MZ.jsx)(NQ, {
-         load: jZ
-       }), gf = EZ && (0, MZ.jsx)(RZ, {
-         owner: LZ ? null : Qf,
- ... (3 more removed lines; see GitHub link above)
+       const ph = Ch ? ih : bh,
+         dh = lh && Ch && (0, oh.d)(),
+         Ih = hh => {
+           null !== ph && (0, oh.g)(ph, {
+             useShareSheet: hh,
+             shareText: mh("socialBar:worldLinkShareText"),
+             onOutcome: hh => {
+               if ((0, nh.reportAnalyticsClick)({
+                   id: "world_social.copy_link",
+                   value: "copied" !== hh || Ch ? hh : "code"
+                 }), "copied" === hh) Qh();
+               else if ("failed" === hh) {
+                 var bh;
+                 null === (bh = Lh.current) || void 0 === bh || bh.focus(), vh.f.showMessage({
+                   translationKey: "partyBar:copyFailed"
+                 })
+ ... (4 more added lines; see GitHub link above)
```

#### 90. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1593-L1616` → after: `L2083-L2099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2083-L2099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2083-L2099) · [Before (L1593-L1616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1593-L1616)

```diff
-         className: "StudioPage StudioMonetise AnimFadeIn",
-         children: [ff, EZ && (0, MZ.jsxs)("div", {
-           className: "StudioPageHeader",
-           children: [(0, MZ.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: LZ ? QZ("creatorMonetise:tab") : (0, vZ.r)(QZ, Qf)
-           }), af && !sZ && (0, MZ.jsx)(rZ.g, {
-             ...sf,
-             children: pf
-           }), af && sZ && (0, MZ.jsxs)("div", {
-             className: "CreatorViewAgreement",
-             children: [(0, MZ.jsx)(rZ.g, {
-               disabled: !0,
-               children: pf
-             }), (0, MZ.jsx)("span", {
-               className: "CreatorViewNote",
- ... (8 more removed lines; see GitHub link above)
+         className: kh()("WorldSocialLinkRow", {
+           WorldSocialLinkRowShares: dh
+         }),
+         children: [!Ch && (0, Xh.jsx)("span", {
+           className: "WorldSocialCodeLabel",
+           children: mh("worldSocial:worldCode")
+         }), (0, Xh.jsx)(fh.c, {
+           as: "input",
+           level: 2,
+           surface: "input",
+           ref: Lh,
+           className: "WorldSocialLink",
+           readOnly: !0,
+           value: null !== ph && void 0 !== ph ? ph : "",
+           "aria-label": mh(Ch ? "worldSocial:worldLink" : "worldSocial:worldCode"),
+           onFocus: hh => {
+ ... (1 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1618-L1627` → after: `L2101-L2104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2101-L2104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2101-L2104) · [Before (L1618-L1627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1618-L1627)

```diff
-         }), "monetiseRevoked" === Qf.tab && LZ && (0, MZ.jsx)(KZ.d, {
-           status: Qf
-         }), DZ && gf, (dZ || "monetiseOnboarding" === Qf.tab && LZ) && (0, MZ.jsx)(rQ, {
-           isOwn: LZ,
-           joined: dZ,
-           state: iZ
-         }), !DZ && gf, FZ && !BZ && rf, FZ && (0, MZ.jsx)(Nf, {
-           load: TZ
-         }), cZ && af && (0, MZ.jsx)(CZ.d, {
-           close: () => {
+         }), (0, Xh.jsxs)(Hh.c, {
+           className: "WorldSocialCopy",
+           disabled: Kh || null === ph,
+           onClick: () => {
```

#### 92. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1630-L1633` → after: `L2107-L2125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2107-L2125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2107-L2125) · [Before (L1630-L1633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1630-L1633)

```diff
-           mode: {
-             kind: "read",
-             accepted: af
-           }
+           children: [(0, Xh.jsx)(th.b, {
+             name: Yh ? "check" : "copy"
+           }), " ", mh(Yh ? "general:copied" : "general:copy")]
+         }), Vh && (0, Xh.jsxs)(Hh.c, {
+           className: "WorldSocialCopy",
+           disabled: Kh,
+           onClick: Wh.openDiscordInvite,
+           children: [(0, Xh.jsx)(th.b, {
+             name: "user-plus"
+           }), " ", mh("general:invite")]
+         }), dh && (0, Xh.jsxs)(Hh.c, {
+           className: "WorldSocialShare",
+           disabled: Kh || null === ph,
+           onClick: () => {
+             Ih(!0)
+           },
+ ... (3 more added lines; see GitHub link above)
```

#### 93. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1638` → after: `L2130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2130) · [Before (L1638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1638)

```diff
-   8533: (ZZ, fZ, QZ) => {
+   42913: (hh, bh, Bh) => {
```

#### 94. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1640` → after: `L2132-L2134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2132-L2134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2132-L2134) · [Before (L1640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1640)

```diff
-       d: () => rZ
+       e: () => Th,
+       h: () => Wh,
+       i: () => oh
```

#### 95. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1642-L1646` → after: `L2136-L2157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2136-L2157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2136-L2157) · [Before (L1642-L1646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1642-L1646)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ),
-       pZ = QZ(2269),
-       yZ = QZ(1395);
+     var xh = Bh(391),
+       Vh = Bh(1467),
+       kh = Bh(2139),
+       Oh = Bh(3860),
+       vh = Bh(3306),
+       Zh = Bh(1924),
+       Rh = Bh(42916),
+       nh = Bh(1364);
+ 
+     function oh(hh, bh) {
+       var Bh;
+       return {
+         isError: !1,
+         name: hh,
+         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
+         cosmetics: null !== bh && void 0 !== bh ? bh : {},
+ ... (6 more added lines; see GitHub link above)
```

#### 96. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1650-L1653` → after: `L2161-L2168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2161-L2168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2161-L2168) · [Before (L1650-L1653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1650-L1653)

```diff
-         children: fZ,
-         className: QZ,
-         padDefaultFocus: sZ = !1,
-         onScrolledToEnd: rZ
+         player: bh,
+         isFriend: Bh = !1,
+         status: xh,
+         showLocation: Zh = void 0 === xh,
+         pW: oh,
+         onSendFriendRequest: Wh,
+         actions: Th,
+         zIndex: Hh
```

#### 97. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1655-L1668` → after: `L2170-L2196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2170-L2196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2170-L2196) · [Before (L1655-L1668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1655-L1668)

```diff
-       const NZ = (0, aZ.useRef)(null),
-         {
-           after: gZ
-         } = (0, pZ.k)(NZ, "y");
-       return (0, aZ.useEffect)((() => {
-         gZ || null === rZ || void 0 === rZ || rZ()
-       }), [gZ, rZ]), (0, yZ.jsx)("div", {
-         ref: NZ,
-         className: GZ()("ScrollToEndText", QZ, {
-           ScrollToEndTextMoreBelow: gZ
-         }),
-         tabIndex: 0,
-         "data-pad-focusable": !0,
-         "data-pad-default-focus": sZ || void 0,
+       const {
+         t: th
+       } = (0, Vh.D)();
+       let fh = xh;
+       null !== oh && void 0 !== oh && oh.on && (fh = (0, nh.jsxs)(nh.Fragment, {
+         children: [null !== xh && void 0 !== xh ? xh : (0, nh.jsx)(vh.c, {
+           socialPreview: bh
+         }), (0, nh.jsxs)("span", {
+           className: "WorldSocialCanJoin",
+           children: [" \xb7 ", th("worldSocial:canJoin")]
+         })]
+       }));
+       const Xh = {
+         playerSocialPreview: bh,
+         isFriend: Bh,
+         hideFriendBadge: !0,
+ ... (11 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1900` → after: `L2207-L2213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2207-L2213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2207-L2213) · [Before (L1900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1900)

```diff
-         threshold: fZ
+         row: bh,
+         pW: Bh,
+         canInvite: xh,
+         pending: kh,
+         invited: Oh,
+         onInvite: vh,
+         zIndex: Rh
```

#### 99. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1902-L1918` → after: `L2215-L2232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2215-L2232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2215-L2232) · [Before (L1902-L1918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1902-L1918)

```diff
-       return Number.isFinite(fZ)
-     }));
- 
-     function pZ(ZZ) {
-       const fZ = Math.abs(ZZ),
-         QZ = ZZ < 0 ? "-" : "";
-       for (const {
-           threshold: aZ,
-           suffix: sZ
-         }
-         of GZ)
-         if (fZ >= aZ) {
-           const ZZ = fZ / aZ;
-           if (ZZ >= 1e3) return `${QZ}${fZ.toExponential(2).replace("e+","e")}`;
-           let GZ;
-           return GZ = ZZ >= 100 ? Math.floor(ZZ).toString() : ZZ >= 10 ? ZZ.toFixed(1).replace(/\.0$/, "") : ZZ.toFixed(2).replace(/\.?0+$/, ""), `${QZ}${GZ}${sZ}`
- ... (1 more removed lines; see GitHub link above)
+       const {
+         t: oh
+       } = (0, Vh.D)(), Th = "online" === bh.place ? Zh.c : Zh.f;
+       return (0, nh.jsx)(Wh, {
+         player: bh.friend,
+         isFriend: !0,
+         status: "here" === bh.place ? oh("worldSocial:inThisWorld") : void 0,
+         showLocation: !0,
+         pW: Bh,
+         zIndex: Rh,
+         actions: xh && (0, nh.jsx)(Th, {
+           className: "WorldSocialInvite SmallTextLight",
+           disabled: kh || Oh,
+           onClick: vh,
+           ariaLabel: `${oh("worldSocial:invite")} ${bh.friend.name}`,
+           children: oh(Oh ? "worldSocial:invited" : "worldSocial:invite")
+ ... (2 more added lines; see GitHub link above)
```

#### 100. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1921` → after: `L2235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2235) · [Before (L1921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1921)

```diff
-   10036: (ZZ, fZ, QZ) => {
+   42899: (hh, bh, Bh) => {
```

#### 101. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1934-L1939` → after: `L2238-L2239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2238-L2239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2238-L2239) · [Before (L1934-L1939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1934-L1939)

```diff
-       g: () => uZ,
-       i: () => CZ,
-       m: () => gZ,
-       p: () => GZ,
-       t: () => sZ,
-       w: () => nZ
+       h: () => Zh,
+       k: () => Th
```

#### 102. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1941-L1943` → after: `L2241-L2245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2241-L2245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2241-L2245) · [Before (L1941-L1943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1941-L1943)

```diff
-     var aZ = QZ(8460);
-     const sZ = 2e3,
-       GZ = 2e4;
+     var xh = Bh(52),
+       Vh = Bh(3127),
+       kh = Bh(2678),
+       Oh = Bh(1391),
+       vh = Bh(2150);
```

#### 103. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1946` → after: `L2248-L2255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2248-L2255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2248-L2255) · [Before (L1946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1946)

```diff
-       return ZZ.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
+       const bh = {
+         lobbyName: hh,
+         answer: null,
+         response: Vh.e.getSocialSettings(hh)
+       };
+       return bh.response.then((hh => {
+         bh.answer = hh
+       })), bh
```

#### 104. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1950` → after: `L2260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2260) · [Before (L1950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1950)

```diff
-       return ZZ.replace(/\$/g, "\\$")
+       Rh.set(hh.lobbyName, hh)
```

#### 105. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1952` → after: `L2262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2262) · [Before (L1952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1952)

```diff
-     const rZ = /[.!?](?=\s|\*|_|$)|\n|$/g;
+     const oh = new Map;
```

#### 106. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1954-L1957` → after: `L2264-L2266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2264-L2266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2264-L2266) · [Before (L1954-L1957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1954-L1957)

```diff
-     function NZ(ZZ, fZ) {
-       rZ.lastIndex = fZ;
-       const QZ = rZ.exec(ZZ);
-       return QZ.index + QZ[0].length
+     function Wh() {
+       var hh, bh;
+       return null !== (hh = null === (bh = Oh.userContextManager.peekCurrentUserContextOwner()) || void 0 === bh ? void 0 : bh.whamm) && void 0 !== hh ? hh : null
```

#### 107. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1961` → after: `L2270-L2365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2270-L2365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2270-L2365) · [Before (L1961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1961)

```diff
-       return (0, aZ.t)(ZZ, /\s+/g, (0, aZ.q)(".!?")).flatMap((ZZ => ZZ.split("\n")))
+       const [bh] = (0, xh.useState)((() => function(hh) {
+         var bh;
+         const Bh = null !== (bh = Rh.get(hh)) && void 0 !== bh ? bh : null;
+         return null !== Bh && void 0 !== Bh && Bh.answer && "error" in Bh.answer ? null : Bh
+       }(hh))), [Bh] = (0, xh.useState)((() => function(hh, bh) {
+         if (null !== bh && void 0 !== bh && bh.answer && "settings" in bh.answer) return {
+           settings: bh.answer.settings,
+           cached: !1
+         };
+         const Bh = function(hh) {
+           var bh;
+           if (!hh) return null;
+           const Bh = "owner" === hh.you.role || "coOwner" === hh.you.role;
+           return {
+             visibility: hh.visibility,
+             canManage: Bh,
+ ... (80 more added lines; see GitHub link above)
```

#### 108. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1963` → after: `L2367-L2368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2367-L2368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2367-L2368) · [Before (L1963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1963)

```diff
- 
+   },
+   42905: (hh, bh, Bh) => {
```

#### 109. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1965-L1969` → after: `L2370-L2373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2370-L2373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2370-L2373) · [Before (L1965-L1969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1965-L1969)

```diff
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fZ;
-       const aZ = [...ZZ.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((ZZ => ZZ.index)),
-         sZ = aZ.filter((ZZ => ZZ < fZ)),
-         GZ = aZ.find((ZZ => ZZ >= QZ));
-       return [0 === sZ.length ? 0 : sZ.at(-1) + 1, void 0 === GZ ? ZZ.length : GZ + 1]
+       const Bh = bh.toLowerCase();
+       for (const xh of hh)
+         if (xh.toLowerCase() === Bh) return !0;
+       return !1
```

#### 110. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1972-L1974` → after: `L2376-L2390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2376-L2390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2376-L2390) · [Before (L1972-L1974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1972-L1974)

```diff
-     function CZ(ZZ, fZ) {
-       const QZ = ZZ.charCodeAt(fZ - 1);
-       return ZZ.slice(0, fZ > 0 && fZ < ZZ.length && QZ >= 55296 && QZ <= 56319 ? fZ - 1 : fZ)
+     function Vh(hh, bh, Bh) {
+       const Vh = [],
+         kh = [],
+         Oh = [];
+       for (const vh of hh) !vh.isError && vh.name && ("inGame" === vh.location.status && vh.location.inLobbyName === bh || xh(Bh, vh.name) ? kh.push({
+         friend: vh,
+         place: "here"
+       }) : "offline" === vh.location.status ? Oh.push({
+         friend: vh,
+         place: "offline"
+       }) : Vh.push({
+         friend: vh,
+         place: "online"
+       }));
+       return [...Vh, ...kh, ...Oh]
```

#### 111. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1977-L1978` → after: `L2393-L2397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2393-L2397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2393-L2397) · [Before (L1977-L1978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1977-L1978)

```diff
-     function KZ(ZZ, fZ) {
-       return `${fZ}${ZZ.replace(/\\/g,"\\\\").split(fZ).join(`\\${fZ}`)}${fZ}`
+     function kh(hh, bh, Bh) {
+       const Vh = [],
+         kh = hh.flatMap((hh => "here" === hh.place ? [hh.friend.name] : []));
+       for (const Oh of [...kh, ...bh]) xh(Vh, Oh) || xh(Bh, Oh) || Vh.push(Oh);
+       return Vh
```

#### 112. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1981-L1982` → after: `L2400-L2401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2400-L2401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2400-L2401) · [Before (L1981-L1982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1981-L1982)

```diff
-     function vZ(ZZ) {
-       return ZZ.charAt(0).toUpperCase() + ZZ.slice(1)
+     function Oh(hh, bh) {
+       return null === hh || void 0 === hh || !hh.canManage || xh(hh.whitelist, bh) ? "none" : "whitelist" === hh.visibility ? "required" : "quiet"
```

#### 113. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1986` → after: `L2405-L2409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2405-L2409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2405-L2409) · [Before (L1986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1986)

```diff
-       return Math.round(ZZ).toLocaleString("en-US")
+       if (null === hh) return !0;
+       const {
+         visibility: bh
+       } = hh;
+       return "public" === bh || "unlisted" === bh || "whitelist" === bh && hh.canManage
```

#### 114. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1989-L1990` → after: `L2412-L2423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2412-L2423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2412-L2423) · [Before (L1989-L1990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1989-L1990)

```diff
-     function qZ(ZZ) {
-       return ZZ.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((ZZ => "" !== ZZ))
+     function Zh(hh, bh, Bh) {
+       if (Bh) {
+         const Bh = bh.filter((bh => !xh(hh.whitelist, bh)));
+         return {
+           ...hh,
+           whitelist: [...hh.whitelist, ...Bh]
+         }
+       }
+       return {
+         ...hh,
+         whitelist: hh.whitelist.filter((hh => !xh(bh, hh)))
+       }
```

#### 115. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1995-L1999` → after: `L2427-L2429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2427-L2429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2427-L2429) · [Before (L1995-L1999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L1995-L1999)

```diff
-       return qZ(ZZ).filter((ZZ => ZZ.length >= zZ && !/\d/.test(ZZ))).map((ZZ => `${ZZ} ${fZ}`))
-     }
- 
-     function oZ(ZZ) {
-       return ZZ.split(/[\s:_]+/).filter((ZZ => "" !== ZZ)).map(pZ).join("[`:_\\s]+")
+       const Bh = [];
+       for (let xh = 0; xh < hh.length; xh += bh) Bh.push(hh.slice(xh, xh + bh));
+       return Bh
```

#### 116. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2002-L2003` → after: `L2448-L2461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2448-L2461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2448-L2461) · [Before (L2002-L2003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L2002-L2003)

```diff
-     function nZ(ZZ) {
-       return qZ(ZZ.split(".").pop())
+     function kh() {
+       const hh = (0, Vh.h)("lobbyLeaderboardInfo");
+       return (0, xh.useMemo)((() => function(hh) {
+         if (null === hh) return null;
+         const bh = Object.entries(hh),
+           Bh = bh.filter((hh => {
+             let [, bh] = hh;
+             return void 0 !== bh
+           }));
+         if (Bh.length === bh.length) return hh;
+         const xh = Object.fromEntries(Bh),
+           Vh = Object.keys(hh).filter((hh => !Object.hasOwn(xh, hh)));
+         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Vh.join(", ")}`), xh
+       }(hh)), [hh])
```

#### 117. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2007` → after: `L2510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2510) · [Before (L2007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L2007)

```diff
-       return ZZ.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
+       return nh.includes(hh)
```

#### 118. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2011-L2017` → after: `L2514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/153.js#L2514) · [Before (L2011-L2017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/153.js#L2011-L2017)

```diff
-       let fZ = null;
-       return () => {
-         const QZ = fZ ??= ZZ();
-         return QZ.catch((() => {
-           fZ === QZ && (fZ = null)
-         })), QZ
-       }
+       return oh.includes(hh)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/154.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/154.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df)

#### 1. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L4-L21` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L4-L6) · [Before (L4-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L4-L21)

```diff
-   8575: (ZZ, fZ) => {
-     fZ.e = function(ZZ, fZ) {
-       if (ZZ && fZ) {
-         var QZ = Array.isArray(fZ) ? fZ : fZ.split(","),
-           aZ = ZZ.name || "",
-           sZ = (ZZ.type || "").toLowerCase(),
-           GZ = sZ.replace(/\/.*$/, "");
-         return QZ.some((function(ZZ) {
-           var fZ = ZZ.trim().toLowerCase();
-           return "." === fZ.charAt(0) ? aZ.toLowerCase().endsWith(fZ) : fZ.endsWith("/*") ? GZ === fZ.replace(/\/.*$/, "") : sZ === fZ
-         }))
-       }
-       return !0
-     }
-   },
-   8552: (ZZ, fZ, QZ) => {
- ... (2 more removed lines; see GitHub link above)
+   10222: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       default: () => oB
```

#### 2. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L23-L25` → after: `L8-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L8-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L8-L51) · [Before (L23-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L23-L25)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(8558),
-       GZ = QZ.n(sZ);
+     Bh(8482);
+     var xh = Bh(52),
+       Vh = Bh(1986),
+       kh = Bh(1467),
+       Oh = Bh(1835),
+       vh = Bh(1937),
+       Zh = Bh(1924),
+       Rh = Bh(1384),
+       nh = Bh(1388),
+       oh = Bh(1114),
+       Wh = Bh(10226),
+       Th = Bh(10229),
+       Hh = Bh(7804),
+       th = Bh(10240),
+       fh = Bh(10183),
+       Xh = Bh(10199),
+ ... (28 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L27-L35` → after: `L53-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L53-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L53-L106) · [Before (L27-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L27-L35)

```diff
-     function pZ(ZZ, fZ, QZ, aZ) {
-       return new(QZ || (QZ = Promise))((function(sZ, GZ) {
-         function pZ(ZZ) {
-           try {
-             rZ(aZ.next(ZZ))
-           } catch (fZ) {
-             GZ(fZ)
-           }
-         }
+     function Nh(hh) {
+       var bh, Bh;
+       let {
+         game: xh,
+         opening: Vh,
+         dimmed: Zh,
+         failed: Rh,
+         onOpen: nh
+       } = hh;
+       const {
+         t: oh
+       } = (0, kh.D)();
+       return (0, Ih.jsxs)("li", {
+         children: [(0, Ih.jsxs)("button", {
+           type: "button",
+           className: "StudioMonetiseGame",
+ ... (38 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L37-L41` → after: `L108-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L108-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L108-L134) · [Before (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L37-L41)

```diff
-         function yZ(ZZ) {
-           try {
-             rZ(aZ.throw(ZZ))
-           } catch (fZ) {
-             GZ(fZ)
+     function gh(hh) {
+       let {
+         games: bh
+       } = hh;
+       const {
+         userContext: Bh
+       } = (0, nh.e)(), Vh = (0, ih.useNavigatePreserveSearch)(), [kh, Oh] = (0, xh.useState)(null), [vh, Zh] = (0, xh.useState)(null), Rh = (0, dh.b)();
+       return (0, Ih.jsx)(Ih.Fragment, {
+         children: bh.map((hh => (0, Ih.jsx)(Nh, {
+           game: hh,
+           opening: kh === hh.schematicId,
+           dimmed: null !== kh && kh !== hh.schematicId,
+           failed: vh === hh.schematicId,
+           onOpen: () => {
+             (async hh => {
+               if (null === kh) {
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L43-L52` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L136-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L136-L137) · [Before (L43-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L43-L52)

```diff
-         }
- 
-         function rZ(ZZ) {
-           var fZ;
-           ZZ.done ? sZ(ZZ.value) : (fZ = ZZ.value, fZ instanceof QZ ? fZ : new QZ((function(ZZ) {
-             ZZ(fZ)
-           }))).then(pZ, yZ)
-         }
-         rZ((aZ = aZ.apply(ZZ, fZ || [])).next())
-       }))
+         }, hh.schematicId)))
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L55-L63` → after: `L179-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L179-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L179-L204) · [Before (L55-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L55-L63)

```diff
-     function yZ(ZZ, fZ) {
-       var QZ, aZ, sZ, GZ, pZ = {
-         label: 0,
-         sent: function() {
-           if (1 & sZ[0]) throw sZ[1];
-           return sZ[1]
-         },
-         trys: [],
-         ops: []
+     function sh() {
+       var hh, bh;
+       const {
+         t: Bh
+       } = (0, kh.D)(), {
+         userContext: Vh
+       } = (0, nh.e)(), [vh, Rh] = (0, Ch.l)(), oh = null !== (hh = null === (bh = vh.get(Sh)) || void 0 === bh ? void 0 : bh.trim()) && void 0 !== hh ? hh : "", [Wh, Th] = (0, xh.useState)(oh), [th, fh] = (0, xh.useState)(!1), [Xh, Kh] = (0, xh.useState)(null), wh = (0, xh.useRef … [truncated]
+         const bh = ++wh.current;
+         fh(!0), async function(hh, bh) {
+           const [Bh, xh] = await Promise.allSettled([bh.length > mh.h ? null : (0, Hh.n)(hh, bh), ah(hh, bh)]);
+           for (const Vh of [Bh, xh]) "rejected" === Vh.status && console.error("Failed to search for a creator", Vh.reason);
+           return {
+             player: Bh,
+             games: xh
+           }
+         }(Vh, hh).then((hh => {
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L65-L71` → after: `L206-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L206-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L206-L249) · [Before (L65-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L65-L71)

```diff
-       return GZ = {
-         next: yZ(0),
-         throw: yZ(1),
-         return: yZ(2)
-       }, "function" === typeof Symbol && (GZ[Symbol.iterator] = function() {
-         return this
-       }), GZ;
+       return (0, xh.useEffect)((() => {
+         Th(oh), null !== lh.current && (lh.current.value = oh), "" === oh ? (wh.current++, Kh(null), fh(!1)) : Yh(oh)
+       }), [oh]), (0, ph.b)(ih, th), (0, Ih.jsxs)(Qh.c, {
+         level: 2,
+         surface: "panel",
+         as: "section",
+         className: "StudioMonetiseSection StudioMonetiseCreatorFinder",
+         children: [(0, Ih.jsxs)("h2", {
+           className: "StudioMonetiseSectionTitle",
+           children: [(0, Ih.jsx)(Oh.b, {
+             name: "magnifying-glass"
+           }), Bh("creatorMonetise:findTitle")]
+         }), (0, Ih.jsxs)("div", {
+           className: "StudioMonetiseCreatorFinderSearch",
+           children: [(0, Ih.jsx)(Lh.b, {
+             domRef: lh,
+ ... (28 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L73-L128` → after: `L251-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L251-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L251-L278) · [Before (L73-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L73-L128)

```diff
-       function yZ(yZ) {
-         return function(rZ) {
-           return function(yZ) {
-             if (QZ) throw new TypeError("Generator is already executing.");
-             for (; GZ && (GZ = 0, yZ[0] && (pZ = 0)), pZ;) try {
-               if (QZ = 1, aZ && (sZ = 2 & yZ[0] ? aZ.return : yZ[0] ? aZ.throw || ((sZ = aZ.return) && sZ.call(aZ), 0) : aZ.next) && !(sZ = sZ.call(aZ, yZ[1])).done) return sZ;
-               switch (aZ = 0, sZ && (yZ = [2 & yZ[0], sZ.value]), yZ[0]) {
-                 case 0:
-                 case 1:
-                   sZ = yZ;
-                   break;
-                 case 4:
-                   return pZ.label++, {
-                     value: yZ[1],
-                     done: !1
-                   };
- ... (40 more removed lines; see GitHub link above)
+     function Gh(hh) {
+       let {
+         canEdit: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, kh.D)(), xh = (0, fh.l)(), Vh = (0, Ih.jsxs)(Ih.Fragment, {
+         children: [Bh("creatorMonetise:noGamesLink"), (0, Ih.jsx)(Oh.b, {
+           name: "arrow-right"
+         })]
+       });
+       return (0, Ih.jsxs)(Qh.c, {
+         level: 2,
+         surface: "panel",
+         className: "StudioMonetiseSection StudioMonetiseNoGames",
+         children: [(0, Ih.jsx)(Oh.b, {
+ ... (12 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L132-L151` → after: `L281-L320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L281-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L281-L320) · [Before (L132-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L132-L151)

```diff
-     function rZ(ZZ, fZ) {
-       var QZ = "function" === typeof Symbol && ZZ[Symbol.iterator];
-       if (!QZ) return ZZ;
-       var aZ, sZ, GZ = QZ.call(ZZ),
-         pZ = [];
-       try {
-         for (;
-           (void 0 === fZ || fZ-- > 0) && !(aZ = GZ.next()).done;) pZ.push(aZ.value)
-       } catch (yZ) {
-         sZ = {
-           error: yZ
-         }
-       } finally {
-         try {
-           aZ && !aZ.done && (QZ = GZ.return) && QZ.call(GZ)
-         } finally {
- ... (4 more removed lines; see GitHub link above)
+     function yh(hh) {
+       let {
+         game: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, kh.D)(), xh = (0, fh.l)(), Vh = bh.products.filter((hh => "membership" === hh.kind)).length, vh = bh.products.filter(qh.m).length, Zh = bh.products.filter(jh.s).length;
+       return (0, Ih.jsx)("li", {
+         children: (0, Ih.jsxs)(ih.LinkPreserveSearch, {
+           className: "StudioMonetiseGame",
+           to: (0, Xh.g)(bh.schematicId, xh),
+           children: [(0, Ih.jsxs)("span", {
+             className: "StudioMonetiseGameText",
+             children: [(0, Ih.jsx)("span", {
+               className: "StudioMonetiseGameTitle",
+               children: bh.published ? bh.name : Bh("creatorMonetise:gameDraft", {
+ ... (24 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L154-L157` → after: `L323-L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L323-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L323-L376) · [Before (L154-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L154-L157)

```diff
-     function NZ(ZZ, fZ, QZ) {
-       if (QZ || 2 === arguments.length)
-         for (var aZ, sZ = 0, GZ = fZ.length; sZ < GZ; sZ++) !aZ && sZ in fZ || (aZ || (aZ = Array.prototype.slice.call(fZ, 0, sZ)), aZ[sZ] = fZ[sZ]);
-       return ZZ.concat(aZ || Array.prototype.slice.call(fZ))
+     function Ph(hh) {
+       let {
+         owner: bh,
+         justAccepted: Bh,
+         state: xh
+       } = hh;
+       const {
+         t: Vh
+       } = (0, kh.D)(), Zh = null === bh, Rh = "loaded" === xh.status ? xh.data : null, nh = null === Rh ? 0 : (0, Dh.c)(Rh);
+       return (0, Ih.jsxs)(Ih.Fragment, {
+         children: [Bh && (0, Ih.jsxs)("div", {
+           className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
+           children: [(0, Ih.jsx)(Oh.b, {
+             name: "circle-check"
+           }), Vh("creatorMonetise:accepted")]
+         }), "monetiseRevoked" === (null === bh || void 0 === bh ? void 0 : bh.tab) && (0, Ih.jsxs)("div", {
+ ... (38 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L159-L242` → after: `L378-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L378-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L378-L380) · [Before (L159-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L159-L242)

```diff
-     Object.create;
-     "function" === typeof SuppressedError && SuppressedError;
-     var gZ = new Map([
-       ["aac", "audio/aac"],
-       ["abw", "application/x-abiword"],
-       ["arc", "application/x-freearc"],
-       ["avif", "image/avif"],
-       ["avi", "video/x-msvideo"],
-       ["azw", "application/vnd.amazon.ebook"],
-       ["bin", "application/octet-stream"],
-       ["bmp", "image/bmp"],
-       ["bz", "application/x-bzip"],
-       ["bz2", "application/x-bzip2"],
-       ["cda", "application/x-cdf"],
-       ["csh", "application/x-csh"],
-       ["css", "text/css"],
- ... (68 more removed lines; see GitHub link above)
+     var rh = Bh(8411),
+       Uh = Bh(10051),
+       Ah = Bh(10456);
```

#### 12. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L245-L268` → after: `L383-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L383-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L383-L385) · [Before (L245-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L245-L268)

```diff
-       var QZ = function(ZZ) {
-         var fZ = ZZ.name;
-         if (fZ && -1 !== fZ.lastIndexOf(".") && !ZZ.type) {
-           var QZ = fZ.split(".").pop().toLowerCase(),
-             aZ = gZ.get(QZ);
-           aZ && Object.defineProperty(ZZ, "type", {
-             value: aZ,
-             writable: !1,
-             configurable: !1,
-             enumerable: !0
-           })
-         }
-         return ZZ
-       }(ZZ);
-       if ("string" !== typeof QZ.path) {
-         var aZ = ZZ.webkitRelativePath;
- ... (8 more removed lines; see GitHub link above)
+       const Bh = new Set(hh);
+       for (const xh of bh) Bh.add(xh.product.schematicId);
+       return [...Bh]
```

#### 13. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L273` → after: `L389-L399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L389-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L389-L399) · [Before (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L273)

```diff
-       return "object" === typeof ZZ && null !== ZZ
+       let {
+         items: bh,
+         games: Bh
+       } = hh;
+       return Bh.flatMap((hh => {
+         const Bh = bh.filter((bh => bh.product.schematicId === hh));
+         return 0 === Bh.length ? [] : [{
+           schematicId: hh,
+           items: Bh
+         }]
+       }))
```

#### 14. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L277-L279` → after: `L403-L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L403-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L403-L408) · [Before (L277-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L277-L279)

```diff
-       return hZ(ZZ.target.files).map((function(ZZ) {
-         return IZ(ZZ)
-       }))
+       var bh;
+       let {
+         schematicId: Bh,
+         items: xh
+       } = hh;
+       return null !== (bh = xh[0].gameName) && void 0 !== bh ? bh : Bh
```

#### 15. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L283-L296` → after: `L412-L428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L412-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L412-L428) · [Before (L283-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L283-L296)

```diff
-       return pZ(this, void 0, void 0, (function() {
-         return yZ(this, (function(fZ) {
-           switch (fZ.label) {
-             case 0:
-               return [4, Promise.all(ZZ.map((function(ZZ) {
-                 return ZZ.getFile()
-               })))];
-             case 1:
-               return [2, fZ.sent().map((function(ZZ) {
-                 return IZ(ZZ)
-               }))]
-           }
-         }))
-       }))
+       let {
+         items: bh,
+         gamesWithMore: Bh,
+         cursor: xh
+       } = hh;
+       return {
+         games: Eh({
+           items: bh,
+           games: Mh([], bh)
+         }).map((hh => ({
+           ...hh,
+           more: Bh.includes(hh.schematicId) ? {
+             from: null
+           } : null
+         }))),
+         cursor: xh
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L299-L317` → after: `L434-L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L434-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L434-L499) · [Before (L299-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L299-L317)

```diff
-     function qZ(ZZ, fZ) {
-       return pZ(this, void 0, void 0, (function() {
-         var QZ;
-         return yZ(this, (function(aZ) {
-           switch (aZ.label) {
-             case 0:
-               return ZZ.items ? (QZ = hZ(ZZ.items).filter((function(ZZ) {
-                 return "file" === ZZ.kind
-               })), "drop" !== fZ ? [2, QZ] : [4, Promise.all(QZ.map(oZ))]) : [3, 2];
-             case 1:
-               return [2, zZ(nZ(aZ.sent()))];
-             case 2:
-               return [2, zZ(hZ(ZZ.files).map((function(ZZ) {
-                 return IZ(ZZ)
-               })))]
-           }
- ... (3 more removed lines; see GitHub link above)
+     function Vb() {}
+     const kb = (0, xh.memo)((function(hh) {
+       var bh, Bh;
+       let {
+         game: xh,
+         counts: Vh,
+         players: vh,
+         assets: Zh,
+         review: Rh,
+         footer: nh
+       } = hh;
+       const {
+         t: oh
+       } = (0, kh.D)(), {
+         schematicId: Wh,
+         items: Th
+ ... (50 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L320-L322` → after: `L502-L542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L502-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L502-L542) · [Before (L320-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L320-L322)

```diff
-       return ZZ.filter((function(ZZ) {
-         return -1 === CZ.indexOf(ZZ.name)
-       }))
+       let {
+         icon: bh,
+         title: Bh,
+         failed: xh,
+         empty: Vh,
+         more: kh,
+         status: Rh,
+         hasGames: nh,
+         loadingMore: oh,
+         onMore: Wh,
+         children: Th
+       } = hh;
+       return (0, Ih.jsxs)(Qh.c, {
+         level: 2,
+         surface: "panel",
+         as: "section",
+ ... (25 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L326-L331` → after: `L547-L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L547-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L547-L556) · [Before (L326-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L326-L331)

```diff
-       if (null === ZZ) return [];
-       for (var fZ = [], QZ = 0; QZ < ZZ.length; QZ++) {
-         var aZ = ZZ[QZ];
-         fZ.push(aZ)
-       }
-       return fZ
+       const [bh, Bh] = (0, xh.useState)(!1);
+       return [bh, (0, xh.useCallback)((bh => {
+         Bh(!0), bh.catch((bh => {
+           console.error(`Failed to load more: ${hh}`, bh), vb.NotificationProvider.showAlertPopup({
+             title: hh
+           })
+         })).finally((() => {
+           Bh(!1)
+         }))
+       }), [hh])]
```

#### 19. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L335-L337` → after: `L561-L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L561-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L561-L617) · [Before (L335-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L335-L337)

```diff
-       if ("function" !== typeof ZZ.webkitGetAsEntry) return JZ(ZZ);
-       var fZ = ZZ.webkitGetAsEntry();
-       return fZ && fZ.isDirectory ? bZ(fZ) : JZ(ZZ)
+       const {
+         userContext: bh,
+         isUserContextUpdating: Bh
+       } = (0, nh.e)(), [Vh, kh] = (0, xh.useState)(0), [Oh, vh] = (0, xh.useState)(0);
+       (0, xh.useEffect)((() => {
+         const hh = setTimeout((() => {
+           vh(Vh)
+         }), Rb);
+         return () => {
+           clearTimeout(hh)
+         }
+       }), [Vh]);
+       const [Zh, Rh] = (0, Uh.g)((async () => hb(await (0, th.v)(bh, null))), [bh, Oh], hh && !Bh, "Failed to load creator products on sale", {
+         keepOnReload: () => !0,
+         keepOnFailedReload: !0
+       }), oh = (0, xh.useCallback)((async hh => {
+ ... (41 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L340-L343` → after: `L703-L718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L703-L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L703-L718) · [Before (L340-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L340-L343)

```diff
-     function nZ(ZZ) {
-       return ZZ.reduce((function(ZZ, fZ) {
-         return NZ(NZ([], rZ(ZZ), !1), rZ(Array.isArray(fZ) ? nZ(fZ) : [fZ]), !1)
-       }), [])
+     function wb() {
+       const {
+         t: hh
+       } = (0, kh.D)(), {
+         userContext: bh
+       } = (0, nh.e)(), Bh = (0, fh.l)(), xh = bh.isLoggedIn();
+       return (0, Ih.jsx)(Zh._, {
+         className: "StudioMonetiseFix",
+         disabled: Bh,
+         onClick: Bh ? void 0 : () => {
+           xh ? tb.f.openAccountSettings() : (0, fb.e)({
+             titleKey: "creatorMonetise:logInTitle"
+           })
+         },
+         children: hh(xh ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
+       })
```

#### 21. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L346-L350` → after: `L721-L733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L721-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L721-L733) · [Before (L346-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L346-L350)

```diff
-     function JZ(ZZ) {
-       var fZ = ZZ.getAsFile();
-       if (!fZ) return Promise.reject("".concat(ZZ, " is not a File"));
-       var QZ = IZ(fZ);
-       return Promise.resolve(QZ)
+     function lb() {
+       const {
+         t: hh
+       } = (0, kh.D)(), bh = (0, fh.l)();
+       return (0, Ih.jsx)(Zh._, {
+         className: "StudioMonetiseFix",
+         disabled: bh,
+         href: zh.p.myGames,
+         onClick: () => {
+           (0, ih.navigatePreserveSearch)(zh.p.myGames)
+         },
+         children: hh("studio:myGames")
+       })
```

#### 22. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L354-L356` → after: `L737-L770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L737-L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L737-L770) · [Before (L354-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L354-L356)

```diff
-       return pZ(this, void 0, void 0, (function() {
-         return yZ(this, (function(fZ) {
-           return [2, ZZ.isDirectory ? bZ(ZZ) : AZ(ZZ)]
+       let {
+         status: bh,
+         isOwn: Bh
+       } = hh;
+       const {
+         t: xh
+       } = (0, kh.D)();
+       return (0, Ih.jsx)("ul", {
+         className: "StudioMonetiseRequirementList",
+         children: Hh.h.map((hh => {
+           const Vh = bh.requirements[hh];
+           return (0, Ih.jsxs)(Qh.c, {
+             level: 2,
+             surface: "card",
+             as: "li",
+             className: Hb()("StudioMonetiseRequirement", {
+ ... (18 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L358` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L772) · [Before (L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L358)

```diff
-       }))
+       })
```

#### 24. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L362-L388` → after: `L776-L830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L776-L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L776-L830) · [Before (L362-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L362-L388)

```diff
-       var fZ = ZZ.createReader();
-       return new Promise((function(ZZ, QZ) {
-         var aZ = [];
-         ! function sZ() {
-           var GZ = this;
-           fZ.readEntries((function(fZ) {
-             return pZ(GZ, void 0, void 0, (function() {
-               var GZ, pZ, rZ;
-               return yZ(this, (function(yZ) {
-                 switch (yZ.label) {
-                   case 0:
-                     if (fZ.length) return [3, 5];
-                     yZ.label = 1;
-                   case 1:
-                     return yZ.trys.push([1, 3, , 4]), [4, Promise.all(aZ)];
-                   case 2:
- ... (11 more removed lines; see GitHub link above)
+       let {
+         status: bh,
+         isOwn: Bh,
+         onAccepted: Vh
+       } = hh;
+       const {
+         t: vh
+       } = (0, kh.D)(), [Rh, nh] = (0, xh.useState)(!1), oh = null !== bh.agreement, Th = (0, fh.l)(), {
+         unmetCount: th,
+         canAccept: Xh
+       } = (0, Hh.v)(bh, Bh && !Th), Kh = function(hh) {
+         return 0 === hh ? null : 1 === hh ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
+       }(th);
+       return (0, Ih.jsxs)(Ih.Fragment, {
+         children: [(0, Ih.jsxs)(Qh.c, {
+           level: 2,
+ ... (39 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L390-L394` → after: `L832-L930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L832-L930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L832-L930) · [Before (L390-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L390-L394)

```diff
-           }), (function(ZZ) {
-             QZ(ZZ)
-           }))
-         }()
-       }))
+           }), Bh && oh && (0, Ih.jsx)("p", {
+             className: "StudioMonetiseReaccept",
+             children: vh("creatorMonetise:reacceptLine")
+           }), !oh && (th > 0 || !Bh) && (0, Ih.jsx)(Cb, {
+             status: bh,
+             isOwn: Bh
+           }), Bh && (0, Ih.jsx)("div", {
+             className: "StudioMonetiseAcceptRow",
+             children: (0, Ih.jsxs)(Zh.l, {
+               className: "StudioMonetiseAccept",
+               disabled: !Xh,
+               onClick: Th ? void 0 : () => {
+                 nh(!0)
+               },
+               children: [(0, Ih.jsx)(Oh.b, {
+                 name: 0 === th ? Hh.s.icon : "lock"
+ ... (83 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L398-L409` → after: `L946-L952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L946-L952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L946-L952) · [Before (L398-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L398-L409)

```diff
-       return pZ(this, void 0, void 0, (function() {
-         return yZ(this, (function(fZ) {
-           return [2, new Promise((function(fZ, QZ) {
-             ZZ.file((function(QZ) {
-               var aZ = IZ(QZ, ZZ.fullPath);
-               fZ(aZ)
-             }), (function(ZZ) {
-               QZ(ZZ)
-             }))
-           }))]
-         }))
-       }))
+       const bh = ab.find((bh => bh > hh));
+       if (void 0 !== bh) return bh;
+       const {
+         fromUsd: Bh,
+         stepUsd: xh
+       } = Nb.reduce(((bh, Bh) => Bh.fromUsd <= hh ? Bh : bh));
+       return Bh + (Math.floor((hh - Bh) / xh) + 1) * xh
```

#### 27. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L414-L420` → after: `L956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L956) · [Before (L414-L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L414-L420)

```diff
-       return function(ZZ) {
-         if (Array.isArray(ZZ)) return EZ(ZZ)
-       }(ZZ) || function(ZZ) {
-         if ("undefined" !== typeof Symbol && null != ZZ[Symbol.iterator] || null != ZZ["@@iterator"]) return Array.from(ZZ)
-       }(ZZ) || dZ(ZZ) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       return Math.round(hh * Jb)
```

#### 28. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L423-L429` → after: `L959-L968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L959-L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L959-L968) · [Before (L423-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L423-L429)

```diff
-     function LZ(ZZ, fZ) {
-       var QZ = Object.keys(ZZ);
-       if (Object.getOwnPropertySymbols) {
-         var aZ = Object.getOwnPropertySymbols(ZZ);
-         fZ && (aZ = aZ.filter((function(fZ) {
-           return Object.getOwnPropertyDescriptor(ZZ, fZ).enumerable
-         }))), QZ.push.apply(QZ, aZ)
+     function sb(hh) {
+       const bh = [];
+       for (let Bh = gb(0);; Bh = gb(Bh)) {
+         const xh = Fb(Bh),
+           Vh = hh >= xh;
+         if (bh.push({
+             payoutUsd: Bh,
+             barSuperGems: xh,
+             reached: Vh
+           }), !Vh) return bh
```
