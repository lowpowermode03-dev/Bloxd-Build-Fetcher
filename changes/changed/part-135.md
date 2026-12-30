# Changed — Bundle Modifications Report (Part 135 / 140)

- **Updated at**: `2026-12-30T17:35 JST`
- **Part**: `135 / 140` (**429** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 134](part-134.md) · [Part 136 →](part-136.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (49qi7v.a32b8f7a → damc28.c01b215b · continued)

- **File**: `bundles/bloxd.io/main.js` (2297 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 31. `bundles/bloxd.io/main.js` (Changed code · before: `L367` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L367) · [Before (L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L367)

```diff
-             enabledDebugFeatures: null !== (eK = XK.f.getItem("enabledDebugFeatures")) && void 0 !== eK ? eK : {},
+             enabledDebugFeatures: null !== (uw = vw.k.getItem("enabledDebugFeatures")) && void 0 !== uw ? uw : {},
```

#### 32. `bundles/bloxd.io/main.js` (Changed code · before: `L382-L385` → after: `L382-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L382-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L382-L385) · [Before (L382-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L382-L385)

```diff
-               useProfanityFilter: null === (oK = XK.f.getItem("UseProfanityFilter")) || void 0 === oK || oK,
-               showChat: null === (FK = XK.f.getItem("showChat")) || void 0 === FK || FK,
-               showNewItemIndicator: null === (ZK = XK.f.getItem("showNewItemIndicator")) || void 0 === ZK || ZK,
-               showFriendOnlineToasts: null === (xK = XK.f.getItem("showFriendOnlineToasts")) || void 0 === xK || xK,
+               useProfanityFilter: null === (rw = vw.k.getItem("UseProfanityFilter")) || void 0 === rw || rw,
+               showChat: null === (lw = vw.k.getItem("showChat")) || void 0 === lw || lw,
+               showNewItemIndicator: null === (kw = vw.k.getItem("showNewItemIndicator")) || void 0 === kw || kw,
+               showFriendOnlineToasts: null === (Qw = vw.k.getItem("showFriendOnlineToasts")) || void 0 === Qw || Qw,
```

#### 33. `bundles/bloxd.io/main.js` (Changed code · before: `L388-L389` → after: `L388-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L388-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L388-L389) · [Before (L388-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L388-L389)

```diff
-                 const wK = XK.f.getItem("friendRequestNotifications");
-                 return null !== (KK = HK.e.find((KK => KK === wK))) && void 0 !== KK ? KK : "toastAndTray"
+                 const dw = vw.k.getItem("friendRequestNotifications");
+                 return null !== (ww = fw.d.find((ww => ww === dw))) && void 0 !== ww ? ww : "toastAndTray"
```

#### 34. `bundles/bloxd.io/main.js` (Changed code · before: `L391-L395` → after: `L391-L395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L391-L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L391-L395) · [Before (L391-L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L391-L395)

```diff
-               touchscreenSensitivity: null !== (yK = XK.f.getItem("touchscreenSensitivity")) && void 0 !== yK ? yK : 150,
-               mouseSensitivity: null !== (zK = XK.f.getItem("mouseSensitivity")) && void 0 !== zK ? zK : 15,
-               showCoordinates: null !== (SK = XK.f.getItem("showCoordinates")) && void 0 !== SK && SK,
-               showChunkCoordinates: null !== (mK = XK.f.getItem("showChunkCoordinates")) && void 0 !== mK && mK,
-               showFPS: null !== (TK = XK.f.getItem("showFPS")) && void 0 !== TK && TK,
+               touchscreenSensitivity: null !== (Rw = vw.k.getItem("touchscreenSensitivity")) && void 0 !== Rw ? Rw : 150,
+               mouseSensitivity: null !== (zw = vw.k.getItem("mouseSensitivity")) && void 0 !== zw ? zw : 15,
+               showCoordinates: null !== (ew = vw.k.getItem("showCoordinates")) && void 0 !== ew && ew,
+               showChunkCoordinates: null !== (Gw = vw.k.getItem("showChunkCoordinates")) && void 0 !== Gw && Gw,
+               showFPS: null !== (Fw = vw.k.getItem("showFPS")) && void 0 !== Fw && Fw,
```

#### 35. `bundles/bloxd.io/main.js` (Changed code · before: `L397-L398` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L397-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L397-L398) · [Before (L397-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L397-L398)

```diff
-                 const KK = XK.f.getItem("hudInfoPosition");
-                 return null === KK || aK.Wb.includes(KK) ? KK : (console.warn("Dropping stored stats position", KK), XK.f.removeItem("hudInfoPosition"), null)
+                 const ww = vw.k.getItem("hudInfoPosition");
+                 return null === ww || Kw.Yb.includes(ww) ? ww : (console.warn("Dropping stored stats position", ww), vw.k.removeItem("hudInfoPosition"), null)
```

#### 36. `bundles/bloxd.io/main.js` (Changed code · before: `L400-L413` → after: `L400-L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L400-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L400-L413) · [Before (L400-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L400-L413)

```diff
-               disableBunnyHopping: null !== (GK = XK.f.getItem("disableBunnyHopping")) && void 0 !== GK && GK,
-               disableTexAtlas: null !== (EK = XK.f.getItem("disableTexAtlas")) && void 0 !== EK && EK,
-               disableFullscreen: null !== (kK = XK.f.getItem("disableFullscreen")) && void 0 !== kK && kK,
-               ezBridging: null === (lK = XK.f.getItem("ezBridging")) || void 0 === lK || lK,
-               ezTowering: null === (nK = XK.f.getItem("ezTowering")) || void 0 === nK || nK,
-               crouchIsToggle: null !== (BK = XK.f.getItem("crouchIsToggle")) && void 0 !== BK && BK,
-               vibration: null === (Kw = XK.f.getItem("vibration")) || void 0 === Kw || Kw,
-               hideUiIsToggle: null !== (ww = XK.f.getItem("hideUiIsToggle")) && void 0 !== ww && ww,
-               enableLighting: null !== (iw = XK.f.getItem("enableLighting")) && void 0 !== iw && iw,
-               showFog: null !== (pw = XK.f.getItem("showFog")) && void 0 !== pw && pw,
-               fogChunkDistance: null !== (aw = XK.f.getItem("fogChunkDistance")) && void 0 !== aw ? aw : 2,
-               disableBobbing: null === (Aw = XK.f.getItem("disableBobbing")) || void 0 === Aw || Aw,
-               disableAmbientOcclusion: null !== (Xw = XK.f.getItem("disableAmbientOcclusion")) && void 0 !== Xw && Xw,
-               ambientLightIntensity: null !== (Vw = XK.f.getItem("ambientLightIntensity")) && void 0 !== Vw ? Vw : .5,
+               disableBunnyHopping: null !== (Zw = vw.k.getItem("disableBunnyHopping")) && void 0 !== Zw && Zw,
+               disableTexAtlas: null !== (Xw = vw.k.getItem("disableTexAtlas")) && void 0 !== Xw && Xw,
+               disableFullscreen: null !== (Bw = vw.k.getItem("disableFullscreen")) && void 0 !== Bw && Bw,
+               ezBridging: null === (Lw = vw.k.getItem("ezBridging")) || void 0 === Lw || Lw,
+               ezTowering: null === (gw = vw.k.getItem("ezTowering")) || void 0 === gw || gw,
+               crouchIsToggle: null !== (wd = vw.k.getItem("crouchIsToggle")) && void 0 !== wd && wd,
+               vibration: null === (dd = vw.k.getItem("vibration")) || void 0 === dd || dd,
+               hideUiIsToggle: null !== (xd = vw.k.getItem("hideUiIsToggle")) && void 0 !== xd && xd,
+               enableLighting: null !== (sd = vw.k.getItem("enableLighting")) && void 0 !== sd && sd,
+               showFog: null !== (Kd = vw.k.getItem("showFog")) && void 0 !== Kd && Kd,
+               fogChunkDistance: null !== (od = vw.k.getItem("fogChunkDistance")) && void 0 !== od ? od : 2,
+               disableBobbing: null === (vd = vw.k.getItem("disableBobbing")) || void 0 === vd || vd,
+               disableAmbientOcclusion: null !== (Od = vw.k.getItem("disableAmbientOcclusion")) && void 0 !== Od && Od,
+               ambientLightIntensity: null !== (Wd = vw.k.getItem("ambientLightIntensity")) && void 0 !== Wd ? Wd : .5,
```

#### 37. `bundles/bloxd.io/main.js` (Changed code · before: `L417-L430` → after: `L417-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L417-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L417-L430) · [Before (L417-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L417-L430)

```diff
-               useWebGpu: "setting" !== (0, YK.l)() && (null !== (rw = XK.f.getItem(aK.Xc)) && void 0 !== rw ? rw : bw),
-               pixelScale: null !== (Qw = XK.f.getItem("pixelScale")) && void 0 !== Qw ? Qw : (0, vK.getDeviceDefaultPixelScale)(),
-               pixelSmoothing: null === (Ww = XK.f.getItem("pixelSmoothing")) || void 0 === Ww || Ww,
-               uiSize: null !== (Uw = XK.f.getItem("uiSize")) && void 0 !== Uw ? Uw : 1,
-               showChunkBorders: null !== (vw = XK.f.getItem("showChunkBorders")) && void 0 !== vw && vw,
-               showWeaponRaycasts: null !== (sw = XK.f.getItem("showWeaponRaycasts")) && void 0 !== sw && sw,
-               hideNametags: null !== (jw = XK.f.getItem("hideNametags")) && void 0 !== jw && jw,
-               chunkFadeIn: null === (tw = XK.f.getItem("chunkFadeIn")) || void 0 === tw || tw,
-               enableClipping: null !== (Rw = XK.f.getItem("enableClipping")) && void 0 !== Rw && Rw,
-               clipDurationSeconds: null !== (Pw = XK.f.getItem("clipDurationSeconds")) && void 0 !== Pw ? Pw : hK.f,
-               showSoundDirections: null !== (uw = XK.f.getItem("showSoundDirections")) && void 0 !== uw && uw,
-               showTeamSymbols: null !== (Yw = XK.f.getItem("showTeamSymbols")) && void 0 !== Yw && Yw,
-               legacyNavigationBar: null !== (qw = XK.f.getItem("legacyNavigationBar")) && void 0 !== qw && qw,
-               experimentalNewHud: null !== (gw = XK.f.getItem("experimentalNewHud")) && void 0 !== gw && gw,
+               useWebGpu: "setting" !== (0, Iw.h)() && (null !== (Sd = vw.k.getItem(Kw.gd)) && void 0 !== Sd ? Sd : pd),
+               pixelScale: null !== (Cd = vw.k.getItem("pixelScale")) && void 0 !== Cd ? Cd : (0, bw.getDeviceDefaultPixelScale)(),
+               pixelSmoothing: null === (Hd = vw.k.getItem("pixelSmoothing")) || void 0 === Hd || Hd,
+               uiSize: null !== (bd = vw.k.getItem("uiSize")) && void 0 !== bd ? bd : 1,
+               showChunkBorders: null !== (md = vw.k.getItem("showChunkBorders")) && void 0 !== md && md,
+               showWeaponRaycasts: null !== (Dd = vw.k.getItem("showWeaponRaycasts")) && void 0 !== Dd && Dd,
+               hideNametags: null !== (Yd = vw.k.getItem("hideNametags")) && void 0 !== Yd && Yd,
+               chunkFadeIn: null === (td = vw.k.getItem("chunkFadeIn")) || void 0 === td || td,
+               enableClipping: null !== (cd = vw.k.getItem("enableClipping")) && void 0 !== cd && cd,
+               clipDurationSeconds: null !== (Md = vw.k.getItem("clipDurationSeconds")) && void 0 !== Md ? Md : Jw.g,
+               showSoundDirections: null !== (nd = vw.k.getItem("showSoundDirections")) && void 0 !== nd && nd,
+               showTeamSymbols: null !== (Vd = vw.k.getItem("showTeamSymbols")) && void 0 !== Vd && Vd,
+               legacyNavigationBar: null !== (Id = vw.k.getItem("legacyNavigationBar")) && void 0 !== Id && Id,
+               experimentalNewHud: null !== (Nd = vw.k.getItem("experimentalNewHud")) && void 0 !== Nd && Nd,
```

#### 38. `bundles/bloxd.io/main.js` (Changed code · before: `L432` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L432) · [Before (L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L432)

```diff
-                 const KK = XK.f.getItem(dK);
+                 const ww = vw.k.getItem(hw);
```

#### 39. `bundles/bloxd.io/main.js` (Changed code · before: `L443` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L443) · [Before (L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L443)

```diff
-                     return [iK, null !== (wK = XK.f.getItem(iK)) && void 0 !== wK ? wK : pK]
+                     return [xw, null !== (dw = vw.k.getItem(xw)) && void 0 !== dw ? dw : sw]
```

#### 40. `bundles/bloxd.io/main.js` (Changed code · before: `L445` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L445) · [Before (L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L445)

```diff
-                 return wK.cameraFOVPortrait = (0, JK.g)(), aK.ic.includes(wK.joystickMode) || (console.warn("Dropping stored joystick mode", wK.joystickMode), XK.f.removeItem("joystickMode"), wK.joystickMode = KK.joystickMode), wK
+                 return dw.cameraFOVPortrait = (0, aw.l)(), Kw.ec.includes(dw.joystickMode) || (console.warn("Dropping stored joystick mode", dw.joystickMode), vw.k.removeItem("joystickMode"), dw.joystickMode = ww.joystickMode), dw
```

#### 41. `bundles/bloxd.io/main.js` (Changed code · before: `L453` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L453) · [Before (L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L453)

```diff
-             const iK = null !== (wK = XK.f.getItem(RK.c)) && void 0 !== wK ? wK : (0, sK.f)();
+             const xw = null !== (dw = vw.k.getItem(tw.b)) && void 0 !== dw ? dw : (0, mw.k)();
```

#### 42. `bundles/bloxd.io/main.js` (Changed code · before: `L463` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L463) · [Before (L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L463)

```diff
-             return null !== XK.f.getItem(RK.c)
+             return null !== vw.k.getItem(tw.b)
```

#### 43. `bundles/bloxd.io/main.js` (Changed code · before: `L469` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L469) · [Before (L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L469)

```diff
-               for (const wK in KK) pK.m.OU(`appManagerUpdated|${wK}`, KK[wK])
+               for (const dw in ww) sw.m.Mb(`appManagerUpdated|${dw}`, ww[dw])
```

#### 44. `bundles/bloxd.io/main.js` (Changed code · before: `L483` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L483) · [Before (L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L483)

```diff
-               for (const aK in KK)(0, AK.Vc)(Dw[aK], KK[aK]) || (wK[aK] = KK[aK], iK = !0);
+               for (const Kw in ww)(0, ow.Zc)(Ud[Kw], ww[Kw]) || (dw[Kw] = ww[Kw], xw = !0);
```

#### 45. `bundles/bloxd.io/main.js` (Changed code · before: `L490-L491` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L490-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L490-L491) · [Before (L490-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L490-L491)

```diff
-                 if (XK.f.setItem("UseProfanityFilter", KK.useProfanityFilter), XK.f.setItem("showChat", KK.showChat), XK.f.setItem("showNewItemIndicator", KK.showNewItemIndicator), XK.f.setItem("showFriendOnlineToasts", KK.showFriendOnlineToasts), XK.f.setItem("friendRequestNotif … [truncated]
-                   if (KK.useWebGpu && (0, uK.f)(), Cw = KK.useWebGpu === LK.j && KK.useWebGpu === (LK.j && null === Hw()), Cw) XK.f.removeItem(aK.Xc), (0, qK.b)();
+                 if (vw.k.setItem("UseProfanityFilter", ww.useProfanityFilter), vw.k.setItem("showChat", ww.showChat), vw.k.setItem("showNewItemIndicator", ww.showNewItemIndicator), vw.k.setItem("showFriendOnlineToasts", ww.showFriendOnlineToasts), vw.k.setItem("friendRequestNotif … [truncated]
+                   if (ww.useWebGpu && (0, Vw.c)(), Td = ww.useWebGpu === Ew.l && ww.useWebGpu === (Ew.l && null === Ed()), Td) vw.k.removeItem(Kw.gd), (0, Nw.d)();
```

#### 46. `bundles/bloxd.io/main.js` (Changed code · before: `L493-L494` → after: `L493-L494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L493-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L493-L494) · [Before (L493-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L493-L494)

```diff
-                     XK.f.setItem(aK.Xc, KK.useWebGpu) || KK.useWebGpu || (0, uK.e)("setting"), (0, qK.f)(KK.useWebGpu, this.webGpuSettingWriter, Hw())
-                   } XK.f.setItem("pixelScale", KK.pixelScale), XK.f.setItem("pixelSmoothing", KK.pixelSmoothing), XK.f.setItem("uiSize", KK.uiSize), XK.f.setItem("showChunkBorders", KK.showChunkBorders), XK.f.setItem("showWeaponRaycasts", KK.showWeaponRaycasts), XK.f.setItem("hid … [truncated]
+                     vw.k.setItem(Kw.gd, ww.useWebGpu) || ww.useWebGpu || (0, Vw.b)("setting"), (0, Nw.h)(ww.useWebGpu, this.webGpuSettingWriter, Ed())
+                   } vw.k.setItem("pixelScale", ww.pixelScale), vw.k.setItem("pixelSmoothing", ww.pixelSmoothing), vw.k.setItem("uiSize", ww.uiSize), vw.k.setItem("showChunkBorders", ww.showChunkBorders), vw.k.setItem("showWeaponRaycasts", ww.showWeaponRaycasts), vw.k.setItem("hid … [truncated]
```

#### 47. `bundles/bloxd.io/main.js` (Changed code · before: `L497-L500` → after: `L497-L500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L497-L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L497-L500) · [Before (L497-L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L497-L500)

```diff
-                       pK = (0, JK.c)(),
-                       aK = (0, JK.l)();
-                     for (const AK of Object.keys(iK)) KK[AK] !== wK[AK] && "cameraFOVPortrait" !== AK && (KK[AK] === iK[AK] ? XK.f.removeItem(AK) : XK.f.setItem(AK, KK[AK]));
-                     (0, JK.o)(KK, wK, pK, aK)
+                       sw = (0, aw.d)(),
+                       Kw = (0, aw.p)();
+                     for (const ow of Object.keys(xw)) ww[ow] !== dw[ow] && "cameraFOVPortrait" !== ow && (ww[ow] === xw[ow] ? vw.k.removeItem(ow) : vw.k.setItem(ow, ww[ow]));
+                     (0, aw.s)(ww, dw, sw, Kw)
```

#### 48. `bundles/bloxd.io/main.js` (Changed code · before: `L504` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L504) · [Before (L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L504)

```diff
-               void 0 !== wK.soundVolume && XK.f.setItem("soundVol", wK.soundVolume), void 0 !== wK.musicVolume && XK.f.setItem("musicVol", wK.musicVolume), void 0 !== wK.showDistantNametags && XK.f.setItem("showDistantNametags", wK.showDistantNametags), void 0 !== wK.enabledDebug … [truncated]
+               void 0 !== dw.soundVolume && vw.k.setItem("soundVol", dw.soundVolume), void 0 !== dw.musicVolume && vw.k.setItem("musicVol", dw.musicVolume), void 0 !== dw.showDistantNametags && vw.k.setItem("showDistantNametags", dw.showDistantNametags), void 0 !== dw.enabledDebug … [truncated]
```

#### 49. `bundles/bloxd.io/main.js` (Changed code · before: `L526` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L526) · [Before (L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L526)

```diff
-               return Mw() ? Dw.clientEscMenuOptions.antiAliasing : null !== (wK = (0, sK.c)(KK)) && void 0 !== wK ? wK : (0, sK.f)()
+               return Ad() ? Ud.clientEscMenuOptions.antiAliasing : null !== (dw = (0, mw.d)(ww)) && void 0 !== dw ? dw : (0, mw.k)()
```

#### 50. `bundles/bloxd.io/main.js` (Changed code · before: `L529` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L529) · [Before (L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L529)

```diff
-               (0, sK.e)(KK);
+               (0, mw.h)(ww);
```

#### 51. `bundles/bloxd.io/main.js` (Changed code · before: `L531` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L531) · [Before (L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L531)

```diff
-               if (Mw() || (iK = null !== wK && void 0 !== wK ? wK : (0, sK.f)()), iK !== Dw.clientEscMenuOptions.antiAliasing) {
+               if (Ad() || (xw = null !== dw && void 0 !== dw ? dw : (0, mw.k)()), xw !== Ud.clientEscMenuOptions.antiAliasing) {
```

#### 52. `bundles/bloxd.io/main.js` (Changed code · before: `L554` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L554) · [Before (L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L554)

```diff
-               let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, cK.l)(),
+               let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Mw.j)(),
```

#### 53. `bundles/bloxd.io/main.js` (Changed code · before: `L557-L558` → after: `L557-L558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L557-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L557-L558) · [Before (L557-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L557-L558)

```diff
-               const pK = (0, cK.A)(KK, wK, iK) || (0, uK.e)("loss");
-               return (0, cK.E)() && !0 === XK.f.getItem(aK.Xc) && (XK.f.removeItem(aK.Xc), (0, qK.b)()), pK
+               const sw = (0, Mw.u)(ww, dw, xw) || (0, Vw.b)("loss");
+               return (0, Mw.z)() && !0 === vw.k.getItem(Kw.gd) && (vw.k.removeItem(Kw.gd), (0, Nw.d)()), sw
```

#### 54. `bundles/bloxd.io/main.js` (Changed code · before: `L561` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L561) · [Before (L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L561)

```diff
-               (0, PK.e)(KK) && (0, cK.E)() && Cw && Dw.clientEscMenuOptions.useWebGpu && (Nw = Hw(), this.setEscMenuOptionsUnstored({
+               (0, nw.d)(ww) && (0, Mw.z)() && Td && Ud.clientEscMenuOptions.useWebGpu && (Jd = Ed(), this.setEscMenuOptionsUnstored({
```

#### 55. `bundles/bloxd.io/main.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L566) · [Before (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L566)

```diff
-               return (0, cK.N)() || null !== hw() || (0, tK.c)() || (0, jK.d)()
+               return (0, Mw.F)() || null !== fd() || (0, Yw.d)() || (0, Dw.c)()
```

#### 56. `bundles/bloxd.io/main.js` (Changed code · before: `L569` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L569) · [Before (L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L569)

```diff
-               return (0, cK.E)()
+               return (0, Mw.z)()
```

#### 57. `bundles/bloxd.io/main.js` (Changed code · before: `L572` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L572) · [Before (L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L572)

```diff
-               return Cw ? Nw : null
+               return Td ? Jd : null
```

#### 58. `bundles/bloxd.io/main.js` (Changed code · before: `L575` → after: `L575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L575) · [Before (L575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L575)

```diff
-               !0 === XK.f.getItem(gK.L) && (0, vK.hasUsableWebGpuAdapter)()
+               !0 === vw.k.getItem(Pw.I) && (0, bw.hasUsableWebGpuAdapter)()
```

#### 59. `bundles/bloxd.io/main.js` (Changed code · before: `L621-L623` → after: `L621-L623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L621-L623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L621-L623) · [Before (L621-L623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L621-L623)

```diff
-             b: () => VK,
-             f: () => AK,
-             j: () => WK,
+             d: () => Ow,
+             g: () => ow,
+             i: () => Cw,
```

#### 60. `bundles/bloxd.io/main.js` (Changed code · before: `L625` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L625) · [Before (L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L625)

```diff
-             o: () => UK
+             q: () => Hw
```

#### 61. `bundles/bloxd.io/main.js` (Changed code · before: `L627` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L627) · [Before (L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L627)

```diff
-           var pK = iK(31),
+           var sw = xw(26),
```

#### 62. `bundles/bloxd.io/main.js` (Changed code · before: `L637` → after: `L637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L637) · [Before (L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L637)

```diff
-               super(...arguments), this.rR = !1, this.jR = [], this.bR = {}
+               super(...arguments), this.zD = !1, this.eD = [], this.VY = {}
```

#### 63. `bundles/bloxd.io/main.js` (Changed code · before: `L641` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L641) · [Before (L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L641)

```diff
-               this.rR || !iK ? this.emit(KK, wK) : this.jR.push({
+               this.zD || !xw ? this.emit(ww, dw) : this.eD.push({
```

#### 64. `bundles/bloxd.io/main.js` (Changed code · before: `L648-L649` → after: `L648-L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L648-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L648-L649) · [Before (L648-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L648-L649)

```diff
-               const pK = this.yR(KK, wK);
-               return this.on(KK, pK), this.bR[KK] = (null !== (iK = this.bR[KK]) && void 0 !== iK ? iK : 0) + 1, {
+               const sw = this.fY(ww, dw);
+               return this.on(ww, sw), this.VY[ww] = (null !== (xw = this.VY[ww]) && void 0 !== xw ? xw : 0) + 1, {
```

#### 65. `bundles/bloxd.io/main.js` (Changed code · before: `L658` → after: `L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L658) · [Before (L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L658)

```diff
-               const iK = this.yR(KK, wK);
+               const xw = this.fY(ww, dw);
```

#### 66. `bundles/bloxd.io/main.js` (Changed code · before: `L667-L668` → after: `L667-L668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L667-L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L667-L668) · [Before (L667-L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L667-L668)

```diff
-                 iK = this.bR[wK];
-               iK > 1 ? this.bR[wK] = iK - 1 : 1 === iK && delete this.bR[wK]
+                 xw = this.VY[dw];
+               xw > 1 ? this.VY[dw] = xw - 1 : 1 === xw && delete this.VY[dw]
```

#### 67. `bundles/bloxd.io/main.js` (Changed code · before: `L675` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L675) · [Before (L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L675)

```diff
-                   console.error(`Error in PubSub listener for event ${KK}:`, pK)
+                   console.error(`Error in PubSub listener for event ${ww}:`, sw)
```

#### 68. `bundles/bloxd.io/main.js` (Changed code · before: `L680` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L680) · [Before (L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L680)

```diff
-               this.rR = KK, KK && (this.jR.forEach((KK => {
+               this.zD = ww, ww && (this.eD.forEach((ww => {
```

#### 69. `bundles/bloxd.io/main.js` (Changed code · before: `L685-L686` → after: `L685-L686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L685-L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L685-L686) · [Before (L685-L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L685-L686)

```diff
-                 this.OU(wK, iK)
-               })), this.jR = [])
+                 this.Mb(dw, xw)
+               })), this.eD = [])
```

#### 70. `bundles/bloxd.io/main.js` (Changed code · before: `L689` → after: `L689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L689) · [Before (L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L689)

```diff
-               this.jR = []
+               this.eD = []
```

#### 71. `bundles/bloxd.io/main.js` (Changed code · before: `L704` → after: `L704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L704) · [Before (L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L704)

```diff
-         }, , KK => {
+         }, , , , , , , , , ww => {
```

#### 72. `bundles/bloxd.io/main.js` (Changed code · before: `L717` → after: `L717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L717) · [Before (L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L717)

```diff
-               rK = iK ? iK + wK : wK;
+               Ww = xw ? xw + dw : dw;
```

#### 73. `bundles/bloxd.io/main.js` (Changed code · before: `L722` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L722) · [Before (L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L722)

```diff
-             0 === --KK._eventsCount ? KK._events = new pK : delete KK._events[wK]
+             0 === --ww._eventsCount ? ww._events = new sw : delete ww._events[dw]
```

#### 74. `bundles/bloxd.io/main.js` (Changed code · before: `L734` → after: `L734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L734) · [Before (L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L734)

```diff
-             var wK = iK ? iK + KK : KK,
+             var dw = xw ? xw + ww : ww,
```

#### 75. `bundles/bloxd.io/main.js` (Changed code · before: `L741` → after: `L741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L741) · [Before (L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L741)

```diff
-             var wK = iK ? iK + KK : KK,
+             var dw = xw ? xw + ww : ww,
```

#### 76. `bundles/bloxd.io/main.js` (Changed code · before: `L745` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L745) · [Before (L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L745)

```diff
-             var VK = iK ? iK + KK : KK;
+             var Ow = xw ? xw + ww : ww;
```

#### 77. `bundles/bloxd.io/main.js` (Changed code · before: `L793` → after: `L793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L793) · [Before (L793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L793)

```diff
-             var AK = iK ? iK + KK : KK;
+             var ow = xw ? xw + ww : ww;
```

#### 78. `bundles/bloxd.io/main.js` (Changed code · before: `L800` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L800) · [Before (L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L800)

```diff
-               QK.length ? this._events[AK] = 1 === QK.length ? QK[0] : QK : XK(this, AK)
+               Sw.length ? this._events[ow] = 1 === Sw.length ? Sw[0] : Sw : vw(this, ow)
```

#### 79. `bundles/bloxd.io/main.js` (Changed code · before: `L803` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L803) · [Before (L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L803)

```diff
-           }, VK.prototype.Cv = function(KK) {
+           }, Ow.prototype.Zb = function(ww) {
```

#### 80. `bundles/bloxd.io/main.js` (Changed code · before: `L805` → after: `L805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L805) · [Before (L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L805)

```diff
-             return KK ? (wK = iK ? iK + KK : KK, this._events[wK] && XK(this, wK)) : (this._events = new pK, this._eventsCount = 0), this
+             return ww ? (dw = xw ? xw + ww : ww, this._events[dw] && vw(this, dw)) : (this._events = new sw, this._eventsCount = 0), this
```

#### 81. `bundles/bloxd.io/main.js` (Changed code · before: `L807` → after: `L807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L807) · [Before (L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L807)

```diff
-         }, , , , , (KK, wK, iK) => {
+         }, , , , (ww, dw, xw) => {
```

#### 82. `bundles/bloxd.io/main.js` (Changed code · before: `L809-L812` → after: `L809-L810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L809-L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L809-L810) · [Before (L809-L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L809-L812)

```diff
-             b: () => uK,
-             c: () => IK,
-             f: () => qK,
-             g: () => gK,
+             e: () => Vw,
+             h: () => yw,
```

#### 83. `bundles/bloxd.io/main.js` (Changed code · before: `L814-L815` → after: `L812-L815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L812-L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L812-L815) · [Before (L814-L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L814-L815)

```diff
-             j: () => HK,
-             o: () => PK
+             n: () => Pw,
+             u: () => Ew,
+             r: () => fw,
+             v: () => nw
```

#### 84. `bundles/bloxd.io/main.js` (Changed code · before: `L817` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L817) · [Before (L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L817)

```diff
-           var pK = iK(40),
+           var sw = xw(36),
```

#### 85. `bundles/bloxd.io/main.js` (Changed code · before: `L819` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L819) · [Before (L819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L819)

```diff
-             AK = iK(44),
+             ow = xw(41),
```

#### 86. `bundles/bloxd.io/main.js` (Changed code · before: `L822` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L822) · [Before (L822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L822)

```diff
-             rK = iK(53);
+             Ww = xw(55);
```

#### 87. `bundles/bloxd.io/main.js` (Changed code · before: `L850` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L850) · [Before (L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L850)

```diff
-               return KK.startsWith(rK.e) ? KK.slice(rK.e.length) : null
+               return ww.startsWith(Ww.d) ? ww.slice(Ww.d.length) : null
```

#### 88. `bundles/bloxd.io/main.js` (Changed code · before: `L873` → after: `L873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L873) · [Before (L873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L873)

```diff
-                   wK.push(`${iK}:${pK.join("/")}`)
+                   dw.push(`${xw}:${sw.join("/")}`)
```

#### 89. `bundles/bloxd.io/main.js` (Changed code · before: `L877` → after: `L877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L877) · [Before (L877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L877)

```diff
-               null === wK || wK.length > 3e3 ? console.warn("Key bindings not kept after reload: " + (null === wK ? "a key name the bindings cookie can't hold" : `${wK.length} characters, over 3000`)) : "" === wK ? this.cookies.removeItem(QK, {
+               null === dw || dw.length > 3e3 ? console.warn("Key bindings not kept after reload: " + (null === dw ? "a key name the bindings cookie can't hold" : `${dw.length} characters, over 3000`)) : "" === dw ? this.cookies.removeItem(Sw, {
```

#### 90. `bundles/bloxd.io/main.js` (Changed code · before: `L887` → after: `L887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L887) · [Before (L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L887)

```diff
-               return `bloxd-${KK}`
+               return `bloxd-${ww}`
```

#### 91. `bundles/bloxd.io/main.js` (Changed code · before: `L915` → after: `L915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L915) · [Before (L915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L915)

```diff
-                   ...iK ? cK : RK,
+                   ...xw ? Mw : tw,
```

#### 92. `bundles/bloxd.io/main.js` (Changed code · before: `L927` → after: `L927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L927) · [Before (L927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L927)

```diff
-                 return console.error("Caught error", iK, "when attempting to read from cookies. Some parts of bloxd may not work as intended. Please enable cookies in your browser settings."), null !== (wK = this._cachedVals[KK]) && void 0 !== wK ? wK : null
+                 return console.error("Caught error", xw, "when attempting to read from cookies. Some parts of bloxd may not work as intended. Please enable cookies in your browser settings."), null !== (dw = this._cachedVals[ww]) && void 0 !== dw ? dw : null
```

#### 93. `bundles/bloxd.io/main.js` (Changed code · before: `L936` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L936) · [Before (L936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L936)

```diff
-                 XK().remove(KK, wK ? cK : RK)
+                 vw().remove(ww, dw ? Mw : tw)
```

#### 94. `bundles/bloxd.io/main.js` (Changed code · before: `L969` → after: `L969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L969) · [Before (L969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L969)

```diff
-                 return console.error("Caught error", aK, "when attempting to read from localStorage. Some parts of bloxd may not work as intended. Please use a browser that supports localStorage (some browsers such as Brave do not). Also try playing bloxd in a normal tab instead  … [truncated]
+                 return console.error("Caught error", Kw, "when attempting to read from localStorage. Some parts of bloxd may not work as intended. Please use a browser that supports localStorage (some browsers such as Brave do not). Also try playing bloxd in a normal tab instead  … [truncated]
```

#### 95. `bundles/bloxd.io/main.js` (Changed code · before: `L1001` → after: `L1001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L1001) · [Before (L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L1001)

```diff
-                 return console.error("Caught error", iK, "when attempting to read from sessionStorage."), null !== (wK = this._cachedVals[KK]) && void 0 !== wK ? wK : null
+                 return console.error("Caught error", xw, "when attempting to read from sessionStorage."), null !== (dw = this._cachedVals[ww]) && void 0 !== dw ? dw : null
```

#### 96. `bundles/bloxd.io/main.js` (Changed code · before: `L1028` → after: `L1028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L1028) · [Before (L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L1028)

```diff
-                 return null !== (pK = this._cachedVals[KK]) && void 0 !== pK ? pK : null
+                 return null !== (sw = this._cachedVals[ww]) && void 0 !== sw ? sw : null
```

#### 97. `bundles/bloxd.io/main.js` (Changed code · before: `L1050` → after: `L1050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L1050) · [Before (L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L1050)

```diff
-                   for (let pK, aK, AK = 0, XK = 0; aK = KK.charAt(XK++); ~aK && (pK = AK % 4 ? 64 * pK + aK : aK, AK++ % 4) ? wK += String.fromCharCode(255 & pK >> (-2 * AK & 6)) : 0) aK = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(aK);
+                   for (let sw, Kw, ow = 0, vw = 0; Kw = ww.charAt(vw++); ~Kw && (sw = ow % 4 ? 64 * sw + Kw : Kw, ow++ % 4) ? dw += String.fromCharCode(255 & sw >> (-2 * ow & 6)) : 0) Kw = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(Kw);
```

#### 98. `bundles/bloxd.io/main.js` (Changed code · before: `L1057` → after: `L1057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L1057) · [Before (L1057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L1057)

```diff
-               return XK ? aK = XK : (aK = hK.FZAkcO(aK), KK[AK] = aK), aK
+               return vw ? Kw = vw : (Kw = Jw.FZAkcO(Kw), ww[ow] = Kw), Kw
```

#### 99. `bundles/bloxd.io/main.js` (Changed code · before: `L1092` → after: `L1092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L1092) · [Before (L1092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L1092)

```diff
-                 AK && (QK = (0, VK.d)(QK), UK && (UK = (0, VK.d)(UK)));
+                 ow && (Sw = (0, Ow.e)(Sw), Hw && (Hw = (0, Ow.e)(Hw)));
```

#### 100. `bundles/bloxd.io/main.js` (Changed code · before: `L1104` → after: `L1104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L1104) · [Before (L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L1104)

```diff
-         }, , , , (KK, wK, iK) => {
+         }, , , , , , (ww, dw, xw) => {
```

#### 101. `bundles/bloxd.io/main.js` (Changed code · before: `L1236` → after: `L1236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L1236) · [Before (L1236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L1236)

```diff
-                 return KK instanceof this ? KK : AK.resolve(new this(aK), KK)
+                 return ww instanceof this ? ww : ow.resolve(new this(Kw), ww)
```

#### 102. `bundles/bloxd.io/main.js` (Changed code · before: `L1285` → after: `L1285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L1285) · [Before (L1285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L1285)

```diff
-                 return this.state !== rK ? UK(iK, this.state === VK ? KK : wK, this.outcome) : this.queue.push(new WK(iK, KK, wK)), iK
+                 return this.state !== Ww ? Hw(xw, this.state === Ow ? ww : dw, this.outcome) : this.queue.push(new Cw(xw, ww, dw)), xw
```

#### 103. `bundles/bloxd.io/main.js` (Changed code · before: `L1658` → after: `L1658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L1658) · [Before (L1658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L1658)

```diff
-                       return KK ? wK : DK(wK)
+                       return ww ? dw : iw(dw)
```

#### 104. `bundles/bloxd.io/main.js` (Changed code · before: `L1934` → after: `L1934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L1934) · [Before (L1934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L1934)

```diff
-                   KK instanceof ArrayBuffer ? (pK = KK, aK += iw) : (pK = KK.buffer, "[object Int8Array]" === iK ? aK += aw : "[object Uint8Array]" === iK ? aK += Aw : "[object Uint8ClampedArray]" === iK ? aK += Xw : "[object Int16Array]" === iK ? aK += Vw : "[object Uint16Array] … [truncated]
+                   ww instanceof ArrayBuffer ? (sw = ww, Kw += sd) : (sw = ww.buffer, "[object Int8Array]" === xw ? Kw += od : "[object Uint8Array]" === xw ? Kw += vd : "[object Uint8ClampedArray]" === xw ? Kw += Od : "[object Int16Array]" === xw ? Kw += Wd : "[object Uint16Array] … [truncated]
```

#### 105. `bundles/bloxd.io/main.js` (Changed code · before: `L1958` → after: `L1958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L1958) · [Before (L1958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L1958)

```diff
-                   case iw:
+                   case sd:
```

#### 106. `bundles/bloxd.io/main.js` (Changed code · before: `L1960` → after: `L1960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L1960) · [Before (L1960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L1960)

```diff
-                   case pw:
+                   case Kd:
```

#### 107. `bundles/bloxd.io/main.js` (Changed code · before: `L1964` → after: `L1964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L1964) · [Before (L1964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L1964)

```diff
-                   case aw:
+                   case od:
```

#### 108. `bundles/bloxd.io/main.js` (Changed code · before: `L1966` → after: `L1966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L1966) · [Before (L1966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L1966)

```diff
-                   case Aw:
+                   case vd:
```

#### 109. `bundles/bloxd.io/main.js` (Changed code · before: `L1968` → after: `L1968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L1968) · [Before (L1968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L1968)

```diff
-                   case Xw:
+                   case Od:
```

#### 110. `bundles/bloxd.io/main.js` (Changed code · before: `L1970` → after: `L1970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L1970) · [Before (L1970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L1970)

```diff
-                   case Vw:
+                   case Wd:
```

#### 111. `bundles/bloxd.io/main.js` (Changed code · before: `L1972` → after: `L1972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L1972) · [Before (L1972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L1972)

```diff
-                   case Qw:
+                   case Cd:
```

#### 112. `bundles/bloxd.io/main.js` (Changed code · before: `L1974` → after: `L1974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L1974) · [Before (L1974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L1974)

```diff
-                   case rw:
+                   case Sd:
```

#### 113. `bundles/bloxd.io/main.js` (Changed code · before: `L1976` → after: `L1976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L1976) · [Before (L1976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L1976)

```diff
-                   case Ww:
+                   case Hd:
```

#### 114. `bundles/bloxd.io/main.js` (Changed code · before: `L1978` → after: `L1978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L1978) · [Before (L1978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L1978)

```diff
-                   case Uw:
+                   case bd:
```

#### 115. `bundles/bloxd.io/main.js` (Changed code · before: `L1980` → after: `L1980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L1980) · [Before (L1980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L1980)

```diff
-                   case vw:
+                   case md:
```

#### 116. `bundles/bloxd.io/main.js` (Changed code · before: `L2601` → after: `L2601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L2601) · [Before (L2601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L2601)

```diff
-         }, , , , (KK, wK, iK) => {
+         }, , , , , (ww, dw, xw) => {
```

#### 117. `bundles/bloxd.io/main.js` (Changed code · before: `L2670` → after: `L2670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L2670) · [Before (L2670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L2670)

```diff
-         }, , , , , , (KK, wK, iK) => {
+         }, , , , , , , , , (ww, dw, xw) => {
```

#### 118. `bundles/bloxd.io/main.js` (Changed code · before: `L2672-L2673` → after: `L2672-L2673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2672-L2673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L2672-L2673) · [Before (L2672-L2673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L2672-L2673)

```diff
-             c: () => aK,
-             d: () => rK
+             b: () => Kw,
+             e: () => Ww
```

#### 119. `bundles/bloxd.io/main.js` (Changed code · before: `L2745` → after: `L2745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L2745) · [Before (L2745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L2745)

```diff
-             return iK ? aK : KK
+             return xw ? Kw : ww
```

#### 120. `bundles/bloxd.io/main.js` (Changed code · before: `L2747` → after: `L2747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L2747) · [Before (L2747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L2747)

```diff
-         }, , , (KK, wK, iK) => {
+         }, , , , , (ww, dw, xw) => {
```

#### 121. `bundles/bloxd.io/main.js` (Changed code · before: `L2750-L2752` → after: `L2751-L2752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2751-L2752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L2751-L2752) · [Before (L2750-L2752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L2750-L2752)

```diff
-             h: () => UK,
-             k: () => AK,
-             m: () => pK
+             g: () => ow,
+             i: () => sw
```

#### 122. `bundles/bloxd.io/main.js` (Changed code · before: `L2948` → after: `L2948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L2948) · [Before (L2948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L2948)

```diff
-         }, , , (KK, wK, iK) => {
+         }, , , , , , , (ww, dw, xw) => {
```

#### 123. `bundles/bloxd.io/main.js` (Changed code · before: `L2950` → after: `L2950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L2950) · [Before (L2950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L2950)

```diff
-             b: () => aK
+             c: () => Kw
```

#### 124. `bundles/bloxd.io/main.js` (Changed code · before: `L2952` → after: `L2952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L2952) · [Before (L2952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L2952)

```diff
-           var pK = iK(36);
+           var sw = xw(30);
```

#### 125. `bundles/bloxd.io/main.js` (Changed code · before: `L2956` → after: `L2956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L2956) · [Before (L2956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L2956)

```diff
-             return null !== (KK = pK.f.getItem("soundVol")) && void 0 !== KK ? KK : .5
+             return null !== (ww = sw.k.getItem("soundVol")) && void 0 !== ww ? ww : .5
```

#### 126. `bundles/bloxd.io/main.js` (Changed code · before: `L2958-L2961` → after: `L2958-L2961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2958-L2961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L2958-L2961) · [Before (L2958-L2961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L2958-L2961)

```diff
-         }, , , (KK, wK, iK) => {
-           KK.exports = iK(62)
-         }, , , (KK, wK, iK) => {
-           var pK = iK(70),
+         }, , , , (ww, dw, xw) => {
+           ww.exports = xw(68)
+         }, , (ww, dw, xw) => {
+           var sw = xw(73),
```

#### 127. `bundles/bloxd.io/main.js` (Changed code · before: `L3072-L3073` → after: `L3072-L3073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3072-L3073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L3072-L3073) · [Before (L3072-L3073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L3072-L3073)

```diff
-                   case aK:
-                   case AK:
+                   case Kw:
+                   case ow:
```

#### 128. `bundles/bloxd.io/main.js` (Changed code · before: `L3094` → after: `L3094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L3094) · [Before (L3094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L3094)

```diff
-                   return null === KK || "object" !== typeof KK ? null : "function" === typeof(KK = vK && KK[vK] || KK["@@iterator"]) ? KK : null
+                   return null === ww || "object" !== typeof ww ? null : "function" === typeof(ww = bw && ww[bw] || ww["@@iterator"]) ? ww : null
```

#### 129. `bundles/bloxd.io/main.js` (Changed code · before: `L3248` → after: `L3248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L3248) · [Before (L3248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L3248)

```diff
-         }, , , , , , , , KK => {
+         }, , , , , ww => {
```

#### 130. `bundles/bloxd.io/main.js` (Changed code · before: `L3281` → after: `L3281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L3281) · [Before (L3281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L3281)

```diff
-         }, , , , , , , , (KK, wK, iK) => {
+         }, , , , (ww, dw, xw) => {
```

#### 131. `bundles/bloxd.io/main.js` (Changed code · before: `L3288-L3292` → after: `L3288-L3292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3288-L3292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L3288-L3292) · [Before (L3288-L3292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L3288-L3292)

```diff
-           }(), KK.exports = iK(80)
-         }, , (KK, wK, iK) => {
-           var pK = iK(59),
-             aK = iK(70),
-             AK = iK(88);
+           }(), ww.exports = xw(82)
+         }, , , , , (ww, dw, xw) => {
+           var sw = xw(66),
+             Kw = xw(73),
+             ow = xw(90);
```

#### 132. `bundles/bloxd.io/main.js` (Changed code · before: `L3379` → after: `L3379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L3379) · [Before (L3379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L3379)

```diff
-             }(wK) && (null === iK ? KK.removeAttribute(wK) : KK.setAttribute(wK, "" + iK)) : aK.mustUseProperty ? KK[aK.propertyName] = null === iK ? 3 !== aK.type && "" : iK : (wK = aK.attributeName, pK = aK.attributeNamespace, null === iK ? KK.removeAttribute(wK) : (iK = 3 ===  … [truncated]
+             }(dw) && (null === xw ? ww.removeAttribute(dw) : ww.setAttribute(dw, "" + xw)) : Kw.mustUseProperty ? ww[Kw.propertyName] = null === xw ? 3 !== Kw.type && "" : xw : (dw = Kw.attributeName, sw = Kw.attributeNamespace, null === xw ? ww.removeAttribute(dw) : (xw = 3 ===  … [truncated]
```

#### 133. `bundles/bloxd.io/main.js` (Changed code · before: `L3420` → after: `L3420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L3420) · [Before (L3420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L3420)

```diff
-             return null === KK || "object" !== typeof KK ? null : "function" === typeof(KK = yK && KK[yK] || KK["@@iterator"]) ? KK : null
+             return null === ww || "object" !== typeof ww ? null : "function" === typeof(ww = Rw && ww[Rw] || ww["@@iterator"]) ? ww : null
```

#### 134. `bundles/bloxd.io/main.js` (Changed code · before: `L3518` → after: `L3518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L3518) · [Before (L3518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L3518)

```diff
-               case LK:
+               case Ew:
```

#### 135. `bundles/bloxd.io/main.js` (Changed code · before: `L3520` → after: `L3520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L3520) · [Before (L3520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L3520)

```diff
-               case IK:
+               case yw:
```

#### 136. `bundles/bloxd.io/main.js` (Changed code · before: `L3522` → after: `L3522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L3522) · [Before (L3522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L3522)

```diff
-               case hK:
+               case Jw:
```

#### 137. `bundles/bloxd.io/main.js` (Changed code · before: `L3524` → after: `L3524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L3524) · [Before (L3524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L3524)

```diff
-               case HK:
+               case fw:
```

#### 138. `bundles/bloxd.io/main.js` (Changed code · before: `L3526` → after: `L3526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L3526) · [Before (L3526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L3526)

```diff
-               case DK:
+               case iw:
```

#### 139. `bundles/bloxd.io/main.js` (Changed code · before: `L3528` → after: `L3528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L3528) · [Before (L3528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L3528)

```diff
-               case JK:
+               case aw:
```

#### 140. `bundles/bloxd.io/main.js` (Changed code · before: `L3532` → after: `L3532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L3532) · [Before (L3532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L3532)

```diff
-               case bK:
+               case Tw:
```

#### 141. `bundles/bloxd.io/main.js` (Changed code · before: `L3534` → after: `L3534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L3534) · [Before (L3534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L3534)

```diff
-               case NK:
+               case pw:
```

#### 142. `bundles/bloxd.io/main.js` (Changed code · before: `L3536` → after: `L3536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L3536) · [Before (L3536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L3536)

```diff
-               case CK:
+               case Uw:
```

#### 143. `bundles/bloxd.io/main.js` (Changed code · before: `L3539` → after: `L3539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L3539) · [Before (L3539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L3539)

```diff
-               case MK:
+               case Aw:
```

#### 144. `bundles/bloxd.io/main.js` (Changed code · before: `L3541` → after: `L3541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L3541) · [Before (L3541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L3541)

```diff
-               case dK:
+               case hw:
```

#### 145. `bundles/bloxd.io/main.js` (Changed code · before: `L3543` → after: `L3543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L3543) · [Before (L3543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L3543)

```diff
-               case OK:
+               case jw:
```

#### 146. `bundles/bloxd.io/main.js` (Changed code · before: `L3627` → after: `L3627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L3627) · [Before (L3627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L3627)

```diff
-               checked: null != iK ? iK : KK._wrapperState.initialChecked
+               checked: null != xw ? xw : ww._wrapperState.initialChecked
```

#### 147. `bundles/bloxd.io/main.js` (Changed code · before: `L3927` → after: `L3927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L3927) · [Before (L3927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L3927)

```diff
-             KK: switch (wK) {
+             ww: switch (dw) {
```

#### 148. `bundles/bloxd.io/main.js` (Changed code · before: `L3993` → after: `L3993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L3993) · [Before (L3993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L3993)

```diff
-             return 3 === wK.tag ? iK : null
+             return 3 === dw.tag ? xw : null
```

#### 149. `bundles/bloxd.io/main.js` (Changed code · before: `L4065` → after: `L4065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L4065) · [Before (L4065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L4065)

```diff
-                 return iK.stateNode.current === iK ? KK : wK
+                 return xw.stateNode.current === xw ? ww : dw
```

#### 150. `bundles/bloxd.io/main.js` (Changed code · before: `L4277` → after: `L4277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L4277) · [Before (L4277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L4277)

```diff
-             return 0 !== (KK = -1073741825 & KK.pendingLanes) ? KK : 1073741824 & KK ? 1073741824 : 0
+             return 0 !== (ww = -1073741825 & ww.pendingLanes) ? ww : 1073741824 & ww ? 1073741824 : 0
```

#### 151. `bundles/bloxd.io/main.js` (Changed code · before: `L4401` → after: `L4401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L4401) · [Before (L4401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L4401)

```diff
-             return Up = aK.slice(KK, 1 < wK ? 1 - wK : void 0)
+             return Cs = Kw.slice(ww, 1 < dw ? 1 - dw : void 0)
```

#### 152. `bundles/bloxd.io/main.js` (Changed code · before: `L4406` → after: `L4406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L4406) · [Before (L4406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L4406)

```diff
-             return "charCode" in KK ? 0 === (KK = KK.charCode) && 13 === wK && (KK = 13) : KK = wK, 10 === KK && (KK = 13), 32 <= KK || 13 === KK ? KK : 0
+             return "charCode" in ww ? 0 === (ww = ww.charCode) && 13 === dw && (ww = 13) : ww = dw, 10 === ww && (ww = 13), 32 <= ww || 13 === ww ? ww : 0
```

#### 153. `bundles/bloxd.io/main.js` (Changed code · before: `L4420` → after: `L4420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L4420) · [Before (L4420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L4420)

```diff
-               return this.isDefaultPrevented = (null != aK.defaultPrevented ? aK.defaultPrevented : !1 === aK.returnValue) ? jp : tp, this.isPropagationStopped = tp, this
+               return this.isDefaultPrevented = (null != Kw.defaultPrevented ? Kw.defaultPrevented : !1 === Kw.returnValue) ? ms : Ds, this.isPropagationStopped = Ds, this
```

#### 154. `bundles/bloxd.io/main.js` (Changed code · before: `L4494` → after: `L4494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L4494) · [Before (L4494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L4494)

```diff
-             Mp = Rp(aK({}, qp, {
+             as = Ys(Kw({}, ns, {
```

#### 155. `bundles/bloxd.io/main.js` (Changed code · before: `L4780` → after: `L4780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L4780) · [Before (L4780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L4780)

```diff
-               KK: {
+               ww: {
```

#### 156. `bundles/bloxd.io/main.js` (Changed code · before: `L4822` → after: `L4822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L4822) · [Before (L4822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L4822)

```diff
-             var pK = iK.window === iK ? iK.document : 9 === iK.nodeType ? iK : iK.ownerDocument;
+             var sw = xw.window === xw ? xw.document : 9 === xw.nodeType ? xw : xw.ownerDocument;
```

#### 157. `bundles/bloxd.io/main.js` (Changed code · before: `L4860` → after: `L4860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L4860) · [Before (L4860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L4860)

```diff
-               KK: {
+               ww: {
```

#### 158. `bundles/bloxd.io/main.js` (Changed code · before: `L4926` → after: `L4926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L4926) · [Before (L4926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L4926)

```diff
-             if (0 === (1 & wK) && 0 === (2 & wK) && null !== pK) KK: for (;;) {
+             if (0 === (1 & dw) && 0 === (2 & dw) && null !== sw) ww: for (;;) {
```

#### 159. `bundles/bloxd.io/main.js` (Changed code · before: `L4960` → after: `L4960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L4960) · [Before (L4960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L4960)

```diff
-               KK: {
+               ww: {
```

#### 160. `bundles/bloxd.io/main.js` (Changed code · before: `L5010-L5012` → after: `L5010-L5012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5010-L5012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5010-L5012) · [Before (L5010-L5012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5010-L5012)

```diff
-                     case fi:
-                     case ei:
-                     case oi:
+                     case jx:
+                     case hx:
+                     case qx:
```

#### 161. `bundles/bloxd.io/main.js` (Changed code · before: `L5015` → after: `L5015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5015) · [Before (L5015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5015)

```diff
-                     case Fi:
+                     case ux:
```

#### 162. `bundles/bloxd.io/main.js` (Changed code · before: `L5055-L5056` → after: `L5055-L5056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5055-L5056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5055-L5056) · [Before (L5055-L5056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5055-L5056)

```diff
-                 if (rK = "mouseout" === KK || "pointerout" === KK, (!(VK = "mouseover" === KK || "pointerover" === KK) || 0 !== (16 & wK) || !(QK = iK.relatedTarget || iK.fromElement) || !tA(QK) && !QK[sA]) && (rK || VK) && (VK = aK.window === aK ? aK : (VK = aK.ownerDocument) ?  … [truncated]
-                   if (WK = hp, tK = "onMouseLeave", vK = "onMouseEnter", jK = "mouse", "pointerout" !== KK && "pointerover" !== KK || (WK = xp, tK = "onPointerLeave", vK = "onPointerEnter", jK = "pointer"), UK = null == rK ? VK : cA(rK), sK = null == QK ? VK : cA(QK), (VK = new W … [truncated]
+                 if (Ww = "mouseout" === ww || "pointerout" === ww, (!(Ow = "mouseover" === ww || "pointerover" === ww) || 0 !== (16 & dw) || !(Sw = xw.relatedTarget || xw.fromElement) || !co(Sw) && !Sw[Yo]) && (Ww || Ow) && (Ow = Kw.window === Kw ? Kw : (Ow = Kw.ownerDocument) ?  … [truncated]
+                   if (Cw = ys, Yw = "onMouseLeave", bw = "onMouseEnter", Dw = "mouse", "pointerout" !== ww && "pointerover" !== ww || (Cw = Qs, Yw = "onPointerLeave", bw = "onPointerEnter", Dw = "pointer"), Hw = null == Ww ? Ow : no(Ww), mw = null == Sw ? Ow : no(Sw), (Ow = new C … [truncated]
```

#### 163. `bundles/bloxd.io/main.js` (Changed code · before: `L5102` → after: `L5102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5102) · [Before (L5102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5102)

```diff
-                 if (Gp) KK: {
+                 if (Zs) ww: {
```

#### 164. `bundles/bloxd.io/main.js` (Changed code · before: `L5117` → after: `L5117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5117) · [Before (L5117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5117)

```diff
-                 uK && (lp && "ko" !== iK.locale && (ia || "onCompositionStart" !== uK ? "onCompositionEnd" === uK && ia && (PK = vp()) : (Wp = "value" in (Qp = aK) ? Qp.value : Qp.textContent, ia = !0)), 0 < (cK = ka(pK, uK)).length && (uK = new Mp(uK, KK, null, iK, aK), XK.push( … [truncated]
+                 Vw && (Ls && "ko" !== xw.locale && (sK || "onCompositionStart" !== Vw ? "onCompositionEnd" === Vw && sK && (nw = Hs()) : (Ss = "value" in (Ws = Kw) ? Ws.value : Ws.textContent, sK = !0)), 0 < (Mw = BK(sw, Vw)).length && (Vw = new as(Vw, ww, null, xw, Kw), vw.push( … [truncated]
```

#### 165. `bundles/bloxd.io/main.js` (Changed code · before: `L5120` → after: `L5120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5120) · [Before (L5120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5120)

```diff
-                 }), PK ? uK.data = PK : null !== (PK = wa(iK)) && (uK.data = PK))), (PK = kp ? function(KK, wK) {
+                 }), nw ? Vw.data = nw : null !== (nw = xK(xw)) && (Vw.data = nw))), (nw = Bs ? function(ww, dw) {
```

#### 166. `bundles/bloxd.io/main.js` (Changed code · before: `L5146` → after: `L5146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5146) · [Before (L5146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5146)

```diff
-                 }(KK, iK)) && (0 < (pK = ka(pK, "onBeforeInput")).length && (aK = new Mp("onBeforeInput", "beforeinput", null, iK, aK), XK.push({
+                 }(ww, xw)) && (0 < (sw = BK(sw, "onBeforeInput")).length && (Kw = new as("onBeforeInput", "beforeinput", null, xw, Kw), vw.push({
```

#### 167. `bundles/bloxd.io/main.js` (Changed code · before: `L5358` → after: `L5358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5358) · [Before (L5358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5358)

```diff
-             BA = void 0 !== zA ? zA : function() {},
+             xv = void 0 !== Go ? Go : function() {},
```

#### 168. `bundles/bloxd.io/main.js` (Changed code · before: `L5363` → after: `L5363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5363) · [Before (L5363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5363)

```diff
-             aX = 1e4 > pX ? SA : function() {
+             Ov = 1e4 > vv ? Fo : function() {
```

#### 169. `bundles/bloxd.io/main.js` (Changed code · before: `L5369` → after: `L5369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5369) · [Before (L5369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5369)

```diff
-               case TA:
+               case Xo:
```

#### 170. `bundles/bloxd.io/main.js` (Changed code · before: `L5371` → after: `L5371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5371) · [Before (L5371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5371)

```diff
-               case GA:
+               case Bo:
```

#### 171. `bundles/bloxd.io/main.js` (Changed code · before: `L5373` → after: `L5373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5373) · [Before (L5373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5373)

```diff
-               case EA:
+               case Lo:
```

#### 172. `bundles/bloxd.io/main.js` (Changed code · before: `L5375` → after: `L5375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5375) · [Before (L5375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5375)

```diff
-               case kA:
+               case go:
```

#### 173. `bundles/bloxd.io/main.js` (Changed code · before: `L5377` → after: `L5377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5377) · [Before (L5377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5377)

```diff
-               case lA:
+               case wv:
```

#### 174. `bundles/bloxd.io/main.js` (Changed code · before: `L5530` → after: `L5530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5530) · [Before (L5530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5530)

```diff
-               null === iK ? wK.next = wK : (wK.next = iK.next, iK.next = wK), KK.pending = wK
+               null === xw ? dw.next = dw : (dw.next = xw.next, xw.next = dw), ww.pending = dw
```

#### 175. `bundles/bloxd.io/main.js` (Changed code · before: `L5550` → after: `L5550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5550) · [Before (L5550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5550)

```diff
-                   null === AK ? aK = AK = XK : AK = AK.next = XK, iK = iK.next
+                   null === ow ? Kw = ow = vw : ow = ow.next = vw, xw = xw.next
```

#### 176. `bundles/bloxd.io/main.js` (Changed code · before: `L5552` → after: `L5552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5552) · [Before (L5552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5552)

```diff
-                 null === AK ? aK = AK = wK : AK = AK.next = wK
+                 null === ow ? Kw = ow = dw : ow = ow.next = dw
```

#### 177. `bundles/bloxd.io/main.js` (Changed code · before: `L5562` → after: `L5562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5562) · [Before (L5562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5562)

```diff
-             null === (KK = iK.lastBaseUpdate) ? iK.firstBaseUpdate = wK : KK.next = wK, iK.lastBaseUpdate = wK
+             null === (ww = xw.lastBaseUpdate) ? xw.firstBaseUpdate = dw : ww.next = dw, xw.lastBaseUpdate = dw
```

#### 178. `bundles/bloxd.io/main.js` (Changed code · before: `L5575` → after: `L5575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5575) · [Before (L5575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5575)

```diff
-               QK.next = null, null === VK ? XK = WK : VK.next = WK, VK = QK;
+               Sw.next = null, null === Ow ? vw = Cw : Ow.next = Cw, Ow = Sw;
```

#### 179. `bundles/bloxd.io/main.js` (Changed code · before: `L5579` → after: `L5579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5579) · [Before (L5579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5579)

```diff
-                 vK !== VK && (null === vK ? UK.firstBaseUpdate = WK : vK.next = WK, UK.lastBaseUpdate = QK)
+                 bw !== Ow && (null === bw ? Hw.firstBaseUpdate = Cw : bw.next = Cw, Hw.lastBaseUpdate = Sw)
```

#### 180. `bundles/bloxd.io/main.js` (Changed code · before: `L5595` → after: `L5595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5595) · [Before (L5595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5595)

```diff
-                   KK: {
+                   ww: {
```

#### 181. `bundles/bloxd.io/main.js` (Changed code · before: `L5648` → after: `L5648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5648) · [Before (L5648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5648)

```diff
-             iK = null === (iK = iK(pK, wK = KK.memoizedState)) || void 0 === iK ? wK : aK({}, wK, iK), KK.memoizedState = iK, 0 === KK.lanes && (KK.updateQueue.baseState = iK)
+             xw = null === (xw = xw(sw, dw = ww.memoizedState)) || void 0 === xw ? dw : Kw({}, dw, xw), ww.memoizedState = xw, 0 === ww.lanes && (ww.updateQueue.baseState = xw)
```

#### 182. `bundles/bloxd.io/main.js` (Changed code · before: `L5685` → after: `L5685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5685) · [Before (L5685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5685)

```diff
-             return "object" === typeof AK && null !== AK ? AK = qX(AK) : (aK = DA(wK) ? bA : hA.current, AK = (pK = null !== (pK = wK.contextTypes) && void 0 !== pK) ? CA(KK, aK) : HA), wK = new wK(iK, AK), KK.memoizedState = null !== wK.state && void 0 !== wK.state ? wK.state :  … [truncated]
+             return "object" === typeof ow && null !== ow ? ow = yv(ow) : (Kw = ao(dw) ? Uo : po.current, ow = (sw = null !== (sw = dw.contextTypes) && void 0 !== sw) ? io(ww, Kw) : Jo), dw = new dw(xw, ow), ww.memoizedState = null !== dw.state && void 0 !== dw.state ? dw.state :  … [truncated]
```

#### 183. `bundles/bloxd.io/main.js` (Changed code · before: `L5696` → after: `L5696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5696) · [Before (L5696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5696)

```diff
-             "object" === typeof AK && null !== AK ? aK.context = qX(AK) : (AK = DA(wK) ? bA : hA.current, aK.context = CA(KK, AK)), bX(KK, iK, aK, pK), aK.state = KK.memoizedState, "function" === typeof(AK = wK.getDerivedStateFromProps) && (JX(KK, wK, AK, iK), aK.state = KK.memoi … [truncated]
+             "object" === typeof ow && null !== ow ? Kw.context = yv(ow) : (ow = ao(dw) ? Uo : po.current, Kw.context = io(ww, ow)), iv(ww, xw, Kw, sw), Kw.state = ww.memoizedState, "function" === typeof(ow = dw.getDerivedStateFromProps) && (jv(ww, dw, ow, xw), Kw.state = ww.memoi … [truncated]
```

#### 184. `bundles/bloxd.io/main.js` (Changed code · before: `L5748` → after: `L5748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5748) · [Before (L5748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5748)

```diff
-               return wK.index = pK, KK ? null !== (pK = wK.alternate) ? (pK = pK.index) < iK ? (wK.flags = 2, iK) : pK : (wK.flags = 2, iK) : iK
+               return dw.index = sw, ww ? null !== (sw = dw.alternate) ? (sw = sw.index) < xw ? (dw.flags = 2, xw) : sw : (dw.flags = 2, xw) : xw
```

#### 185. `bundles/bloxd.io/main.js` (Changed code · before: `L5775` → after: `L5775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5775) · [Before (L5775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5775)

```diff
-                   case gK:
+                   case Pw:
```

#### 186. `bundles/bloxd.io/main.js` (Changed code · before: `L5777` → after: `L5777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5777) · [Before (L5777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5777)

```diff
-                   case IK:
+                   case yw:
```

#### 187. `bundles/bloxd.io/main.js` (Changed code · before: `L5791` → after: `L5791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5791) · [Before (L5791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5791)

```diff
-                   case gK:
+                   case Pw:
```

#### 188. `bundles/bloxd.io/main.js` (Changed code · before: `L5793` → after: `L5793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5793) · [Before (L5793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5793)

```diff
-                   case IK:
+                   case yw:
```

#### 189. `bundles/bloxd.io/main.js` (Changed code · before: `L5806-L5809` → after: `L5806-L5809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5806-L5809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5806-L5809) · [Before (L5806-L5809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5806-L5809)

```diff
-                   case gK:
-                     return KK = KK.get(null === pK.key ? iK : pK.key) || null, pK.type === LK ? UK(wK, KK, pK.props.children, aK, pK.key) : QK(wK, KK, pK, aK);
-                   case IK:
-                     return WK(wK, KK = KK.get(null === pK.key ? iK : pK.key) || null, pK, aK)
+                   case Pw:
+                     return ww = ww.get(null === sw.key ? xw : sw.key) || null, sw.type === Ew ? Hw(dw, ww, sw.props.children, Kw, sw.key) : Sw(dw, ww, sw, Kw);
+                   case yw:
+                     return Cw(dw, ww = ww.get(null === sw.key ? xw : sw.key) || null, sw, Kw)
```

#### 190. `bundles/bloxd.io/main.js` (Changed code · before: `L5825` → after: `L5825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5825) · [Before (L5825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5825)

```diff
-                 KK && UK && null === cK.alternate && wK(aK, UK), XK = AK(cK, XK, tK), null === WK ? QK = cK : WK.sibling = cK, WK = cK, UK = RK
+                 ww && Hw && null === Mw.alternate && dw(Kw, Hw), vw = ow(Mw, vw, Yw), null === Cw ? Sw = Mw : Cw.sibling = Mw, Cw = Mw, Hw = tw
```

#### 191. `bundles/bloxd.io/main.js` (Changed code · before: `L5829` → after: `L5829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5829) · [Before (L5829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5829)

```diff
-                 for (; tK < VK.length; tK++) null !== (UK = vK(aK, VK[tK], rK)) && (XK = AK(UK, XK, tK), null === WK ? QK = UK : WK.sibling = UK, WK = UK);
+                 for (; Yw < Ow.length; Yw++) null !== (Hw = bw(Kw, Ow[Yw], Ww)) && (vw = ow(Hw, vw, Yw), null === Cw ? Sw = Hw : Cw.sibling = Hw, Cw = Hw);
```

#### 192. `bundles/bloxd.io/main.js` (Changed code · before: `L5832` → after: `L5832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5832) · [Before (L5832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5832)

```diff
-               for (UK = pK(aK, UK); tK < VK.length; tK++) null !== (RK = jK(UK, aK, tK, VK[tK], rK)) && (KK && null !== RK.alternate && UK.delete(null === RK.key ? tK : RK.key), XK = AK(RK, XK, tK), null === WK ? QK = RK : WK.sibling = RK, WK = RK);
+               for (Hw = sw(Kw, Hw); Yw < Ow.length; Yw++) null !== (tw = Dw(Hw, Kw, Yw, Ow[Yw], Ww)) && (ww && null !== tw.alternate && Hw.delete(null === tw.key ? Yw : tw.key), vw = ow(tw, vw, Yw), null === Cw ? Sw = tw : Cw.sibling = tw, Cw = tw);
```

#### 193. `bundles/bloxd.io/main.js` (Changed code · before: `L5849` → after: `L5849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5849) · [Before (L5849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5849)

```diff
-                 KK && tK && null === uK.alternate && wK(aK, tK), VK = AK(uK, VK, RK), null === UK ? WK = uK : UK.sibling = uK, UK = uK, tK = cK
+                 ww && Yw && null === Vw.alternate && dw(Kw, Yw), Ow = ow(Vw, Ow, tw), null === Hw ? Cw = Vw : Hw.sibling = Vw, Hw = Vw, Yw = Mw
```

#### 194. `bundles/bloxd.io/main.js` (Changed code · before: `L5853` → after: `L5853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5853) · [Before (L5853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5853)

```diff
-                 for (; !PK.done; RK++, PK = rK.next()) null !== (PK = vK(aK, PK.value, QK)) && (VK = AK(PK, VK, RK), null === UK ? WK = PK : UK.sibling = PK, UK = PK);
+                 for (; !nw.done; tw++, nw = Ww.next()) null !== (nw = bw(Kw, nw.value, Sw)) && (Ow = ow(nw, Ow, tw), null === Hw ? Cw = nw : Hw.sibling = nw, Hw = nw);
```

#### 195. `bundles/bloxd.io/main.js` (Changed code · before: `L5856` → after: `L5856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5856) · [Before (L5856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5856)

```diff
-               for (tK = pK(aK, tK); !PK.done; RK++, PK = rK.next()) null !== (PK = jK(tK, aK, RK, PK.value, QK)) && (KK && null !== PK.alternate && tK.delete(null === PK.key ? RK : PK.key), VK = AK(PK, VK, RK), null === UK ? WK = PK : UK.sibling = PK, UK = PK);
+               for (Yw = sw(Kw, Yw); !nw.done; tw++, nw = Ww.next()) null !== (nw = Dw(Yw, Kw, tw, nw.value, Sw)) && (ww && null !== nw.alternate && Yw.delete(null === nw.key ? tw : nw.key), Ow = ow(nw, Ow, tw), null === Hw ? Cw = nw : Hw.sibling = nw, Hw = nw);
```

#### 196. `bundles/bloxd.io/main.js` (Changed code · before: `L5866-L5867` → after: `L5866-L5867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5866-L5867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5866-L5867) · [Before (L5866-L5867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5866-L5867)

```diff
-                 case gK:
-                   KK: {
+                 case Pw:
+                   ww: {
```

#### 197. `bundles/bloxd.io/main.js` (Changed code · before: `L5887-L5888` → after: `L5887-L5888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5887-L5888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L5887-L5888) · [Before (L5887-L5888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L5887-L5888)

```diff
-                 case IK:
-                   KK: {
+                 case yw:
+                   ww: {
```

#### 198. `bundles/bloxd.io/main.js` (Changed code · before: `L6026` → after: `L6026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L6026) · [Before (L6026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L6026)

```diff
-               KK: {
+               ww: {
```

#### 199. `bundles/bloxd.io/main.js` (Changed code · before: `L6076` → after: `L6076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L6076) · [Before (L6076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L6076)

```diff
-             if (tV = AK, RV = wK, wK.memoizedState = null, wK.updateQueue = null, wK.lanes = 0, sV.current = null === KK || null === KK.memoizedState ? lV : nV, KK = iK(pK, aK), YV) {
+             if (MO = ow, nO = dw, dw.memoizedState = null, dw.updateQueue = null, dw.lanes = 0, tO.current = null === ww || null === ww.memoizedState ? wW : dW, ww = xw(sw, Kw), PO) {
```

#### 200. `bundles/bloxd.io/main.js` (Changed code · before: `L6095` → after: `L6095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L6095) · [Before (L6095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L6095)

```diff
-             return null === PV ? RV.memoizedState = PV = KK : PV = PV.next = KK, PV
+             return null === IO ? nO.memoizedState = IO = ww : IO = IO.next = ww, IO
```

#### 201. `bundles/bloxd.io/main.js` (Changed code · before: `L6113` → after: `L6113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L6113) · [Before (L6113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L6113)

```diff
-               }, null === PV ? RV.memoizedState = PV = KK : PV = PV.next = KK
+               }, null === IO ? nO.memoizedState = IO = ww : IO = IO.next = ww
```

#### 202. `bundles/bloxd.io/main.js` (Changed code · before: `L6162` → after: `L6162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L6162) · [Before (L6162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L6162)

```diff
-               null === rK ? AK = pK : rK.next = VK, qa(pK, wK.memoizedState) || (wr = !0), wK.memoizedState = pK, wK.baseState = AK, wK.baseQueue = rK, iK.lastRenderedState = pK
+               null === Ww ? ow = sw : Ww.next = Ow, NK(sw, dw.memoizedState) || (KW = !0), dw.memoizedState = sw, dw.baseState = ow, dw.baseQueue = Ww, xw.lastRenderedState = sw
```

#### 203. `bundles/bloxd.io/main.js` (Changed code · before: `L6190` → after: `L6190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L6190) · [Before (L6190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L6190)

```diff
-             if (null !== aK ? KK = aK === pK : (KK = KK.mutableReadLanes, (KK = (tV & KK) === KK) && (wK._workInProgressVersionPrimary = pK, UV.push(wK))), KK) return iK(wK._source);
+             if (null !== Kw ? ww = Kw === sw : (ww = ww.mutableReadLanes, (ww = (MO & ww) === ww) && (dw._workInProgressVersionPrimary = sw, DO.push(dw))), ww) return xw(dw._source);
```

#### 204. `bundles/bloxd.io/main.js` (Changed code · before: `L6272` → after: `L6272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L6272) · [Before (L6272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L6272)

```diff
-             }, RV.updateQueue = wK, wK.lastEffect = KK.next = KK) : null === (iK = wK.lastEffect) ? wK.lastEffect = KK.next = KK : (pK = iK.next, iK.next = KK, KK.next = pK, wK.lastEffect = KK), KK
+             }, nO.updateQueue = dw, dw.lastEffect = ww.next = ww) : null === (xw = dw.lastEffect) ? dw.lastEffect = ww.next = ww : (sw = xw.next, xw.next = ww, ww.next = sw, dw.lastEffect = ww), ww
```

#### 205. `bundles/bloxd.io/main.js` (Changed code · before: `L6367` → after: `L6367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L6367) · [Before (L6367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L6367)

```diff
-             if (null === XK ? AK.next = AK : (AK.next = XK.next, XK.next = AK), wK.pending = AK, XK = KK.alternate, KK === RV || null !== XK && XK === RV) YV = uV = !0;
+             if (null === vw ? ow.next = ow : (ow.next = vw.next, vw.next = ow), dw.pending = ow, vw = ww.alternate, ww === nO || null !== vw && vw === nO) PO = NO = !0;
```

#### 206. `bundles/bloxd.io/main.js` (Changed code · before: `L6569` → after: `L6569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L6569) · [Before (L6569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L6569)

```diff
-             return XK = KK.child, 0 === (aK & AK) && (aK = XK.memoizedProps, (iK = null !== (iK = iK.compare) ? iK : Ia)(aK, pK) && KK.ref === wK.ref) ? Lr(KK, wK, AK) : (wK.flags |= 1, (KK = tW(XK, pK)).ref = wK.ref, KK.return = wK, wK.child = KK)
+             return vw = ww.child, 0 === (Kw & ow) && (Kw = vw.memoizedProps, (xw = null !== (xw = xw.compare) ? xw : yK)(Kw, sw) && ww.ref === dw.ref) ? JW(ww, dw, ow) : (dw.flags |= 1, (ww = MC(vw, sw)).ref = dw.ref, ww.return = dw, dw.child = ww)
```

#### 207. `bundles/bloxd.io/main.js` (Changed code · before: `L6589` → after: `L6589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L6589) · [Before (L6589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L6589)

```diff
-                 if (0 === (1073741824 & iK)) return KK = null !== AK ? AK.baseLanes | iK : iK, wK.lanes = wK.childLanes = 1073741824, wK.memoizedState = {
+                 if (0 === (1073741824 & xw)) return ww = null !== ow ? ow.baseLanes | xw : xw, dw.lanes = dw.childLanes = 1073741824, dw.memoizedState = {
```

#### 208. `bundles/bloxd.io/main.js` (Changed code · before: `L6606` → after: `L6606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L6606) · [Before (L6606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L6606)

```diff
-             var AK = DA(iK) ? bA : hA.current;
+             var ow = ao(xw) ? Uo : po.current;
```

#### 209. `bundles/bloxd.io/main.js` (Changed code · before: `L6622` → after: `L6622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L6622) · [Before (L6622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L6622)

```diff
-               "object" === typeof QK && null !== QK ? QK = qX(QK) : QK = CA(wK, QK = DA(iK) ? bA : hA.current);
+               "object" === typeof Sw && null !== Sw ? Sw = yv(Sw) : Sw = io(dw, Sw = ao(xw) ? Uo : po.current);
```

#### 210. `bundles/bloxd.io/main.js` (Changed code · before: `L6629` → after: `L6629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L6629) · [Before (L6629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L6629)

```diff
-               XK = wK.stateNode, LX(KK, wK), VK = wK.memoizedProps, QK = wK.type === wK.elementType ? VK : vX(wK.type, VK), XK.props = QK, UK = wK.pendingProps, vK = XK.context, "object" === typeof(rK = iK.contextType) && null !== rK ? rK = qX(rK) : rK = CA(wK, rK = DA(iK) ? bA : … [truncated]
+               vw = dw.stateNode, Jv(ww, dw), Ow = dw.memoizedProps, Sw = dw.type === dw.elementType ? Ow : Yv(dw.type, Ow), vw.props = Sw, Hw = dw.pendingProps, bw = vw.context, "object" === typeof(Ww = xw.contextType) && null !== Ww ? Ww = yv(Ww) : Ww = io(dw, Ww = ao(xw) ? Uo : … [truncated]
```

#### 211. `bundles/bloxd.io/main.js` (Changed code · before: `L6712` → after: `L6712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L6712) · [Before (L6712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L6712)

```diff
-               Kv: null,
+               ub: null,
```

#### 212. `bundles/bloxd.io/main.js` (Changed code · before: `L6718` → after: `L6718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L6718) · [Before (L6718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L6718)

```diff
-             } : (XK.isBackwards = wK, XK.Kv = null, XK.renderingStartTime = 0, XK.last = pK, XK.tail = iK, XK.tailMode = aK, XK.lastEffect = AK)
+             } : (vw.isBackwards = dw, vw.ub = null, vw.renderingStartTime = 0, vw.last = sw, vw.tail = xw, vw.tailMode = Kw, vw.lastEffect = ow)
```

#### 213. `bundles/bloxd.io/main.js` (Changed code · before: `L6727` → after: `L6727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L6727) · [Before (L6727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L6727)

```diff
-               if (null !== KK && 0 !== (64 & KK.flags)) KK: for (KK = wK.child; null !== KK;) {
+               if (null !== ww && 0 !== (64 & ww.flags)) ww: for (ww = dw.child; null !== ww;) {
```

#### 214. `bundles/bloxd.io/main.js` (Changed code · before: `L6876` → after: `L6876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L6876) · [Before (L6876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L6876)

```diff
-                     switch (QK = 9 === AK.nodeType ? AK : AK.ownerDocument, KK === sw && (KK = tw(iK)), KK === sw ? "script" === iK ? ((KK = QK.createElement("div")).innerHTML = "<script><\/script>", KK = KK.removeChild(KK.firstChild)) : "string" === typeof pK.is ? KK = QK.create … [truncated]
+                     switch (Sw = 9 === ow.nodeType ? ow : ow.ownerDocument, ww === Dd && (ww = td(xw)), ww === Dd ? "script" === xw ? ((ww = Sw.createElement("div")).innerHTML = "<script><\/script>", ww = ww.removeChild(ww.firstChild)) : "string" === typeof sw.is ? ww = Sw.create … [truncated]
```

#### 215. `bundles/bloxd.io/main.js` (Changed code · before: `L6953` → after: `L6953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L6953) · [Before (L6953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L6953)

```diff
-                   iK = EX(GX.current), EX(mX.current), QV(wK) ? (pK = wK.stateNode, iK = wK.memoizedProps, pK[UA] = wK, pK.nodeValue !== iK && (wK.flags |= 4)) : ((pK = (9 === iK.nodeType ? iK : iK.ownerDocument).createTextNode(pK))[UA] = wK, wK.stateNode = pK)
+                   xw = Lv(Bv.current), Lv(Zv.current), bO(dw) ? (sw = dw.stateNode, xw = dw.memoizedProps, sw[mo] = dw, sw.nodeValue !== xw && (dw.flags |= 4)) : ((sw = (9 === xw.nodeType ? xw : xw.ownerDocument).createTextNode(sw))[mo] = dw, dw.stateNode = sw)
```

#### 216. `bundles/bloxd.io/main.js` (Changed code · before: `L6964` → after: `L6964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L6964) · [Before (L6964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L6964)

```diff
-                 if (VK = 0 !== (64 & wK.flags), null === (QK = pK.Kv))
+                 if (Ow = 0 !== (64 & dw.flags), null === (Sw = sw.ub))
```

#### 217. `bundles/bloxd.io/main.js` (Changed code · before: `L6985` → after: `L6985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L6985) · [Before (L6985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L6985)

```diff
-                   pK.isBackwards ? (QK.sibling = wK.child, wK.child = QK) : (null !== (iK = pK.last) ? iK.sibling = QK : wK.child = QK, pK.last = QK)
+                   sw.isBackwards ? (Sw.sibling = dw.child, dw.child = Sw) : (null !== (xw = sw.last) ? xw.sibling = Sw : dw.child = Sw, sw.last = Sw)
```

#### 218. `bundles/bloxd.io/main.js` (Changed code · before: `L6987` → after: `L6987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L6987) · [Before (L6987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L6987)

```diff
-                 return null !== pK.tail ? (iK = pK.tail, pK.Kv = iK, pK.tail = iK.sibling, pK.lastEffect = wK.lastEffect, pK.renderingStartTime = aX(), iK.sibling = null, wK = KV.current, LA(KV, VK ? 1 & wK | 2 : 1 & wK), iK) : null;
+                 return null !== sw.tail ? (xw = sw.tail, sw.ub = xw, sw.tail = xw.sibling, sw.lastEffect = dw.lastEffect, sw.renderingStartTime = Ov(), xw.sibling = null, dw = sO.current, fo(sO, Ow ? 1 & dw | 2 : 1 & dw), xw) : null;
```

#### 219. `bundles/bloxd.io/main.js` (Changed code · before: `L7137` → after: `L7137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L7137) · [Before (L7137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L7137)

```diff
-                 componentStack: null !== KK ? KK : ""
+                 componentStack: null !== ww ? ww : ""
```

#### 220. `bundles/bloxd.io/main.js` (Changed code · before: `L7168` → after: `L7168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L7168) · [Before (L7168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L7168)

```diff
-                   wK = (KK = wK.stateNode).getSnapshotBeforeUpdate(wK.elementType === wK.type ? iK : vX(wK.type, iK), pK), KK.__reactInternalSnapshotBeforeUpdate = wK
+                   dw = (ww = dw.stateNode).getSnapshotBeforeUpdate(dw.elementType === dw.type ? xw : Yv(dw.type, xw), sw), ww.__reactInternalSnapshotBeforeUpdate = dw
```

#### 221. `bundles/bloxd.io/main.js` (Changed code · before: `L7307` → after: `L7307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L7307) · [Before (L7307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L7307)

```diff
-             KK: {
+             ww: {
```

#### 222. `bundles/bloxd.io/main.js` (Changed code · before: `L7326` → after: `L7326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L7326) · [Before (L7326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L7326)

```diff
-             16 & iK.flags && (qw(wK, ""), iK.flags &= -17);KK: wK: for (iK = KK;;) {
+             16 & xw.flags && (Id(dw, ""), xw.flags &= -17);ww: dw: for (xw = ww;;) {
```

#### 223. `bundles/bloxd.io/main.js` (Changed code · before: `L7367` → after: `L7367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L7367) · [Before (L7367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L7367)

```diff
-                 KK: for (;;) {
+                 ww: for (;;) {
```

#### 224. `bundles/bloxd.io/main.js` (Changed code · before: `L7383` → after: `L7383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L7383) · [Before (L7383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L7383)

```diff
-                 KK: for (var VK = KK, rK = aK, QK = rK;;)
+                 ww: for (var Ow = ww, Ww = Kw, Sw = Ww;;)
```

#### 225. `bundles/bloxd.io/main.js` (Changed code · before: `L7528` → after: `L7528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L7528) · [Before (L7528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L7528)

```diff
-             return 0 !== (48 & Br) ? aX() : -1 !== bQ ? bQ : bQ = aX()
+             return 0 !== (48 & xS) ? Ov() : -1 !== iS ? iS : iS = Ov()
```

#### 226. `bundles/bloxd.io/main.js` (Changed code · before: `L7585` → after: `L7585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L7585) · [Before (L7585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L7585)

```diff
-             if (pK = Ti(KK, KK === KQ ? iQ : 0), wK = Si, 0 === pK) null !== iK && (iK !== nA && xA(iK), KK.callbackNode = null, KK.callbackPriority = 0);
+             if (sw = ex(ww, ww === sS ? oS : 0), dw = Rx, 0 === sw) null !== xw && (xw !== dv && zo(xw), ww.callbackNode = null, ww.callbackPriority = 0);
```

#### 227. `bundles/bloxd.io/main.js` (Changed code · before: `L7625` → after: `L7625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L7625) · [Before (L7625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L7625)

```diff
-             var iK = Ti(KK, KK === KQ ? iQ : 0);
+             var xw = ex(ww, ww === sS ? oS : 0);
```

#### 228. `bundles/bloxd.io/main.js` (Changed code · before: `L7776` → after: `L7776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L7776) · [Before (L7776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L7776)

```diff
-                 KK: {
+                 ww: {
```

#### 229. `bundles/bloxd.io/main.js` (Changed code · before: `L7858` → after: `L7858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L7858) · [Before (L7858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L7858)

```diff
-             return lr.current = kV, null === KK ? kV : KK
+             return wS.current = gO, null === ww ? gO : ww
```

#### 230. `bundles/bloxd.io/main.js` (Changed code · before: `L7898` → after: `L7898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L7898) · [Before (L7898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L7898)

```diff
-                 null !== KK && 0 === (2048 & KK.flags) && (null === KK.firstEffect && (KK.firstEffect = wK.firstEffect), null !== wK.lastEffect && (null !== KK.lastEffect && (KK.lastEffect.nextEffect = wK.firstEffect), KK.lastEffect = wK.lastEffect), 1 < wK.flags && (null !== KK. … [truncated]
+                 null !== ww && 0 === (2048 & ww.flags) && (null === ww.firstEffect && (ww.firstEffect = dw.firstEffect), null !== dw.lastEffect && (null !== ww.lastEffect && (ww.lastEffect.nextEffect = dw.firstEffect), ww.lastEffect = dw.lastEffect), 1 < dw.flags && (null !== ww. … [truncated]
```

#### 231. `bundles/bloxd.io/main.js` (Changed code · before: `L7932` → after: `L7932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L7932) · [Before (L7932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L7932)

```diff
-             if (null !== HQ && 0 === (24 & pK) && HQ.has(KK) && HQ.delete(KK), KK === KQ && (wQ = KQ = null, iQ = 0), 1 < iK.flags ? null !== iK.lastEffect ? (iK.lastEffect.nextEffect = iK, pK = iK.firstEffect) : pK = iK : pK = iK.firstEffect, null !== pK) {
+             if (null !== pS && 0 === (24 & sw) && pS.has(ww) && pS.delete(ww), ww === sS && (KS = sS = null, oS = 0), 1 < xw.flags ? null !== xw.lastEffect ? (xw.lastEffect.nextEffect = xw, sw = xw.firstEffect) : sw = xw : sw = xw.firstEffect, null !== sw) {
```

#### 232. `bundles/bloxd.io/main.js` (Changed code · before: `L7938` → after: `L7938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L7938) · [Before (L7938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L7938)

```diff
-                 else KK: if (rK = (rK = VK.ownerDocument) && rK.defaultView || window, (WK = rK.getSelection && rK.getSelection()) && 0 !== WK.rangeCount) {
+                 else ww: if (Ww = (Ww = Ow.ownerDocument) && Ww.defaultView || window, (Cw = Ww.getSelection && Ww.getSelection()) && 0 !== Cw.rangeCount) {
```

#### 233. `bundles/bloxd.io/main.js` (Changed code · before: `L7953` → after: `L7953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L7953) · [Before (L7953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L7953)

```diff
-                   wK: for (;;) {
+                   dw: for (;;) {
```

#### 234. `bundles/bloxd.io/main.js` (Changed code · before: `L8025` → after: `L8025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8025) · [Before (L8025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8025)

```diff
-                 null !== VK && ba(uK) && (YK = VK.start, void 0 === (qK = VK.end) && (qK = YK), "selectionStart" in uK ? (uK.selectionStart = YK, uK.selectionEnd = Math.min(qK, uK.value.length)) : (qK = (YK = uK.ownerDocument || document) && YK.defaultView || window).getSelection … [truncated]
+                 null !== Ow && TK(Vw) && (Iw = Ow.start, void 0 === (Nw = Ow.end) && (Nw = Iw), "selectionStart" in Vw ? (Vw.selectionStart = Iw, Vw.selectionEnd = Math.min(Nw, Vw.value.length)) : (Nw = (Iw = Vw.ownerDocument || document) && Iw.defaultView || window).getSelection … [truncated]
```

#### 235. `bundles/bloxd.io/main.js` (Changed code · before: `L8190-L8191` → after: `L8190-L8191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8190-L8191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8190-L8191) · [Before (L8190-L8191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8190-L8191)

```diff
-             else KK: switch (KK) {
-               case LK:
+             else ww: switch (ww) {
+               case Ew:
```

#### 236. `bundles/bloxd.io/main.js` (Changed code · before: `L8193` → after: `L8193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8193) · [Before (L8193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8193)

```diff
-               case eK:
+               case uw:
```

#### 237. `bundles/bloxd.io/main.js` (Changed code · before: `L8196` → after: `L8196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8196) · [Before (L8196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8196)

```diff
-               case HK:
+               case fw:
```

#### 238. `bundles/bloxd.io/main.js` (Changed code · before: `L8199` → after: `L8199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8199) · [Before (L8199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8199)

```diff
-               case hK:
+               case Jw:
```

#### 239. `bundles/bloxd.io/main.js` (Changed code · before: `L8201` → after: `L8201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8201) · [Before (L8201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8201)

```diff
-               case DK:
+               case iw:
```

#### 240. `bundles/bloxd.io/main.js` (Changed code · before: `L8203` → after: `L8203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8203) · [Before (L8203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8203)

```diff
-               case JK:
+               case aw:
```

#### 241. `bundles/bloxd.io/main.js` (Changed code · before: `L8205` → after: `L8205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8205) · [Before (L8205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8205)

```diff
-               case oK:
+               case rw:
```

#### 242. `bundles/bloxd.io/main.js` (Changed code · before: `L8207` → after: `L8207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8207) · [Before (L8207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8207)

```diff
-               case FK:
+               case lw:
```

#### 243. `bundles/bloxd.io/main.js` (Changed code · before: `L8211` → after: `L8211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8211) · [Before (L8211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8211)

```diff
-                   case NK:
+                   case pw:
```

#### 244. `bundles/bloxd.io/main.js` (Changed code · before: `L8214` → after: `L8214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8214) · [Before (L8214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8214)

```diff
-                   case bK:
+                   case Tw:
```

#### 245. `bundles/bloxd.io/main.js` (Changed code · before: `L8217` → after: `L8217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8217) · [Before (L8217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8217)

```diff
-                   case CK:
+                   case Uw:
```

#### 246. `bundles/bloxd.io/main.js` (Changed code · before: `L8220` → after: `L8220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8220) · [Before (L8220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8220)

```diff
-                   case MK:
+                   case Aw:
```

#### 247. `bundles/bloxd.io/main.js` (Changed code · before: `L8223` → after: `L8223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8223) · [Before (L8223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8223)

```diff
-                   case OK:
+                   case jw:
```

#### 248. `bundles/bloxd.io/main.js` (Changed code · before: `L8226` → after: `L8226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8226) · [Before (L8226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8226)

```diff
-                   case dK:
+                   case hw:
```

#### 249. `bundles/bloxd.io/main.js` (Changed code · before: `L8230` → after: `L8230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8230) · [Before (L8230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8230)

```diff
-                 throw Error(XK(130, null == KK ? KK : typeof KK, ""))
+                 throw Error(vw(130, null == ww ? ww : typeof ww, ""))
```

#### 250. `bundles/bloxd.io/main.js` (Changed code · before: `L8263-L8264` → after: `L8263-L8264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8263-L8264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8263-L8264) · [Before (L8263-L8264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8263-L8264)

```diff
-             KK: if (iK) {
-               wK: {
+             ww: if (xw) {
+               dw: {
```

#### 251. `bundles/bloxd.io/main.js` (Changed code · before: `L8291` → after: `L8291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8291) · [Before (L8291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8291)

```diff
-             return null === wK.context ? wK.context = iK : wK.pendingContext = iK, (wK = HX(AK, VK)).payload = {
+             return null === dw.context ? dw.context = xw : dw.pendingContext = xw, (dw = pv(ow, Ow)).payload = {
```

#### 252. `bundles/bloxd.io/main.js` (Changed code · before: `L8303` → after: `L8303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8303) · [Before (L8303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8303)

```diff
-               KK.retryLane = 0 !== iK && iK < wK ? iK : wK
+               ww.retryLane = 0 !== xw && xw < dw ? xw : dw
```

#### 253. `bundles/bloxd.io/main.js` (Changed code · before: `L8405` → after: `L8405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8405) · [Before (L8405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8405)

```diff
-                       if (null !== (aK = wK.memoizedState) && (aK.Kv = null, aK.tail = null, aK.lastEffect = null), LA(KV, KV.current), pK) break;
+                       if (null !== (Kw = dw.memoizedState) && (Kw.ub = null, Kw.tail = null, Kw.lastEffect = null), fo(sO, sO.current), sw) break;
```

#### 254. `bundles/bloxd.io/main.js` (Changed code · before: `L8430` → after: `L8430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8430) · [Before (L8430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8430)

```diff
-                 KK: {
+                 ww: {
```

#### 255. `bundles/bloxd.io/main.js` (Changed code · before: `L8456` → after: `L8456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8456) · [Before (L8456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8456)

```diff
-                 return pK = wK.type, aK = wK.pendingProps, rr(KK, wK, pK, aK = wK.elementType === pK ? aK : vX(pK, aK), iK);
+                 return sw = dw.type, Kw = dw.pendingProps, HW(ww, dw, sw, Kw = dw.elementType === sw ? Kw : Yv(sw, Kw), xw);
```

#### 256. `bundles/bloxd.io/main.js` (Changed code · before: `L8458` → after: `L8458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8458) · [Before (L8458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8458)

```diff
-                 return pK = wK.type, aK = wK.pendingProps, Qr(KK, wK, pK, aK = wK.elementType === pK ? aK : vX(pK, aK), iK);
+                 return sw = dw.type, Kw = dw.pendingProps, bW(ww, dw, sw, Kw = dw.elementType === sw ? Kw : Yv(sw, Kw), xw);
```

#### 257. `bundles/bloxd.io/main.js` (Changed code · before: `L8480` → after: `L8480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8480) · [Before (L8480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8480)

```diff
-                 return pK = wK.type, aK = wK.pendingProps, pr(KK, wK, pK, aK = wK.elementType === pK ? aK : vX(pK, aK), iK);
+                 return sw = dw.type, Kw = dw.pendingProps, vW(ww, dw, sw, Kw = dw.elementType === sw ? Kw : Yv(sw, Kw), xw);
```

#### 258. `bundles/bloxd.io/main.js` (Changed code · before: `L8487` → after: `L8487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8487) · [Before (L8487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8487)

```diff
-                 KK: {
+                 ww: {
```

#### 259. `bundles/bloxd.io/main.js` (Changed code · before: `L8538` → after: `L8538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8538) · [Before (L8538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8538)

```diff
-                 return pK = wK.type, aK = wK.pendingProps, aK = wK.elementType === pK ? aK : vX(pK, aK), null !== KK && (KK.alternate = null, wK.alternate = null, wK.flags |= 2), wK.tag = 1, DA(pK) ? (KK = !0, dA(wK)) : KK = !1, YX(wK, iK), dX(wK, pK, aK), eX(wK, pK, aK, iK), Wr( … [truncated]
+                 return sw = dw.type, Kw = dw.pendingProps, Kw = dw.elementType === sw ? Kw : Yv(sw, Kw), null !== ww && (ww.alternate = null, dw.alternate = null, dw.flags |= 2), dw.tag = 1, ao(sw) ? (ww = !0, qo(dw)) : ww = !1, Pv(dw, xw), uv(dw, sw, Kw), lv(dw, sw, Kw, xw), mW( … [truncated]
```

#### 260. `bundles/bloxd.io/main.js` (Changed code · before: `L8696-L8697` → after: `L8696-L8697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8696-L8697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8696-L8697) · [Before (L8696-L8697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8696-L8697)

```diff
-           KK.exports = iK(94)
-         }, , , , , , (KK, wK) => {
+           ww.exports = xw(99)
+         }, , , , , , , , , (ww, dw) => {
```

#### 261. `bundles/bloxd.io/main.js` (Changed code · before: `L8774` → after: `L8774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8774) · [Before (L8774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8774)

```diff
-             KK: for (;;) {
+             ww: for (;;) {
```

#### 262. `bundles/bloxd.io/main.js` (Changed code · before: `L8792` → after: `L8792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8792) · [Before (L8792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8792)

```diff
-                 KK: for (var pK = 0, aK = KK.length; pK < aK;) {
+                 ww: for (var sw = 0, Kw = ww.length; sw < Kw;) {
```

#### 263. `bundles/bloxd.io/main.js` (Changed code · before: `L8811` → after: `L8811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8811) · [Before (L8811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8811)

```diff
-             return 0 !== iK ? iK : KK.id - wK.id
+             return 0 !== xw ? xw : ww.id - dw.id
```

#### 264. `bundles/bloxd.io/main.js` (Changed code · before: `L8851` → after: `L8851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8851) · [Before (L8851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8851)

```diff
-                   iK = wK.unstable_now(), "function" === typeof VK ? CK.callback = VK : CK === IK(hK) && LK(hK), dK(iK)
+                   xw = dw.unstable_now(), "function" === typeof Ow ? Uw.callback = Ow : Uw === yw(Jw) && Ew(Jw), hw(xw)
```

#### 265. `bundles/bloxd.io/main.js` (Changed code · before: `L8911` → after: `L8911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8911) · [Before (L8911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8911)

```diff
-             switch ("object" === typeof XK && null !== XK ? XK = "number" === typeof(XK = XK.delay) && 0 < XK ? VK + XK : VK : XK = VK, KK) {
+             switch ("object" === typeof vw && null !== vw ? vw = "number" === typeof(vw = vw.delay) && 0 < vw ? Ow + vw : Ow : vw = Ow, ww) {
```

#### 266. `bundles/bloxd.io/main.js` (Changed code · before: `L8947` → after: `L8947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8947) · [Before (L8947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8947)

```diff
-         }, , (KK, wK, iK) => {
+         }, , , , , , , (ww, dw, xw) => {
```

#### 267. `bundles/bloxd.io/main.js` (Changed code · before: `L8984-L8987` → after: `L8984-L8987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8984-L8987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8984-L8987) · [Before (L8984-L8987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8984-L8987)

```diff
-           var pK = iK(841),
-             aK = iK(850),
-             AK = iK(866),
-             XK = iK(100),
+           var sw = xw(938),
+             Kw = xw(942),
+             ow = xw(952),
+             vw = xw(108),
```

#### 268. `bundles/bloxd.io/main.js` (Changed code · before: `L8989-L8998` → after: `L8989-L8998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8989-L8998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L8989-L8998) · [Before (L8989-L8998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L8989-L8998)

```diff
-             rK = iK(102),
-             QK = iK(732),
-             WK = iK(739),
-             UK = iK(36),
-             vK = iK(750),
-             sK = iK(775),
-             jK = iK(825),
-             tK = iK(831),
-             RK = iK(746);
-           sK.subsiteUsed && !sK.subsiteUsedData[sK.subsiteUsed].enabled && console.error(`Selected subsiteUsed ${sK.subsiteUsed} but it is not enabled`);
+             Ww = xw(113),
+             Sw = xw(836),
+             Cw = xw(842),
+             Hw = xw(30),
+             bw = xw(855),
+             mw = xw(879),
+             Dw = xw(922),
+             Yw = xw(924),
+             tw = xw(850);
+           mw.subsiteUsed && !mw.subsiteUsedData[mw.subsiteUsed].enabled && console.error(`Selected subsiteUsed ${mw.subsiteUsed} but it is not enabled`);
```

#### 269. `bundles/bloxd.io/main.js` (Changed code · before: `L9006` → after: `L9006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L9006) · [Before (L9006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L9006)

```diff
-             return [`Browser: ${YK()}`, `Version: ${qK()}`, `Platform: ${navigator.platform}`, `Platform Type: ${NK()}`, `Input Type: ${(0,QK.b)()}`].join(KK)
+             return [`Browser: ${Iw()}`, `Version: ${Nw()}`, `Platform: ${navigator.platform}`, `Platform Type: ${pw()}`, `Input Type: ${(0,Sw.d)()}`].join(ww)
```

#### 270. `bundles/bloxd.io/main.js` (Changed code · before: `L9034` → after: `L9034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L9034) · [Before (L9034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L9034)

```diff
-             return PK().getPlatformType() || ("touchOnly" === (0, QK.b)() ? "tablet" : "desktop")
+             return nw().getPlatformType() || ("touchOnly" === (0, Sw.d)() ? "tablet" : "desktop")
```

#### 271. `bundles/bloxd.io/main.js` (Changed code · before: `L9047` → after: `L9047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L9047) · [Before (L9047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L9047)

```diff
-             return (0, pK.j)(NK())
+             return (0, sw.i)(pw())
```

#### 272. `bundles/bloxd.io/main.js` (Changed code · before: `L9052` → after: `L9052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L9052) · [Before (L9052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L9052)

```diff
-             return "macos" === KK && navigator.maxTouchPoints > 1 ? "ios" : "linux" !== KK || "Linux armv81" !== navigator.platform && "touchOnly" !== (0, QK.b)() ? aK.B.includes(KK) ? KK : "other" : "android"
+             return "macos" === ww && navigator.maxTouchPoints > 1 ? "ios" : "linux" !== ww || "Linux armv81" !== navigator.platform && "touchOnly" !== (0, Sw.d)() ? Kw.y.includes(ww) ? ww : "other" : "android"
```

#### 273. `bundles/bloxd.io/main.js` (Changed code · before: `L9065` → after: `L9065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L9065) · [Before (L9065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L9065)

```diff
-             return aK.O.includes(KK) ? KK : "other"
+             return Kw.M.includes(ww) ? ww : "other"
```

#### 274. `bundles/bloxd.io/main.js` (Changed code · before: `L9070` → after: `L9070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L9070) · [Before (L9070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L9070)

```diff
-             return !oK() && ("mobile" === KK || "tablet" === KK || "touchOnly" === (0, QK.b)() || rK.currentUrl.hasSearchParam("mobile"))
+             return !rw() && ("mobile" === ww || "tablet" === ww || "touchOnly" === (0, Sw.d)() || Ww.currentUrl.hasSearchParam("mobile"))
```

#### 275. `bundles/bloxd.io/main.js` (Changed code · before: `L9082` → after: `L9082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L9082) · [Before (L9082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L9082)

```diff
-             return (0, aK.s)(sK.siteUsed)
+             return (0, Kw.r)(mw.siteUsed)
```

#### 276. `bundles/bloxd.io/main.js` (Changed code · before: `L9086` → after: `L9086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L9086) · [Before (L9086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L9086)

```diff
-             return MK() || "mouseOnly" !== (0, QK.b)() || navigator.maxTouchPoints > 0
+             return Aw() || "mouseOnly" !== (0, Sw.d)() || navigator.maxTouchPoints > 0
```

#### 277. `bundles/bloxd.io/main.js` (Changed code · before: `L9106-L9107` → after: `L9106-L9107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9106-L9107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L9106-L9107) · [Before (L9106-L9107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L9106-L9107)

```diff
-               useRecaptcha: !AK.k.recaptchaDisabled && !(0, sK.isDiscordClient)(),
-               useTurnstile: !AK.k.turnstileDisabled && !(0, sK.isDiscordClient)() && "mobileIos" !== sK.siteUsed && !jK.e,
+               useRecaptcha: !ow.f.recaptchaDisabled && !(0, mw.isDiscordClient)(),
+               useTurnstile: !ow.f.turnstileDisabled && !(0, mw.isDiscordClient)() && "mobileIos" !== mw.siteUsed && !Dw.b,
```

#### 278. `bundles/bloxd.io/main.js` (Changed code · before: `L9142-L9143` → after: `L9142-L9143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9142-L9143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L9142-L9143) · [Before (L9142-L9143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L9142-L9143)

```diff
-               const KK = (0, RK.o)();
-               return void 0 === KK ? "not_probed" : (0, tK.c)(KK)
+               const ww = (0, tw.s)();
+               return void 0 === ww ? "not_probed" : (0, Yw.d)(ww)
```

#### 279. `bundles/bloxd.io/main.js` (Changed code · before: `L9145` → after: `L9145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L9145) · [Before (L9145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L9145)

```diff
-             return EK ??= (0, tK.c)((0, RK.t)()), EK
+             return Xw ??= (0, Yw.d)((0, tw.v)()), Xw
```

#### 280. `bundles/bloxd.io/main.js` (Changed code · before: `L9174` → after: `L9174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L9174) · [Before (L9174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L9174)

```diff
-             const pK = null !== (KK = null !== (wK = mK) && void 0 !== wK ? wK : null === (iK = (0, RK.t)()) || void 0 === iK ? void 0 : iK.vendor) && void 0 !== KK ? KK : null;
+             const sw = null !== (ww = null !== (dw = Gw) && void 0 !== dw ? dw : null === (xw = (0, tw.v)()) || void 0 === xw ? void 0 : xw.vendor) && void 0 !== ww ? ww : null;
```

#### 281. `bundles/bloxd.io/main.js` (Changed code · before: `L9181` → after: `L9181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L9181) · [Before (L9181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L9181)

```diff
-               const pK = null !== (KK = null !== (wK = mK) && void 0 !== wK ? wK : null === (iK = (0, RK.o)()) || void 0 === iK ? void 0 : iK.vendor) && void 0 !== KK ? KK : null;
+               const sw = null !== (ww = null !== (dw = Gw) && void 0 !== dw ? dw : null === (xw = (0, tw.s)()) || void 0 === xw ? void 0 : xw.vendor) && void 0 !== ww ? ww : null;
```

#### 282. `bundles/bloxd.io/main.js` (Changed code · before: `L9212` → after: `L9212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L9212) · [Before (L9212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L9212)

```diff
-               const wK = await (0, WK.A)(KK);
+               const dw = await (0, Cw.x)(ww);
```

#### 283. `bundles/bloxd.io/main.js` (Changed code · before: `L9217` → after: `L9217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L9217) · [Before (L9217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L9217)

```diff
-               return UK.f.setItem(WK.L, pK), (0, vK.c)(pK), UK.f.setItem(WK.J, (0, WK.p)(iK)), "usable"
+               return Hw.k.setItem(Cw.I, sw), (0, bw.c)(sw), Hw.k.setItem(Cw.F, (0, Cw.m)(xw)), "usable"
```

#### 284. `bundles/bloxd.io/main.js` (Changed code · before: `L9231` → after: `L9231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L9231) · [Before (L9231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L9231)

```diff
-                     for (let pK, aK, AK = 0, XK = 0; aK = KK.charAt(XK++); ~aK && (pK = AK % 4 ? 64 * pK + aK : aK, AK++ % 4) ? wK += String.fromCharCode(255 & pK >> (-2 * AK & 6)) : 0) aK = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(aK);
+                     for (let sw, Kw, ow = 0, vw = 0; Kw = ww.charAt(vw++); ~Kw && (sw = ow % 4 ? 64 * sw + Kw : Kw, ow++ % 4) ? dw += String.fromCharCode(255 & sw >> (-2 * ow & 6)) : 0) Kw = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(Kw);
```

#### 285. `bundles/bloxd.io/main.js` (Changed code · before: `L9238` → after: `L9238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L9238) · [Before (L9238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L9238)

```diff
-                 return XK ? aK = XK : (aK = Qw.kGdYVv(aK), KK[AK] = aK), aK
+                 return vw ? Kw = vw : (Kw = Cd.kGdYVv(Kw), ww[ow] = Kw), Kw
```

#### 286. `bundles/bloxd.io/main.js` (Changed code · before: `L9259` → after: `L9259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L9259) · [Before (L9259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L9259)

```diff
-                 KK = null !== (wK = KK) && void 0 !== wK ? wK : "";
+                 ww = null !== (dw = ww) && void 0 !== dw ? dw : "";
```

#### 287. `bundles/bloxd.io/main.js` (Changed code · before: `L9263` → after: `L9263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L9263) · [Before (L9263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L9263)

```diff
-                   iK += (null !== (pK = KK[aK]) && void 0 !== pK ? pK : aK.toString()).charCodeAt(0).toString(32)
+                   xw += (null !== (sw = ww[Kw]) && void 0 !== sw ? sw : Kw.toString()).charCodeAt(0).toString(32)
```

#### 288. `bundles/bloxd.io/main.js` (Changed code · before: `L9267` → after: `L9267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L9267) · [Before (L9267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L9267)

```diff
-               vw = iK(871).shouldUseUkPrivacyPolicy;
+               md = xw(958).shouldUseUkPrivacyPolicy;
```

#### 289. `bundles/bloxd.io/main.js` (Changed code · before: `L9270` → after: `L9270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L9270) · [Before (L9270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L9270)

```diff
-         }, , , , function(KK) {
+         }, , function(ww) {
```

#### 290. `bundles/bloxd.io/main.js` (Changed code · before: `L9552` → after: `L9552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L9552) · [Before (L9552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L9552)

```diff
-               var pK, aK = (pK = iK(91)) && pK.__esModule ? pK : {
+               var sw, Kw = (sw = xw(91)) && sw.__esModule ? sw : {
```

#### 291. `bundles/bloxd.io/main.js` (Changed code · before: `L9604` → after: `L9604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L9604) · [Before (L9604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L9604)

```diff
-                 return KK && KK.__esModule ? KK : {
+                 return ww && ww.__esModule ? ww : {
```

#### 292. `bundles/bloxd.io/main.js` (Changed code · before: `L9753` → after: `L9753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L9753) · [Before (L9753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L9753)

```diff
-               var pK, aK = (pK = iK(17)) && pK.__esModule ? pK : {
+               var sw, Kw = (sw = xw(17)) && sw.__esModule ? sw : {
```

#### 293. `bundles/bloxd.io/main.js` (Changed code · before: `L10153` → after: `L10153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10153) · [Before (L10153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10153)

```diff
-               var pK, aK = (pK = iK(17)) && pK.__esModule ? pK : {
+               var sw, Kw = (sw = xw(17)) && sw.__esModule ? sw : {
```

#### 294. `bundles/bloxd.io/main.js` (Changed code · before: `L10294` → after: `L10294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10294) · [Before (L10294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10294)

```diff
-               var pK, aK = (pK = iK(17)) && pK.__esModule ? pK : {
+               var sw, Kw = (sw = xw(17)) && sw.__esModule ? sw : {
```

#### 295. `bundles/bloxd.io/main.js` (Changed code · before: `L10494` → after: `L10494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10494) · [Before (L10494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10494)

```diff
-               var pK, aK = (pK = iK(17)) && pK.__esModule ? pK : {
+               var sw, Kw = (sw = xw(17)) && sw.__esModule ? sw : {
```

#### 296. `bundles/bloxd.io/main.js` (Changed code · before: `L10565` → after: `L10565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10565) · [Before (L10565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10565)

```diff
-         }, , (KK, wK, iK) => {
+         }, , , , , (ww, dw, xw) => {
```

#### 297. `bundles/bloxd.io/main.js` (Changed code · before: `L10571` → after: `L10571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10571) · [Before (L10571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10571)

```diff
-           var pK = iK(110);
+           var sw = xw(122);
```

#### 298. `bundles/bloxd.io/main.js` (Changed code · before: `L10574` → after: `L10574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10574) · [Before (L10574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10574)

```diff
-             XK = ["lobby", "vm", "scope", "category", "section", "page", "tab", "viewAs", "sort", "filters", "q", "replay", "endedAt", aK, AK, pK.m];
+             vw = ["lobby", "vm", "scope", "category", "section", "page", "tab", "viewAs", "sort", "filters", "q", "replay", "endedAt", Kw, ow, sw.n];
```

#### 299. `bundles/bloxd.io/main.js` (Changed code · before: `L10609` → after: `L10609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10609) · [Before (L10609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10609)

```diff
-                 VK = pK.pathname + (AK ? `?${AK}` : "") + pK.hash;
+                 Ow = sw.pathname + (ow ? `?${ow}` : "") + sw.hash;
```

#### 300. `bundles/bloxd.io/main.js` (Changed code · before: `L10626` → after: `L10626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10626) · [Before (L10626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10626)

```diff
-                     for (let pK, aK, AK = 0, XK = 0; aK = KK.charAt(XK++); ~aK && (pK = AK % 4 ? 64 * pK + aK : aK, AK++ % 4) ? wK += String.fromCharCode(255 & pK >> (-2 * AK & 6)) : 0) aK = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(aK);
+                     for (let sw, Kw, ow = 0, vw = 0; Kw = ww.charAt(vw++); ~Kw && (sw = ow % 4 ? 64 * sw + Kw : Kw, ow++ % 4) ? dw += String.fromCharCode(255 & sw >> (-2 * ow & 6)) : 0) Kw = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(Kw);
```

#### 301. `bundles/bloxd.io/main.js` (Changed code · before: `L10633` → after: `L10633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10633) · [Before (L10633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10633)

```diff
-                 return XK ? aK = XK : (aK = rK.TgIWQA(aK), KK[AK] = aK), aK
+                 return vw ? Kw = vw : (Kw = Ww.TgIWQA(Kw), ww[ow] = Kw), Kw
```

#### 302. `bundles/bloxd.io/main.js` (Changed code · before: `L10645` → after: `L10645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10645) · [Before (L10645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10645)

```diff
-                 "string" === typeof(null === (wK = KK.data) || void 0 === wK ? void 0 : wK.type) && "updateSearchParam" === (null === (iK = KK.data) || void 0 === iK ? void 0 : iK.type) && (console.log(`Adding search param ${KK.data.name} with value ${KK.data.value}`), VK.setSear … [truncated]
+                 "string" === typeof(null === (dw = ww.data) || void 0 === dw ? void 0 : dw.type) && "updateSearchParam" === (null === (xw = ww.data) || void 0 === xw ? void 0 : xw.type) && (console.log(`Adding search param ${ww.data.name} with value ${ww.data.value}`), Ow.setSear … [truncated]
```

#### 303. `bundles/bloxd.io/main.js` (Changed code · before: `L10672` → after: `L10672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10672) · [Before (L10672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10672)

```diff
-         }, , , , , , , , (KK, wK, iK) => {
+         }, , , , , , , , , (ww, dw, xw) => {
```

#### 304. `bundles/bloxd.io/main.js` (Changed code · before: `L10674-L10676` → after: `L10674-L10676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10674-L10676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10674-L10676) · [Before (L10674-L10676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10674-L10676)

```diff
-             d: () => WK,
-             h: () => sK,
-             i: () => QK,
+             c: () => Cw,
+             g: () => mw,
+             k: () => Sw,
```

#### 305. `bundles/bloxd.io/main.js` (Changed code · before: `L10678-L10679` → after: `L10678-L10679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10678-L10679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10678-L10679) · [Before (L10678-L10679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10678-L10679)

```diff
-             m: () => UK,
-             q: () => vK
+             n: () => Hw,
+             r: () => bw
```

#### 306. `bundles/bloxd.io/main.js` (Changed code · before: `L10681-L10686` → after: `L10681-L10686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10681-L10686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10681-L10686) · [Before (L10681-L10686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10681-L10686)

```diff
-           var pK = iK(117),
-             aK = iK(710),
-             AK = iK(730),
-             XK = iK(146),
-             VK = iK(137),
-             rK = iK(430);
+           var sw = xw(125),
+             Kw = xw(801),
+             ow = xw(827),
+             vw = xw(161),
+             Ow = xw(149),
+             Ww = xw(476);
```

#### 307. `bundles/bloxd.io/main.js` (Changed code · before: `L10690` → after: `L10690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10690) · [Before (L10690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10690)

```diff
-             return !(null === (iK = (0, VK.b)(pK.d, KK)) || void 0 === iK || !iK.showWorldsInsteadOfCustomLobbies) && (0, aK.w)(wK)
+             return !(null === (xw = (0, Ow.e)(sw.c, ww)) || void 0 === xw || !xw.showWorldsInsteadOfCustomLobbies) && (0, Kw.y)(dw)
```

#### 308. `bundles/bloxd.io/main.js` (Changed code · before: `L10695-L10696` → after: `L10695-L10696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10695-L10696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10695-L10696) · [Before (L10695-L10696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10695-L10696)

```diff
-             pK = QK(KK, wK) ? jK : sK(KK);
-             let aK = `/play/${encodeURIComponent(pK)}`;
+             sw = Sw(ww, dw) ? Dw : mw(ww);
+             let Kw = `/play/${encodeURIComponent(sw)}`;
```

#### 309. `bundles/bloxd.io/main.js` (Changed code · before: `L10698` → after: `L10698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10698) · [Before (L10698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10698)

```diff
-             (0, rK.K)(wK) || AK.set("lobby", wK), (0, rK.K)(wK) || (0, rK.K)(iK) || AK.set("vm", iK);
+             (0, Ww.J)(dw) || ow.set("lobby", dw), (0, Ww.J)(dw) || (0, Ww.J)(xw) || ow.set("vm", xw);
```

#### 310. `bundles/bloxd.io/main.js` (Changed code · before: `L10700` → after: `L10700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10700) · [Before (L10700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10700)

```diff
-             return XK && (aK += `?${XK}`), aK
+             return vw && (Kw += `?${vw}`), Kw
```

#### 311. `bundles/bloxd.io/main.js` (Changed code · before: `L10705` → after: `L10705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10705) · [Before (L10705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10705)

```diff
-             const iK = new URL(KK, AK.c);
+             const xw = new URL(ww, ow.b);
```

#### 312. `bundles/bloxd.io/main.js` (Changed code · before: `L10708` → after: `L10708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10708) · [Before (L10708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10708)

```diff
-             return `${iK.pathname}${""===iK.search?"?":`${iK.search}&`}${UK}=${pK}`
+             return `${xw.pathname}${""===xw.search?"?":`${xw.search}&`}${Hw}=${sw}`
```

#### 313. `bundles/bloxd.io/main.js` (Changed code · before: `L10713` → after: `L10713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10713) · [Before (L10713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10713)

```diff
-             const aK = null === (wK = (0, VK.b)(pK.d, KK)) || void 0 === wK ? void 0 : wK.urlGameName;
+             const Kw = null === (dw = (0, Ow.e)(sw.c, ww)) || void 0 === dw ? void 0 : dw.urlGameName;
```

#### 314. `bundles/bloxd.io/main.js` (Changed code · before: `L10715-L10717` → after: `L10715-L10717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10715-L10717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10715-L10717) · [Before (L10715-L10717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10715-L10717)

```diff
-             const AK = (0, XK.yb)(KK),
-               rK = null === (iK = (0, VK.b)(pK.d, AK)) || void 0 === iK ? void 0 : iK.urlGameNameWithoutVariation;
-             return rK ? `${rK}${KK.slice(AK.length)}` : KK
+             const ow = (0, vw.Ib)(ww),
+               Ww = null === (xw = (0, Ow.e)(sw.c, ow)) || void 0 === xw ? void 0 : xw.urlGameNameWithoutVariation;
+             return Ww ? `${Ww}${ww.slice(ow.length)}` : ww
```

#### 315. `bundles/bloxd.io/main.js` (Changed code · before: `L10729` → after: `L10729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10729) · [Before (L10729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10729)

```diff
-             return (0, aK.y)(iK) ? iK : null !== (wK = function() {
+             return (0, Kw.z)(xw) ? xw : null !== (dw = function() {
```

#### 316. `bundles/bloxd.io/main.js` (Changed code · before: `L10735` → after: `L10735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10735) · [Before (L10735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10735)

```diff
-                 for (const KK of Object.keys(pK.d)) RK.set(KK.toLowerCase(), KK), RK.set(sK(KK).toLowerCase(), KK)
+                 for (const ww of Object.keys(sw.c)) tw.set(ww.toLowerCase(), ww), tw.set(mw(ww).toLowerCase(), ww)
```

#### 317. `bundles/bloxd.io/main.js` (Changed code · before: `L10738` → after: `L10738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10738) · [Before (L10738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10738)

```diff
-             }().get(KK.toLowerCase())) && void 0 !== wK ? wK : iK
+             }().get(ww.toLowerCase())) && void 0 !== dw ? dw : xw
```

#### 318. `bundles/bloxd.io/main.js` (Changed code · before: `L10740` → after: `L10740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10740) · [Before (L10740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10740)

```diff
-         }, , , , , , , (KK, wK, iK) => {
+         }, , , (ww, dw, xw) => {
```

#### 319. `bundles/bloxd.io/main.js` (Changed code · before: `L10742` → after: `L10742-L10744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10742-L10744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10742-L10744) · [Before (L10742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10742)

```diff
-             d: () => Xw,
+             c: () => Od,
+             f: () => md,
+             g: () => Cd,
```

#### 320. `bundles/bloxd.io/main.js` (Changed code · before: `L10744-L10748` → after: `L10746-L10748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10746-L10748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10746-L10748) · [Before (L10744-L10748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10744-L10748)

```diff
-             j: () => Qw,
-             m: () => rw,
-             p: () => sw,
-             s: () => Uw,
-             w: () => Ww
+             i: () => Dd,
+             k: () => bd,
+             n: () => Hd
```

#### 321. `bundles/bloxd.io/main.js` (Changed code · before: `L10750-L10761` → after: `L10750-L10761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10750-L10761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10750-L10761) · [Before (L10750-L10761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10750-L10761)

```diff
-           var pK = iK(124),
-             aK = iK(137),
-             AK = iK(140),
-             XK = iK(451),
-             VK = iK(453);
-           var rK = iK(456),
-             QK = iK(460),
-             WK = iK(468),
-             UK = iK(473),
-             vK = iK(475),
-             sK = iK(484),
-             jK = iK(489);
+           var sw = xw(131),
+             Kw = xw(149),
+             ow = xw(156),
+             vw = xw(503),
+             Ow = xw(508);
+           var Ww = xw(510),
+             Sw = xw(516),
+             Cw = xw(521),
+             Hw = xw(526),
+             bw = xw(534),
+             mw = xw(543),
+             Dw = xw(547);
```

#### 322. `bundles/bloxd.io/main.js` (Changed code · before: `L10777-L10782` → after: `L10777-L10782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10777-L10782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10777-L10782) · [Before (L10777-L10782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10777-L10782)

```diff
-           var RK = iK(500),
-             cK = iK(508),
-             PK = iK(512),
-             uK = iK(516),
-             YK = iK(519),
-             qK = iK(521);
+           var tw = xw(556),
+             Mw = xw(562),
+             nw = xw(570),
+             Vw = xw(576),
+             Iw = xw(582),
+             Nw = xw(588);
```

#### 323. `bundles/bloxd.io/main.js` (Changed code · before: `L10798-L10811` → after: `L10798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10798) · [Before (L10798-L10811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10798-L10811)

```diff
-           var IK = iK(529),
-             LK = iK(531),
-             HK = iK(538),
-             hK = iK(541),
-             NK = iK(543),
-             bK = iK(548),
-             CK = iK(555),
-             DK = iK(564),
-             JK = iK(573),
-             MK = iK(576),
-             OK = iK(585),
-             dK = iK(587),
-             fK = iK(596),
-             eK = iK(600),
+           var yw = xw(593),
```

#### 324. `bundles/bloxd.io/main.js` (Changed code · before: `L10814-L10818` → after: `L10802-L10806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10802-L10806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10802-L10806) · [Before (L10814-L10818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10814-L10818)

```diff
-             ZK = iK(617),
-             xK = iK(621),
-             yK = iK(626),
-             zK = iK(629),
-             SK = iK(633),
+             pw = xw(619),
+             Tw = xw(625),
+             Uw = xw(634),
+             iw = xw(636),
+             aw = xw(638),
```

#### 325. `bundles/bloxd.io/main.js` (Changed code · before: `L10820-L10825` → after: `L10808-L10825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10808-L10825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10808-L10825) · [Before (L10820-L10825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10820-L10825)

```diff
-             TK = iK(642),
-             GK = iK(647),
-             EK = iK(651),
-             kK = iK(656),
-             lK = iK(664),
-             nK = iK(669);
+             jw = xw(648),
+             hw = xw(653),
+             qw = xw(662),
+             uw = xw(669),
+             rw = xw(676),
+             lw = xw(678),
+             kw = xw(687),
+             Qw = xw(693),
+             Rw = xw(702),
+             zw = xw(710),
+             ew = xw(712),
+             Gw = xw(717),
+             Fw = xw(721),
+             Zw = xw(730),
+             Xw = xw(738),
+             Bw = xw(745),
+ ... (2 more added lines; see GitHub link above)
```

#### 326. `bundles/bloxd.io/main.js` (Changed code · before: `L10840-L10843` → after: `L10840-L10843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10840-L10843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10840-L10843) · [Before (L10840-L10843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10840-L10843)

```diff
-           var Kw = iK(672),
-             ww = iK(678),
-             iw = iK(686);
-           var pw = iK(693);
+           var dd = xw(756),
+             xd = xw(761),
+             sd = xw(767);
+           var Kd = xw(776);
```

#### 327. `bundles/bloxd.io/main.js` (Changed code · before: `L10847-L10848` → after: `L10847-L10848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10847-L10848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10847-L10848) · [Before (L10847-L10848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10847-L10848)

```diff
-               parkour: XK.c,
-               fishing: VK.d,
+               parkour: vw.b,
+               fishing: Ow.c,
```

#### 328. `bundles/bloxd.io/main.js` (Changed code · before: `L10876-L10879` → after: `L10876-L10879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10876-L10879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10876-L10879) · [Before (L10876-L10879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10876-L10879)

```diff
-               testGym: WK.c,
-               dressUp: TK.d,
-               eatToGrow: ww.b,
-               backrooms: iw.c,
+               testGym: Cw.e,
+               dressUp: Fw.c,
+               eatToGrow: xd.c,
+               backrooms: sd.e,
```

#### 329. `bundles/bloxd.io/main.js` (Changed code · before: `L10881-L10882` → after: `L10881-L10882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10881-L10882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10881-L10882) · [Before (L10881-L10882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10881-L10882)

```diff
-               coreDefenders: lK.b,
-               containmentBreach: nK.e,
+               coreDefenders: Lw.d,
+               containmentBreach: gw.c,
```

#### 330. `bundles/bloxd.io/main.js` (Changed code · before: `L10884` → after: `L10884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10884) · [Before (L10884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10884)

```diff
-                 ...nK.e,
+                 ...gw.c,
```

#### 331. `bundles/bloxd.io/main.js` (Changed code · before: `L10888` → after: `L10888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10888) · [Before (L10888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10888)

```diff
-                 ...nK.e,
+                 ...gw.c,
```

#### 332. `bundles/bloxd.io/main.js` (Changed code · before: `L10892` → after: `L10892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10892) · [Before (L10892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10892)

```diff
-                 ...nK.e,
+                 ...gw.c,
```

#### 333. `bundles/bloxd.io/main.js` (Changed code · before: `L10900` → after: `L10900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10900) · [Before (L10900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10900)

```diff
-               shooting: UK.c,
+               shooting: Hw.d,
```

#### 334. `bundles/bloxd.io/main.js` (Changed code · before: `L10902` → after: `L10902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10902) · [Before (L10902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10902)

```diff
-                 ...UK.c,
+                 ...Hw.d,
```

#### 335. `bundles/bloxd.io/main.js` (Changed code · before: `L10911` → after: `L10911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10911) · [Before (L10911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10911)

```diff
-                 ...UK.c,
+                 ...Hw.d,
```

#### 336. `bundles/bloxd.io/main.js` (Changed code · before: `L10920` → after: `L10920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10920) · [Before (L10920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10920)

```diff
-                 ...ZK.c
+                 ...kw.d
```

#### 337. `bundles/bloxd.io/main.js` (Changed code · before: `L10923` → after: `L10923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10923) · [Before (L10923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10923)

```diff
-                 ...ZK.c,
+                 ...kw.d,
```

#### 338. `bundles/bloxd.io/main.js` (Changed code · before: `L10927` → after: `L10927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10927) · [Before (L10927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10927)

```diff
-                 ...ZK.c,
+                 ...kw.d,
```

#### 339. `bundles/bloxd.io/main.js` (Changed code · before: `L10931` → after: `L10931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10931) · [Before (L10931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10931)

```diff
-                 ...ZK.c,
+                 ...kw.d,
```

#### 340. `bundles/bloxd.io/main.js` (Changed code · before: `L10935` → after: `L10935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10935) · [Before (L10935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10935)

```diff
-                 ...ZK.c,
+                 ...kw.d,
```

#### 341. `bundles/bloxd.io/main.js` (Changed code · before: `L10938` → after: `L10938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10938) · [Before (L10938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10938)

```diff
-               eviltower: vK.b,
+               eviltower: bw.d,
```

#### 342. `bundles/bloxd.io/main.js` (Changed code · before: `L10940` → after: `L10940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10940) · [Before (L10940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10940)

```diff
-               skyblock: jK.c,
+               skyblock: Dw.e,
```

#### 343. `bundles/bloxd.io/main.js` (Changed code · before: `L10943` → after: `L10943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10943) · [Before (L10943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10943)

```diff
-                 ...jK.c,
+                 ...Dw.e,
```

#### 344. `bundles/bloxd.io/main.js` (Changed code · before: `L10951` → after: `L10951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10951) · [Before (L10951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10951)

```diff
-                 ...jK.c,
+                 ...Dw.e,
```

#### 345. `bundles/bloxd.io/main.js` (Changed code · before: `L10956` → after: `L10956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10956) · [Before (L10956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10956)

```diff
-                 ...jK.c,
+                 ...Dw.e,
```

#### 346. `bundles/bloxd.io/main.js` (Changed code · before: `L10961` → after: `L10961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10961) · [Before (L10961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10961)

```diff
-                 ...jK.c,
+                 ...Dw.e,
```

#### 347. `bundles/bloxd.io/main.js` (Changed code · before: `L10966` → after: `L10966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10966) · [Before (L10966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10966)

```diff
-                 ...jK.c,
+                 ...Dw.e,
```

#### 348. `bundles/bloxd.io/main.js` (Changed code · before: `L10971` → after: `L10971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10971) · [Before (L10971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10971)

```diff
-                 ...jK.c,
+                 ...Dw.e,
```

#### 349. `bundles/bloxd.io/main.js` (Changed code · before: `L10976` → after: `L10976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10976) · [Before (L10976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10976)

```diff
-                 ...jK.c,
+                 ...Dw.e,
```

#### 350. `bundles/bloxd.io/main.js` (Changed code · before: `L10982-L10985` → after: `L10982-L10985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10982-L10985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L10982-L10985) · [Before (L10982-L10985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L10982-L10985)

```diff
-               pirates: PK.b,
-               rocketSpleef: uK.d,
-               luckyTowers: YK.b,
-               luckyBattlegrounds: qK.d,
+               pirates: nw.c,
+               rocketSpleef: Vw.e,
+               luckyTowers: Iw.e,
+               luckyBattlegrounds: Nw.c,
```

#### 351. `bundles/bloxd.io/main.js` (Changed code · before: `L11005` → after: `L11005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11005) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11005) · [Before (L11005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11005)

```diff
-               simonSays: zK.b,
+               simonSays: zw.c,
```

#### 352. `bundles/bloxd.io/main.js` (Changed code · before: `L11007-L11009` → after: `L11007-L11009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11007-L11009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11007-L11009) · [Before (L11007-L11009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11007-L11009)

```diff
-               carDash: yK.c,
-               goalRush: EK.d,
-               doodle: IK.e,
+               carDash: Rw.e,
+               goalRush: Xw.b,
+               doodle: yw.d,
```

#### 353. `bundles/bloxd.io/main.js` (Changed code · before: `L11011` → after: `L11011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11011) · [Before (L11011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11011)

```diff
-                 ...IK.e,
+                 ...yw.d,
```

#### 354. `bundles/bloxd.io/main.js` (Changed code · before: `L11015` → after: `L11015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11015) · [Before (L11015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11015)

```diff
-                 ...IK.e,
+                 ...yw.d,
```

#### 355. `bundles/bloxd.io/main.js` (Changed code · before: `L11018` → after: `L11018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11018) · [Before (L11018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11018)

```diff
-               greenville: LK.d,
+               greenville: Ew.c,
```

#### 356. `bundles/bloxd.io/main.js` (Changed code · before: `L11020` → after: `L11020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11020) · [Before (L11020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11020)

```diff
-                 ...LK.d,
+                 ...Ew.c,
```

#### 357. `bundles/bloxd.io/main.js` (Changed code · before: `L11024` → after: `L11024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11024) · [Before (L11024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11024)

```diff
-                 ...LK.d,
+                 ...Ew.c,
```

#### 358. `bundles/bloxd.io/main.js` (Changed code · before: `L11029` → after: `L11029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11029) · [Before (L11029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11029)

```diff
-                 ...HK.c,
+                 ...fw.e,
```

#### 359. `bundles/bloxd.io/main.js` (Changed code · before: `L11040` → after: `L11040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11040) · [Before (L11040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11040)

```diff
-                 ...HK.c,
+                 ...fw.e,
```

#### 360. `bundles/bloxd.io/main.js` (Changed code · before: `L11050` → after: `L11050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11050) · [Before (L11050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11050)

```diff
-                 ...HK.c,
+                 ...fw.e,
```

#### 361. `bundles/bloxd.io/main.js` (Changed code · before: `L11060` → after: `L11060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11060) · [Before (L11060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11060)

```diff
-                 ...HK.c,
+                 ...fw.e,
```

#### 362. `bundles/bloxd.io/main.js` (Changed code · before: `L11070` → after: `L11070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11070) · [Before (L11070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11070)

```diff
-                 ...HK.c,
+                 ...fw.e,
```

#### 363. `bundles/bloxd.io/main.js` (Changed code · before: `L11080` → after: `L11080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11080) · [Before (L11080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11080)

```diff
-                 ...HK.c,
+                 ...fw.e,
```

#### 364. `bundles/bloxd.io/main.js` (Changed code · before: `L11094` → after: `L11094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11094) · [Before (L11094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11094)

```diff
-                 ...HK.c,
+                 ...fw.e,
```

#### 365. `bundles/bloxd.io/main.js` (Changed code · before: `L11108` → after: `L11108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11108) · [Before (L11108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11108)

```diff
-               ranked: eK.b,
+               ranked: uw.e,
```

#### 366. `bundles/bloxd.io/main.js` (Changed code · before: `L11110` → after: `L11110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11110) · [Before (L11110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11110)

```diff
-                 ...eK.b,
+                 ...uw.e,
```

#### 367. `bundles/bloxd.io/main.js` (Changed code · before: `L11118` → after: `L11118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11118) · [Before (L11118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11118)

```diff
-                 ...eK.b,
+                 ...uw.e,
```

#### 368. `bundles/bloxd.io/main.js` (Changed code · before: `L11126` → after: `L11126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11126) · [Before (L11126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11126)

```diff
-                 ...eK.b,
+                 ...uw.e,
```

#### 369. `bundles/bloxd.io/main.js` (Changed code · before: `L11134` → after: `L11134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11134) · [Before (L11134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11134)

```diff
-                 ...eK.b,
+                 ...uw.e,
```

#### 370. `bundles/bloxd.io/main.js` (Changed code · before: `L11142` → after: `L11142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11142) · [Before (L11142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11142)

```diff
-               hideseek: NK.d,
+               hideseek: pw.b,
```

#### 371. `bundles/bloxd.io/main.js` (Changed code · before: `L11156` → after: `L11156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11156) · [Before (L11156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11156)

```diff
-                 ...bK.d,
+                 ...Tw.f,
```

#### 372. `bundles/bloxd.io/main.js` (Changed code · before: `L11172` → after: `L11172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11172) · [Before (L11172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11172)

```diff
-                 ...bK.d,
+                 ...Tw.f,
```

#### 373. `bundles/bloxd.io/main.js` (Changed code · before: `L11192` → after: `L11192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11192) · [Before (L11192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11192)

```diff
-                 ...bK.d,
+                 ...Tw.f,
```

#### 374. `bundles/bloxd.io/main.js` (Changed code · before: `L11210` → after: `L11210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11210) · [Before (L11210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11210)

```diff
-                 ...bK.d,
+                 ...Tw.f,
```

#### 375. `bundles/bloxd.io/main.js` (Changed code · before: `L11227` → after: `L11227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11227) · [Before (L11227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11227)

```diff
-                 ...bK.d,
+                 ...Tw.f,
```

#### 376. `bundles/bloxd.io/main.js` (Changed code · before: `L11235` → after: `L11235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11235) · [Before (L11235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11235)

```diff
-                 ...bK.d,
+                 ...Tw.f,
```

#### 377. `bundles/bloxd.io/main.js` (Changed code · before: `L11244` → after: `L11244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11244) · [Before (L11244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11244)

```diff
-                 ...bK.d,
+                 ...Tw.f,
```

#### 378. `bundles/bloxd.io/main.js` (Changed code · before: `L11254` → after: `L11254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11254) · [Before (L11254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11254)

```diff
-                 ...bK.d,
+                 ...Tw.f,
```

#### 379. `bundles/bloxd.io/main.js` (Changed code · before: `L11260` → after: `L11260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11260) · [Before (L11260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11260)

```diff
-                 ...bK.d,
+                 ...Tw.f,
```

#### 380. `bundles/bloxd.io/main.js` (Changed code · before: `L11277` → after: `L11277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11277) · [Before (L11277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11277)

```diff
-                 ...bK.d,
+                 ...Tw.f,
```

#### 381. `bundles/bloxd.io/main.js` (Changed code · before: `L11289` → after: `L11289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11289) · [Before (L11289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11289)

```diff
-                 ...bK.d,
+                 ...Tw.f,
```

#### 382. `bundles/bloxd.io/main.js` (Changed code · before: `L11305` → after: `L11305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11305) · [Before (L11305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11305)

```diff
-                 ...bK.d,
+                 ...Tw.f,
```

#### 383. `bundles/bloxd.io/main.js` (Changed code · before: `L11320` → after: `L11320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11320) · [Before (L11320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11320)

```diff
-                 ...bK.d,
+                 ...Tw.f,
```

#### 384. `bundles/bloxd.io/main.js` (Changed code · before: `L11336` → after: `L11336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11336) · [Before (L11336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11336)

```diff
-                 ...bK.d,
+                 ...Tw.f,
```

#### 385. `bundles/bloxd.io/main.js` (Changed code · before: `L11348` → after: `L11348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11348) · [Before (L11348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11348)

```diff
-                 ...WK.c,
+                 ...Cw.e,
```

#### 386. `bundles/bloxd.io/main.js` (Changed code · before: `L11352` → after: `L11352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11352) · [Before (L11352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11352)

```diff
-                 ...WK.c,
+                 ...Cw.e,
```

#### 387. `bundles/bloxd.io/main.js` (Changed code · before: `L11356` → after: `L11356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11356) · [Before (L11356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11356)

```diff
-                 ...WK.c,
+                 ...Cw.e,
```

#### 388. `bundles/bloxd.io/main.js` (Changed code · before: `L11360` → after: `L11360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11360) · [Before (L11360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11360)

```diff
-                 ...WK.c,
+                 ...Cw.e,
```

#### 389. `bundles/bloxd.io/main.js` (Changed code · before: `L11364` → after: `L11364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11364) · [Before (L11364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11364)

```diff
-                 ...WK.c,
+                 ...Cw.e,
```

#### 390. `bundles/bloxd.io/main.js` (Changed code · before: `L11368` → after: `L11368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11368) · [Before (L11368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11368)

```diff
-                 ...WK.c,
+                 ...Cw.e,
```

#### 391. `bundles/bloxd.io/main.js` (Changed code · before: `L11372` → after: `L11372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11372) · [Before (L11372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11372)

```diff
-                 ...WK.c,
+                 ...Cw.e,
```

#### 392. `bundles/bloxd.io/main.js` (Changed code · before: `L11376` → after: `L11376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11376) · [Before (L11376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11376)

```diff
-                 ...WK.c,
+                 ...Cw.e,
```

#### 393. `bundles/bloxd.io/main.js` (Changed code · before: `L11380` → after: `L11380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11380) · [Before (L11380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11380)

```diff
-                 ...WK.c,
+                 ...Cw.e,
```

#### 394. `bundles/bloxd.io/main.js` (Changed code · before: `L11384` → after: `L11384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11384) · [Before (L11384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11384)

```diff
-                 ...WK.c,
+                 ...Cw.e,
```

#### 395. `bundles/bloxd.io/main.js` (Changed code · before: `L11388` → after: `L11388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11388) · [Before (L11388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11388)

```diff
-                 ...WK.c,
+                 ...Cw.e,
```

#### 396. `bundles/bloxd.io/main.js` (Changed code · before: `L11392` → after: `L11392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11392) · [Before (L11392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11392)

```diff
-                 ...WK.c,
+                 ...Cw.e,
```

#### 397. `bundles/bloxd.io/main.js` (Changed code · before: `L11396` → after: `L11396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11396) · [Before (L11396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11396)

```diff
-                 ...WK.c,
+                 ...Cw.e,
```

#### 398. `bundles/bloxd.io/main.js` (Changed code · before: `L11400` → after: `L11400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11400) · [Before (L11400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11400)

```diff
-                 ...WK.c,
+                 ...Cw.e,
```

#### 399. `bundles/bloxd.io/main.js` (Changed code · before: `L11404` → after: `L11404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11404) · [Before (L11404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11404)

```diff
-                 ...WK.c,
+                 ...Cw.e,
```

#### 400. `bundles/bloxd.io/main.js` (Changed code · before: `L11419-L11421` → after: `L11419-L11421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11419-L11421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11419-L11421) · [Before (L11419-L11421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11419-L11421)

```diff
-               paintball: DK.b,
-               naturalDisaster: JK.b,
-               ninetyNineNights: MK.e,
+               paintball: iw.c,
+               naturalDisaster: aw.c,
+               ninetyNineNights: Aw.c,
```

#### 401. `bundles/bloxd.io/main.js` (Changed code · before: `L11424` → after: `L11424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11424) · [Before (L11424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11424)

```diff
-                 ...dK.b,
+                 ...hw.d,
```

#### 402. `bundles/bloxd.io/main.js` (Changed code · before: `L11431` → after: `L11431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11431) · [Before (L11431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11431)

```diff
-                 ...dK.b,
+                 ...hw.d,
```

#### 403. `bundles/bloxd.io/main.js` (Changed code · before: `L11437` → after: `L11437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11437) · [Before (L11437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11437)

```diff
-                 ...dK.b,
+                 ...hw.d,
```

#### 404. `bundles/bloxd.io/main.js` (Changed code · before: `L11442-L11447` → after: `L11442-L11447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11442-L11447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11442-L11447) · [Before (L11442-L11447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11442-L11447)

```diff
-               arcadeMode: rK.d,
-               bridgeBattle: fK.c,
-               tsunami: oK.d,
-               cooking: FK.e,
-               knockout: SK.d,
-               skyIslands: GK.d,
+               arcadeMode: Ww.e,
+               bridgeBattle: qw.e,
+               tsunami: rw.e,
+               cooking: lw.c,
+               knockout: ew.c,
+               skyIslands: Zw.c,
```

#### 405. `bundles/bloxd.io/main.js` (Changed code · before: `L11449` → after: `L11449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11449) · [Before (L11449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11449)

```diff
-                 ...GK.d,
+                 ...Zw.c,
```

#### 406. `bundles/bloxd.io/main.js` (Changed code · before: `L11455` → after: `L11455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11455) · [Before (L11455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11455)

```diff
-                 ...GK.d,
+                 ...Zw.c,
```

#### 407. `bundles/bloxd.io/main.js` (Changed code · before: `L11461` → after: `L11461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11461) · [Before (L11461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11461)

```diff
-                 ...GK.d,
+                 ...Zw.c,
```

#### 408. `bundles/bloxd.io/main.js` (Changed code · before: `L11470` → after: `L11470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11470) · [Before (L11470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11470)

```diff
-                 ...GK.d,
+                 ...Zw.c,
```

#### 409. `bundles/bloxd.io/main.js` (Changed code · before: `L11478-L11479` → after: `L11478-L11479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11478-L11479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11478-L11479) · [Before (L11478-L11479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11478-L11479)

```diff
-               pvpCiv: Kw.c,
-               clutch: mK.e,
+               pvpCiv: dd.e,
+               clutch: Gw.d,
```

#### 410. `bundles/bloxd.io/main.js` (Changed code · before: `L11481` → after: `L11481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11481) · [Before (L11481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11481)

```diff
-                 ...mK.e,
+                 ...Gw.d,
```

#### 411. `bundles/bloxd.io/main.js` (Changed code · before: `L11485` → after: `L11485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11485) · [Before (L11485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11485)

```diff
-                 ...mK.e,
+                 ...Gw.d,
```

#### 412. `bundles/bloxd.io/main.js` (Changed code · before: `L11489` → after: `L11489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11489) · [Before (L11489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11489)

```diff
-                 ...mK.e,
+                 ...Gw.d,
```

#### 413. `bundles/bloxd.io/main.js` (Changed code · before: `L11559` → after: `L11559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11559) · [Before (L11559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11559)

```diff
-           }((0, pK.d)() || (0, pK.h)()) && Object.assign(Xw, Vw);
+           }((0, sw.g)() || (0, sw.l)()) && Object.assign(Od, Wd);
```

#### 414. `bundles/bloxd.io/main.js` (Changed code · before: `L11561` → after: `L11561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11561) · [Before (L11561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11561)

```diff
-           pw.e.localGameName && void 0 === Xw[pw.e.localGameName] && (Xw[pw.e.localGameName] = {
+           Kd.c.localGameName && void 0 === Od[Kd.c.localGameName] && (Od[Kd.c.localGameName] = {
```

#### 415. `bundles/bloxd.io/main.js` (Changed code · before: `L11563` → after: `L11563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11563) · [Before (L11563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11563)

```diff
-             title: pw.e.localGameName
+             title: Kd.c.localGameName
```

#### 416. `bundles/bloxd.io/main.js` (Changed code · before: `L11600-L11601` → after: `L11600-L11601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11600-L11601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11600-L11601) · [Before (L11600-L11601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11600-L11601)

```diff
-             const iK = (0, AK.w)(KK),
-               pK = null === iK ? Uw(KK) : (0, aK.b)(Qw, iK);
+             const xw = (0, ow.v)(ww),
+               sw = null === xw ? bd(ww) : (0, Kw.e)(Cd, xw);
```

#### 417. `bundles/bloxd.io/main.js` (Changed code · before: `L11607` → after: `L11607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11607) · [Before (L11607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11607)

```diff
-             return null !== (wK = (0, aK.b)(Xw, KK)) && void 0 !== wK ? wK : null
+             return null !== (dw = (0, Kw.e)(Od, ww)) && void 0 !== dw ? dw : null
```

#### 418. `bundles/bloxd.io/main.js` (Changed code · before: `L11617` → after: `L11617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11617) · [Before (L11617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11617)

```diff
-             return null !== (wK = null === (iK = Uw(KK)) || void 0 === iK ? void 0 : iK.shaderPackPolicy) && void 0 !== wK ? wK : "strict"
+             return null !== (dw = null === (xw = bd(ww)) || void 0 === xw ? void 0 : xw.shaderPackPolicy) && void 0 !== dw ? dw : "strict"
```

#### 419. `bundles/bloxd.io/main.js` (Changed code · before: `L11619` → after: `L11619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11619) · [Before (L11619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11619)

```diff
-         }, , , , , , , (KK, wK, iK) => {
+         }, , , , , , (ww, dw, xw) => {
```

#### 420. `bundles/bloxd.io/main.js` (Changed code · before: `L11621-L11622` → after: `L11621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11621) · [Before (L11621-L11622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11621-L11622)

```diff
-             b: () => aK,
-             d: () => XK,
+             e: () => Kw,
```

#### 421. `bundles/bloxd.io/main.js` (Changed code · before: `L11624` → after: `L11623-L11624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11623-L11624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11623-L11624) · [Before (L11624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11624)

```diff
-             h: () => AK
+             j: () => tw,
+             l: () => ow
```

#### 422. `bundles/bloxd.io/main.js` (Changed code · before: `L11626` → after: `L11626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11626) · [Before (L11626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11626)

```diff
-           var pK = iK(129);
+           var sw = xw(140);
```

#### 423. `bundles/bloxd.io/main.js` (Changed code · before: `L11637` → after: `L11637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11637) · [Before (L11637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11637)

```diff
-               return KK.includes("preprod") || KK.includes(pK.f)
+               return ww.includes("preprod") || ww.includes(sw.e)
```

#### 424. `bundles/bloxd.io/main.js` (Changed code · before: `L11648` → after: `L11648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11648) · [Before (L11648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11648)

```diff
-               if (!QK.includes(wK)) throw new Error(`Invalid port offset "${KK}". Must be one of: ${QK.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
+               if (!Sw.includes(dw)) throw new Error(`Invalid port offset "${ww}". Must be one of: ${Sw.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
```

#### 425. `bundles/bloxd.io/main.js` (Changed code · before: `L11726` → after: `L11726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11726) · [Before (L11726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11726)

```diff
-             const wK = XK() ? sK : jK;
+             const dw = vw() ? mw : Dw;
```

#### 426. `bundles/bloxd.io/main.js` (Changed code · before: `L11738` → after: `L11738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11738) · [Before (L11738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11738)

```diff
-         }, , , , , (KK, wK, iK) => {
+         }, , , , , , , , , (ww, dw, xw) => {
```

#### 427. `bundles/bloxd.io/main.js` (Changed code · before: `L11741-L11742` → after: `L11741-L11742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11741-L11742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11741-L11742) · [Before (L11741-L11742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11741-L11742)

```diff
-             f: () => aK,
-             i: () => pK
+             e: () => Kw,
+             g: () => sw
```

#### 428. `bundles/bloxd.io/main.js` (Changed code · before: `L11750` → after: `L11750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11750) · [Before (L11750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11750)

```diff
-         }, , , , , , , , (KK, wK, iK) => {
+         }, , , , , , , , , (ww, dw, xw) => {
```

#### 429. `bundles/bloxd.io/main.js` (Changed code · before: `L11772` → after: `L11771-L11772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11771-L11772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11771-L11772) · [Before (L11772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11772)

```diff
-             h: () => XK
+             i: () => ow,
+             k: () => vw
```

#### 430. `bundles/bloxd.io/main.js` (Changed code · before: `L11774` → after: `L11774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11774) · [Before (L11774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11774)

```diff
-         }, , , (KK, wK, iK) => {
+         }, , , , , , , (ww, dw, xw) => {
```

#### 431. `bundles/bloxd.io/main.js` (Changed code · before: `L11776-L11777` → after: `L11776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11776) · [Before (L11776-L11777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11776-L11777)

```diff
-             B: () => tK,
-             b: () => jK,
+             e: () => Dw,
```

#### 432. `bundles/bloxd.io/main.js` (Changed code · before: `L11779-L11780` → after: `L11778-L11779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11778-L11779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11778-L11779) · [Before (L11779-L11780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11779-L11780)

```diff
-             h: () => PK,
-             l: () => QK,
+             j: () => nw,
+             m: () => Sw,
```

#### 433. `bundles/bloxd.io/main.js` (Changed code · before: `L11782` → after: `L11781-L11782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11781-L11782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11781-L11782) · [Before (L11782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11782)

```diff
-             r: () => XK,
+             q: () => vw,
+             s: () => Mw,
```

#### 434. `bundles/bloxd.io/main.js` (Changed code · before: `L11784` → after: `L11784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11784) · [Before (L11784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11784)

```diff
-             w: () => vK,
+             x: () => tw,
```

#### 435. `bundles/bloxd.io/main.js` (Changed code · before: `L11787-L11788` → after: `L11787-L11788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11787-L11788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11787-L11788) · [Before (L11787-L11788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11787-L11788)

```diff
-           var pK = iK(446),
-             aK = iK(146);
+           var sw = xw(499),
+             Kw = xw(161);
```

#### 436. `bundles/bloxd.io/main.js` (Changed code · before: `L11795` → after: `L11795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11795) · [Before (L11795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11795)

```diff
-             return WK((0, aK.tb)(KK))
+             return Cw((0, Kw.Bb)(ww))
```

#### 437. `bundles/bloxd.io/main.js` (Changed code · before: `L11800` → after: `L11800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11800) · [Before (L11800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11800)

```diff
-             return null !== (wK = null === KK || void 0 === KK ? void 0 : KK.startsWith(pK.h)) && void 0 !== wK && wK
+             return null !== (dw = null === ww || void 0 === ww ? void 0 : ww.startsWith(sw.c)) && void 0 !== dw && dw
```

#### 438. `bundles/bloxd.io/main.js` (Changed code · before: `L11808` → after: `L11808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11808) · [Before (L11808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11808)

```diff
-             return UK((0, aK.tb)(KK))
+             return Hw((0, Kw.Bb)(ww))
```

#### 439. `bundles/bloxd.io/main.js` (Changed code · before: `L11812` → after: `L11812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11812) · [Before (L11812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11812)

```diff
-             return wK && wK !== AK ? `${pK.h}|${KK}|${wK}` : `${pK.h}|${KK}`
+             return dw && dw !== ow ? `${sw.c}|${ww}|${dw}` : `${sw.c}|${ww}`
```

#### 440. `bundles/bloxd.io/main.js` (Changed code · before: `L11816` → after: `L11816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11816) · [Before (L11816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11816)

```diff
-             return `classic_${sK(KK,wK)}`
+             return `classic_${mw(ww,dw)}`
```

#### 441. `bundles/bloxd.io/main.js` (Changed code · before: `L11830` → after: `L11830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11830) · [Before (L11830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11830)

```diff
-               const iK = (0, aK.tb)(KK);
+               const xw = (0, Kw.Bb)(ww);
```

#### 442. `bundles/bloxd.io/main.js` (Changed code · before: `L11838` → after: `L11838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11838) · [Before (L11838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11838)

```diff
-             return pK && pK !== AK ? pK : null
+             return sw && sw !== ow ? sw : null
```

#### 443. `bundles/bloxd.io/main.js` (Changed code · before: `L11842` → after: `L11842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11842) · [Before (L11842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11842)

```diff
-             return `${KK}|${wK&&wK!==AK?wK:AK}|${iK}`
+             return `${ww}|${dw&&dw!==ow?dw:ow}|${xw}`
```

#### 444. `bundles/bloxd.io/main.js` (Changed code · before: `L11844` → after: `L11844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11844) · [Before (L11844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11844)

```diff
-         }, , , , , , (KK, wK, iK) => {
+         }, , , , , (ww, dw, xw) => {
```

#### 445. `bundles/bloxd.io/main.js` (Changed code · before: `L11847-L11851` → after: `L11847-L11852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11847-L11852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11847-L11852) · [Before (L11847-L11851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11847-L11851)

```diff
-             A: () => jK,
-             Db: () => rw,
-             Dc: () => tK,
-             E: () => Hw,
-             F: () => Dw,
+             $b: () => rw,
+             Ac: () => Cd,
+             B: () => id,
+             Bb: () => Qd,
+             D: () => Dw,
+             Ec: () => wd,
```

#### 446. `bundles/bloxd.io/main.js` (Changed code · before: `L11855-L11864` → after: `L11855-L11867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11855-L11867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11855-L11867) · [Before (L11855-L11864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11855-L11864)

```diff
-             Hb: () => aw,
-             Hc: () => DK,
-             I: () => Nw,
-             Kb: () => ww,
-             Kc: () => FK,
-             M: () => bw,
-             Ob: () => hK,
-             Oc: () => ZK,
-             Q: () => kw,
-             Qc: () => Pw,
+             H: () => Ed,
+             Ib: () => kd,
+             Ic: () => jw,
+             Jb: () => Nw,
+             L: () => Ud,
+             Lb: () => Sd,
+             Lc: () => iw,
+             N: () => Jd,
+             Nb: () => Wd,
+             Pb: () => Kd,
+             Pc: () => lw,
+             Qb: () => od,
+             R: () => pd,
```

#### 447. `bundles/bloxd.io/main.js` (Changed code · before: `L11866-L11867` → after: `L11869-L11870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11869-L11870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11869-L11870) · [Before (L11866-L11867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11866-L11867)

```diff
-             S: () => Iw,
-             Sc: () => HK,
+             Rc: () => kw,
+             Sb: () => Jw,
```

#### 448. `bundles/bloxd.io/main.js` (Changed code · before: `L11877-L11880` → after: `L11879-L11882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11879-L11882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11879-L11882) · [Before (L11877-L11880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11877-L11880)

```diff
-             Yb: () => oK,
-             Zb: () => Kw,
-             _c: () => CK,
-             b: () => Ww,
+             Xb: () => gw,
+             Y: () => mw,
+             Zc: () => zw,
+             ac: () => dd,
```

#### 449. `bundles/bloxd.io/main.js` (Changed code · before: `L11882-L11883` → after: `L11884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11884) · [Before (L11882-L11883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11882-L11883)

```diff
-             bc: () => SK,
-             cd: () => TK,
+             bd: () => tw,
```

#### 450. `bundles/bloxd.io/main.js` (Changed code · before: `L11885-L11886` → after: `L11886-L11888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11886-L11888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11886-L11888) · [Before (L11885-L11886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11885-L11886)

```diff
-             db: () => hw,
-             fc: () => Rw,
+             eb: () => hd,
+             ec: () => ew,
+             fb: () => Ad,
```

#### 451. `bundles/bloxd.io/main.js` (Changed code · before: `L11889-L11892` → after: `L11892-L11893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11892-L11893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11892-L11893) · [Before (L11889-L11892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11889-L11892)

```diff
-             hb: () => MK,
-             ib: () => Tw,
-             id: () => uK,
-             jc: () => bK,
+             ic: () => cd,
+             j: () => ud,
```

#### 452. `bundles/bloxd.io/main.js` (Changed code · before: `L11894` → after: `L11895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11895) · [Before (L11894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11894)

```diff
-             k: () => fw,
+             kb: () => Aw,
```

#### 453. `bundles/bloxd.io/main.js` (Changed code · before: `L11896-L11900` → after: `L11897-L11901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11897-L11901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11897-L11901) · [Before (L11896-L11900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11896-L11900)

```diff
-             l: () => cK,
-             m: () => PK,
-             mb: () => mw,
-             nc: () => NK,
-             nd: () => YK,
+             lc: () => Bw,
+             md: () => Pw,
+             n: () => qd,
+             o: () => Mw,
+             ob: () => Fd,
```

#### 454. `bundles/bloxd.io/main.js` (Changed code · before: `L11903-L11904` → after: `L11905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11905) · [Before (L11903-L11904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11903-L11904)

```diff
-             pb: () => Sw,
-             pc: () => Lw,
+             pd: () => yw,
```

#### 455. `bundles/bloxd.io/main.js` (Changed code · before: `L11907-L11908` → after: `L11908-L11909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11908-L11909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11908-L11909) · [Before (L11907-L11908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11907-L11908)

```diff
-             r: () => Yw,
-             sb: () => Aw,
+             s: () => qw,
+             sc: () => yd,
```

#### 456. `bundles/bloxd.io/main.js` (Changed code · before: `L11910-L11915` → after: `L11911-L11915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11911-L11915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11911-L11915) · [Before (L11910-L11915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11910-L11915)

```diff
-             tc: () => mK,
-             ub: () => Fw,
-             v: () => qw,
-             xc: () => Qw,
-             y: () => Jw,
-             yb: () => Zw,
+             td: () => Iw,
+             w: () => Vd,
+             wc: () => aw,
+             xb: () => sd,
+             z: () => Id,
```

#### 457. `bundles/bloxd.io/main.js` (Changed code · before: `L11919-L11920` → after: `L11919-L11920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11919-L11920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11919-L11920) · [Before (L11919-L11920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11919-L11920)

```diff
-           var pK = iK(154),
-             aK = iK(160),
+           var sw = xw(168),
+             Kw = xw(173),
```

#### 458. `bundles/bloxd.io/main.js` (Changed code · before: `L11922-L11928` → after: `L11922-L11928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11922-L11928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11922-L11928) · [Before (L11922-L11928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11922-L11928)

```diff
-             XK = iK(400),
-             VK = iK(405),
-             rK = iK(430),
-             QK = iK(407),
-             WK = iK(414),
-             UK = iK(420),
-             vK = iK(438);
+             vw = xw(435),
+             Ow = xw(441),
+             Ww = xw(476),
+             Sw = xw(448),
+             Cw = xw(456),
+             Hw = xw(460),
+             bw = xw(486);
```

#### 459. `bundles/bloxd.io/main.js` (Changed code · before: `L11935` → after: `L11935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L11935) · [Before (L11935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L11935)

```diff
-             return iK > 0 ? `${iK}:${tK(pK)}:${tK(aK)}` : `${pK}:${tK(aK)}`
+             return xw > 0 ? `${xw}:${Yw(sw)}:${Yw(Kw)}` : `${sw}:${Yw(Kw)}`
```
