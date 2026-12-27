# Changed — Bundle Modifications Report (Part 117 / 129)

- **Updated at**: `2026-12-27T20:02 JST`
- **Part**: `117 / 129` (**360** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 116](part-116.md) · [Part 118 →](part-118.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (4rici8.5a649d89 → vulf6.a745cd61 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (1196 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074)

#### 217. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2741-L2749` → after: `L2446-L2462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2446-L2462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2446-L2462) · [Before (L2741-L2749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2741-L2749)

```diff
-       vi || (Ri.style.cssText = Fu.background, Wi.style.cssText += `;${Fu.panel}`, li.style.cssText = Fu.title, Ii.style.cssText = Fu.buttons);
-       const Si = (0, Eu.j)({
-         id: Ui,
-         kind: "popup",
-         getRoot: () => Ri,
-         close: null,
-         memoryKey: null
-       });
-       return new Promise((Ui => {
+       gZ || (sZ.style.cssText = Xf.background, GZ.style.cssText += `;${Xf.panel}`, pZ.style.cssText = Xf.content, yZ.style.cssText = Xf.title, rZ.style.cssText += `;${Xf.help}`, NZ.style.cssText = Xf.buttons);
+       const IZ = (0, bf.m)({
+           id: QZ,
+           kind: "popup",
+           getRoot: () => sZ,
+           close: null,
+           memoryKey: null
+         }),
+         CZ = () => {
+           const ZZ = rZ.scrollTop < rZ.scrollHeight - rZ.clientHeight - 4;
+           rZ.style.setProperty("-webkit-mask-image", ZZ ? df : ""), rZ.style.setProperty("mask-image", ZZ ? df : "")
+         };
+       rZ.addEventListener("scroll", CZ, {
+         passive: !0
+       }), window.addEventListener("resize", CZ);
+       const KZ = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(CZ);
+ ... (1 more added lines; see GitHub link above)
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2751` → after: `L2464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2464) · [Before (L2751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2751)

```diff
-             null === ui || void 0 === ui || ui.removeEventListener("abort", Wi), Si(), ei.remove(), Ui(ii)
+             window.removeEventListener("resize", CZ), null === KZ || void 0 === KZ || KZ.disconnect(), null === fZ || void 0 === fZ || fZ.removeEventListener("abort", GZ), IZ(), aZ.remove(), QZ(ZZ)
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2760-L2761` → after: `L2473-L2474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2473-L2474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2473-L2474) · [Before (L2760-L2761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2760-L2761)

```diff
-           const Ui = au("button", `Box BoxLevel3 Box-small BoxInteractive NewButton ${ui?"GoldButton PromptGenericPopupBodyPrimaryButton":"RedButton"} PromptGenericPopupBodyButton`, Ii);
-           Ui.type = "button", Ui.setAttribute(ui ? "data-pad-default-focus" : "data-pad-destructive", "true"), vi || (Ui.style.cssText = `${Fu.button};${ui?Fu.confirm:Fu.cancel}`), au("div", "ButtonClip", Ui), au("div", "ButtonBody", Ui).textContent = ou(ii), Ui.addEventListener( … [truncated]
+           const QZ = tf("button", `Box BoxLevel3 Box-small BoxInteractive NewButton ${fZ?"GoldButton PromptGenericPopupBodyPrimaryButton":"RedButton"} PromptGenericPopupBodyButton`, NZ);
+           QZ.type = "button", QZ.setAttribute(fZ ? "data-pad-default-focus" : "data-pad-destructive", "true"), gZ || (QZ.style.cssText = `${Xf.button};${fZ?Xf.confirm:Xf.cancel}`), tf("div", "ButtonClip", QZ), tf("div", "ButtonBody", QZ).textContent = Mf(ZZ), QZ.addEventListener( … [truncated]
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2765` → after: `L2478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2478) · [Before (L2765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2765)

```diff
-         null !== ii.cancel && mi(ii.cancel, !1), mi(ii.confirm, !0)
+         null !== ZZ.cancel && pZ(ZZ.cancel, !1), pZ(ZZ.confirm, !0), CZ()
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2768-L2774` → after: `L2481-L2487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2481-L2487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2481-L2487) · [Before (L2768-L2774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2768-L2774)

```diff
-     var Mu = Ui(13425),
-       bu = Ui(467),
-       Ju = Ui(162),
-       wu = Ui(2636),
-       Bu = Ui(3390),
-       pu = Ui(44058),
-       Lu = Ui(3395);
+     var Pf = QZ(13564),
+       Uf = QZ(475),
+       kf = QZ(164),
+       Vf = QZ(2680),
+       Df = QZ(3416),
+       Yf = QZ(44596),
+       Of = QZ(3420);
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2778` → after: `L2491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2491) · [Before (L2778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2778)

```diff
-       const ii = () => (0, Bu.y)();
+       const ZZ = () => (0, Df.z)();
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2780-L2782` → after: `L2493-L2495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2493-L2495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2493-L2495) · [Before (L2780-L2782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2780-L2782)

```diff
-         memoryBytes: () => (0, Bu.o)().buffer.byteLength,
-         reserveUpFront: ui => ii().sP(ui),
-         reserveAhead: ui => ii().dP(ui),
+         memoryBytes: () => (0, Df.q)().buffer.byteLength,
+         reserveUpFront: fZ => ZZ().lC(fZ),
+         reserveAhead: fZ => ZZ().mC(fZ),
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2784` → after: `L2497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2497) · [Before (L2784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2784)

```diff
-           ii().OP(ui)
+           ZZ().xC(fZ)
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2786` → after: `L2499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2499) · [Before (L2786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2786)

```diff
-         lowWater: () => Cu[ii().YP()] ?? "none",
+         lowWater: () => Ff[ZZ().RC()] ?? "none",
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2788` → after: `L2501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2501) · [Before (L2788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2788)

```diff
-           const ui = new Uint32Array((0, Bu.o)().buffer, ii, 17),
+           const fZ = new Uint32Array((0, Df.q)().buffer, ZZ, 17),
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2809-L2843` → after: `L2522-L2558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2522-L2558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2522-L2558) · [Before (L2809-L2843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2809-L2843)

```diff
-         }(ii().tP()),
-         takeBallast: () => ii().TP(),
-         takePressure: () => ii().qP()
-       }
-     }
-     var uU = Ui(7858),
-       UU = Ui(6366);
-     var eU = Ui(44012),
-       RU = Ui(1616),
-       WU = Ui(2456),
-       mU = Ui(1620),
-       lU = Ui(6127),
-       GU = Ui(42258),
-       IU = Ui(42211),
-       vU = Ui(42217),
-       SU = Ui(812);
- ... (19 more removed lines; see GitHub link above)
+         }(ZZ().wC()),
+         takeBallast: () => ZZ().jC(),
+         takePressure: () => ZZ().BC()
+       }
+     }
+     var Rf = QZ(8099),
+       mf = QZ(6437);
+     var lf = QZ(44553),
+       xf = QZ(1626),
+       wf = QZ(2464),
+       jf = QZ(6225),
+       Bf = QZ(2671),
+       ZQ = QZ(42790),
+       fQ = QZ(42747),
+       QQ = QZ(42749),
+       aQ = QZ(806);
+ ... (21 more added lines; see GitHub link above)
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2846` → after: `L2561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2561) · [Before (L2846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2846)

```diff
-     var EU = Ui(44104);
+     var LQ = QZ(44653);
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2864` → after: `L2579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2579) · [Before (L2864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2864)

```diff
-     var NU = Ui(7172);
+     var MQ = QZ(7333);
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2877-L2878` → after: `L2592-L2594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2592-L2594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2592-L2594) · [Before (L2877-L2878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2877-L2878)

```diff
-     var KU = Ui(44042),
-       cU = Ui(42189);
+     var dQ = QZ(44660),
+       EQ = QZ(44579),
+       tQ = QZ(42720);
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2881-L2882` → after: `L2597-L2598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2597-L2598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2597-L2598) · [Before (L2881-L2882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2881-L2882)

```diff
-       return "any" === ui || "cores" === ui ? ui : null
-     }("undefined" === typeof window ? "" : window.location.search), xU = SU.c.wasm_fill_any_cores_v1, null !== FU ? "any" === FU : "any_cores" === xU);
+       return "any" === fZ || "cores" === fZ ? fZ : null
+     }("undefined" === typeof window ? "" : window.location.search), PQ = aQ.c.wasm_fill_any_cores_v1, null !== HQ ? "any" === HQ : "any_cores" === PQ);
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2896` → after: `L2612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2612) · [Before (L2896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2896)

```diff
-             if (!(0, cU.c)(oU)) return "gate";
+             if (!(0, tQ.b)(iQ)) return "gate";
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2905` → after: `L2621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2621) · [Before (L2905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2905)

```diff
-               result: null !== mi && void 0 !== mi ? mi : "filling"
+               result: null !== pZ && void 0 !== pZ ? pZ : "filling"
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2907` → after: `L2623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2623) · [Before (L2907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2907)

```diff
-             console.info(`${aU} wasm cache fill: downloading ${Ri} module(s) for the HTTP cache, ${ei/1e3} s after playable`);
+             console.info(`${UQ} wasm cache fill: downloading ${sZ} module(s) for the HTTP cache, ${aZ/1e3} s after playable`);
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2909` → after: `L2625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2625) · [Before (L2909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2909)

```diff
-             return void(0, KU.f)().then((ui => {
+             return void(0, EQ.e)().then((fZ => {
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2924` → after: `L2640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2640) · [Before (L2924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2924)

```diff
-               }), console.info(`${aU} wasm cache fill ${mi}: ${Ui} downloaded, ${ei} failed, ${Ri} still due, ${Wi} ms`)
+               }), console.info(`${UQ} wasm cache fill ${pZ}: ${QZ} downloaded, ${aZ} failed, ${sZ} still due, ${GZ} ms`)
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2928` → after: `L2644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2644) · [Before (L2928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2928)

```diff
-             Gi = `${aU} wasm cache fill skipped: ${mi}, ${ei/1e3} s after playable, ${`${Ri} module(s) due, ${Wi} filled before`}${void 0===li?"":"; checking again later"}`;
+             rZ = `${UQ} wasm cache fill skipped: ${pZ}, ${aZ/1e3} s after playable, ${`${sZ} module(s) due, ${GZ} filled before`}${void 0===yZ?"":"; checking again later"}`;
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2934-L2935` → after: `L2650-L2651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2650-L2651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2650-L2651) · [Before (L2934-L2935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2934-L2935)

```diff
-     var wU = Ui(41867),
-       BU = Ui(1129);
+     var OQ = QZ(42371),
+       FQ = QZ(1149);
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2941` → after: `L2657-L2658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2657-L2658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2657-L2658) · [Before (L2941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2941)

```diff
-     var LU = Ui(44107);
+     var RQ = QZ(8367),
+       mQ = QZ(44667);
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2950` → after: `L2667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2667) · [Before (L2950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2950)

```diff
-         return (0, gU.$)()
+         return (0, oQ.X)()
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2955` → after: `L2672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2672) · [Before (L2955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2955)

```diff
-           value: String((0, gU.D)())
+           value: String((0, oQ.A)())
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2962` → after: `L2679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2679) · [Before (L2962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2962)

```diff
-         (0, LU.k)(ii)
+         (0, mQ.j)(ZZ)
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2974` → after: `L2691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2691) · [Before (L2974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2974)

```diff
-           if (null !== (0, Di.b)().websocketUrl) try {
+           if (null !== (0, KZ.e)().websocketUrl) try {
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2977` → after: `L2694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2694) · [Before (L2977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2977)

```diff
-             (0, Di.p)({
+             (0, KZ.s)({
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2992` → after: `L2709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2709) · [Before (L2992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2992)

```diff
-         return (0, uu.v)(ii)
+         return (0, RQ.p)(ZZ)
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2995` → after: `L2712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2712) · [Before (L2995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2995)

```diff
-         return (0, uu.t)(ii)
+         return (0, RQ.n)(ZZ)
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2998` → after: `L2715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2715) · [Before (L2998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2998)

```diff
-         return (0, uu.A)(ii)
+         return (0, RQ.x)(ZZ)
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3004-L3006` → after: `L2721-L2723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2721-L2723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2721-L2723) · [Before (L3004-L3006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3004-L3006)

```diff
-     var Ue = Ui(42009),
-       ee = Ui(1774),
-       Re = Ui(44111);
+     var jQ = QZ(42544),
+       BQ = QZ(1762),
+       Za = QZ(44672);
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3054-L3066` → after: `L2771-L2783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2771-L2783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2771-L2783) · [Before (L3054-L3066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3054-L3066)

```diff
-       return le((await Ui.e(9).then((() => Ui(39557)))).averageColors)
-     }
-     var ve = Ui(8120),
-       Se = Ui(8128),
-       Pe = Ui(41884),
-       De = Ui(6559),
-       Ze = Ui(42004),
-       Xe = Ui(41855),
-       Qe = Ui(451),
-       ze = Ui(10146),
-       Ye = Ui(442),
-       de = Ui(171),
-       se = Ui(41776);
+       return aa((await QZ.e(9).then((() => QZ(40079)))).averageColors)
+     }
+     var pa = QZ(8383),
+       ya = QZ(8385),
+       ra = QZ(42407),
+       Na = QZ(6670),
+       ga = QZ(42540),
+       Ia = QZ(42356),
+       Ca = QZ(467),
+       Ka = QZ(10389),
+       va = QZ(461),
+       ua = QZ(167),
+       qa = QZ(42270);
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3070-L3073` → after: `L2787-L2790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2787-L2790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2787-L2790) · [Before (L3070-L3073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3070-L3073)

```diff
-       mobTypes: Qe.l,
-       vehicleTypes: ze.d,
-       mobAiStates: Qe.i,
-       playerPoses: Ye.j
+       mobTypes: Ca.i,
+       vehicleTypes: Ka.b,
+       mobAiStates: Ca.h,
+       playerPoses: va.m
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3075-L3077` → after: `L2792-L2794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2792-L2794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2792-L2794) · [Before (L3075-L3077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3075-L3077)

```diff
-     var qe = Ui(41759),
-       he = Ui(41783),
-       ge = Ui(41805);
+     var na = QZ(42254),
+       Ja = QZ(42276),
+       ca = QZ(42302);
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3090` → after: `L2807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2807) · [Before (L3090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3090)

```diff
-         lossCause: void 0 === ui ? "none" : (0, jU.m)(!1, ui.message, "destroyed" === ui.reason),
+         lossCause: void 0 === fZ ? "none" : (0, cQ.o)(!1, fZ.message, "destroyed" === fZ.reason),
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3099-L3101` → after: `L2816-L2818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2816-L2818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2816-L2818) · [Before (L3099-L3101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3099-L3101)

```diff
-     var je = Ui(6343),
-       ne = Ui(41550),
-       Ve = Ui(41956);
+     var Wa = QZ(6416),
+       Sa = QZ(42048),
+       La = QZ(42489);
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3120` → after: `L2837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2837) · [Before (L3120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3120)

```diff
-       return null !== (ui = He[ye(ii) - 1]) && void 0 !== ui ? ui : 0
+       return null !== (fZ = ea[Ea(ZZ) - 1]) && void 0 !== fZ ? fZ : 0
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3124` → after: `L2841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2841) · [Before (L3124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3124)

```diff
-       return Math.round(ii / ne.h)
+       return Math.round(ZZ / Sa.f)
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3126-L3133` → after: `L2843-L2850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2843-L2850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2843-L2850) · [Before (L3126-L3133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3126-L3133)

```diff
-     var Fe = Ui(41882),
-       xe = Ui(44120),
-       ae = Ui(1228),
-       Ae = Ui(10804),
-       Me = Ui(44124),
-       be = Ui(44132),
-       Je = Ui(3450),
-       we = Ui(1598);
+     var Pa = QZ(42398),
+       Ua = QZ(44679),
+       ka = QZ(1267),
+       Va = QZ(11030),
+       Da = QZ(44684),
+       Ya = QZ(44693),
+       Oa = QZ(3475),
+       Fa = QZ(1608);
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3141` → after: `L2858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2858) · [Before (L3141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3141)

```diff
-         }, this.controller = new Je.f((ui => ii.reconnect(ui)), {
+         }, this.controller = new Oa.e((fZ => ZZ.reconnect(fZ)), {
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3181` → after: `L2898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2898) · [Before (L3181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3181)

```diff
-         const ui = (0, Je.F)(ii);
+         const fZ = (0, Oa.B)(ZZ);
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3184` → after: `L2901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2901) · [Before (L3184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3184)

```diff
-         Ui && !this.frozen ? (0, we.C)(Be, {
+         QZ && !this.frozen ? (0, Fa.u)(Ta, {
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3186` → after: `L2903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2903) · [Before (L3186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3186)

```diff
-         }) : !Ui && this.frozen && (0, we.y)(Be), this.frozen = Ui, this.setListening("connected" !== ii), Gi.h.dS(Je.B, Ui ? "frozen" : ii)
+         }) : !QZ && this.frozen && (0, Fa.r)(Ta), this.frozen = QZ, this.setListening("connected" !== ZZ), rZ.l.jI(Oa.v, QZ ? "frozen" : ZZ)
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3192-L3196` → after: `L2909-L2913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2909-L2913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2909-L2913) · [Before (L3192-L3196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3192-L3196)

```diff
-     var Le = Ui(7912),
-       Ce = Ui(4500);
-     const iR = Ce.x.KeysDisabled | Ce.x.LookFrozen | Ce.x.ClicksSuppressed,
-       uR = Je.g;
-     var UR = (0, be.b)("resumingConn");
+     var ma = QZ(8169),
+       la = QZ(4543);
+     const xa = la.B.KeysDisabled | la.B.LookFrozen | la.B.ClicksSuppressed,
+       wa = Oa.i;
+     var ja = (0, Ya.c)("resumingConn");
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3213` → after: `L2930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2930) · [Before (L3213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3213)

```diff
-             ii.qN(ui), (0, Le.g)(iR, ui ? iR : 0, "reconnectFreeze")
+             ZZ.kU(fZ), (0, ma.e)(xa, fZ ? xa : 0, "reconnectFreeze")
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3224` → after: `L2941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2941) · [Before (L3224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3224)

```diff
-         return (0, Me.e)(this, UR)[UR]
+         return (0, Da.b)(this, ja)[ja]
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3239` → after: `L2956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2956) · [Before (L3239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3239)

```diff
-         0 !== ii && (ii === (0, Me.e)(this, UR)[UR] ? ((0, Me.e)(this, UR)[UR] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = ii))
+         0 !== ZZ && (ZZ === (0, Da.b)(this, ja)[ja] ? ((0, Da.b)(this, ja)[ja] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = ZZ))
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3242` → after: `L2959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2959) · [Before (L3242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3242)

```diff
-         this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, Me.e)(this, UR)[UR] = 0, this.session.onConnectionLost(ii)
+         this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, Da.b)(this, ja)[ja] = 0, this.session.onConnectionLost(ZZ)
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3248` → after: `L2965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2965) · [Before (L3248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3248)

```diff
-         this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, Me.e)(this, UR)[UR] = 0, this.session.end()
+         this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, Da.b)(this, ja)[ja] = 0, this.session.end()
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3289` → after: `L3006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3006) · [Before (L3289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3289)

```diff
-         this.abortAttempt(new Du.t), Ui || this.shell.releaseSeat(ii)
+         this.abortAttempt(new Qf.m), QZ || this.shell.releaseSeat(ZZ)
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3296` → after: `L3013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3013) · [Before (L3296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3296)

```diff
-           (0, Me.e)(this, UR)[UR] = ii.conn, this.session.onResuming()
+           (0, Da.b)(this, ja)[ja] = ZZ.conn, this.session.onResuming()
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3309` → after: `L3026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3026) · [Before (L3309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3309)

```diff
-           !ei || Ui && this.wasVisible || (this.resumedAt = ui), this.wasVisible = ei, ei && null !== (ii = pU.serverSilenceExcused) && void 0 !== ii && ii.call(pU) ? this.lastHeardAt = ui : ei && ui - this.lastHeardAt > 12e3 && ui - this.resumedAt > 2e3 && this.onSilent()
+           !aZ || QZ && this.wasVisible || (this.resumedAt = fZ), this.wasVisible = aZ, aZ && null !== (ZZ = TQ.serverSilenceExcused) && void 0 !== ZZ && ZZ.call(TQ) ? this.lastHeardAt = fZ : aZ && fZ - this.lastHeardAt > 12e3 && fZ - this.resumedAt > 2e3 && this.onSilent()
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3319-L3326` → after: `L3036-L3043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3036-L3043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3036-L3043) · [Before (L3319-L3326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3319-L3326)

```diff
-     var WR = Ui(44137);
-     var mR = Ui(41828),
-       lR = Ui(41820),
-       GR = Ui(3057),
-       IR = Ui(2573),
-       vR = Ui(6992),
-       SR = Ui(41858),
-       PR = Ui(8391);
+     var fs = QZ(44697);
+     var Qs = QZ(42326),
+       as = QZ(42321),
+       ss = QZ(3085),
+       Gs = QZ(2586),
+       ps = QZ(7143),
+       ys = QZ(42360),
+       rs = QZ(8618);
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3333` → after: `L3050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3050) · [Before (L3333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3333)

```diff
-       if (null !== Ui && "" !== Ui) return `game:${Ui}`;
+       if (null !== QZ && "" !== QZ) return `game:${QZ}`;
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3339` → after: `L3056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3056) · [Before (L3339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3339)

```diff
-       if (ei !== GR.m.CUSTOM) return `${ei}@${Ri}`;
+       if (aZ !== ss.r.CUSTOM) return `${aZ}@${sZ}`;
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3342-L3359` → after: `L3059-L3084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3059-L3084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3059-L3084) · [Before (L3342-L3359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3342-L3359)

```diff
-         for (const [ii, ui] of Object.entries(null !== mi && void 0 !== mi ? mi : {})) Wi.push(`${ii}:${ui.length}`);
-       return `${ei}:${(0,IR.p)(Wi.join())}`
-     }
-     var ZR = Ui(7239),
-       XR = Ui(6574),
-       QR = Ui(44143),
-       zR = Ui(1194),
-       YR = Ui(6576),
-       dR = Ui(121),
-       sR = Ui(6316),
-       OR = Ui(978),
-       tR = Ui(6252),
-       TR = Ui(6302),
-       qR = Ui(6268),
-       hR = Ui(42198),
-       gR = Ui(7274),
- ... (2 more removed lines; see GitHub link above)
+         for (const [ZZ, fZ] of Object.entries(null !== pZ && void 0 !== pZ ? pZ : {})) GZ.push(`${ZZ}:${fZ.length}`);
+       return `${aZ}:${(0,Gs.o)(GZ.join())}`
+     }
+     var gs = QZ(7392),
+       Is = QZ(6689),
+       Cs = QZ(44703),
+       Ks = QZ(1224),
+       vs = QZ(6695),
+       us = QZ(116),
+       qs = QZ(6388),
+       zs = QZ(977),
+       hs = QZ(6341),
+       os = QZ(6380),
+       ns = QZ(6356),
+       cs = QZ(42725),
+       bs = QZ(7436),
+ ... (10 more added lines; see GitHub link above)
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3372-L3380` → after: `L3097-L3107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3097-L3107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3097-L3107) · [Before (L3372-L3380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3372-L3380)

```diff
-       if (!(null !== Ui && void 0 !== Ui ? Ui : ui && !ei)) return 0;
-       let Ii;
-       if (null === li) {
-         if (Ii = function(ii, ui) {
-             return ii || "low" === ui ? ve.s.Low : "high" === ui || "ultra" === ui ? ve.s.High : ve.s.Default
-           }(Ri, Wi), Ii === ve.s.Low && !mi) return 0
-       } else Ii = nR[li];
-       const vi = (mi ? ve.e : 0) | (Gi ? ve.c : 0);
-       return (kR | Ii << ve.i | vi) >>> 0
+       if (!(null !== QZ && void 0 !== QZ ? QZ : fZ && !aZ)) return 0;
+       let NZ = null === yZ ? function(ZZ, fZ) {
+           return ZZ ? "low" === fZ ? pa.x.PhoneLowPack : pa.x.Phone : "low" === fZ ? pa.x.LowPack : "high" === fZ || "ultra" === fZ ? pa.x.High : pa.x.Default
+         }(sZ, GZ) : es[yZ],
+         gZ = Ss[NZ];
+       if (0 === gZ) {
+         if (!pZ) return 0;
+         NZ = pa.x.LabLow, gZ = Ws
+       }
+       const IZ = (pZ ? pa.e : 0) | (rZ ? pa.d : 0);
+       return (gZ | NZ << pa.m | IZ) >>> 0
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3383-L3385` → after: `L3110-L3113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3110-L3113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3110-L3113) · [Before (L3383-L3385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3383-L3385)

```diff
-       low: ve.s.Low,
-       default: ve.s.Default,
-       high: ve.s.High
+       low: pa.x.LabLow,
+       default: pa.x.Default,
+       high: pa.x.High,
+       phone: pa.x.Phone
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3387-L3401` → after: `L3115-L3129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3115-L3129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3115-L3129) · [Before (L3387-L3401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3387-L3401)

```diff
-     var VR = Ui(39222),
-       HR = Ui(7005),
-       ER = Ui(41903),
-       fR = Ui(41901),
-       NR = Ui(41911);
-     const yR = Se.mb.ChunkRequested | Se.mb.ChunkStored | Se.mb.MeshLanded | Se.mb.PlayerChunk | Se.mb.WorldgenQueued | Se.mb.WorldgenGenerated | Se.mb.PlaceWaitOut | Se.mb.PlacedLateNear | Se.mb.PlacedLateFar;
-     var KR = Ui(6738),
-       cR = Ui(42670),
-       oR = Ui(4506),
-       FR = Ui(2190),
-       xR = Ui(2280),
-       aR = Ui(1891),
-       AR = Ui(5711),
-       MR = Ui(785),
-       bR = Ui(864);
+     var Ms = QZ(39738),
+       Xs = QZ(7156),
+       ds = QZ(42437),
+       Es = QZ(42431),
+       ts = QZ(42443);
+     const Hs = ya.rb.ChunkRequested | ya.rb.ChunkStored | ya.rb.MeshLanded | ya.rb.PlayerChunk | ya.rb.WorldgenQueued | ya.rb.WorldgenGenerated | ya.rb.PlaceWaitOut | ya.rb.PlacedLateNear | ya.rb.PlacedLateFar;
+     var Ps = QZ(6857),
+       Us = QZ(43238),
+       ks = QZ(4548),
+       Vs = QZ(2126),
+       Ds = QZ(2237),
+       Ys = QZ(1866),
+       Os = QZ(5822),
+       Fs = QZ(774),
+       Ts = QZ(859);
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3423` → after: `L3151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3151) · [Before (L3423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3423)

```diff
-     var eW = Ui(7205);
+     var aG = QZ(7364);
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3426` → after: `L3154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3154) · [Before (L3426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3426)

```diff
-       const ui = ii instanceof Element && ii !== document.body && ii !== document.documentElement && !(0, xR.j)(ii) && !ii.closest("#root");
+       const fZ = ZZ instanceof Element && ZZ !== document.body && ZZ !== document.documentElement && !(0, Ds.m)(ZZ) && !ZZ.closest("#root");
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3428` → after: `L3156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3156) · [Before (L3428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3428)

```diff
-         editable: (0, eW.f)(ii),
+         editable: (0, aG.g)(ZZ),
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3432-L3433` → after: `L3160-L3161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3160-L3161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3160-L3161) · [Before (L3432-L3433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3432-L3433)

```diff
-     var WW = Ui(1202),
-       mW = Ui(6383);
+     var GG = QZ(1241),
+       pG = QZ(6456);
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3436` → after: `L3164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3164) · [Before (L3436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3436)

```diff
-       return ii instanceof HTMLIFrameElement && null !== ii.closest(`[${mW.g}]`)
+       return ZZ instanceof HTMLIFrameElement && null !== ZZ.closest(`[${pG.g}]`)
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3438-L3441` → after: `L3166-L3169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3166-L3169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3166-L3169) · [Before (L3438-L3441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3438-L3441)

```diff
-     var GW = Ui(4515),
-       IW = Ui(8140),
-       vW = Ui(6747);
-     const SW = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option" … [truncated]
+     var rG = QZ(4556),
+       NG = QZ(8393),
+       gG = QZ(6863);
+     const IG = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option" … [truncated]
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3446` → after: `L3174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3174) · [Before (L3446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3446)

```diff
-         }, this.releaseAsk = new vW.c(ii)
+         }, this.releaseAsk = new gG.e(ZZ)
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3453` → after: `L3181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3181) · [Before (L3453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3453)

```diff
-         return ui && (0, gU.T)(!0), ui
+         return fZ && (0, oQ.U)(!0), fZ
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3456` → after: `L3184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3184) · [Before (L3456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3456)

```diff
-         this.releaseAsk.cancel(), (0, gU.z)() && ((0, gU.T)(!1), ii && this.releaseAsk.start())
+         this.releaseAsk.cancel(), (0, oQ.z)() && ((0, oQ.U)(!1), ZZ && this.releaseAsk.start())
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3459-L3461` → after: `L3187-L3189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3187-L3189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3187-L3189) · [Before (L3459-L3461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3459-L3461)

```diff
-     var DW = Ui(1653),
-       ZW = Ui(44154),
-       XW = Ui(7449);
+     var KG = QZ(2275),
+       vG = QZ(44716),
+       uG = QZ(7606);
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3478` → after: `L3206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3206) · [Before (L3478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3478)

```diff
-         const Wi = Ri > XW.d,
+         const GZ = sZ > uG.b,
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3507` → after: `L3235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3235) · [Before (L3507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3507)

```diff
-       return null !== (ui = Ui[Ui.length >> 1]) && void 0 !== ui ? ui : Number.NaN
+       return null !== (fZ = QZ[QZ.length >> 1]) && void 0 !== fZ ? fZ : Number.NaN
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3529-L3531` → after: `L3257-L3259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3257-L3259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3257-L3259) · [Before (L3529-L3531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3529-L3531)

```diff
-       } = (0, qR.h)();
-       if (!Ri.has("transfer")) return console.info(`[mid frames] parts ${[...Ri].join(",")||"none"}: no transfer`), ii;
-       Wi && console.info(`[mid frames] parts ${[...Ri].join(",")}`);
+       } = (0, ns.k)();
+       if (!sZ.has("transfer")) return console.info(`[mid frames] parts ${[...sZ].join(",")||"none"}: no transfer`), ZZ;
+       GZ && console.info(`[mid frames] parts ${[...sZ].join(",")}`);
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3538` → after: `L3266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3266) · [Before (L3538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3538)

```diff
-       return null !== mi ? (console.info(`[mid frames] none this session: ${mi}`), ii) : ii.transferControlToOffscreen()
+       return null !== pZ ? (console.info(`[mid frames] none this session: ${pZ}`), ZZ) : ZZ.transferControlToOffscreen()
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3574` → after: `L3302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3302) · [Before (L3574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3574)

```diff
-         this.arm = ii, this.offscreen = ui, this.host = Ui, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new hW, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = … [truncated]
+         this.arm = ZZ, this.offscreen = fZ, this.host = QZ, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new WG, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = … [truncated]
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3581` → after: `L3309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3309) · [Before (L3581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3581)

```diff
-         } = (0, qR.h)();
+         } = (0, ns.k)();
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3617` → after: `L3345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3345) · [Before (L3617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3617)

```diff
-         return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && ii && !(0, ZW.g)(dW, ui)
+         return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && ZZ && !(0, vG.f)(oG, fZ)
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3645` → after: `L3373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3373) · [Before (L3645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3645)

```diff
-             }), (0, Xi.K)({
+             }), (0, uZ.J)({
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3655` → after: `L3383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3383) · [Before (L3655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3655)

```diff
-         return ii ? document.hidden ? "hidden" : (0, ZW.g)(dW, Ri) ? "projected" : ui >= QW && ui <= 20 ? "paced" === Ui ? "gpu_paced" : Math.max(ei, this.midCostMs) > ui / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
+         return ZZ ? document.hidden ? "hidden" : (0, vG.f)(oG, sZ) ? "projected" : fZ >= qG && fZ <= 20 ? "paced" === QZ ? "gpu_paced" : Math.max(aZ, this.midCostMs) > fZ / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3659` → after: `L3387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3387) · [Before (L3659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3659)

```diff
-         if ((0, ZW.g)(dW, performance.now())) return void this.skip("projected");
+         if ((0, vG.f)(oG, performance.now())) return void this.skip("projected");
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3682` → after: `L3410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3410) · [Before (L3682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3682)

```diff
-         this.skips.set(ii, (null !== (ui = this.skips.get(ii)) && void 0 !== ui ? ui : 0) + 1), null !== this.lagSamples && this.count(`skip_${ii}`)
+         this.skips.set(ZZ, (null !== (fZ = this.skips.get(ZZ)) && void 0 !== fZ ? fZ : 0) + 1), null !== this.lagSamples && this.count(`skip_${ZZ}`)
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3688` → after: `L3416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3416) · [Before (L3688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3688)

```diff
-         for (let Ui = 0; Ui < 32; Ui++) ui & 1 << Ui && this.count(`refused_bit_${Ui}`)
+         for (let QZ = 0; QZ < 32; QZ++) fZ & 1 << QZ && this.count(`refused_bit_${QZ}`)
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3692` → after: `L3420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3420) · [Before (L3692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3692)

```diff
-         null !== this.lagSamples && null !== OW && (OW[ii] = (null !== (ui = OW[ii]) && void 0 !== ui ? ui : 0) + 1)
+         null !== this.lagSamples && null !== JG && (JG[ZZ] = (null !== (fZ = JG[ZZ]) && void 0 !== fZ ? fZ : 0) + 1)
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3716` → after: `L3444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3444) · [Before (L3716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3716)

```diff
-         for (const [mi, li] of this.skips) Wi[`skip_${mi}`] = li;
+         for (const [pZ, yZ] of this.skips) GZ[`skip_${pZ}`] = yZ;
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3725` → after: `L3453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3453) · [Before (L3725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3725)

```diff
-           return 0 === ui.length ? null : null !== (Ui = ui[Math.min(ui.length - 1, Math.ceil(ii * ui.length) - 1)]) && void 0 !== Ui ? Ui : null
+           return 0 === fZ.length ? null : null !== (QZ = fZ[Math.min(fZ.length - 1, Math.ceil(ZZ * fZ.length) - 1)]) && void 0 !== QZ ? QZ : null
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3734` → after: `L3462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3462) · [Before (L3734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3734)

```diff
-     const jW = new Set([ve.Nb.KeyDown, ve.Nb.MouseMove, ve.Nb.MouseDown, ve.Nb.Wheel, ve.Nb.TouchStart, ve.Nb.TouchMove]);
+     const MG = new Set([pa.Ub.KeyDown, pa.Ub.MouseMove, pa.Ub.MouseDown, pa.Ub.Wheel, pa.Ub.TouchStart, pa.Ub.TouchMove]);
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3751` → after: `L3479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3479) · [Before (L3751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3751)

```diff
-       return "touchOnly" !== (0, MR.d)() && "function" === typeof ii.requestPointerLock && !(0, aR.f)(navigator.userAgent)
+       return "touchOnly" !== (0, Fs.c)() && "function" === typeof ZZ.requestPointerLock && !(0, Ys.h)(navigator.userAgent)
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3755` → after: `L3483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3483) · [Before (L3755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3755)

```diff
-       return 0 === ii.button ? ii.altKey ? IW.i["Alt+Left Click"] : IW.i.Mouse1 : 1 === ii.button ? IW.i.Mouse2 : IW.i.Mouse3
+       return 0 === ZZ.button ? ZZ.altKey ? NG.l["Alt+Left Click"] : NG.l.Mouse1 : 1 === ZZ.button ? NG.l.Mouse2 : NG.l.Mouse3
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3798` → after: `L3526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3526) · [Before (L3798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3798)

```diff
-           for (const li of mW.e) window.addEventListener(li, mi, ui);
+           for (const yZ of pG.c) window.addEventListener(yZ, pZ, fZ);
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3803` → after: `L3531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3531) · [Before (L3803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3803)

```diff
-               ui = (null === ii || void 0 === ii ? void 0 : ii.isActive) && performance.now() - ei > mW.k;
+               fZ = (null === ZZ || void 0 === ZZ ? void 0 : ZZ.isActive) && performance.now() - aZ > pG.i;
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3818` → after: `L3546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3546) · [Before (L3818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3818)

```diff
-             (0, xR.r)(ii) || Ui(ii)
+             (0, Ds.o)(ZZ) || QZ(ZZ)
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3825-L3826` → after: `L3553-L3554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3553-L3554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3553-L3554) · [Before (L3825-L3826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3825-L3826)

```diff
-           Ri.push((0, WW.e)(ii, (ii => {
-             (0, xR.r)(ii) || ui(ii)
+           sZ.push((0, GG.c)(ZZ, (ZZ => {
+             (0, Ds.o)(ZZ) || fZ(ZZ)
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3835` → after: `L3563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3563) · [Before (L3835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3835)

```diff
-         vi = (0, bR.e)(),
+         gZ = (0, Ts.c)(),
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3837` → after: `L3565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3565) · [Before (L3837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3837)

```diff
-           ii.ctrlKey && Ui.ctrlCombosAreGames() && !(0, Le.c)(ii.target) && !(0, AR.h)(ii) && ii.preventDefault()
+           ZZ.ctrlKey && QZ.ctrlCombosAreGames() && !(0, ma.d)(ZZ.target) && !(0, Os.d)(ZZ) && ZZ.preventDefault()
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3840` → after: `L3568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3568) · [Before (L3840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3840)

```diff
-           Ui.inspect(ii, ei, !1), ui(ve.Nb.KeyUp, ei, 0, 0, (0, oR.l)(Ri, ii.timeStamp)), Ui.keyReleased(ei)
+           QZ.inspect(ZZ, aZ, !1), fZ(pa.Ub.KeyUp, aZ, 0, 0, (0, ks.o)(sZ, ZZ.timeStamp)), QZ.keyReleased(aZ)
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3850` → after: `L3578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3578) · [Before (L3850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3850)

```diff
-             for (const [ui, Ui] of Xi) Xi.delete(ui), Zi(ii, ui, Ui) || (Di.delete(ui), Pi(ii, IW.i[ui], nW(ii)))
+             for (const [fZ, QZ] of uZ) uZ.delete(fZ), vZ(ZZ, fZ, QZ) || (KZ.delete(fZ), CZ(ZZ, NG.l[fZ], XG(ZZ)))
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3860` → after: `L3588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3588) · [Before (L3860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3860)

```diff
-         ti = Oi && (0, aR.f)(navigator.userAgent);
+         cZ = JZ && (0, Ys.h)(navigator.userAgent);
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3865` → after: `L3593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3593) · [Before (L3865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3865)

```diff
-           Gi(ve.Nb.MouseMove, ve.pc.Point, ui, Ui, ei)
+           rZ(pa.Ub.MouseMove, pa.oc.Point, fZ, QZ, aZ)
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3868` → after: `L3596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3596) · [Before (L3868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3868)

```diff
-           Ui.viewShown() && (0, gU.db)()
+           QZ.viewShown() && (0, oQ.bb)()
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3873` → after: `L3601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3601) · [Before (L3873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3873)

```diff
-         ki && (ki = !1, Ui.viewShown() && (0, gU.bb)())
+         LZ && (LZ = !1, QZ.viewShown() && (0, oQ._)())
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3878` → after: `L3606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3606) · [Before (L3878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3878)

```diff
-         "Escape" === ii.key ? (0, gU.n)() : ii.repeat || (0, Le.c)(ii.target) || (ki = !0, clearTimeout(ji), ji = window.setTimeout(ni, 0))
+         "Escape" === ZZ.key ? (0, oQ.q)() : ZZ.repeat || (0, ma.d)(ZZ.target) || (LZ = !0, clearTimeout(eZ), eZ = window.setTimeout(MZ, 0))
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3881` → after: `L3609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3609) · [Before (L3881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3881)

```diff
-         const ui = IW.i[ii.code];
+         const fZ = NG.l[ZZ.code];
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3883-L3884` → after: `L3611-L3612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3611-L3612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3611-L3612) · [Before (L3883-L3884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3883-L3884)

```diff
-         const ei = (0, Le.c)(ii.target);
-         ei || !Ui.prevents(ui) && !fW.has(ii.code) || ii.preventDefault(), ii.repeat || Ui.inspect(ii, ui, !0), Gi(ve.Nb.KeyDown, ui, 0, 0, (0, oR.l)(nW(ii), ii.timeStamp)) && Di.set(ii.code, ui), ei || Ui.keyPressed(ui)
+         const aZ = (0, ma.d)(ZZ.target);
+         aZ || !QZ.prevents(fZ) && !iG.has(ZZ.code) || ZZ.preventDefault(), ZZ.repeat || QZ.inspect(ZZ, fZ, !0), rZ(pa.Ub.KeyDown, fZ, 0, 0, (0, ks.o)(XG(ZZ), ZZ.timeStamp)) && KZ.set(ZZ.code, fZ), aZ || QZ.keyPressed(fZ)
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3889-L3890` → after: `L3617-L3618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3617-L3618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3617-L3618) · [Before (L3889-L3890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3889-L3890)

```diff
-         "Escape" === ii.key && (0, gU.q)(), Si(ii), Di.delete(ii.code), Xi.delete(ii.code), zi(ii);
-         const ui = IW.i[ii.code];
+         "Escape" === ZZ.key && (0, oQ.s)(), IZ(ZZ), KZ.delete(ZZ.code), uZ.delete(ZZ.code), zZ(ZZ);
+         const fZ = NG.l[ZZ.code];
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3896` → after: `L3624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3624) · [Before (L3896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3896)

```diff
-         document.fullscreenElement && (0, gU.D)() && !Ii() && Tu(ii), (0, gU.s)()
+         document.fullscreenElement && (0, oQ.A)() && !NZ() && Jf(ZZ), (0, oQ.x)()
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3901` → after: `L3629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3629) · [Before (L3901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3901)

```diff
-         "mouse" === Ti && qi() ? gi(ii, ii.movementX, ii.movementY) : Ii() ? (TW(ii.timeStamp, !0), Gi(ve.Nb.MouseMove, ve.pc.Stamped, ii.movementX, ii.movementY, (0, oR.l)(0, ii.timeStamp))) : Gi(ve.Nb.MouseMove, 0, ii.movementX, ii.movementY, 0)
+         "mouse" === bZ && AZ() ? WZ(ZZ, ZZ.movementX, ZZ.movementY) : NZ() ? (bG(ZZ.timeStamp, !0), rZ(pa.Ub.MouseMove, pa.oc.Stamped, ZZ.movementX, ZZ.movementY, (0, ks.o)(0, ZZ.timeStamp))) : rZ(pa.Ub.MouseMove, 0, ZZ.movementX, ZZ.movementY, 0)
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3935-L3936` → after: `L3663-L3664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3663-L3664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3663-L3664) · [Before (L3935-L3936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3935-L3936)

```diff
-           const Wi = ei <= 2 ? null !== (Ri = Ai[ei]) && void 0 !== Ri ? Ri : HW(ii) : void 0;
-           void 0 !== Wi && Ui.inspect(ii, Wi, !1), ui(ve.Nb.MouseUp, ei, ii.clientX, ii.clientY, (0, oR.l)(nW(ii), ii.timeStamp)), void 0 !== Wi && Ui.keyReleased(Wi)
+           const GZ = aZ <= 2 ? null !== (sZ = OZ[aZ]) && void 0 !== sZ ? sZ : EG(ZZ) : void 0;
+           void 0 !== GZ && QZ.inspect(ZZ, GZ, !1), fZ(pa.Ub.MouseUp, aZ, ZZ.clientX, ZZ.clientY, (0, ks.o)(XG(ZZ), ZZ.timeStamp)), void 0 !== GZ && QZ.keyReleased(GZ)
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3940` → after: `L3668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3668) · [Before (L3940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3940)

```diff
-           if (Ui && (Mi = ei && 0 !== (ii.buttons & EW(ui)) ? Mi | 1 << ui : Mi & ~(1 << ui)), !ei) return; - 1 === ui && 0 !== ii.buttons && (bi = !0);
+           if (QZ && (FZ = aZ && 0 !== (ZZ.buttons & tG(fZ)) ? FZ | 1 << fZ : FZ & ~(1 << fZ)), !aZ) return; - 1 === fZ && 0 !== ZZ.buttons && (TZ = !0);
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3954` → after: `L3682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3682) · [Before (L3954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3954)

```diff
-           if (!Ii() && (0, gU.Z)() && (0, gU.e)() && (Li = !0, !Bi)) return void(xi |= ei);
+           if (!NZ() && (0, oQ.W)() && (0, oQ.i)() && (xZ = !0, !lZ)) return void(DZ |= aZ);
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3957` → after: `L3685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3685) · [Before (L3957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3957)

```diff
-           void 0 !== Ri && (Ai[ii.button] = Ri, Ui.inspect(ii, Ri, !0)), qi() && gi(ii, 0, 0), ui(ve.Nb.MouseDown, ii.button, ii.clientX, ii.clientY, (0, oR.l)(nW(ii), ii.timeStamp)), ai |= ei, void 0 !== Ri && Ui.keyPressed(Ri)
+           void 0 !== sZ && (OZ[ZZ.button] = sZ, QZ.inspect(ZZ, sZ, !0)), AZ() && WZ(ZZ, 0, 0), fZ(pa.Ub.MouseDown, ZZ.button, ZZ.clientX, ZZ.clientY, (0, ks.o)(XG(ZZ), ZZ.timeStamp)), YZ |= aZ, void 0 !== sZ && QZ.keyPressed(sZ)
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3975` → after: `L3703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3703) · [Before (L3975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3975)

```diff
-         (Ii() || (0, gU.w)() && (0, we.E)()) && (ii.ctrlKey || vi && !document.fullscreenElement) && ii.preventDefault()
+         (NZ() || (0, oQ.y)() && (0, Fa.v)()) && (ZZ.ctrlKey || gZ && !document.fullscreenElement) && ZZ.preventDefault()
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3978` → after: `L3706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3706) · [Before (L3978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3978)

```diff
-         uu(ii), zi(ii), wi(ii, -1, !1), Gi(ve.Nb.Wheel, ii.deltaMode, ii.deltaX, ii.deltaY, 0)
+         BZ(ZZ), zZ(ZZ), mZ(ZZ, -1, !1), rZ(pa.Ub.Wheel, ZZ.deltaMode, ZZ.deltaX, ZZ.deltaY, 0)
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3990` → after: `L3718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3718) · [Before (L3990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3990)

```diff
-       eu((0, gU.w)()), Ri.push((0, gU.I)(eu)), Ri.push((() => {
+       ff((0, oQ.y)()), sZ.push((0, oQ.H)(ff)), sZ.push((() => {
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4004-L4006` → after: `L3732-L3734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3732-L3734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3732-L3734) · [Before (L4004-L4006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4004-L4006)

```diff
-           TW(Ui.timeStamp, ii === ve.Nb.TouchMove);
-           const ei = (0, oR.l)(nW(Ui), Ui.timeStamp);
-           ii !== ve.Nb.TouchStart && ii !== ve.Nb.TouchMove || ((ii, Ui) => {
+           bG(QZ.timeStamp, ZZ === pa.Ub.TouchMove);
+           const aZ = (0, ks.o)(XG(QZ), QZ.timeStamp);
+           ZZ !== pa.Ub.TouchStart && ZZ !== pa.Ub.TouchMove || ((ZZ, QZ) => {
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4012` → after: `L3740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3740) · [Before (L4012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4012)

```diff
-                 ii || (Gu.delete(Ri), ui(ve.Nb.TouchCancel, Ri, 0, 0, Ui))
+                 ZZ || (pf.delete(sZ), fZ(pa.Ub.TouchCancel, sZ, 0, 0, QZ))
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4018-L4019` → after: `L3746-L3747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3746-L3747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3746-L3747) · [Before (L4018-L4019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4018-L4019)

```diff
-             if (ii === ve.Nb.TouchStart && mu(Ui) && Wu.add(Ui.identifier), Wu.has(Ui.identifier)) {
-               ii !== ve.Nb.TouchEnd && ii !== ve.Nb.TouchCancel || Wu.delete(Ui.identifier);
+             if (ZZ === pa.Ub.TouchStart && sf(QZ) && af.add(QZ.identifier), af.has(QZ.identifier)) {
+               ZZ !== pa.Ub.TouchEnd && ZZ !== pa.Ub.TouchCancel || af.delete(QZ.identifier);
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4024` → after: `L3752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3752) · [Before (L4024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4024)

```diff
-             ii === ve.Nb.TouchStart ? mi && Gu.add(Wi) : ii !== ve.Nb.TouchMove && Gu.delete(Wi)
+             ZZ === pa.Ub.TouchStart ? pZ && pf.add(GZ) : ZZ !== pa.Ub.TouchMove && pf.delete(GZ)
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4027` → after: `L3755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3755) · [Before (L4027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4027)

```diff
-         vu = Iu(ve.Nb.TouchStart);
+         rf = yf(pa.Ub.TouchStart);
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4032` → after: `L3760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3760) · [Before (L4032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4032)

```diff
-       }), Wi(ii, "touchmove", Iu(ve.Nb.TouchMove), li), Wi(ii, "touchend", Iu(ve.Nb.TouchEnd), li), Wi(ii, "touchcancel", Iu(ve.Nb.TouchCancel), li);
+       }), GZ(ZZ, "touchmove", yf(pa.Ub.TouchMove), yZ), GZ(ZZ, "touchend", yf(pa.Ub.TouchEnd), yZ), GZ(ZZ, "touchcancel", yf(pa.Ub.TouchCancel), yZ);
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4035` → after: `L3763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3763) · [Before (L4035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4035)

```diff
-           Gi(ii, Su(ui.pointerId), ui.clientX - Yi, ui.clientY - di, (0, oR.l)(nW(ui), ui.timeStamp))
+           rZ(ZZ, Nf(fZ.pointerId), fZ.clientX - hZ, fZ.clientY - oZ, (0, ks.o)(XG(fZ), fZ.timeStamp))
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4043` → after: `L3771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3771) · [Before (L4043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4043)

```diff
-         "pen" === ii.pointerType && 0 === ii.button && (0, gU.w)() && (0, we.E)() ? (ii.preventDefault(), (0, GW.e)() || (Ru.set(ii.pointerId, {
+         "pen" === ZZ.pointerType && 0 === ZZ.button && (0, oQ.y)() && (0, Fa.v)() ? (ZZ.preventDefault(), (0, rG.e)() || (Qf.set(ZZ.pointerId, {
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4047` → after: `L3775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3775) · [Before (L4047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4047)

```diff
-         }), Ui.touchStarting(), Pu(ve.Nb.TouchStart, ii))) : Fi(ii) && (oi("mousedown", ii), Ci(ii))
+         }), QZ.touchStarting(), gf(pa.Ub.TouchStart, ZZ))) : VZ(ZZ) && (kZ("mousedown", ZZ), wZ(ZZ))
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4051` → after: `L3779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3779) · [Before (L4051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4051)

```diff
-         if (ui.isTrusted && (yi = null), Du.onPointer(ui), Ti = (ii => ti && "touch" === ii.pointerType && 0 === ii.buttons)(ui) ? "mouse" : ui.pointerType, Ru.has(ui.pointerId) && Pu(ve.Nb.TouchMove, ui), "mouse" !== Ti && qi() && gi(ui, 0, 0), "mouse" !== ui.pointerType) return … [truncated]
+         if (fZ.isTrusted && (HZ = null), If.onPointer(fZ), bZ = (ZZ => cZ && "touch" === ZZ.pointerType && 0 === ZZ.buttons)(fZ) ? "mouse" : fZ.pointerType, Qf.has(fZ.pointerId) && gf(pa.Ub.TouchMove, fZ), "mouse" !== bZ && AZ() && WZ(fZ, 0, 0), "mouse" !== fZ.pointerType) return … [truncated]
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4065` → after: `L3793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3793) · [Before (L4065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4065)

```diff
-         ii.isTrusted && (yi = null), Du.onPointer(ii), "mouse" === ii.pointerType && ci(ii), Ru.delete(ii.pointerId) ? Pu(ve.Nb.TouchEnd, ii) : Fi(ii) && (oi("mouseup", ii), iu(ii))
+         ZZ.isTrusted && (HZ = null), If.onPointer(ZZ), "mouse" === ZZ.pointerType && UZ(ZZ), Qf.delete(ZZ.pointerId) ? gf(pa.Ub.TouchEnd, ZZ) : VZ(ZZ) && (kZ("mouseup", ZZ), jZ(ZZ))
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4067` → after: `L3795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3795) · [Before (L4067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4067)

```diff
-         Du.onPointer(ii), Ru.delete(ii.pointerId) && Pu(ve.Nb.TouchCancel, ii)
+         If.onPointer(ZZ), Qf.delete(ZZ.pointerId) && gf(pa.Ub.TouchCancel, ZZ)
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4077` → after: `L3805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3805) · [Before (L4077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4077)

```diff
-           null !== ii && (Xu = !0, ui(ve.Nb.Resize, 0, ii.cssWidth, ii.cssHeight, (0, oR.g)(ii.renderScale))), si(), Ui.resized(), 0 === Zu && (Zu = requestAnimationFrame(Qu))
+           null !== ZZ && (Kf = !0, fZ(pa.Ub.Resize, 0, ZZ.cssWidth, ZZ.cssHeight, (0, ks.h)(ZZ.renderScale))), nZ(), QZ.resized(), 0 === Cf && (Cf = requestAnimationFrame(vf))
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4082` → after: `L3810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3810) · [Before (L4082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4082)

```diff
-         ii.isTrusted && (ui(ve.Nb.Focus, 0, 0, 0, 0), Ui.viewShown() && (0, gU.db)())
+         ZZ.isTrusted && (fZ(pa.Ub.Focus, 0, 0, 0, 0), QZ.viewShown() && (0, oQ.bb)())
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4087` → after: `L3815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3815) · [Before (L4087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4087)

```diff
-           (0, gU.r)(), Du.end(!1), xi = 0
+           (0, oQ.w)(), If.end(!1), DZ = 0
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4093` → after: `L3821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3821) · [Before (L4093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4093)

```diff
-         Ou = 0;
+         of = 0;
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4095` → after: `L3823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3823) · [Before (L4095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4095)

```diff
-         Yu(), (0, gU.j)();
+         qf(), (0, oQ.m)();
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4101` → after: `L3829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3829) · [Before (L4101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4101)

```diff
-           for (const [Ui, ei] of Ru) ui(ve.Nb.TouchCancel, Su(Ui), ei.x, ei.y, (0, oR.l)(0, ii));
+           for (const [QZ, aZ] of Qf) fZ(pa.Ub.TouchCancel, Nf(QZ), aZ.x, aZ.y, (0, ks.o)(0, ZZ));
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4103` → after: `L3831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3831) · [Before (L4103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4103)

```diff
-         })(ei.timeStamp), ui(ve.Nb.Blur, ve.F.KeepTouches, 0, 0, 0)), vi && ei.isTrusted && (UW((() => (0, we.E)() && Ui.viewShown()), (() => {
+         })(aZ.timeStamp), fZ(pa.Ub.Blur, pa.H.KeepTouches, 0, 0, 0)), gZ && aZ.isTrusted && (QG((() => (0, Fa.v)() && QZ.viewShown()), (() => {
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4107` → after: `L3835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3835) · [Before (L4107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4107)

```diff
-         })), clearTimeout(Ou), Ou = window.setTimeout((() => {
+         })), clearTimeout(of), of = window.setTimeout((() => {
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4113` → after: `L3841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3841) · [Before (L4113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4113)

```diff
-           document.activeElement instanceof HTMLIFrameElement && (0, we.E)() && Ui.viewShown() && ii.focus({
+           document.activeElement instanceof HTMLIFrameElement && (0, Fa.v)() && QZ.viewShown() && ZZ.focus({
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4119-L4120` → after: `L3847-L3848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3847-L3848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3847-L3848) · [Before (L4119-L4120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4119-L4120)

```diff
-       }), Ri.push((0, we.n)((() => {
-         ei.tookItself() && (0, we.E)() && Ui.viewShown() && ii.focus({
+       }), sZ.push((0, Fa.l)((() => {
+         aZ.tookItself() && (0, Fa.v)() && QZ.viewShown() && ZZ.focus({
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4124` → after: `L3852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3852) · [Before (L4124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4124)

```diff
-         clearTimeout(su), clearTimeout(Ou), clearTimeout(LR)
+         clearTimeout(hf), clearTimeout(of), clearTimeout(ws)
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4126` → after: `L3854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3854) · [Before (L4126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4126)

```diff
-         ui.isTrusted && !document.hasFocus() && (0, we.E)() && Ui.viewShown() && (window.focus(), ii.focus({
+         fZ.isTrusted && !document.hasFocus() && (0, Fa.v)() && QZ.viewShown() && (window.focus(), ZZ.focus({
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4130` → after: `L3858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3858) · [Before (L4130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4130)

```diff
-         document.hidden ? (ui(ve.Nb.Blur, 0, 0, 0, 0), du()) : document.hasFocus() && ui(ve.Nb.Focus, 0, 0, 0, 0)
+         document.hidden ? (fZ(pa.Ub.Blur, 0, 0, 0, 0), zf()) : document.hasFocus() && fZ(pa.Ub.Focus, 0, 0, 0, 0)
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4133-L4134` → after: `L3861-L3862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3861-L3862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3861-L3862) · [Before (L4133-L4134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4133-L4134)

```diff
-       }), Ri.push((0, GW.h)((() => {
-         Yu(), ui(ve.Nb.Blur, ve.F.Release, 0, 0, 0), Ui.keysReleased(), Qi(), ai = 0, du(), ui(ve.Nb.Joystick, 0, 0, 0, 0), document.hasFocus() && ui(ve.Nb.Focus, 0, 0, 0, 0)
+       }), sZ.push((0, rG.j)((() => {
+         qf(), fZ(pa.Ub.Blur, pa.H.Release, 0, 0, 0), QZ.keysReleased(), qZ(), YZ = 0, zf(), fZ(pa.Ub.Joystick, 0, 0, 0, 0), document.hasFocus() && fZ(pa.Ub.Focus, 0, 0, 0, 0)
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4136` → after: `L3864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3864) · [Before (L4136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4136)

```diff
-       const tu = () => Oi && !(0, gU.w)() ? ve.Mc.Lockless : ve.Mc.Released,
+       const nf = () => JZ && !(0, oQ.y)() ? pa.Tc.Lockless : pa.Tc.Released,
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4138` → after: `L3866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3866) · [Before (L4138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4138)

```diff
-           Ii() && (Bi = !1, Li = !1), ui(ve.Nb.PointerLock, Ii() ? ve.Mc.Locked : tu(), 0, 0, 0), (0, gU.W)(Ii(), null === ii || void 0 === ii ? void 0 : ii.timeStamp)
+           NZ() && (lZ = !1, xZ = !1), fZ(pa.Ub.PointerLock, NZ() ? pa.Tc.Locked : nf(), 0, 0, 0), (0, oQ.V)(NZ(), null === ZZ || void 0 === ZZ ? void 0 : ZZ.timeStamp)
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4143` → after: `L3871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3871) · [Before (L4143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4143)

```diff
-         Bi ||= Li, Li = !1, (0, gU.H)()
+         lZ ||= xZ, xZ = !1, (0, oQ.D)()
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4146-L4148` → after: `L3874-L3876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3874-L3876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3874-L3876) · [Before (L4146-L4148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4146-L4148)

```diff
-       }), Oi && Ri.push((0, gU.I)((() => {
-         ui(ve.Nb.PointerLock, tu(), 0, 0, 0)
-       }))), zu(), ui(document.hasFocus() ? ve.Nb.Focus : ve.Nb.Blur, 0, 0, 0, 0), Tu(), () => {
+       }), JZ && sZ.push((0, oQ.H)((() => {
+         fZ(pa.Ub.PointerLock, nf(), 0, 0, 0)
+       }))), uf(), fZ(document.hasFocus() ? pa.Ub.Focus : pa.Ub.Blur, 0, 0, 0, 0), Jf(), () => {
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4152-L4155` → after: `L3880-L3883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3880-L3883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3880-L3883) · [Before (L4152-L4155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4152-L4155)

```diff
-     var xW = Ui(6426),
-       aW = Ui(7214),
-       AW = Ui(39203),
-       MW = Ui(66);
+     var YG = QZ(6503),
+       OG = QZ(7369),
+       FG = QZ(39718),
+       TG = QZ(61);
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4161` → after: `L3889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3889) · [Before (L4161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4161)

```diff
-       return `${MW.c}${ii}`
+       return `${TG.d}${ZZ}`
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4168` → after: `L3896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3896) · [Before (L4168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4168)

```diff
-         const ii = "string" === typeof Ui ? IW.i[Ui] : void 0;
+         const ZZ = "string" === typeof QZ ? NG.l[QZ] : void 0;
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4176` → after: `L3904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3904) · [Before (L4176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4176)

```diff
-         for (const [ii, ui] of Object.entries(IW.e)) this.keys.set(ii, ui);
+         for (const [ZZ, fZ] of Object.entries(NG.h)) this.keys.set(ZZ, fZ);
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4191` → after: `L3919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3919) · [Before (L4191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4191)

```diff
-             Wi = Array.isArray(Ri) ? LW(Ri) : IW.e[Ui];
+             GZ = Array.isArray(sZ) ? jG(sZ) : NG.h[QZ];
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4198-L4199` → after: `L3926-L3927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3926-L3927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3926-L3927) · [Before (L4198-L4199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4198-L4199)

```diff
-           Ui(ve.Nb.Binding, 0, 0, 0, ei | ve.B.Clear << 8);
-           for (const Wi of [...ui, ...null !== (Ri = IW.g[ii]) && void 0 !== Ri ? Ri : []]) {
+           QZ(pa.Ub.Binding, 0, 0, 0, aZ | pa.E.Clear << 8);
+           for (const GZ of [...fZ, ...null !== (sZ = NG.j[ZZ]) && void 0 !== sZ ? sZ : []]) {
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4201` → after: `L3929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3929) · [Before (L4201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4201)

```diff
-             Ui(ve.Nb.Binding, Wi, 0, 0, ei | ve.B.Add << 8)
+             QZ(pa.Ub.Binding, GZ, 0, 0, aZ | pa.E.Add << 8)
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4208-L4209` → after: `L3936-L3937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3936-L3937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3936-L3937) · [Before (L4208-L4209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4208-L4209)

```diff
-         for (const ei of IW.l)
-           for (const ui of null !== (ii = this.keys.get(IW.d[ei])) && void 0 !== ii ? ii : []) {
+         for (const aZ of NG.p)
+           for (const fZ of null !== (ZZ = this.keys.get(NG.d[aZ])) && void 0 !== ZZ ? ZZ : []) {
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4215` → after: `L3943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3943) · [Before (L4215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4215)

```diff
-           for (const ii of null !== (ui = this.keys.get(ei)) && void 0 !== ui ? ui : []) {
+           for (const ZZ of null !== (fZ = this.keys.get(aZ)) && void 0 !== fZ ? fZ : []) {
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4225` → after: `L3953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3953) · [Before (L4225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4225)

```diff
-             for (const ui of null !== (Ui = this.keys.get(ii)) && void 0 !== Ui ? Ui : []) {
+             for (const fZ of null !== (QZ = this.keys.get(ZZ)) && void 0 !== QZ ? QZ : []) {
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4232-L4233` → after: `L3960-L3961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3960-L3961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3960-L3961) · [Before (L4232-L4233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4232-L4233)

```diff
-     var im = Ui(8131),
-       um = Ui(42334);
+     var Zp = QZ(8389),
+       fp = QZ(42878);
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4241` → after: `L3969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3969) · [Before (L4241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4241)

```diff
-         return Ui ? `${ii} ${Ui}` : String(ii)
+         return QZ ? `${ZZ} ${QZ}` : String(ZZ)
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4247` → after: `L3975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3975) · [Before (L4247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4247)

```diff
-       ii === ve.kb.InputAction && ei === ve.Hb && Wm.push(ui.getUint32(Ui, !0))
+       ZZ === pa.xb.InputAction && aZ === pa.Nb && Gp.push(fZ.getUint32(QZ, !0))
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4249-L4250` → after: `L3977-L3978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3977-L3978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3977-L3978) · [Before (L4249-L4250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4249-L4250)

```diff
-     var lm = Ui(44158),
-       Gm = Ui(41846);
+     var yp = QZ(44718),
+       rp = QZ(42347);
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4253-L4256` → after: `L3981-L3984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3981-L3984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3981-L3984) · [Before (L4253-L4256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4253-L4256)

```diff
-     var Pm = Ui(6894);
-     var Dm = Ui(41946),
-       Zm = Ui(44161),
-       Xm = Ui(11);
+     var Ip = QZ(7038);
+     var Cp = QZ(42477),
+       Kp = QZ(44724),
+       vp = QZ(9);
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4259` → after: `L3987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3987) · [Before (L4259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4259)

```diff
-       const Ui = Xm.kb.encode(ui);
+       const QZ = vp.fb.encode(fZ);
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4261` → after: `L3989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3989) · [Before (L4261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4261)

```diff
-         let Ui = ui >= 0 ? 2 * ui : 2 * -ui - 1;
+         let QZ = fZ >= 0 ? 2 * fZ : 2 * -fZ - 1;
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4269` → after: `L3997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3997) · [Before (L4269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4269)

```diff
-       const ii = ["length", 0, null, 2, 1, !1, "s", "b", "g", "f", "c", 4, "h", "e", "a", "resolv", "then", "postCo", "okies", void 0, 1023, 65536, 86, 10, 55296, 56320, 6, 12, 63, 128, 190, 57, 192, "d", 130, "Invalid byte index", 255, 224, 31, "Invalid continuation byte", 240,  … [truncated]
+       const ZZ = [0, "q", "length", null, "resolv", "e", "then", "postCo", "okies", 3, 7, "f", 51, "c", 4, 1, 8, 5, 233, "a", 2, 58, void 0, 66, 16, 155, !1, 237, "b", !0, 211, 19, 33554432, 67108864, "Block ", "image "];
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4272-L4279` → after: `L4000-L4004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4000-L4004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4000-L4004) · [Before (L4272-L4279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4272-L4279)

```diff
-       "xapmQw" + ii[81] in ui && function(...ui) {
-         ui[ii[0]] = ii[1]
-       }();
-       const ei = (ii[1], Xm[ii[6]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
-         Ri = (ii[1], Xm[ii[6]])("QkFCWUxPTg=="),
-         Wi = (ii[1], Xm[ii[6]])("QW5kZXNpdGU="),
-         mi = (ii[1], Xm[ii[6]])("U21vb3RoIEdyYW5pdGU="),
-         li = (ii[1], Xm[ii[6]])("RGlvcml0ZQ=="),
+       const aZ = (ZZ[0], vp[ZZ[1]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
+         sZ = (ZZ[0], vp[ZZ[1]])("QkFCWUxPTg=="),
+         GZ = (ZZ[0], vp[ZZ[1]])("QW5kZXNpdGU="),
+         pZ = (ZZ[0], vp[ZZ[1]])("U21vb3RoIEdyYW5pdGU="),
+         yZ = (ZZ[0], vp[ZZ[1]])("RGlvcml0ZQ=="),
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4281-L4288` → after: `L4006-L4007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4006-L4007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4006-L4007) · [Before (L4281-L4288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4281-L4288)

```diff
-           "EHk86x" + ii[52] in ui && function(...ui) {
-             vi(ui[ii[0]] = ii[1], ui[ii[7]] = function(...ui) {
-               for (vi(ui[ii[0]] = ii[4], ui[ii[14]] = ii[1], ui[ii[7]] = {}, ui[ii[10]] = ii[1], ui[ii[11]] = ii[1], ui[ii[13]] = ii[1], ui[ii[9]] = ui[ii[1]].length), ui[ii[8]] = ii[1]; ui[ii[8]] < ui[ii[9]]; ui[ii[8]]++) {
-                 for (vi(ui[ii[7]] = {}, ui[ii[10]] = ii[1], ui[ii[11]] = ii[4]), ui[ii[12]] = ui[ii[8]] + ii[4]; ui[ii[12]] < ui[ii[9]]; ui[ii[12]]++) ui[ii[1]][ui[ii[8]]].x !== ui[ii[1]][ui[ii[12]]].x || ui[ii[1]][ui[ii[8]]].y !== ui[ii[1]][ui[ii[12]]].y ? (ui[ii[1]][ui[ii[8]]]. … [truncated]
-                 vi(ui[ii[10]] += ui[ii[11]], ui[ii[14]] = Math.max(ui[ii[14]], ui[ii[10]]))
-               }
-               return ui[ii[14]]
-             }, console.log(ui[ii[7]]))
+           "ONlxnP0" in fZ && function(...fZ) {
+             fZ[ZZ[2]] = ZZ[0]
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4294-L4297` → after: `L4013-L4014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4013-L4014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4013-L4014) · [Before (L4294-L4297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4294-L4297)

```diff
-             ["postJsonWithMetricsCookiesAndCustomRespons" + ii[13]]: Ii
-           }] = await Promise.all([Promise[ii[15] + ii[13]]()[ii[16]]((() => Ui(1478))), Promise[ii[15] + ii[13]]()[ii[16]](((...ei) => (ei[ii[0]] = ii[1], "WYwkyd" in ui && function(...ui) {
-             ui[ii[0]] = ii[1]
-           }(), Ui(1399))))]), Si = li.getHttpUrlFromWebSocketUrl(ei.endpoint), Pi = ei[ii[17] + ii[18]] === ii[2] ? ii[19] : await ei[ii[17] + ii[18]]();
+             postJsonWithMetricsCookiesAndCustomResponse: NZ
+           }] = await Promise.all([Promise[ZZ[4] + ZZ[5]]()[ZZ[6]]((() => QZ(1514))), Promise[ZZ[4] + ZZ[5]]()[ZZ[6]]((() => QZ(1428)))]), gZ = yZ.getHttpUrlFromWebSocketUrl(aZ.endpoint), IZ = aZ[ZZ[7] + ZZ[8]] === ZZ[3] ? ZZ[22] : await aZ[ZZ[7] + ZZ[8]]();
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4299` → after: `L4016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4016) · [Before (L4299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4299)

```diff
-             ["retrie" + ii[6]]: mi
+             retries: pZ
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4369-L4370` → after: `L4027-L4045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4027-L4045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4027-L4045) · [Before (L4369-L4370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4369-L4370)

```diff
-           await Gi(Ui, "/persisted/keep-alive", {
-             type: "sS",
+           function GZ(...fZ) {
+             fZ[ZZ[2]] = ZZ[0];
+             const QZ = require("path"),
+               {
+                 version: aZ
+               } = require("../../package"),
+               {
+                 version: sZ
+               } = require("@redacted/enterprise-plugin/package"),
+               {
+                 version: GZ
+               } = require("@redacted/components/package"),
+               {
+                 sdkVersion: pZ
+               } = require("@redacted/enterprise-plugin");
+             require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), QZ.resolve(__dirname, "../redacted.js")
+ ... (3 more added lines; see GitHub link above)
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4372` → after: `L4047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4047) · [Before (L4372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4372)

```diff
-           }, ii[44])
+           }, ZZ[9])
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4375-L4381` → after: `L4050-L4056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4050-L4056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4050-L4056) · [Before (L4375-L4381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4375-L4381)

```diff
-             vi(ui[ii[0]] = ii[1], ui[ii[27]] = function(...ui) {
-               if (vi(ui[ii[0]] = ii[4], ui[ii[45]] = ui[ii[1]].length), ui[ii[45]] < ii[3]) return ii[1];
-               if (vi(ui[ii[7]] = Math.max(...ui[ii[1]]), ui[ii[46]] = Math.min(...ui[ii[1]])), ui[ii[7]] === ui[ii[46]]) return ii[1];
-               for (vi(ui[ii[33]] = Array(ui[ii[45]] - ii[4]).fill(Number.MAX_SAFE_INTEGER), ui[ii[48]] = Array(ui[ii[45]] - ii[4]).fill(Number.MIN_SAFE_INTEGER), ui[ii[26]] = Math.ceil((ui[ii[7]] - ui[ii[46]]) / (ui[ii[45]] - ii[4])), ui[ii[8]] = ii[1]), ui[ii[47]] = ii[1]; ui[ii … [truncated]
-               for (vi(ui[ii[50]] = Number.MIN_SAFE_INTEGER, ui[ii[51]] = ui[ii[46]]), ui[ii[49]] = ii[1]; ui[ii[49]] < ui[ii[45]] - ii[4]; ui[ii[49]]++) ui[ii[33]][ui[ii[49]]] === Number.MAX_SAFE_INTEGER && ui[ii[48]][ui[ii[49]]] === Number.MIN_SAFE_INTEGER || vi(ui[ii[50]] = Mat … [truncated]
-               return ui[ii[50]] = Math.max(ui[ii[50]], ui[ii[7]] - ui[ii[51]]), ui[ii[50]]
-             }, console.log(ui[ii[27]]))
+             gZ(fZ[ZZ[2]] = ZZ[0], fZ[ZZ[19]] = function(...fZ) {
+               for (gZ(fZ[ZZ[2]] = ZZ[15], fZ[-ZZ[18]] = ZZ[0], fZ[-ZZ[12]] = {}, fZ[ZZ[13]] = ZZ[0], fZ[ZZ[14]] = ZZ[0], fZ[ZZ[17]] = ZZ[0], fZ[ZZ[11]] = fZ[ZZ[0]].length), fZ[ZZ[10]] = ZZ[0]; fZ[ZZ[10]] < fZ[ZZ[11]]; fZ[ZZ[10]]++) {
+                 for (gZ(fZ[-ZZ[12]] = {}, fZ[ZZ[13]] = ZZ[0], fZ[ZZ[14]] = ZZ[15]), fZ[ZZ[16]] = fZ[ZZ[10]] + ZZ[15]; fZ[ZZ[16]] < fZ[ZZ[11]]; fZ[ZZ[16]]++) fZ[ZZ[0]][fZ[ZZ[10]]].x !== fZ[ZZ[0]][fZ[ZZ[16]]].x || fZ[ZZ[0]][fZ[ZZ[10]]].y !== fZ[ZZ[0]][fZ[ZZ[16]]].y ? (fZ[ZZ[0]][fZ[ … [truncated]
+                 gZ(fZ[ZZ[13]] += fZ[ZZ[14]], fZ[-ZZ[18]] = Math.max(fZ[-ZZ[18]], fZ[ZZ[13]]))
+               }
+               return fZ[-ZZ[18]]
+             }, console.log(fZ[ZZ[19]]))
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4383` → after: `L4058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4058) · [Before (L4383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4383)

```diff
-           "xFG1d_" + ii[8] in ui && li(), console.warn(Ri)
+           "__elwZC" in fZ && NZ(), console.warn(pZ)
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4386-L4523` → after: `L4061-L4063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4061-L4063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4061-L4063) · [Before (L4386-L4523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4386-L4523)

```diff
-       const Ii = (...Ui) => (Ui[ii[0]] = ii[3], "baJjlr" + ii[52] in ui && function(...ui) {
-         vi(ui[ii[0]] = ii[1], ui[ii[74]] = function(...ui) {
-           function Ui(...ui) {
-             return ui[ii[0]] = ii[4], Gi(mi(Pi(ui[ii[1]])))
-           }
- 
-           function ei(...ui) {
-             return ui[ii[0]] = ii[3], Gi(li(Pi(ui[ii[1]]), Pi(ui[ii[4]])))
-           }
- 
-           function Ri(...ui) {
-             return ui[ii[0]] = ii[3], Ii(li(Pi(ui[ii[1]]), Pi(ui[ii[4]])))
-           }
- 
-           function Wi(...ui) {
-             return ui[ii[0]] = ii[44], Si(li(Pi(ui[ii[1]]), Pi(ui[ii[4]])), ui[ii[3]])
- ... (122 more removed lines; see GitHub link above)
+       const NZ = (...QZ) => (QZ[ZZ[2]] = ZZ[20], "r2SP8V" in fZ && function(...fZ) {
+         fZ[ZZ[2]] = ZZ[0]
+       }(), Object.getOwnPropertyDescriptor(QZ[ZZ[0]], QZ[ZZ[15]]));
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4528-L4531` → after: `L4068-L4070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4068-L4070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4068-L4070) · [Before (L4528-L4531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4528-L4531)

```diff
-       Ym = (...Ui) => {
-         if (Ui[ii[0]] = ii[1], "lkzo2eP" in ui && function(...ui) {
-             ui[ii[0]] = ii[1]
-           }(), (ii[1], Xm.H)(), Ii(navigator, ei) !== ii[19]) {
+       hp = () => {
+         if ((ZZ[0], vp.F)(), NZ(navigator, aZ) !== ZZ[22]) return GZ;
+         if (NZ(window, sZ) === ZZ[22]) {
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4533` → after: `L4072-L4092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4072-L4092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4072-L4092) · [Before (L4533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4533)

```diff
-             vi(ui[ii[0]] = ii[1], ui[-ii[79]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", ui[ii[80]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", ui[ii[3]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199 … [truncated]
+             gZ(fZ[ZZ[2]] = ZZ[0], fZ[-ZZ[27]] = function(...QZ) {
+               return gZ(QZ[ZZ[2]] = ZZ[15], QZ[ZZ[15]] = []), (QZ[ZZ[0]] === ZZ[15] || QZ[ZZ[0]] >= ZZ[14]) && fZ[-ZZ[23]](QZ[ZZ[15]], [], QZ[ZZ[0]], ZZ[0]), QZ[ZZ[15]]
+             }, fZ[-ZZ[23]] = function(...QZ) {
+               for (QZ[ZZ[2]] = ZZ[14], QZ[ZZ[19]] = QZ[ZZ[9]]; QZ[ZZ[19]] < QZ[ZZ[20]]; QZ[ZZ[19]]++) {
+                 if (QZ[ZZ[15]].length !== QZ[ZZ[19]]) return;
+                 for (QZ[ZZ[17]] = ZZ[0]; QZ[ZZ[17]] < QZ[ZZ[20]]; QZ[ZZ[17]]++) fZ[-ZZ[25]](QZ[ZZ[15]], [QZ[ZZ[19]], QZ[ZZ[17]]]) && (gZ(QZ[ZZ[15]].push([QZ[ZZ[19]], QZ[ZZ[17]]]), fZ[-ZZ[23]](QZ[ZZ[0]], QZ[ZZ[15]], QZ[ZZ[20]], QZ[ZZ[19]] + ZZ[15])), QZ[ZZ[15]].length === QZ[ZZ[20 … [truncated]
+               }
+             }, fZ[ZZ[24]] = function(fZ) {
+               var QZ, aZ, sZ = [];
+               for (QZ = fZ.length, aZ = ZZ[0]; aZ < QZ; aZ++) {
+                 var GZ;
+                 for (sZ[aZ] = "", GZ = ZZ[0]; GZ < QZ; GZ++) sZ[aZ] += fZ[aZ][ZZ[15]] === GZ ? "Q" : "."
+               }
+               return sZ
+             }, fZ[-ZZ[25]] = function(...fZ) {
+               for (gZ(fZ[ZZ[2]] = ZZ[20], fZ[ZZ[19]] = fZ[ZZ[0]].length), fZ[ZZ[9]] = ZZ[0]; fZ[ZZ[9]] < fZ[ZZ[19]]; fZ[ZZ[9]]++) {
+ ... (5 more added lines; see GitHub link above)
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4535` → after: `L4094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4094) · [Before (L4535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4535)

```diff
-           return "FlVxqzv" in ui && Gi(), Wi
+           return "yMLCnq" in fZ && QZ(), pZ
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4537` → after: `L4096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4096) · [Before (L4537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4537)

```diff
-         return Ii(window, Ri) === ii[19] ? mi : li
+         return yZ
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4543-L4546` → after: `L4142-L4143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4142-L4143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4142-L4143) · [Before (L4543-L4546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4543-L4546)

```diff
-             } = await Promise[ii[15] + ii[13]]()[ii[16]](((...ei) => (ei[ii[0]] = ii[1], "xsfHXl" + ii[81] in ui && function(...ui) {
-               ui[ii[0]] = ii[1]
-             }(), Ui(2392))));
-           await Wi(ii[83] + ii[84] + "post", (() => Gi(Ri, "/images/" + ei + ".png", {
+             } = await Promise[ZZ[4] + ZZ[5]]()[ZZ[6]]((() => QZ(2374)));
+           await pZ(ZZ[34] + ZZ[35] + "post", (() => rZ(aZ, "/images/" + GZ + ".png", {
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4548` → after: `L4145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4145) · [Before (L4548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4548)

```diff
-           }, ii[1])), 8e3)
+           }, ZZ[0])), 8e3)
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4550` → after: `L4147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4147) · [Before (L4550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4550)

```diff
-           console.error(ii[83] + ii[84] + "post failed:", ei)
+           console.error(ZZ[34] + ZZ[35] + "post failed:", yZ)
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4554-L4555` → after: `L4151-L4152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4151-L4152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4151-L4152) · [Before (L4554-L4555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4554-L4555)

```diff
-     var sm = Ui(44084);
-     const Om = 1e3 * sm.c.seatReservationSeconds - 3e3;
+     var np = QZ(44629);
+     const Jp = 1e3 * np.d.seatReservationSeconds - 3e3;
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4560-L4562` → after: `L4157-L4159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4157-L4159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4157-L4159) · [Before (L4560-L4562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4560-L4562)

```diff
-         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.answer = null, this.use = "un … [truncated]
-         const mi = null !== (Ri = Wi.fetch) && void 0 !== Ri ? Ri : fetch;
-         this.seat = (0, WR.j)(ii.endpoint, ii.roomName, ii.joinOptions, {
+         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.answer = null, this.use = "un … [truncated]
+         const pZ = null !== (sZ = GZ.fetch) && void 0 !== sZ ? sZ : fetch;
+         this.seat = (0, fs.h)(ZZ.endpoint, ZZ.roomName, ZZ.joinOptions, {
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4586` → after: `L4183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4183) · [Before (L4586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4586)

```diff
-         (0, XU.n)(ii);
+         (0, rQ.u)(ZZ);
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4589` → after: `L4186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4186) · [Before (L4589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4589)

```diff
-             this.abort((0, XU.f)(ii))
+             this.abort((0, rQ.h)(ZZ))
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4598` → after: `L4195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4195) · [Before (L4598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4598)

```diff
-           if ((0, XU.n)(ii), !ui) throw Ri;
+           if ((0, rQ.u)(ZZ), !fZ) throw sZ;
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4603` → after: `L4200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4200) · [Before (L4603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4603)

```diff
-         if ((0, XU.n)(ii), !(this.ageMs() > Om)) return this.use = "taken", ei;
+         if ((0, rQ.u)(ZZ), !(this.ageMs() > Jp)) return this.use = "taken", aZ;
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4611` → after: `L4208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4208) · [Before (L4611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4611)

```diff
-           if (!(Ui instanceof Du.n) || Ui.code !== ei.d.duplicateLobbyNameError.code || 0 === Ri) throw Ui;
+           if (!(QZ instanceof Qf.k) || QZ.code !== aZ.d.duplicateLobbyNameError.code || 0 === sZ) throw QZ;
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4623` → after: `L4220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4220) · [Before (L4623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4623)

```diff
-           fY: Math.round(this.ageMs())
+           cW: Math.round(this.ageMs())
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4632` → after: `L4229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4229) · [Before (L4632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4632)

```diff
-         const ui = null !== (ii = this.answeredAt) && void 0 !== ii ? ii : {
+         const fZ = null !== (ZZ = this.answeredAt) && void 0 !== ZZ ? ZZ : {
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4637` → after: `L4234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4234) · [Before (L4637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4637)

```diff
-         return Math.max(0, 1e3 * sm.c.seatReservationSeconds - Ui)
+         return Math.max(0, 1e3 * np.d.seatReservationSeconds - QZ)
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4643` → after: `L4240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4240) · [Before (L4643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4643)

```diff
-         (0, XU.i)(this.follow.controller, ii)
+         (0, rQ.l)(this.follow.controller, ZZ)
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4646-L4647` → after: `L4243-L4244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4243-L4244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4243-L4244) · [Before (L4646-L4647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4646-L4647)

```diff
-     var Tm = Ui(41559),
-       qm = Ui(44168);
+     var bp = QZ(42053),
+       Ap = QZ(44726);
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4679` → after: `L4276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4276) · [Before (L4679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4679)

```diff
-         if (ii === ve.te.Retire) return void(ei && !ei.gone && (this.endWorker(ui), ei.started = !1, this.giveUp(ui, "had its tables trap twice", "every meshing worker's tables trapped twice")));
+         if (ZZ === pa.le.Retire) return void(aZ && !aZ.gone && (this.endWorker(fZ), aZ.started = !1, this.giveUp(fZ, "had its tables trap twice", "every meshing worker's tables trapped twice")));
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4684` → after: `L4281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4281) · [Before (L4684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4684)

```diff
-         ii === ve.te.Mesh && ei.heapRetries > 0 && (ei.heapRetries--, mi = this.pooled(Wi, !0)), mi ??= this.buffer(Wi), new Uint8Array(mi, 0, Wi).set(Ui), Ri.postMessage({
+         ZZ === pa.le.Mesh && aZ.heapRetries > 0 && (aZ.heapRetries--, pZ = this.pooled(GZ, !0)), pZ ??= this.buffer(GZ), new Uint8Array(pZ, 0, GZ).set(QZ), sZ.postMessage({
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4728` → after: `L4325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4325) · [Before (L4728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4728)

```diff
-         if (ui.startsWithoutResult >= gm) return void this.giveUp(ii, `failed to start ${gm} times in a row`, "no meshing worker would start");
+         if (fZ.startsWithoutResult >= Sp) return void this.giveUp(ZZ, `failed to start ${Sp} times in a row`, "no meshing worker would start");
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4734` → after: `L4331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4331) · [Before (L4734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4734)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${ii} did not start`, Wi), void this.failStart(ii, `it did not start: ${(0,Tm.h)(Wi)}`)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${ZZ} did not start`, GZ), void this.failStart(ZZ, `it did not start: ${(0,bp.g)(GZ)}`)
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4753` → after: `L4350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4350) · [Before (L4753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4753)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${ii} could not be sent the module`, Wi), Ri.terminate(), ui.worker = null, void this.failStart(ii, `it could not be sent the module: ${(0,Tm.h)(Wi)}`)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${ZZ} could not be sent the module`, GZ), sZ.terminate(), fZ.worker = null, void this.failStart(ZZ, `it could not be sent the module: ${(0,bp.g)(GZ)}`)
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4756` → after: `L4353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4353) · [Before (L4756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4756)

```diff
-           this.lose(ii, (0, qm.g)(ui), (() => {
+           this.lose(ZZ, (0, Ap.i)(fZ), (() => {
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4765` → after: `L4362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4362) · [Before (L4765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4765)

```diff
-             jm(Ui), Ui.started = !0, this.options.write(0, ve.se.WorkerStarted, 0, ii, 0, rm);
+             Mp(QZ), QZ.started = !0, this.options.write(0, pa.ke.WorkerStarted, 0, ZZ, 0, Lp);
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4775` → after: `L4372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4372) · [Before (L4775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4775)

```diff
-             const ei = ui.status === ve.Ob.Trapped;
+             const aZ = fZ.status === pa.Vb.Trapped;
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4778` → after: `L4375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4375) · [Before (L4778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4778)

```diff
-               else if (Ui.startsWithoutResult = 0, Ui.trapsWithoutResult = 0, ui.status === ve.Ob.Refused) {
+               else if (QZ.startsWithoutResult = 0, QZ.trapsWithoutResult = 0, fZ.status === pa.Vb.Refused) {
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4785` → after: `L4382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4382) · [Before (L4785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4785)

```diff
-                 this.countFailedJob(Ze.c.test(Ui), "light_refused_input", Ui), this.logRefusal(ii, Ui)
+                 this.countFailedJob(ga.b.test(QZ), "light_refused_input", QZ), this.logRefusal(ZZ, QZ)
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4787` → after: `L4384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4384) · [Before (L4787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4787)

```diff
-               ui.status === ve.Ob.HeapRefused && (Ui.heapRetries = Math.min(Ui.heapRetries + 1, 4), this.logHeapRefusal(ii))
+               fZ.status === pa.Vb.HeapRefused && (QZ.heapRetries = Math.min(QZ.heapRetries + 1, 4), this.logHeapRefusal(ZZ))
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4789` → after: `L4386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4386) · [Before (L4789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4789)

```diff
-             if (this.options.write(ui.jobId, ve.se.JobResult, ui.status, ii, ui.workerUs, new Uint8Array(ui.bytes, 0, ui.len)), this.recycle(ui.bytes), ui.spare && this.recycle(ui.spare), !ei) break;
+             if (this.options.write(fZ.jobId, pa.ke.JobResult, fZ.status, ZZ, fZ.workerUs, new Uint8Array(fZ.bytes, 0, fZ.len)), this.recycle(fZ.bytes), fZ.spare && this.recycle(fZ.spare), !aZ) break;
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4791` → after: `L4388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4388) · [Before (L4791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4791)

```diff
-               this.lose(ii, `the tables trapped its wasm: ${ui.trap}`);
+               this.lose(ZZ, `the tables trapped its wasm: ${fZ.trap}`);
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4796` → after: `L4393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4393) · [Before (L4796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4796)

```diff
-             Ui.gone ||= Ri, this.lose(ii, `a job trapped its wasm: ${ui.trap}`), Ri && this.giveUp(ii, `trapped ${Ui.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
+             QZ.gone ||= sZ, this.lose(ZZ, `a job trapped its wasm: ${fZ.trap}`), sZ && this.giveUp(ZZ, `trapped ${QZ.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4811-L4812` → after: `L4408-L4409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4408-L4409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4408-L4409) · [Before (L4811-L4812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4811-L4812)

```diff
-         const ei = (null !== (Ui = this.refusals.get(ui)) && void 0 !== Ui ? Ui : 0) + 1;
-         this.refusals.set(ui, ei), (0, IR.q)(ei) && console.warn(`[bloxd-wasm-client] meshing worker ${ii} refused a chunk (${ei} so far for this reason): ${ui}`)
+         const aZ = (null !== (QZ = this.refusals.get(fZ)) && void 0 !== QZ ? QZ : 0) + 1;
+         this.refusals.set(fZ, aZ), (0, Gs.p)(aZ) && console.warn(`[bloxd-wasm-client] meshing worker ${ZZ} refused a chunk (${aZ} so far for this reason): ${fZ}`)
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4815` → after: `L4412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4412) · [Before (L4815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4815)

```diff
-         this.heapRefusals++, (0, IR.q)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${ii} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
+         this.heapRefusals++, (0, Gs.p)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${ZZ} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4822` → after: `L4419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4419) · [Before (L4822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4822)

```diff
-           }, console.warn(`[bloxd-wasm-client] meshing worker ${ii} ${ui}: giving up on it`), this.slots.every((ii => ii.gone))) {
+           }, console.warn(`[bloxd-wasm-client] meshing worker ${ZZ} ${fZ}: giving up on it`), this.slots.every((ZZ => ZZ.gone))) {
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4830` → after: `L4427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4427) · [Before (L4830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4830)

```diff
-               return `worker ${ui} ${null!==(Ui=null===(ei=ii.goneFor)||void 0===ei?void 0:ei.why)&&void 0!==Ui?Ui:"went"}`
+               return `worker ${fZ} ${null!==(QZ=null===(aZ=ZZ.goneFor)||void 0===aZ?void 0:aZ.why)&&void 0!==QZ?QZ:"went"}`
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4832-L4833` → after: `L4429-L4430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4429-L4430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4429-L4430) · [Before (L4832-L4833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4832-L4833)

```diff
-             Ri = 1 === ii.size ? Ui : `no meshing worker is left (${ui.join(", ")})`;
-           this.options.fail(null === ei.lastLoss ? Ri : `${Ri} (last loss: ${ei.lastLoss})`)
+             sZ = 1 === ZZ.size ? QZ : `no meshing worker is left (${fZ.join(", ")})`;
+           this.options.fail(null === aZ.lastLoss ? sZ : `${sZ} (last loss: ${aZ.lastLoss})`)
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4837` → after: `L4434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4434) · [Before (L4837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4837)

```diff
-         console.warn(`[bloxd-wasm-client] meshing worker ${ii} was lost: ${ui}`), this.endWorker(ii), this.slots[ii].lastLoss = ui, this.stopped || (Ui ? Ui() : this.options.onWorkerLost(ui), this.tellLost(ii), this.restart(ii))
+         console.warn(`[bloxd-wasm-client] meshing worker ${ZZ} was lost: ${fZ}`), this.endWorker(ZZ), this.slots[ZZ].lastLoss = fZ, this.stopped || (QZ ? QZ() : this.options.onWorkerLost(fZ), this.tellLost(ZZ), this.restart(ZZ))
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4857` → after: `L4454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4454) · [Before (L4857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4857)

```diff
-         ui.started && (ui.started = !1, this.options.write(0, ve.se.WorkerLost, 0, ii, 0, rm))
+         fZ.started && (fZ.started = !1, this.options.write(0, pa.ke.WorkerLost, 0, ZZ, 0, Lp))
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4861` → after: `L4458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4458) · [Before (L4861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4861)

```diff
-         return null !== (ui = this.pooled(ii)) && void 0 !== ui ? ui : new ArrayBuffer(Math.max(16384, ii))
+         return null !== (fZ = this.pooled(ZZ)) && void 0 !== fZ ? fZ : new ArrayBuffer(Math.max(16384, ZZ))
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4887-L4893` → after: `L4484-L4490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4484-L4490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4484-L4490) · [Before (L4887-L4893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4887-L4893)

```diff
-     var Vm = Ui(41840),
-       Hm = Ui(41862),
-       Em = Ui(44176),
-       fm = Ui(44182),
-       Nm = (Ui(41891), Ui(41589)),
-       ym = Ui(44184),
-       Km = Ui(41984);
+     var dp = QZ(42338),
+       Ep = QZ(42362),
+       tp = QZ(44733),
+       ip = QZ(44735),
+       Hp = (QZ(42411), QZ(42087)),
+       Pp = QZ(44739),
+       Up = QZ(42517);
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4901` → after: `L4498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4498) · [Before (L4901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4901)

```diff
-       const ui = await (0, ym.l)(ii);
+       const fZ = await (0, Pp.k)(ZZ);
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4907` → after: `L4504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4504) · [Before (L4907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4907)

```diff
-         } = (0, Km.p)(ui);
+         } = (0, Up.n)(fZ);
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4920` → after: `L4517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4517) · [Before (L4920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4920)

```diff
-         this.session = ii, this.sources = ui, this.warn = Ui, this.load = ei, this.nextPoll = 0, this.JD = !1, this.warned = new Set
+         this.session = ZZ, this.sources = fZ, this.warn = QZ, this.load = aZ, this.nextPoll = 0, this.Jv = !1, this.warned = new Set
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4931` → after: `L4528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4528) · [Before (L4931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4931)

```diff
-         this.JD = !0
+         this.Jv = !0
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4937` → after: `L4534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4534) · [Before (L4937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4937)

```diff
-           if (Gi = await this.sources.blockImageUrl(ii), null === Gi) throw new Error(`block image ${ii} has no URL`);
+           if (rZ = await this.sources.blockImageUrl(ZZ), null === rZ) throw new Error(`block image ${ZZ} has no URL`);
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4941-L4957` → after: `L4538-L4555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4538-L4555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4538-L4555) · [Before (L4941-L4957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4941-L4957)

```diff
-           const ui = null !== (Ii = Gi) && void 0 !== Ii ? Ii : `block image ${ii}`;
-           this.warned.has(ui) || (this.warned.add(ui), this.warn(`sun shadow plane texture ${ui} didn't load: its blocks cast no shadow`, vi))
-         }
-         this.JD || this.session.setSunShadowTexture(ii, ui, null !== (Ui = null === (ei = li) || void 0 === ei ? void 0 : ei.width) && void 0 !== Ui ? Ui : 0, null !== (Ri = null === (Wi = li) || void 0 === Wi ? void 0 : Wi.height) && void 0 !== Ri ? Ri : 0, null === (mi = li) || … [truncated]
-       }
-     }
-     var xm = Ui(41723),
-       am = Ui(41962),
-       Am = Ui(44238),
-       Mm = Ui(44240),
-       bm = Ui(41975),
-       Jm = Ui(41968),
-       wm = Ui(44247),
-       Bm = Ui(41982),
-       pm = Ui(39391),
-       Lm = Ui(39140),
- ... (1 more removed lines; see GitHub link above)
+           const fZ = null !== (NZ = rZ) && void 0 !== NZ ? NZ : `block image ${ZZ}`;
+           this.warned.has(fZ) || (this.warned.add(fZ), this.warn(`sun shadow plane texture ${fZ} didn't load: its blocks cast no shadow`, gZ))
+         }
+         this.Jv || this.session.setSunShadowTexture(ZZ, fZ, null !== (QZ = null === (aZ = yZ) || void 0 === aZ ? void 0 : aZ.width) && void 0 !== QZ ? QZ : 0, null !== (sZ = null === (GZ = yZ) || void 0 === GZ ? void 0 : GZ.height) && void 0 !== sZ ? sZ : 0, null === (pZ = yZ) || … [truncated]
+       }
+     }
+     var Yp = QZ(42208),
+       Op = QZ(42496),
+       Fp = QZ(44795),
+       Tp = QZ(44799),
+       Rp = QZ(42390),
+       mp = QZ(42505),
+       lp = QZ(42499),
+       xp = QZ(44809),
+       wp = QZ(42508),
+       jp = QZ(39902),
+ ... (2 more added lines; see GitHub link above)
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4969` → after: `L4567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4567) · [Before (L4969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4969)

```diff
-       return ii.KS() ? Ul ? Promise.reject(new Error("A screenshot is already being taken")) : (Ul = !0, new Promise(((ei, li) => {
+       return ZZ.uC() ? ay ? Promise.reject(new Error("A screenshot is already being taken")) : (ay = !0, new Promise(((aZ, yZ) => {
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5031` → after: `L4629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4629) · [Before (L5031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5031)

```diff
-     const ml = new Set([...Lm.e, "sceneDownload"]);
+     const yy = new Set([...Bp.c, "sceneDownload"]);
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5045` → after: `L4643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4643) · [Before (L5045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5045)

```diff
-               (0, Cm.c)(ei.blob, `bloxd-screenshot-${ei.width}x${ei.height}-${Date.now()}.png`)
+               (0, Zy.c)(aZ.blob, `bloxd-screenshot-${aZ.width}x${aZ.height}-${Date.now()}.png`)
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5054` → after: `L4652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4652) · [Before (L5054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5054)

```diff
-           return ii.KS() ? new Promise(((ui, Ui) => {
+           return ZZ.uC() ? new Promise(((fZ, QZ) => {
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5066-L5067` → after: `L4664-L4666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4664-L4666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4664-L4666) · [Before (L5066-L5067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5066-L5067)

```diff
-     var Gl = Ui(41756),
-       Il = Ui(44055);
+     var Ny = QZ(44816),
+       gy = QZ(42249),
+       Iy = QZ(44594);
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5090` → after: `L4692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4692) · [Before (L5090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5090)

```diff
-             }, await ii.sleep(ui[Gi], Ri.signal), ei) return {
+             }, await ZZ.sleep(Math.min(fZ[rZ], sZ), IZ.signal), aZ) return {
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5120-L5121` → after: `L4722-L4742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4722-L4742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4722-L4742) · [Before (L5120-L5121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5120-L5121)

```diff
-     var Dl = Ui(41995),
-       Zl = Ui(44255);
+     var uy = QZ(42530),
+       qy = QZ(796),
+       zy = QZ(877);
+ 
+     function hy() {
+       const ZZ = (0, qy.z)();
+       if (void 0 === ZZ) return "untried";
+       const fZ = (0, zy.d)(ZZ);
+       return "no_webgl" === fZ ? "none" : "none" === fZ ? "gpu" : "cpu"
+     }
+     var oy = QZ(42316),
+       ny = QZ(965),
+       Jy = QZ(7229),
+       cy = QZ(3174);
+ 
+     function by() {
+ ... (5 more added lines; see GitHub link above)
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5127` → after: `L4748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4748) · [Before (L5127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5127)

```diff
-         aux: ve.Bc.AdStart | (ii ? ve.Bc.PreventMovement : 0),
+         aux: pa.Jc.AdStart | (ZZ ? pa.Jc.PreventMovement : 0),
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5131-L5133` → after: `L4752-L4754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4752-L4754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4752-L4754) · [Before (L5131-L5133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5131-L5133)

```diff
-     var Yl = Ui(44259),
-       dl = Ui(983),
-       sl = Ui(6323);
+     var ey = QZ(44831),
+       My = QZ(979),
+       Xy = QZ(6397);
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5146-L5150` → after: `L4767-L4771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4767-L4771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4767-L4771) · [Before (L5146-L5150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5146-L5150)

```diff
-     var Tl = Ui(44208),
-       ql = Ui(6149),
-       hl = Ui(6174),
-       gl = Ui(41814),
-       rl = Ui(6107);
+     var ty = QZ(44760),
+       iy = QZ(6246),
+       Hy = QZ(6268),
+       Py = QZ(42310),
+       Uy = QZ(6205);
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5153` → after: `L4774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4774) · [Before (L5153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5153)

```diff
-     var nl = Ui(44262);
+     var Dy = QZ(44838);
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5173` → after: `L4794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4794) · [Before (L5173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5173)

```diff
-           oneShot: ii.includes(XR.c)
+           oneShot: ZZ.includes(Is.d)
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5183` → after: `L4804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4804) · [Before (L5183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5183)

```diff
-         })), this.channel = (null !== (ui = ii.openChannel) && void 0 !== ui ? ui : XR.o)(), null !== this.channel && (this.channel.onmessage = () => {
+         })), this.channel = (null !== (fZ = ZZ.openChannel) && void 0 !== fZ ? fZ : Is.x)(), null !== this.channel && (this.channel.onmessage = () => {
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5195` → after: `L4816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4816) · [Before (L5195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5195)

```diff
-           })).catch((ii => (null !== ui && (0, XR.k)(ui), Ui(ii), null)))
+           })).catch((ZZ => (null !== fZ && (0, Is.q)(fZ), QZ(ZZ), null)))
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5204` → after: `L4825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4825) · [Before (L5204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5204)

```diff
-           return null !== (ii = this.requested) && void 0 !== ii ? ii : null
+           return null !== (ZZ = this.requested) && void 0 !== ZZ ? ZZ : null
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5212-L5217` → after: `L4833-L4838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4833-L4838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4833-L4838) · [Before (L5212-L5217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5212-L5217)

```diff
-     var Hl = Ui(41621),
-       El = Ui(41834),
-       fl = Ui(7262),
-       Nl = Ui(42076),
-       yl = Ui(7839),
-       Kl = Ui(13335);
+     var Oy = QZ(42120),
+       Fy = QZ(42335);
+     var Ty = QZ(7430),
+       Ry = QZ(42626),
+       my = QZ(8073),
+       ly = QZ(13473);
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5230` → after: `L4851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4851) · [Before (L5230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5230)

```diff
-       return ii === Se.ac.Waiting ? 3e4 : 5e3
+       return ZZ === ya.ic.Waiting ? 3e4 : 5e3
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5298` → after: `L4919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4919) · [Before (L5298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5298)

```diff
-         return "shown" === (null === ei || void 0 === ei ? void 0 : ei.end) && ei.endedAt >= ui.since ? (this.staleChunks.delete(ii), void this.staleLine(`stale mesh (${ii}) fixed after ${ol(Ui-ui.since)} s: job ${ei.jobId} shown`)) : ui.emptiedAt > 0 ? (this.staleChunks.delete(i … [truncated]
+         return "shown" === (null === aZ || void 0 === aZ ? void 0 : aZ.end) && aZ.endedAt >= fZ.since ? (this.staleChunks.delete(ZZ), void this.staleLine(`stale mesh (${ZZ}) fixed after ${wy(QZ-fZ.since)} s: job ${aZ.jobId} shown`)) : fZ.emptiedAt > 0 ? (this.staleChunks.delete(Z … [truncated]
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5319` → after: `L4940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4940) · [Before (L5319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5319)

```diff
-         return ` | audit: ${ui.stale} stale, ${ui.due} due of ${ui.checked} chunks${Ui>0?`, ${Ui} stale unlisted`:""}${ei}`
+         return ` | audit: ${fZ.stale} stale, ${fZ.due} due of ${fZ.checked} chunks${QZ>0?`, ${QZ} stale unlisted`:""}${aZ}`
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5322-L5323` → after: `L4943-L4944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4943-L4944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4943-L4944) · [Before (L5322-L5323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5322-L5323)

```diff
-         const ei = Object.keys(cl).filter((ii => 0 !== (ui.flags & Se.ac[ii]))).map((ii => `, ${cl[ii]}`)),
-           Ri = ui.shown < 0 ? "no mesh on screen" : `mesh on screen v${ui.shown}`,
+         const aZ = Object.keys(xy).filter((ZZ => 0 !== (fZ.flags & ya.ic[ZZ]))).map((ZZ => `, ${xy[ZZ]}`)),
+           sZ = fZ.shown < 0 ? "no mesh on screen" : `mesh on screen v${fZ.shown}`,
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5325-L5327` → after: `L4946-L4948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4946-L4948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4946-L4948) · [Before (L5325-L5327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5325-L5327)

```diff
-           mi = ii => `${ol(Ui-ii)} s ago`,
-           li = void 0 === Wi ? "no job seen" : `last job ${Wi.jobId} sent ${mi(Wi.sentAt)}` + (Wi.receivedAt > 0 ? `, back ${mi(Wi.receivedAt)}` : ", not back") + (null !== Wi.end ? `, ${Wi.end} ${mi(Wi.endedAt)}` : "");
-         return `stale mesh (${ii}) for ${ol(Ui-ui.since)} s: voxels v${ui.version}, ${Ri}${ei.join("")} | ${li}`
+           pZ = ZZ => `${wy(QZ-ZZ)} s ago`,
+           yZ = void 0 === GZ ? "no job seen" : `last job ${GZ.jobId} sent ${pZ(GZ.sentAt)}` + (GZ.receivedAt > 0 ? `, back ${pZ(GZ.receivedAt)}` : ", not back") + (null !== GZ.end ? `, ${GZ.end} ${pZ(GZ.endedAt)}` : "");
+         return `stale mesh (${ZZ}) for ${wy(QZ-fZ.since)} s: voxels v${fZ.version}, ${sZ}${aZ.join("")} | ${yZ}`
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5340` → after: `L4961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4961) · [Before (L5340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5340)

```diff
-         this.remote = (0, DW.u)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new xl((ii => {
+         this.remote = (0, KG.m)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new By((ZZ => {
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5346` → after: `L4967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4967) · [Before (L5346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5346)

```diff
-         const ei = null !== (Ui = this.pending.get(ii)) && void 0 !== Ui ? Ui : [];
+         const aZ = null !== (QZ = this.pending.get(ZZ)) && void 0 !== QZ ? QZ : [];
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5365` → after: `L4986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4986) · [Before (L5365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5365)

```diff
-         for (const Gi of null !== (li = this.pending.get(ii)) && void 0 !== li ? li : []) {
+         for (const rZ of null !== (yZ = this.pending.get(ZZ)) && void 0 !== yZ ? yZ : []) {
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5380` → after: `L5001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5001) · [Before (L5380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5380)

```diff
-         for (const Wi of null !== (Ri = this.pending.get(ii)) && void 0 !== Ri ? Ri : []) {
+         for (const GZ of null !== (sZ = this.pending.get(ZZ)) && void 0 !== sZ ? sZ : []) {
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5410` → after: `L5031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5031) · [Before (L5410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5410)

```diff
-         this.staleMeshes.recordsLost(), this.line(`${ii} core records lost to a full log`)
+         this.staleMeshes.recordsLost(), this.line(`${ZZ} core records lost to a full log`)
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5414` → after: `L5035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5035) · [Before (L5414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5414)

```diff
-           if (200 === Ml && (Ml++, (0, DW.m)("remesh", "line cap (200) reached: no more remesh lines this page")), Ml > 200) return;
+           if (200 === Qr && (Qr++, (0, KG.i)("remesh", "line cap (200) reached: no more remesh lines this page")), Qr > 200) return;
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5416` → after: `L5037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5037) · [Before (L5416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5416)

```diff
-         }(0, DW.m)("remesh", ii)
+         }(0, KG.i)("remesh", ZZ)
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5440` → after: `L5061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5061) · [Before (L5440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5440)

```diff
-         this.line(`slow edit (${ii}) shown in ${Wi(Ri.totalMs)} ms: slot ${Wi(Ri.slotMs)}, worker ${Wi(Ri.workerMs)} (${Ri.ahead} ahead, ${Ri.inFlight}/${Ri.capacity} in flight; job ${Wi(Ri.jobMs)}), apply ${Wi(Ri.applyMs)}`)
+         this.line(`slow edit (${ZZ}) shown in ${GZ(sZ.totalMs)} ms: slot ${GZ(sZ.slotMs)}, worker ${GZ(sZ.workerMs)} (${sZ.ahead} ahead, ${sZ.inFlight}/${sZ.capacity} in flight; job ${GZ(sZ.jobMs)}), apply ${GZ(sZ.applyMs)}`)
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5453` → after: `L5074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5074) · [Before (L5453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5453)

```diff
-           this.line(`${Math.round(this.frames/ui)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,Kl.g)(Ui,.5))} max ${Math.round((0,Kl.g)(Ui,1)) … [truncated]
+           this.line(`${Math.round(this.frames/fZ)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,ly.d)(QZ,.5))} max ${Math.round((0,ly.d)(QZ,1)) … [truncated]
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5460` → after: `L5081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5081) · [Before (L5460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5460)

```diff
-           return `${ii}: p50 ${Math.round((0,Kl.g)(ui,.5))} p90 ${Math.round((0,Kl.g)(ui,.9))} max ${Math.round((0,Kl.g)(ui,1))}`
+           return `${ZZ}: p50 ${Math.round((0,ly.d)(fZ,.5))} p90 ${Math.round((0,ly.d)(fZ,.9))} max ${Math.round((0,ly.d)(fZ,1))}`
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5478` → after: `L5099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5099) · [Before (L5478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5478)

```diff
-     const iG = Se.zb + 1,
+     const gr = ya.Cb + 1,
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5486-L5488` → after: `L5107-L5109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5107-L5109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5107-L5109) · [Before (L5486-L5488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5486-L5488)

```diff
-         for (let Ri = Se.wb; Ri + Se.zb <= Ui.length; Ri += Se.zb) this.hold(Ui, Ri, ii);
-         if (Ui.length >= Se.wb && Ui[0] > 0) {
-           const ui = new Array(Se.zb).fill(0);
+         for (let sZ = ya.Ab; sZ + ya.Cb <= QZ.length; sZ += ya.Cb) this.hold(QZ, sZ, ZZ);
+         if (QZ.length >= ya.Ab && QZ[0] > 0) {
+           const fZ = new Array(ya.Cb).fill(0);
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5498` → after: `L5119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5119) · [Before (L5498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5498)

```diff
-         for (let ei = ui; ei < ui + Se.zb; ei++) this.held.push(ii[ei]);
+         for (let aZ = fZ; aZ < fZ + ya.Cb; aZ++) this.held.push(ZZ[aZ]);
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5504` → after: `L5125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5125) · [Before (L5504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5504)

```diff
-           Ri = (Wi = ei[ii + 1], mi = ei[ii + 2], li = ei[ii + 3], `${Wi},${mi},${li}`);
+           sZ = (GZ = aZ[ZZ + 1], pZ = aZ[ZZ + 2], yZ = aZ[ZZ + 3], `${GZ},${pZ},${yZ}`);
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5507` → after: `L5128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5128) · [Before (L5507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5507)

```diff
-           Ii = ei[ii + Se.zb],
+           NZ = aZ[ZZ + ya.Cb],
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5510` → after: `L5131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5131) · [Before (L5510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5510)

```diff
-           case Se.$b.Edit:
+           case ya.gc.Edit:
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5513-L5514` → after: `L5134-L5135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5134-L5135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5134-L5135) · [Before (L5513-L5514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5513-L5514)

```diff
-           case Se.$b.Sent:
-             this.latest.set(Ri, Gi), this.log.sent(Ri, Gi, vi, Si, Pi, null !== (Ui = this.unshown.get(Ri)) && void 0 !== Ui ? Ui : Jl, Ii);
+           case ya.gc.Sent:
+             this.latest.set(sZ, rZ), this.log.sent(sZ, rZ, gZ, IZ, CZ, null !== (QZ = this.unshown.get(sZ)) && void 0 !== QZ ? QZ : sr, NZ);
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5516` → after: `L5137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5137) · [Before (L5516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5516)

```diff
-           case Se.$b.Done: {
+           case ya.gc.Done: {
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5522` → after: `L5143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5143) · [Before (L5522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5522)

```diff
-           case Se.$b.Failed: {
+           case ya.gc.Failed: {
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5527` → after: `L5148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5148) · [Before (L5527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5527)

```diff
-           case Se.$b.Shown:
+           case ya.gc.Shown:
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5530` → after: `L5151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5151) · [Before (L5530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5530)

```diff
-           case Se.$b.Replaced:
+           case ya.gc.Replaced:
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5533` → after: `L5154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5154) · [Before (L5533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5533)

```diff
-           case Se.$b.Emptied: {
+           case ya.gc.Emptied: {
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5541` → after: `L5162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5162) · [Before (L5541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5541)

```diff
-           case Se.$b.Stale:
+           case ya.gc.Stale:
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5544` → after: `L5165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5165) · [Before (L5544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5544)

```diff
-           case Se.$b.Audit:
+           case ya.gc.Audit:
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5548` → after: `L5169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5169) · [Before (L5548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5548)

```diff
-             console.warn(`[debug:remesh] unknown core record kind ${ei[ii]}`)
+             console.warn(`[debug:remesh] unknown core record kind ${aZ[ZZ]}`)
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5564` → after: `L5185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5185) · [Before (L5564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5564)

```diff
-         return Bl = ii, (0, DW.u)() || ((0, DW.l)("remesh", (() => ii.dump())), (0, DW.e)("remeshStats", (() => {
+         return pr = ZZ, (0, KG.m)() || ((0, KG.g)("remesh", (() => ZZ.dump())), (0, KG.d)("remeshStats", (() => {
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5566` → after: `L5187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5187) · [Before (L5566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5566)

```diff
-         })), Ll || (Ll = !0, (0, yl.c)((ui => {
+         })), rr || (rr = !0, (0, my.e)((fZ => {
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5571` → after: `L5192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5192) · [Before (L5571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5571)

```diff
-     var WG = Ui(6197);
+     var ur = QZ(42420);
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5580` → after: `L5201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5201) · [Before (L5580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5580)

```diff
-         return ui.length > 0 && (0, Xi.S)({
+         return fZ.length > 0 && (0, uZ.Y)({
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5591` → after: `L5212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5212) · [Before (L5591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5591)

```diff
-           value: "held_n" === ui || "held_none" === ui ? `${ui}:${(0,WG.p)()}` : ui,
+           value: "held_n" === fZ || "held_none" === fZ ? `${fZ}:${(0,ur.j)()}` : fZ,
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5596` → after: `L5217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5217) · [Before (L5596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5596)

```diff
-     var GG = Ui(6556);
+     var hr = QZ(6664);
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5599` → after: `L5220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5220) · [Before (L5599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5599)

```diff
-     var SG = Ui(6200);
+     var Jr = QZ(6291);
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5605` → after: `L5226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5226) · [Before (L5605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5605)

```diff
-         this.options = ii, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool … [truncated]
+         this.options = ZZ, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.unanswered = 0, this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this … [truncated]
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5609` → after: `L5230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5230) · [Before (L5609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5609)

```diff
-           if (ii === ve.te.WorldgenSeed) {
+           if (ZZ === pa.le.WorldgenSeed) {
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5620` → after: `L5241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5241) · [Before (L5620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5620)

```diff
-           } else if (ii === ve.te.Generate) {
+           } else if (ZZ === pa.le.Generate) {
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5622-L5623` → after: `L5243-L5244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5243-L5244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5243-L5244) · [Before (L5622-L5623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5622-L5623)

```diff
-           const ii = new DataView(ui.buffer, ui.byteOffset, ve.oe),
-             ei = null !== (Ui = this.pool.pop()) && void 0 !== Ui ? Ui : new ArrayBuffer(8192);
+           const ZZ = new DataView(fZ.buffer, fZ.byteOffset, pa.ge),
+             aZ = null !== (QZ = this.pool.pop()) && void 0 !== QZ ? QZ : new ArrayBuffer(8192);
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5638` → after: `L5259-L5272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5259-L5272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5259-L5272) · [Before (L5638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5638)

```diff
-         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, ve.se.WorldgenStarted, 0, 0, ZG)))
+         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, pa.ke.WorldgenStarted, 0, 0, Ar)))
+       }
+       get state() {
+         return this.gone ? "gone" : this.coreWaits ? "restarting" : null !== this.worker ? null === this.watch ? "running" : "starting" : this.wanted ? "loading" : "idle"
+       }
+       get waiting() {
+         var ZZ;
+         if (this.coreWaits) return null;
+         return (null !== (ZZ = this.held) && void 0 !== ZZ ? ZZ : []).filter((ZZ => {
+           let {
+             message: fZ
+           } = ZZ;
+           return "generate" === fZ.type
+         })).length + this.unanswered
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5642` → after: `L5276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5276) · [Before (L5642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5642)

```diff
-         this.gone = !0, this.dropHeld(), this.endWatch(), null === (ii = this.worker) || void 0 === ii || ii.terminate(), this.worker = null
+         this.gone = !0, this.dropHeld(), this.endWatch(), null === (ZZ = this.worker) || void 0 === ZZ || ZZ.terminate(), this.worker = null, this.unanswered = 0
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5649` → after: `L5282-L5285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5282-L5285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5282-L5285) · [Before (L5649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5649)

```diff
-         }) : null === (Ui = this.worker) || void 0 === Ui || Ui.postMessage(ii, ui)
+         }) : null !== this.worker && this.postTo(this.worker, ZZ, fZ)
+       }
+       postTo(ZZ, fZ, QZ) {
+         ZZ.postMessage(fZ, QZ), "generate" === fZ.type && this.unanswered++
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5659` → after: `L5295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5295) · [Before (L5659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5659)

```diff
-         this.endWatch(), null === (ii = this.worker) || void 0 === ii || ii.terminate(), this.worker = null, null === (ui = (Ui = this.options).onMemoryGone) || void 0 === ui || ui.call(Ui)
+         this.endWatch(), null === (ZZ = this.worker) || void 0 === ZZ || ZZ.terminate(), this.worker = null, this.unanswered = 0, null === (fZ = (QZ = this.options).onMemoryGone) || void 0 === fZ || fZ.call(QZ)
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5679` → after: `L5315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5315) · [Before (L5679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5679)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", Ri), this.lastLoss = `it did not start (${String(Ri)})`, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", sZ), this.lastLoss = `it did not start (${String(sZ)})`, void this.start()
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5693` → after: `L5329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5329) · [Before (L5693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5693)

```diff
-             HS: ei.e.HS
+             IC: aZ.h.IC
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5696` → after: `L5332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5332) · [Before (L5696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5696)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", Ri), this.lastLoss = `it could not be sent the module (${String(Ri)})`, Ui.terminate(), this.worker = null, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", sZ), this.lastLoss = `it could not be sent the module (${String(sZ)})`, QZ.terminate(), this.worker = null, void this.start()
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5698-L5699` → after: `L5334-L5335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5334-L5335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5334-L5335) · [Before (L5698-L5699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5698-L5699)

```diff
-         this.watch = new qm.f(qm.c, (ii => {
-           this.lose((0, qm.g)(ii), (() => {
+         this.watch = new Ap.f(Ap.d, (ZZ => {
+           this.lose((0, Ap.i)(ZZ), (() => {
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5710` → after: `L5346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5346) · [Before (L5710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5710)

```diff
-               this.coreWaits = !1, this.options.write(0, ve.se.WorldgenStarted, 0, 0, ZG);
+               this.coreWaits = !1, this.options.write(0, pa.ke.WorldgenStarted, 0, 0, Ar);
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5718` → after: `L5354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5354) · [Before (L5718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5718)

```diff
-               of ui) ii.postMessage(Ui, ei);
+               of fZ) this.postTo(ZZ, QZ, aZ);
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5729` → after: `L5365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5365) · [Before (L5729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5729)

```diff
-             if (this.generated = !0, ui.status === ve.Ob.Trapped) {
+             if (this.generated = !0, this.unanswered--, fZ.status === pa.Vb.Trapped) {
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5733` → after: `L5369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5369) · [Before (L5733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5733)

```diff
-             this.startsWithoutResult = 0, this.options.write(ui.ticket, ve.se.WorldgenResult, ui.status, ui.workerUs, new Uint8Array(ui.bytes, 0, ui.len)), this.recycle(ui.bytes), ui.spare && this.recycle(ui.spare)
+             this.startsWithoutResult = 0, this.options.write(fZ.ticket, pa.ke.WorldgenResult, fZ.status, fZ.workerUs, new Uint8Array(fZ.bytes, 0, fZ.len)), this.recycle(fZ.bytes), fZ.spare && this.recycle(fZ.spare)
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5740` → after: `L5376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5376) · [Before (L5740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5740)

```diff
-         })) : (console.warn(`[bloxd-wasm-client] the world-gen worker trapped ${ui} times: chunks come whole`), this.endWorker(), this.giveUp(), this.options.onWorkerTrapped(ii, ui, !1))
+         })) : (console.warn(`[bloxd-wasm-client] the world-gen worker trapped ${fZ} times: chunks come whole`), this.endWorker(), this.giveUp(), this.options.onWorkerTrapped(ZZ, fZ, !1))
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5743` → after: `L5379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5379) · [Before (L5743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5743)

```diff
-         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${ii}`), this.lastLoss = ii, this.endWorker(), this.gone || (ui ? ui() : this.options.onWorkerLost(ii, this.generated), this.dropHeld(), this.held = null, this.coreWaits = !0, this.options.write(0, ve.se.Wor … [truncated]
+         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${ZZ}`), this.lastLoss = ZZ, this.endWorker(), this.gone || (fZ ? fZ() : this.options.onWorkerLost(ZZ, this.generated), this.dropHeld(), this.held = null, this.coreWaits = !0, this.options.write(0, pa.ke.Wor … [truncated]
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5746` → after: `L5382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5382) · [Before (L5746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5746)

```diff
-         this.gone = !0, this.dropHeld(), this.options.write(0, ve.se.WorldgenLost, ve.xe.Gone, 0, ZG)
+         this.gone = !0, this.dropHeld(), this.options.write(0, pa.ke.WorldgenLost, pa.pe.Gone, 0, Ar)
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5857-L5861` → after: `L5493-L5497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5493-L5497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5493-L5497) · [Before (L5857-L5861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5857-L5861)

```diff
-     var yG = Ui(62),
-       KG = Ui(3422),
-       cG = Ui(43993),
-       oG = Ui(44264),
-       FG = Ui(41898);
+     var mr = QZ(52),
+       lr = QZ(3445),
+       xr = QZ(44534),
+       wr = QZ(44843),
+       jr = QZ(42429);
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5878` → after: `L5514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5514) · [Before (L5878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5878)

```diff
-       return -1 === ui ? ii : "abcdefghijklmnopqrstuvwxyz" [ui]
+       return -1 === fZ ? ZZ : "abcdefghijklmnopqrstuvwxyz" [fZ]
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5910` → after: `L5546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5546) · [Before (L5910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5910)

```diff
-       return wG(ei, 0, ei.length, aG) ? Ri + Wi : Ri + (mi ? function(ii) {
+       return GN(aZ, 0, aZ.length, ZN) ? sZ + GZ : sZ + (pZ ? function(ZZ) {
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5922` → after: `L5558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5558) · [Before (L5922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5922)

```diff
-         for (let li = ui - Ui === 2 && wG(ii, ei, Ui - 1, bG) && -1 !== Ri ? Ri : ei; li < ui; li++) mi += ii[li];
+         for (let yZ = fZ - QZ === 2 && GN(ZZ, aZ, QZ - 1, aN) && -1 !== sZ ? sZ : aZ; yZ < fZ; yZ++) pZ += ZZ[yZ];
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5963` → after: `L5599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5599) · [Before (L5963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5963)

```diff
-       return 0 === xG(ui[0], yG.e) ? function(ii, ui) {
+       return 0 === Br(fZ[0], mr.b) ? function(ZZ, fZ) {
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5970-L5972` → after: `L5606-L5608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5606-L5608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5606-L5608) · [Before (L5970-L5972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5970-L5972)

```diff
-           }(ii, ui)) return "blob:" + yG.e;
-         const Ui = (0, Xm.k)(Xm.Y, RI, [WI(ii, ui)]);
-         return yG.e + (null === Ui ? "" : Ui[1])
+           }(ZZ, fZ)) return "blob:" + mr.b;
+         const QZ = (0, vp.k)(vp.T, vN, [uN(ZZ, fZ)]);
+         return mr.b + (null === QZ ? "" : QZ[1])
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5980` → after: `L5616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5616) · [Before (L5980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5980)

```diff
-       const ei = (0, Xm.k)(Xm.Y, UI, [WI(ii, ui)]),
+       const aZ = (0, vp.k)(vp.T, CN, [uN(ZZ, fZ)]),
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5998` → after: `L5634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5634) · [Before (L5998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5998)

```diff
-       const ei = (0, yG.g)(ii);
+       const aZ = (0, mr.c)(ZZ);
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6012` → after: `L5648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5648) · [Before (L6012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6012)

```diff
-         Gi = (0, Xm.k)(Xm.Y, ei, [ii]);
+         rZ = (0, vp.k)(vp.T, aZ, [ZZ]);
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6014` → after: `L5650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5650) · [Before (L6014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6014)

```diff
-         const Ui = (0, Xm.k)(Xm.Y, Ri, [Gi[0]]),
+         const QZ = (0, vp.k)(vp.T, sZ, [rZ[0]]),
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6019-L6021` → after: `L5655-L5657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5655-L5657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5655-L5657) · [Before (L6019-L6021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6019-L6021)

```diff
-             ui = (0, Xm.k)(Xm.Y, pG, [Gi[0]]),
-             ei = null !== (0, Xm.k)(Xm.Y, LG, [ii]) ? ii : null === ui ? null : ui[1],
-             Ri = null === ei ? null : (0, Xm.k)(Xm.Y, Wi, [ei]);
+             fZ = (0, vp.k)(vp.T, yN, [rZ[0]]),
+             aZ = null !== (0, vp.k)(vp.T, rN, [ZZ]) ? ZZ : null === fZ ? null : fZ[1],
+             sZ = null === aZ ? null : (0, vp.k)(vp.T, GZ, [aZ]);
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6024` → after: `L5660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5660) · [Before (L6024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6024)

```diff
-         null !== Ui && (null === mi ? mi = Ui[0] : null === li && Ui[0] !== mi && (li = mI(Gi[0], Ui))), Gi = (0, Xm.k)(Xm.Y, ei, [ii])
+         null !== QZ && (null === pZ ? pZ = QZ[0] : null === yZ && QZ[0] !== pZ && (yZ = qN(rZ[0], QZ))), rZ = (0, vp.k)(vp.T, aZ, [ZZ])
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6026` → after: `L5662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5662) · [Before (L6026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6026)

```diff
-       return null !== (Ui = li) && void 0 !== Ui ? Ui : null === mi ? "none" : "own"
+       return null !== (QZ = yZ) && void 0 !== QZ ? QZ : null === pZ ? "none" : "own"
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6031-L6032` → after: `L5667-L5668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5667-L5668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5667-L5668) · [Before (L6031-L6032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6031-L6032)

```diff
-       const Ui = (0, Xm.k)(Xm.Y, vI, [ui]);
-       return null === Ui ? ii : ii + ":" + Ui[1] + ":" + Ui[2]
+       const QZ = (0, vp.k)(vp.T, nN, [fZ]);
+       return null === QZ ? ZZ : ZZ + ":" + QZ[1] + ":" + QZ[2]
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6041` → after: `L5677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5677) · [Before (L6041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6041)

```diff
-         mi = (0, Xm.k)(Xm.Y, ui, [ii]);
+         pZ = (0, vp.k)(vp.T, fZ, [ZZ]);
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6043-L6045` → after: `L5679-L5681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5679-L5681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5679-L5681) · [Before (L6043-L6045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6043-L6045)

```diff
-         const li = (0, Xm.k)(Xm.Y, Ui, [mi[0]]),
-           Gi = null === li ? (0, Xm.k)(Xm.Y, pG, [mi[0]]) : null,
-           Ii = null !== Gi && null !== (0, Xm.k)(Xm.Y, LG, [Gi[1]]) && 0 !== xG(Gi[1], "wasm:") ? Gi[1] : null;
+         const yZ = (0, vp.k)(vp.T, QZ, [pZ[0]]),
+           rZ = null === yZ ? (0, vp.k)(vp.T, yN, [pZ[0]]) : null,
+           NZ = null !== rZ && null !== (0, vp.k)(vp.T, rN, [rZ[1]]) && 0 !== Br(rZ[1], "wasm:") ? rZ[1] : null;
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6072` → after: `L5708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5708) · [Before (L6072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6072)

```diff
-         mi = (0, Xm.k)(Xm.Y, ui, [ii])
+         pZ = (0, vp.k)(vp.T, fZ, [ZZ])
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6100` → after: `L5736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5736) · [Before (L6100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6100)

```diff
-           if (1 === Ui && null !== (0, Xm.k)(Xm.Y, XI, [Wi])) {
+           if (1 === QZ && null !== (0, vp.k)(vp.T, WN, [GZ])) {
```

#### 525. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6123` → after: `L5759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5759) · [Before (L6123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6123)

```diff
-       for (let Ri = 0; Ri <= Ui; Ri++) ui ^= Ri === Ui ? ii.length : (0, Xm.k)(Xm.gb, ii, [Ri]), ui = ui + (ui << 1) + (ui << 4) + (ui << 7) + (ui << 8) + (ui << 24) >>> 0;
+       for (let sZ = 0; sZ <= QZ; sZ++) fZ ^= sZ === QZ ? ZZ.length : (0, vp.k)(vp.cb, ZZ, [sZ]), fZ = fZ + (fZ << 1) + (fZ << 4) + (fZ << 7) + (fZ << 8) + (fZ << 24) >>> 0;
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6151` → after: `L5787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5787) · [Before (L6151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6151)

```diff
-                 case ve.Oc.StackCheck:
+                 case pa.Vc.StackCheck:
```

#### 527. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6153` → after: `L5789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5789) · [Before (L6153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6153)

```diff
-                 case ve.Oc.ConfirmMesh:
+                 case pa.Vc.ConfirmMesh:
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6155` → after: `L5791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5791) · [Before (L6155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6155)

```diff
-                 case ve.Oc.IndexPassReplaced:
+                 case pa.Vc.IndexPassReplaced:
```

#### 529. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6157` → after: `L5793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5793) · [Before (L6157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6157)

```diff
-                 case ve.Oc.ProductSubChanged:
+                 case pa.Vc.ProductSubChanged:
```

#### 530. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6159-L6161` → after: `L5795-L5797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5795-L5797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5795-L5797) · [Before (L6159-L6161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6159-L6161)

```diff
-                 case ve.Oc.RenderStatus:
-                   return ui.Nv();
-                 case ve.Oc.Held:
+                 case pa.Vc.RenderStatus:
+                   return fZ.Ny();
+                 case pa.Vc.Held:
```

#### 531. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6163` → after: `L5799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5799) · [Before (L6163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6163)

```diff
-                 case ve.Oc.PlayerKilledSubs:
+                 case pa.Vc.PlayerKilledSubs:
```

#### 532. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6165` → after: `L5801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5801) · [Before (L6165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6165)

```diff
-                 case ve.yb: {
+                 case pa.Fb: {
```

#### 533. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6167` → after: `L5803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5803) · [Before (L6167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6167)

```diff
-                   return null === Ui ? 0 : (0, Xm.k)(Xm.v, Xm.kb, [Ui, new Xm.e((0, Xm.D)(ii()), ei, Ri)]).written
+                   return null === QZ ? 0 : (0, vp.k)(vp.s, vp.fb, [QZ, new vp.d((0, vp.C)(ZZ()), aZ, sZ)]).written
```

#### 534. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6174` → after: `L5810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5810) · [Before (L6174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6174)

```diff
-             return ve.Gc
+             return pa.Oc
```

#### 535. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6181` → after: `L5817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5817) · [Before (L6181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6181)

```diff
-         this.write = ii, this.flagsWritten = 0, this.written = (0, Xm.r)(null)
+         this.write = ZZ, this.flagsWritten = 0, this.written = (0, vp.p)(null)
```

#### 536. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6189` → after: `L5825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5825) · [Before (L6189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6189)

```diff
-         this.setFlags(ui | ve.m.Ready)
+         this.setFlags(fZ | pa.t.Ready)
```

#### 537. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6196` → after: `L5832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5832) · [Before (L6196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6196)

```diff
-         0 !== ui && this.write(ve.w.Flags, ui, ui) && (this.flagsWritten |= ui)
+         0 !== fZ && this.write(pa.B.Flags, fZ, fZ) && (this.flagsWritten |= fZ)
```

#### 538. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6199` → after: `L5835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5835) · [Before (L6199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6199)

```diff
-         return this.write(ve.w.Flags, ve.m.OriginStackHit, ve.m.OriginStackHit)
+         return this.write(pa.B.Flags, pa.t.OriginStackHit, pa.t.OriginStackHit)
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6216` → after: `L5852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5852) · [Before (L6216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6216)

```diff
-     const jI = ["length", 1, 0, 2, 3, "c", "e", "f", null, 34, 10, 119, void 0, "s", "c3RhY2", "cw==", "a", 165, 1e5, !1, !0, 60, "s=", 4, "b", 5, 6, "g", "string", 100, 39, "stack", "name", 230, 38, 227, 58, 123, 96, 11, 70, "j", "t", "__GLOB", "AL__HE", "LPERS_", "_", "r", "d", … [truncated]
+     const VN = ["length", 1, 0, void 0, "b", 3, "d", 5, "a", 1023, 68, 65536, 4, 81, 10, 55296, 56320, 6, 12, 63, 128, 193, 160, "e", 104, 28, 192, "c", "Invalid byte index", 20, 255, 224, 31, "Invalid continuation byte", 240, 15, 7, 18, 52, !1, 33554432, 2, 67108864, 174, 152, " … [truncated]
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6224-L6232` → after: `L5860-L5880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5860-L5880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5860-L5880) · [Before (L6224-L6232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6224-L6232)

```diff
-       let ui = arguments[jI[0]] > jI[1] && arguments[jI[1]] !== jI[12] ? arguments[jI[1]] : (...ii) => (ii[jI[0]] = jI[2], "mJVT1f" + jI[42] in nI && function(...ii) {
-           function ui() {}
-           ii[jI[0]] = jI[2], VI(ii[-jI[11]] = function(...ii) {
-             for (VI(ii[jI[0]] = jI[3], ii[jI[3]] = jI[2], ii[jI[4]] = jI[2], ii[jI[5]] = new ui(jI[2]), ii[-jI[9]] = ii[jI[5]], ii[jI[6]] = ii[jI[2]], ii[jI[7]] = ii[jI[1]]); ii[jI[6]] !== jI[8] || ii[jI[7]] !== jI[8];) VI(ii[jI[4]] = (ii[jI[6]] ? ii[jI[6]].val : jI[2]) + (ii[jI[ … [truncated]
-             return ii[jI[3]] && (ii[-jI[9]].next = new ui(ii[jI[3]])), ii[jI[5]].next
-           }, console.log(ii[-jI[11]]))
-         }(), jI[8]),
-         Ui = arguments[jI[0]] > jI[3] && arguments[jI[3]] !== jI[12] ? arguments[jI[3]] : jI[8],
-         ei = arguments[jI[0]] > jI[4] && arguments[jI[4]] !== jI[12] ? arguments[jI[4]] : "";
+       let fZ = arguments[VN[0]] > VN[1] && arguments[VN[1]] !== VN[3] ? arguments[VN[1]] : (...ZZ) => (ZZ[VN[0]] = VN[2], "Zl36tq" in DN && function(...ZZ) {
+           function fZ(...ZZ) {
+             return ZZ[VN[0]] = VN[1], ZZ[VN[2]][VN[1]] * VN[42] + (ZZ[VN[2]][VN[2]] < VN[2] ? VN[40] | ZZ[VN[2]][VN[2]] : ZZ[VN[2]][VN[2]])
+           }
+ 
+           function QZ(ZZ) {
+             switch (((ZZ & VN[40]) !== VN[2]) * VN[1] + (ZZ < VN[2]) * VN[41]) {
+               case VN[2]:
+                 return [ZZ % VN[40], Math.trunc(ZZ / VN[42])];
+               case VN[1]:
+                 return [ZZ % VN[40] - VN[40], Math.trunc(ZZ / VN[42]) + VN[1]];
+               case VN[41]:
+                 return [((ZZ + VN[40]) % VN[40] + VN[40]) % VN[40], Math.round(ZZ / VN[42])];
+               case VN[5]:
+                 return [ZZ % VN[40], Math.trunc(ZZ / VN[42])]
+             }
+ ... (5 more added lines; see GitHub link above)
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6234-L6239` → after: `L5882-L5887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5882-L5887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5882-L5887) · [Before (L6234-L6239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6234-L6239)

```diff
-         Wi = (jI[2], Xm[jI[13]])("RXJyb3" + jI[105]),
-         mi = (jI[2], Xm[jI[13]])(jI[14] + jI[22]),
-         li = Xm[jI[107]],
-         Ii = (jI[2], Xm[jI[13]])(jI[14] + "tUcmFjZUxpbWl0"),
-         vi = (jI[2], Xm[jI[13]])("bmF0aXZl"),
-         Si = [(jI[2], Xm[jI[13]])("bWFpbi5qcw=="), (jI[2], Xm[jI[13]])("aW5kZXguanM="), (jI[2], Xm[jI[13]])("dXNlcnNjcmlwdA=="), (jI[2], Xm[jI[13]])("Y29udGVudC5q" + jI[15]), (jI[2], Xm[jI[13]])("b3B0aW9ucy5q" + jI[15]), (jI[2], Xm[jI[13]])("cG9wdXAuanM="), (jI[2], Xm[jI[13]])("L … [truncated]
+         GZ = (VN[2], vp[VN[47]])("RXJyb3" + VN[101]),
+         pZ = (VN[2], vp[VN[47]])(VN[48] + VN[81]),
+         yZ = vp[VN[99]],
+         NZ = (VN[2], vp[VN[47]])(VN[48] + "tUcmFjZUxpbWl0"),
+         gZ = (VN[2], vp[VN[47]])("bmF0aXZl"),
+         IZ = [(VN[2], vp[VN[47]])("bWFpbi5qcw=="), (VN[2], vp[VN[47]])("aW5kZXguanM="), (VN[2], vp[VN[47]])("dXNlcnNjcmlwdA=="), (VN[2], vp[VN[47]])("Y29udGVudC5q" + VN[49]), (VN[2], vp[VN[47]])("b3B0aW9ucy5q" + VN[49]), (VN[2], vp[VN[47]])("cG9wdXAuanM="), (VN[2], vp[VN[47]])("L … [truncated]
```

#### 542. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6241-L6252` → after: `L5889-L5895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5889-L5895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5889-L5895) · [Before (L6241-L6252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6241-L6252)

```diff
-           "YCn3uGG" in nI && function(...ii) {
-             ii[jI[0]] = jI[2];
-             const ui = require("big-integer");
-             VI(ii[-jI[17]] = class {
-               static randomPrime(...ii) {
-                 ii[jI[0]] = jI[1];
-                 const Ui = ui.one.shiftLeft(ii[jI[2]] - jI[1]),
-                   ei = ui.one.shiftLeft(ii[jI[2]]).prev();
-                 for (; jI[20];) {
-                   let ii = ui.randBetween(Ui, ei);
-                   if (ii.isProbablePrime(jI[77])) return ii
-                 }
+           let fZ = arguments[VN[0]] > VN[1] && arguments[VN[1]] !== VN[3] ? arguments[VN[1]] : VN[39];
+           const QZ = sZ[GZ],
+             aZ = QZ;
+           try {
+             function uZ(...ZZ) {
+               function fZ(...ZZ) {
+                 return ZZ[VN[0]] = VN[1], ZZ[VN[2]][VN[1]] * VN[42] + (ZZ[VN[2]][VN[2]] < VN[2] ? VN[40] | ZZ[VN[2]][VN[2]] : ZZ[VN[2]][VN[2]])
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6254-L6265` → after: `L5897-L5907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5897-L5907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5897-L5907) · [Before (L6254-L6265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6254-L6265)

```diff
-               static generate(...ii) {
-                 ii[jI[0]] = jI[1];
-                 const Ui = ui(65537);
-                 let ei, Ri;
-                 ii[jI[1]] = jI[12];
-                 do {
-                   VI(ei = this.randomPrime(ii[jI[2]] / jI[3]), Ri = this.randomPrime(ii[jI[2]] / jI[3]), ii[jI[1]] = ui.lcm(ei.prev(), Ri.prev()))
-                 } while (ui.gcd(Ui, ii[jI[1]]).notEquals(jI[1]) || ei.minus(Ri).abs().shiftRight(ii[jI[2]] / jI[3] - jI[29]).isZero());
-                 return {
-                   e: Ui,
-                   n: ei.multiply(Ri),
-                   d: Ui.modInv(ii[jI[1]])
+ 
+               function QZ(...ZZ) {
+                 switch (ZZ[VN[0]] = VN[1], ((ZZ[VN[2]] & VN[40]) !== VN[2]) * VN[1] + (ZZ[VN[2]] < VN[2]) * VN[41]) {
+                   case VN[2]:
+                     return [ZZ[VN[2]] % VN[40], Math.trunc(ZZ[VN[2]] / VN[42])];
+                   case VN[1]:
+                     return [ZZ[VN[2]] % VN[40] - VN[40], Math.trunc(ZZ[VN[2]] / VN[42]) + VN[1]];
+                   case VN[41]:
+                     return [((ZZ[VN[2]] + VN[40]) % VN[40] + VN[40]) % VN[40], Math.round(ZZ[VN[2]] / VN[42])];
+                   case VN[5]:
+                     return [ZZ[VN[2]] % VN[40], Math.trunc(ZZ[VN[2]] / VN[42])]
```

#### 544. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6268-L6287` → after: `L5910-L5914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5910-L5914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5910-L5914) · [Before (L6268-L6287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6268-L6287)

```diff
-               static encrypt(...ii) {
-                 return ii[jI[0]] = jI[4], ui(ii[jI[2]]).modPow(ii[jI[3]], ii[jI[1]])
-               }
-               static decrypt(...ii) {
-                 return ii[jI[0]] = jI[4], ui(ii[jI[2]]).modPow(ii[jI[1]], ii[jI[3]])
-               }
-               static encode(...ii) {
-                 ii[jI[0]] = jI[1];
-                 const Ui = ii[jI[2]].split("").map((ii => ii.charCodeAt())).join("");
-                 return ui(Ui)
-               }
-               static decode(...ii) {
-                 ii[jI[0]] = jI[1];
-                 const ui = ii[jI[2]].toString();
-                 ii[jI[16]] = "";
-                 for (let Ui = jI[2]; Ui < ui.length; Ui += jI[3]) {
- ... (4 more removed lines; see GitHub link above)
+               ZZ[VN[0]] = VN[2], YN(ZZ[VN[50]] = fZ([VN[41], VN[12]]), ZZ[VN[4]] = fZ([VN[1], VN[41]]), ZZ[VN[27]] = ZZ[VN[50]] + ZZ[VN[4]], ZZ[VN[5]] = ZZ[VN[27]] - ZZ[VN[4]], ZZ[VN[12]] = ZZ[VN[5]] * VN[41], ZZ[VN[7]] = ZZ[VN[12]] / VN[41], console.log(QZ(ZZ[VN[27]])), console. … [truncated]
+             }
+             if ("oNBKo2" in DN && uZ(), aZ[NZ] < VN[51]) {
+               function qZ(...ZZ) {
+                 ZZ[VN[0]] = VN[2]
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6289-L6295` → after: `L5916-L5917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5916-L5917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5916-L5917) · [Before (L6289-L6295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6289-L6295)

```diff
-             }, module.exports = ii[-jI[17]])
-           }();
-           let ui = arguments[jI[0]] > jI[1] && arguments[jI[1]] !== jI[12] ? arguments[jI[1]] : jI[19];
-           const Ui = Ri[Wi],
-             ei = Ui;
-           try {
-             ei[Ii] < jI[18] && (ei[Ii] = jI[18])
+               "C4zLMH" + VN[72] in DN && qZ(), aZ[NZ] = VN[51]
+             }
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6304-L6313` → after: `L5920-L5951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5920-L5951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5920-L5951) · [Before (L6304-L6313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6304-L6313)

```diff
-               function ui(...ii) {
-                 if (ii[jI[0]] = jI[1], !ii[jI[2]]) return -jI[1];
-                 const Ui = ui(ii[jI[2]].left),
-                   ei = ui(ii[jI[2]].right),
-                   Ri = Math.abs(Ui - ei);
-                 if (Ui === 1 / 0 || ei === 1 / 0 || Ri > jI[1]) return 1 / 0;
-                 return Math.max(Ui, ei) + jI[1]
-               }
-               ii[jI[0]] = jI[2], window[jI[43] + jI[44] + jI[45] + jI[46]] = {
-                 buildCharacterMap: function(...ii) {
+               ZZ[VN[0]] = VN[2];
+               const fZ = require("big-integer");
+               YN(ZZ[VN[52]] = class {
+                 static randomPrime(ZZ) {
+                   const QZ = fZ.one.shiftLeft(ZZ - VN[1]),
+                     aZ = fZ.one.shiftLeft(ZZ).prev();
+                   for (; VN[56];) {
+                     let ZZ = fZ.randBetween(QZ, aZ);
+                     if (ZZ.isProbablePrime(256)) return ZZ
+                   }
+                 }
+                 static generate(...ZZ) {
+                   ZZ[VN[0]] = VN[1];
+                   const QZ = fZ(65537);
+                   let aZ, sZ;
+                   ZZ[VN[1]] = VN[3];
+ ... (16 more added lines; see GitHub link above)
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6315-L6316` → after: `L5953-L5962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5953-L5962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5953-L5962) · [Before (L6315-L6316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6315-L6316)

```diff
-                   const ui = {};
-                   for (let Ui of ii[jI[2]].replace(/[^w]/g, "").toLowerCase()) ui[Ui] = ui[Ui] + jI[1] || jI[1];
+                   const QZ = ZZ[VN[2]].split("").map((ZZ => ZZ.charCodeAt())).join("");
+                   return fZ(QZ)
+                 }
+                 static decode(ZZ) {
+                   const fZ = ZZ.toString();
+                   let QZ = "";
+                   for (let aZ = VN[2]; aZ < fZ.length; aZ += VN[41]) {
+                     let ZZ = Number(fZ.substr(aZ, VN[41]));
+                     ZZ <= 30 ? (QZ += String.fromCharCode(Number(fZ.substr(aZ, VN[5]))), aZ++) : QZ += String.fromCharCode(ZZ)
+                   }
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6345-L6346` → after: `L5965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5965) · [Before (L6345-L6346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6345-L6346)

```diff
-                 return await (async () => void 0 === await ii() ? " (local)" : "")(), jI[20]
-               }), (jI[2], Xm[jI[60]])(zi, Ui, [Qi])
+               }, module.exports = ZZ[VN[52]])
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6348` → after: `L5967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5967) · [Before (L6348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6348)

```diff
-             vi = Qi[mi]
+             return "NlGHf0" in DN && zZ(), VN[46]
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6350-L6370` → after: `L5969-L5975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5969-L5975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5969-L5975) · [Before (L6350-L6370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6350-L6370)

```diff
-           if (ui) {
-             function Yi(...ii) {
-               ii[jI[0]] = jI[2]
-             }
-             if ("f4R4b33" in nI && Yi(), Pi = (jI[2], yG[jI[27]])(Pi), typeof vi === jI[28]) {
-               function di(...ii) {
-                 VI(ii[jI[0]] = jI[2], ii[jI[24]] = function(...ui) {
-                   return ui[jI[0]] = jI[3], ii[jI[5]]({}, ui[jI[2]], ui[jI[1]])
-                 }, ii[jI[5]] = function(...ui) {
-                   if (VI(ui[jI[0]] = jI[4], ui[jI[16]] = {}), ui[jI[2]][ui[jI[1]] + ui[jI[3]]] !== jI[12]) return ui[jI[2]][ui[jI[1]] + ui[jI[3]]];
-                   if (ui[jI[1]] === ui[jI[3]]) return jI[20];
-                   for (ui[jI[24]] = jI[2]; ui[jI[24]] < ui[jI[1]].length; ui[jI[24]]++) ui[jI[16]][ui[jI[1]][ui[jI[24]]]] === jI[12] && (ui[jI[16]][ui[jI[1]][ui[jI[24]]]] = jI[2]), ui[jI[16]][ui[jI[3]][ui[jI[24]]]] === jI[12] && (ui[jI[16]][ui[jI[3]][ui[jI[24]]]] = jI[2]), VI(ui[ … [truncated]
-                   for (ui[jI[25]] in ui[jI[16]])
-                     if (ui[jI[16]][ui[jI[25]]] !== jI[2]) return ui[jI[2]][ui[jI[1]] + ui[jI[3]]] = jI[19], jI[19];
-                   for (ui[jI[26]] = jI[1]; ui[jI[26]] < ui[jI[1]].length; ui[jI[26]]++)
-                     if (ii[jI[5]](ui[jI[2]], ui[jI[1]].substr(jI[2], ui[jI[26]]), ui[jI[3]].substr(jI[2], ui[jI[26]])) && ii[jI[5]](ui[jI[2]], ui[jI[1]].substr(ui[jI[26]]), ui[jI[3]].substr(ui[jI[26]])) || ii[jI[5]](ui[jI[2]], ui[jI[1]].substr(jI[2], ui[jI[26]]), ui[jI[3]].substr … [truncated]
- ... (5 more removed lines; see GitHub link above)
+           const rZ = !fZ && (VN[2], vp.G)(QZ);
+           let gZ, CZ = "string" === typeof(KZ = (new QZ)[pZ]) ? KZ : `${KZ}`;
+           var KZ;
+           if (!rZ) {
+             const hZ = {},
+               oZ = aZ[yZ];
+             typeof oZ === VN[92] + VN[93] && (VN[2], vp[VN[88]])(oZ, QZ, [hZ]), gZ = hZ[pZ]
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6374-L6378` → after: `L5980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5980) · [Before (L6374-L6378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6374-L6378)

```diff
-             if (sI(Pi, Si[si])) return {
-               [jI[31]]: Pi,
-               [jI[32]]: Si[si]
-             };
-             if (typeof vi === jI[28] && sI(vi, Si[si])) {
+             if (XN(CZ, IZ[nZ])) {
```

#### 552. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6380-L6384` → after: `L5982-L5987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5982-L5987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5982-L5987) · [Before (L6380-L6384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6380-L6384)

```diff
-                 VI(ii[jI[0]] = jI[2], ii[jI[16]] = function(...ii) {
-                   for (VI(ii[jI[0]] = jI[1], ii[jI[29]] = ii[jI[2]].length, ii[jI[3]] = [], ii[jI[4]] = jI[2]), ii[jI[30]] = jI[2]; ii[jI[30]] < ii[jI[29]]; ii[jI[30]]++) ii[jI[3]].push(ii[jI[30]] !== jI[2] && ii[jI[2]][ii[jI[30]]] > ii[jI[2]][ii[jI[30]] - jI[1]] ? ii[jI[3]][ii[j … [truncated]
-                   for (ii[jI[6]] = ii[jI[29]] - jI[1]; ii[jI[6]] >= jI[2]; ii[jI[6]]--) ii[jI[6]] !== ii[jI[29]] - jI[1] && ii[jI[2]][ii[jI[6]]] > ii[jI[2]][ii[jI[6]] + jI[1]] && (ii[jI[3]][ii[jI[6]]] = Math.max(ii[jI[3]][ii[jI[6]]], ii[jI[3]][ii[jI[6]] + jI[1]] + jI[1])), ii[jI[ … [truncated]
-                   return ii[jI[4]]
-                 }, console.log(ii[jI[16]]))
+                 YN(ZZ[VN[0]] = VN[2], ZZ[VN[8]] = function(ZZ) {
+                   var fZ, QZ, aZ, sZ, GZ = ZZ.length;
+                   for (YN(fZ = [], QZ = VN[2]), aZ = VN[2]; aZ < GZ; aZ++) fZ.push(aZ !== VN[2] && ZZ[aZ] > ZZ[aZ - VN[1]] ? fZ[aZ - VN[1]] + VN[1] : VN[1]);
+                   for (sZ = GZ - VN[1]; sZ >= VN[2]; sZ--) sZ !== GZ - VN[1] && ZZ[sZ] > ZZ[sZ + VN[1]] && (fZ[sZ] = Math.max(fZ[sZ], fZ[sZ + VN[1]] + VN[1])), QZ += fZ[sZ];
+                   return QZ
+                 }, console.log(ZZ[VN[8]]))
```

#### 553. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6386-L6388` → after: `L5989-L5991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5989-L5991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5989-L5991) · [Before (L6386-L6388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6386-L6388)

```diff
-               return "T4ifWhR" in nI && Oi(), {
-                 [jI[31]]: vi,
-                 [jI[32]]: Si[si]
+               return "icRvgi" in DN && JZ(), {
+                 [VN[54]]: CZ,
+                 [VN[55]]: IZ[nZ]
```

#### 554. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6392` → after: `L5999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5999) · [Before (L6392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6392)

```diff
-           return jI[8]
+           return VN[46]
```

#### 555. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6395-L6402` → after: `L6002-L6007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6002-L6007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6002-L6007) · [Before (L6395-L6402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6395-L6402)

```diff
-           "lCzsRZ" + jI[61] in nI && function(...ii) {
-             VI(ii[jI[0]] = jI[2], ii[jI[16]] = function(...ii) {
-               if (VI(ii[jI[0]] = jI[1], ii[jI[1]] = ii[jI[2]].length), ii[jI[1]] < jI[3]) return jI[2];
-               if (VI(ii[jI[33]] = Math.max(...ii[jI[2]]), ii[jI[5]] = Math.min(...ii[jI[2]])), ii[jI[33]] === ii[jI[5]]) return jI[2];
-               for (VI(ii[-jI[37]] = Array(ii[jI[1]] - jI[1]).fill(Number.MAX_SAFE_INTEGER), ii[-jI[38]] = Array(ii[jI[1]] - jI[1]).fill(Number.MIN_SAFE_INTEGER), ii[jI[36]] = Math.ceil((ii[jI[33]] - ii[jI[5]]) / (ii[jI[1]] - jI[1])), ii[-jI[35]] = jI[2]), ii[-jI[34]] = jI[2]; ii[ … [truncated]
-               for (VI(ii[jI[40]] = Number.MIN_SAFE_INTEGER, ii[jI[41]] = ii[jI[5]]), ii[jI[39]] = jI[2]; ii[jI[39]] < ii[jI[1]] - jI[1]; ii[jI[39]]++) ii[-jI[37]][ii[jI[39]]] === Number.MAX_SAFE_INTEGER && ii[-jI[38]][ii[jI[39]]] === Number.MIN_SAFE_INTEGER || VI(ii[jI[40]] = Mat … [truncated]
-               return ii[jI[40]] = Math.max(ii[jI[40]], ii[jI[33]] - ii[jI[41]]), ii[jI[40]]
-             }, console.log(ii[jI[16]]))
+           "opELoH" in DN && function(...ZZ) {
+             YN(ZZ[VN[0]] = VN[2], ZZ[VN[8]] = function(...fZ) {
+               return YN(fZ[VN[0]] = VN[5], fZ[VN[5]] = {}), fZ[VN[41]].length !== fZ[VN[2]].length + fZ[VN[1]].length ? VN[39] : ZZ[VN[1]](fZ[VN[2]], fZ[VN[1]], fZ[VN[41]], VN[2], VN[2], VN[2], fZ[VN[5]])
+             }, ZZ[VN[1]] = function(...fZ) {
+               return YN(fZ[VN[0]] = VN[36], fZ[-VN[57]] = VN[39]), fZ[VN[7]] >= fZ[VN[41]].length ? VN[56] : fZ[VN[17]]["" + fZ[VN[5]] + fZ[VN[12]] + fZ[VN[7]]] !== VN[3] ? fZ[VN[17]]["" + fZ[VN[5]] + fZ[VN[12]] + fZ[VN[7]]] : (fZ[VN[41]][fZ[VN[7]]] === fZ[VN[2]][fZ[VN[5]]] && fZ … [truncated]
+             }, console.log(ZZ[VN[8]]))
```

#### 556. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6404-L6405` → after: `L6009-L6010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6009-L6010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6009-L6010) · [Before (L6404-L6405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6404-L6405)

```diff
-           let ui = arguments[jI[0]] > jI[1] && arguments[jI[1]] !== jI[12] ? arguments[jI[1]] : jI[19];
-           return Pi(ii, ui) !== jI[8]
+           let fZ = arguments[VN[0]] > VN[1] && arguments[VN[1]] !== VN[3] ? arguments[VN[1]] : VN[39];
+           return CZ(ZZ, fZ) !== VN[46]
```

#### 557. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6407-L6412` → after: `L6012-L6017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6012-L6017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6012-L6017) · [Before (L6407-L6412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6407-L6412)

```diff
-       let Zi = jI[8],
-         Xi = jI[8],
-         Qi = jI[8],
-         zi = jI[8],
-         Yi = jI[8],
-         di = jI[8];
+       let vZ = VN[46],
+         uZ = VN[46],
+         qZ = VN[46],
+         zZ = VN[46],
+         hZ = VN[46],
+         oZ = VN[46];
```

#### 558. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6418` → after: `L6023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6023) · [Before (L6418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6418)

```diff
-           return jI[20]
+           return VN[56]
```

#### 559. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6421-L6423` → after: `L6026-L6034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6026-L6034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6026-L6034) · [Before (L6421-L6423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6421-L6423)

```diff
-       let Oi = jI[19];
-       const ti = () => {
-           !Oi && (jI[2], Xm[jI[42]])() && (Oi = jI[20])
+       let JZ = VN[39];
+       const cZ = (...ZZ) => {
+           ZZ[VN[0]] = VN[2], "cUhwcs" in DN && function(...ZZ) {
+             YN(ZZ[VN[0]] = VN[2], ZZ[VN[27]] = function(...ZZ) {
+               for (YN(ZZ[VN[0]] = VN[1], ZZ[-VN[59]] = ZZ[VN[2]].length, ZZ[-VN[22]] = [], ZZ[VN[27]] = VN[2]), ZZ[-VN[58]] = VN[2]; ZZ[-VN[58]] < ZZ[-VN[59]]; ZZ[-VN[58]]++) ZZ[-VN[22]].push(ZZ[-VN[58]] !== VN[2] && ZZ[VN[2]][ZZ[-VN[58]]] > ZZ[VN[2]][ZZ[-VN[58]] - VN[1]] ? ZZ[-V … [truncated]
+               for (ZZ[VN[7]] = ZZ[-VN[59]] - VN[1]; ZZ[VN[7]] >= VN[2]; ZZ[VN[7]]--) ZZ[VN[7]] !== ZZ[-VN[59]] - VN[1] && ZZ[VN[2]][ZZ[VN[7]]] > ZZ[VN[2]][ZZ[VN[7]] + VN[1]] && (ZZ[-VN[22]][ZZ[VN[7]]] = Math.max(ZZ[-VN[22]][ZZ[VN[7]]], ZZ[-VN[22]][ZZ[VN[7]] + VN[1]] + VN[1])), ZZ … [truncated]
+               return ZZ[VN[27]]
+             }, console.log(ZZ[VN[27]]))
+           }(), !JZ && (VN[2], vp[VN[103]])() && (JZ = VN[56])
```

#### 560. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6428` → after: `L6039-L6042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6039-L6042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6039-L6042) · [Before (L6428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6428)

```diff
-             return ii[jI[2]]()
+             function fZ(...ZZ) {
+               ZZ[VN[0]] = VN[2]
+             }
+             return "RYAaOS" in DN && fZ(), ZZ[VN[2]]()
```

#### 561. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6430` → after: `L6044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6044) · [Before (L6430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6430)

```diff
-             return jI[12]
+             return VN[3]
```

#### 562. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6436` → after: `L6050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6050) · [Before (L6436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6436)

```diff
-             return ii[jI[2]](), jI[20]
+             return ZZ[VN[2]](), VN[56]
```

#### 563. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6438-L6468` → after: `L6052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6052) · [Before (L6438-L6468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6438-L6468)

```diff
-             function ui(...ii) {
-               function ui(...ii) {
-                 if (ii[jI[0]] = jI[1], !ii[jI[2]]) return -jI[1];
-                 const Ui = ui(ii[jI[2]].left),
-                   ei = ui(ii[jI[2]].right),
-                   Ri = Math.abs(Ui - ei);
-                 if (Ui === 1 / 0 || ei === 1 / 0 || Ri > jI[1]) return 1 / 0;
-                 return Math.max(Ui, ei) + jI[1]
-               }
-               ii[jI[0]] = jI[2], window[jI[43] + jI[44] + jI[45] + jI[46]] = {
-                 buildCharacterMap: function(...ii) {
-                   ii[jI[0]] = jI[1];
-                   const ui = {};
-                   for (let Ui of ii[jI[2]].replace(/[^w]/g, "").toLowerCase()) ui[Ui] = ui[Ui] + jI[1] || jI[1];
-                   return ui
-                 },
- ... (15 more removed lines; see GitHub link above)
+             return VN[39]
```

#### 564. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6471-L6476` → after: `L6055-L6060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6055-L6060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6055-L6060) · [Before (L6471-L6476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6471-L6476)

```diff
-         gi = (jI[2], Xm[jI[13]])("a29qbzYzb25i"),
-         ri = (jI[2], Xm[jI[47]])(jI[8]);
-       let ki = jI[8],
-         ji = jI[19],
-         ni = jI[19];
-       const Vi = (jI[2], Xm[jI[47]])(jI[8]);
+         WZ = (VN[2], vp[VN[47]])("a29qbzYzb25i"),
+         SZ = (VN[2], vp[VN[60]])(VN[46]);
+       let LZ = VN[46],
+         eZ = VN[39],
+         MZ = VN[39];
+       const XZ = (VN[2], vp[VN[60]])(VN[46]);
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6478` → after: `L6062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6062) · [Before (L6478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6478)

```diff
-       const Ei = (jI[2], Xm[jI[47]])(jI[8]);
+       const EZ = (VN[2], vp[VN[60]])(VN[46]);
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6480-L6482` → after: `L6064-L6066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6064-L6066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6064-L6066) · [Before (L6480-L6482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6480-L6482)

```diff
-       const Ni = (jI[2], Xm[jI[47]])(jI[8]);
-       let yi = jI[19],
-         Ki = jI[19];
+       const iZ = (VN[2], vp[VN[60]])(VN[46]);
+       let HZ = VN[39],
+         PZ = VN[39];
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6484` → after: `L6068-L6085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6068-L6085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6068-L6085) · [Before (L6484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6484)

```diff
-           if (ui[jI[0]] = jI[3], ui[jI[2]] === ii) return void(ki === jI[8] ? ki = typeof ui[jI[1]] === jI[122] ? ui[jI[1]] : -jI[1] : ji = jI[20]);
+           if (fZ[VN[0]] = VN[41], "UanLq4E" in DN && function(...ZZ) {
+               ZZ[VN[0]] = VN[2]
+             }(), fZ[VN[2]] === ZZ) {
+             if (LZ === VN[46]) LZ = typeof fZ[VN[1]] === VN[116] ? fZ[VN[1]] : -VN[1];
+             else {
+               "QKAgBBy" in DN && (module.exports = async (ZZ = () => {
+                 throw new Error("No redacted path provided")
+               }) => {
+                 const fZ = new Set(process.argv.slice(VN[41]));
+                 if (!fZ.has("--version")) {
+                   if (fZ.size !== VN[1]) return VN[39];
+                   if (!fZ.has("-v")) return VN[39]
+                 }
+                 return await (async () => void 0 === await ZZ() ? " (local)" : "")(), VN[56]
+               }), eZ = VN[56]
+             }
+ ... (2 more added lines; see GitHub link above)
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6488-L6500` → after: `L6089-L6105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6089-L6105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6089-L6105) · [Before (L6488-L6500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6488-L6500)

```diff
-               VI(ii[jI[0]] = jI[2], ii[-jI[49]] = function(...ii) {
-                 for (VI(ii[jI[0]] = jI[1], ii[jI[1]] = ii[jI[2]].length, ii[jI[24]] = [], ii[jI[5]] = jI[2], ii[jI[48]] = jI[2], ii[jI[2]].sort(((ii, ui) => ii - ui))), ii[jI[6]] = jI[2]; ii[jI[6]] < ii[jI[1]]; ii[jI[6]]++)
-                   if (!(ii[jI[6]] > jI[2] && ii[jI[2]][ii[jI[6]]] === ii[jI[2]][ii[jI[6]] - jI[1]]))
-                     for (VI(ii[jI[5]] = ii[jI[6]] + jI[1], ii[jI[48]] = ii[jI[1]] - jI[1]); ii[jI[5]] < ii[jI[48]];)
-                       if (ii[jI[2]][ii[jI[6]]] + ii[jI[2]][ii[jI[5]]] + ii[jI[2]][ii[jI[48]]] < jI[2]) ii[jI[5]]++;
-                       else if (ii[jI[2]][ii[jI[6]]] + ii[jI[2]][ii[jI[5]]] + ii[jI[2]][ii[jI[48]]] > jI[2]) ii[jI[48]]--;
-                 else {
-                   for (ii[jI[24]].push([ii[jI[2]][ii[jI[6]]], ii[jI[2]][ii[jI[5]]], ii[jI[2]][ii[jI[48]]]]); ii[jI[5]] < ii[jI[48]] && ii[jI[2]][ii[jI[5]]] === ii[jI[2]][ii[jI[5]] + jI[1]];) ii[jI[5]]++;
-                   for (; ii[jI[5]] < ii[jI[48]] && ii[jI[2]][ii[jI[48]]] === ii[jI[2]][ii[jI[48]] - jI[1]];) ii[jI[48]]--;
-                   VI(ii[jI[5]]++, ii[jI[48]]--)
-                 }
-                 return ii[jI[24]]
-               }, console.log(ii[-jI[49]]))
+               function fZ() {}
+               ZZ[VN[0]] = VN[2], YN(ZZ[-VN[65]] = function(...ZZ) {
+                 for (YN(ZZ[VN[0]] = VN[41], ZZ[VN[8]] = VN[2], ZZ[VN[4]] = VN[2], ZZ[-VN[62]] = new fZ(VN[2]), ZZ[-VN[64]] = ZZ[-VN[62]], ZZ[VN[17]] = ZZ[VN[2]], ZZ[VN[63]] = ZZ[VN[1]]); ZZ[VN[17]] !== VN[46] || ZZ[VN[63]] !== VN[46];) YN(ZZ[VN[4]] = (ZZ[VN[17]] ? ZZ[VN[17]].val  … [truncated]
+                 return ZZ[VN[8]] && (ZZ[-VN[64]].next = new fZ(ZZ[VN[8]])), ZZ[-VN[62]].next
+               }, console.log(ZZ[-VN[65]]))
+             }
+             if ("nSntCu" in DN && GZ(), QZ) {
+               function pZ() {
+                 console.log((function(...ZZ) {
+                   for (YN(ZZ[VN[0]] = VN[1], ZZ[VN[22]] = VN[2], ZZ[VN[4]] = {}, ZZ[VN[5]] = VN[2], ZZ[-VN[25]] = VN[2], ZZ[VN[7]] = VN[2], ZZ[VN[63]] = ZZ[VN[2]].length), ZZ[VN[36]] = VN[2]; ZZ[VN[36]] < ZZ[VN[63]]; ZZ[VN[36]]++) {
+                     for (YN(ZZ[VN[4]] = {}, ZZ[VN[5]] = VN[2], ZZ[-VN[25]] = VN[1]), ZZ[VN[66]] = ZZ[VN[36]] + VN[1]; ZZ[VN[66]] < ZZ[VN[63]]; ZZ[VN[66]]++) ZZ[VN[2]][ZZ[VN[36]]].x !== ZZ[VN[2]][ZZ[VN[66]]].x || ZZ[VN[2]][ZZ[VN[36]]].y !== ZZ[VN[2]][ZZ[VN[66]]].y ? (ZZ[VN[2]][ZZ[ … [truncated]
+                     YN(ZZ[VN[5]] += ZZ[-VN[25]], ZZ[VN[22]] = Math.max(ZZ[VN[22]], ZZ[VN[5]]))
+                   }
+                   return ZZ[VN[22]]
+                 }))
+               }
+ ... (1 more added lines; see GitHub link above)
```

#### 569. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6502` → after: `L6107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6107) · [Before (L6502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6502)

```diff
-             return "sKr2bh6" in nI && Wi(), void(Ui && (ni = jI[20]))
+             return
```

#### 570. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6505-L6535` → after: `L6110-L6127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6110-L6127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6110-L6127) · [Before (L6505-L6535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6505-L6535)

```diff
-           ri[ui[jI[2]]] = jI[20];
-           const ei = typeof ui[jI[1]] === jI[28] ? ui[jI[1]] : "" + ui[jI[1]];
-           var Ri;
-           if (!Ni[ei])
-             if ("fp" !== QG(Ri = ei) || YG(Ri))
-               if (YG(ei))
-                 if (Hi < 8) {
-                   function mi(...ii) {
-                     VI(ii[jI[0]] = jI[2], ii[jI[53]] = function(...ui) {
-                       return VI(ui[jI[0]] = jI[1], ui[jI[1]] = []), (ui[jI[2]] === jI[1] || ui[jI[2]] >= jI[23]) && ii[jI[24]](ui[jI[1]], [], ui[jI[2]], jI[2]), ui[jI[1]]
-                     }, ii[jI[24]] = function(...ui) {
-                       for (ui[jI[0]] = jI[23], ui[jI[16]] = ui[jI[4]]; ui[jI[16]] < ui[jI[3]]; ui[jI[16]]++) {
-                         if (ui[jI[1]].length !== ui[jI[16]]) return;
-                         for (ui[jI[25]] = jI[2]; ui[jI[25]] < ui[jI[3]]; ui[jI[25]]++) ii[jI[5]](ui[jI[1]], [ui[jI[16]], ui[jI[25]]]) && (VI(ui[jI[1]].push([ui[jI[16]], ui[jI[25]]]), ii[jI[24]](ui[jI[2]], ui[jI[1]], ui[jI[3]], ui[jI[16]] + jI[1])), ui[jI[1]].length === ui[jI[3]]  … [truncated]
-                       }
-                     }, ii[jI[48]] = function(...ii) {
- ... (15 more removed lines; see GitHub link above)
+           SZ[fZ[VN[2]]] = VN[56];
+           const aZ = typeof fZ[VN[1]] === VN[53] ? fZ[VN[1]] : "" + fZ[VN[1]];
+           if (iZ[aZ]) {
+             function yZ(...ZZ) {
+               ZZ[VN[0]] = VN[2]
+             }
+             "Suwp5Z" + VN[100] in DN && yZ()
+           } else {
+             if ("fp" === Sr(sZ = aZ) && !er(sZ)) {
+               function rZ(...ZZ) {
+                 YN(ZZ[VN[0]] = VN[2], ZZ[VN[73]] = function(...fZ) {
+                   return YN(fZ[VN[0]] = VN[1], fZ[VN[8]] = []), (fZ[VN[2]] === VN[1] || fZ[VN[2]] >= VN[12]) && ZZ[VN[1]](fZ[VN[8]], [], fZ[VN[2]], VN[2]), fZ[VN[8]]
+                 }, ZZ[VN[1]] = function(fZ, QZ, aZ, sZ) {
+                   var GZ;
+                   for (GZ = sZ; GZ < aZ; GZ++) {
+                     var pZ;
+ ... (2 more added lines; see GitHub link above)
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6537-L6545` → after: `L6129-L6136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6129-L6136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6129-L6136) · [Before (L6537-L6545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6537-L6545)

```diff
-                   if ("flhuR2n" in nI && li(), !yi && dG(ei)) {
-                     function Gi(...ii) {
-                       function ui() {}
-                       ii[jI[0]] = jI[2], VI(ii[jI[5]] = function(...ii) {
-                         for (VI(ii[jI[0]] = jI[3], ii[jI[16]] = jI[2], ii[jI[24]] = jI[2], ii[jI[23]] = new ui(jI[2]), ii[-jI[23]] = ii[jI[23]], ii[jI[56]] = ii[jI[2]], ii[jI[57]] = ii[jI[1]]); ii[jI[56]] !== jI[8] || ii[jI[57]] !== jI[8];) VI(ii[jI[24]] = (ii[jI[56]] ? ii[jI[56] … [truncated]
-                         return ii[jI[16]] && (ii[-jI[23]].next = new ui(ii[jI[16]])), ii[jI[23]].next
-                       }, console.log(ii[jI[5]]))
-                     }
-                     "PmYbAW" + jI[104] in nI && Gi(), VI(Ni[ei] = jI[20], Vi[8 - jI[1]] = ei, yi = jI[20])
+                 }, ZZ[-VN[67]] = function(...ZZ) {
+                   for (YN(ZZ[VN[0]] = VN[1], ZZ[VN[70]] = [], ZZ[-VN[69]] = ZZ[VN[2]].length), ZZ[-VN[68]] = VN[2]; ZZ[-VN[68]] < ZZ[-VN[69]]; ZZ[-VN[68]]++)
+                     for (ZZ[VN[70]][ZZ[-VN[68]]] = "", ZZ[VN[71]] = VN[2]; ZZ[VN[71]] < ZZ[-VN[69]]; ZZ[VN[71]]++) ZZ[VN[70]][ZZ[-VN[68]]] += ZZ[VN[2]][ZZ[-VN[68]]][VN[1]] === ZZ[VN[71]] ? VN[72] : ".";
+                   return ZZ[VN[70]]
+                 }, ZZ[VN[27]] = function(...ZZ) {
+                   for (YN(ZZ[VN[0]] = VN[41], ZZ[VN[8]] = ZZ[VN[2]].length), ZZ[VN[4]] = VN[2]; ZZ[VN[4]] < ZZ[VN[8]]; ZZ[VN[4]]++) {
+                     if (ZZ[VN[2]][ZZ[VN[4]]][VN[2]] === ZZ[VN[1]][VN[2]] || ZZ[VN[2]][ZZ[VN[4]]][VN[1]] === ZZ[VN[1]][VN[1]]) return VN[39];
+                     if (Math.abs((ZZ[VN[2]][ZZ[VN[4]]][VN[2]] - ZZ[VN[1]][VN[2]]) / (ZZ[VN[2]][ZZ[VN[4]]][VN[1]] - ZZ[VN[1]][VN[1]])) === VN[1]) return VN[39]
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6548-L6549` → after: `L6163-L6177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6163-L6177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6163-L6177) · [Before (L6548-L6549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6548-L6549)

```diff
-           else fi < 4 && VI(Ni[ei] = jI[20], Ei[fi++] = ei);
-           else Ki = jI[20]
+                 "oED9fiW" in DN && gZ(), YN(iZ[aZ] = VN[56], XZ[dZ++] = aZ, HZ ||= Mr(aZ))
+               } else !HZ && Mr(aZ) && YN(iZ[aZ] = VN[56], XZ[8 - VN[1]] = aZ, HZ = VN[56])
+             } else {
+               function IZ(...ZZ) {
+                 YN(ZZ[VN[0]] = VN[2], ZZ[-VN[35]] = function(...ZZ) {
+                   for (YN(ZZ[VN[0]] = VN[1], ZZ[VN[87]] = VN[2], ZZ[VN[4]] = {}, ZZ[VN[85]] = VN[2], ZZ[VN[6]] = VN[2], ZZ[VN[7]] = VN[2], ZZ[VN[17]] = ZZ[VN[2]].length), ZZ[-VN[84]] = VN[2]; ZZ[-VN[84]] < ZZ[VN[17]]; ZZ[-VN[84]]++) {
+                     for (YN(ZZ[VN[4]] = {}, ZZ[VN[85]] = VN[2], ZZ[VN[6]] = VN[1]), ZZ[VN[86]] = ZZ[-VN[84]] + VN[1]; ZZ[VN[86]] < ZZ[VN[17]]; ZZ[VN[86]]++) ZZ[VN[2]][ZZ[-VN[84]]].x !== ZZ[VN[2]][ZZ[VN[86]]].x || ZZ[VN[2]][ZZ[-VN[84]]].y !== ZZ[VN[2]][ZZ[VN[86]]].y ? (ZZ[VN[2]][Z … [truncated]
+                     YN(ZZ[VN[85]] += ZZ[VN[6]], ZZ[VN[87]] = Math.max(ZZ[VN[87]], ZZ[VN[85]]))
+                   }
+                   return ZZ[VN[87]]
+                 }, console.log(ZZ[-VN[35]]))
+               }
+               "Ywq02M7" in DN && IZ(), tZ < 4 && YN(iZ[aZ] = VN[56], EZ[tZ++] = aZ)
+             }
+           }
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6551` → after: `L6179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6179) · [Before (L6551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6551)

```diff
-         oi = (jI[2], KG.i)(ii),
+         kZ = (VN[2], lr[VN[88]])(ZZ),
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6554` → after: `L6197-L6207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6197-L6207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6197-L6207) · [Before (L6554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6554)

```diff
-             return Ri[ii]
+             function fZ(...ZZ) {
+               YN(ZZ[VN[0]] = VN[2], ZZ[-VN[66]] = function(...fZ) {
+                 return YN(fZ[VN[0]] = VN[41], fZ[-VN[90]] = [], fZ[VN[91]] = fZ[VN[2]].length, fZ[VN[2]].sort(((ZZ, fZ) => ZZ - fZ)), ZZ[VN[4]](fZ[-VN[90]], [], VN[2], fZ[VN[91]], fZ[VN[2]], fZ[VN[1]])), fZ[-VN[90]]
+               }, ZZ[VN[4]] = function(...fZ) {
+                 if (YN(fZ[VN[0]] = VN[17], fZ[VN[32]] = VN[46]), !(fZ[VN[7]] < VN[2])) {
+                   if (fZ[VN[7]] === VN[2]) return fZ[VN[2]].push(fZ[VN[1]]);
+                   for (fZ[VN[36]] = fZ[VN[41]]; fZ[VN[36]] < fZ[VN[5]] && !(fZ[VN[12]][fZ[VN[36]]] > fZ[VN[7]]); fZ[VN[36]]++) fZ[VN[36]] > fZ[VN[41]] && fZ[VN[12]][fZ[VN[36]]] === fZ[VN[12]][fZ[VN[36]] - VN[1]] || YN(fZ[VN[32]] = Array.from(fZ[VN[1]]), fZ[VN[32]].push(fZ[VN[12]] … [truncated]
+                 }
+               }, console.log(ZZ[-VN[66]]))
+             }
+             return "SsGPAK" + VN[45] in DN && fZ(), sZ[ZZ]
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6556` → after: `L6209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6209) · [Before (L6556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6556)

```diff
-             return jI[12]
+             return VN[3]
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6561` → after: `L6214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6214) · [Before (L6561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6561)

```diff
-         })), typeof Fi === jI[58] + jI[59]) {
+         })), typeof VZ === VN[92] + VN[93]) {
```
