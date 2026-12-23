# Changed — Bundle Modifications Report (Part 092 / 199)

- **Updated at**: `2026-12-24T02:02 JST`
- **Part**: `92 / 199` (**430** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 091](part-091.md) · [Part 093 →](part-093.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (72s1ex.6adffc56 → teh2lt.de3f7299 · continued)

- **File**: `bundles/bloxd.io/main.js` (2265 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 30. `bundles/bloxd.io/main.js` (Changed code · before: `L313-L315` → after: `L313-L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L313-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L313-L315) · [Before (L313-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L313-L315)

```diff
-           const UL = CI.j && null === mL;
-           let sL = null === KI.g.getItem(XI.Yc);
-           null !== KI.g.getItem("showDebugOverlay") && KI.g.removeItem("showDebugOverlay");
+           const TG = tV.m && null === AG;
+           let cG = null === fV.j.getItem(iV._c);
+           null !== fV.j.getItem("showDebugOverlay") && fV.j.removeItem("showDebugOverlay");
```

#### 31. `bundles/bloxd.io/main.js` (Changed code · before: `L328-L329` → after: `L328-L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L328-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L328-L329) · [Before (L328-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L328-L329)

```diff
-             soundVolume: (0, SI.c)(),
-             musicVolume: null !== (MI = KI.g.getItem("musicVol")) && void 0 !== MI ? MI : .5,
+             soundVolume: (0, KV.e)(),
+             musicVolume: null !== (UV = fV.j.getItem("musicVol")) && void 0 !== UV ? UV : .5,
```

#### 32. `bundles/bloxd.io/main.js` (Changed code · before: `L347-L348` → after: `L347-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L347-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L347-L348) · [Before (L347-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L347-L348)

```diff
-               const II = KI.g.getItem("showDistantNametags");
-               return "boolean" === typeof II ? II : null
+               const VV = fV.j.getItem("showDistantNametags");
+               return "boolean" === typeof VV ? VV : null
```

#### 33. `bundles/bloxd.io/main.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L362) · [Before (L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L362)

```diff
-             purchaseProtectionPrompt: (0, zL.d)(),
+             purchaseProtectionPrompt: (0, oG.b)(),
```

#### 34. `bundles/bloxd.io/main.js` (Changed code · before: `L364` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L364) · [Before (L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L364)

```diff
-             enabledDebugFeatures: null !== (NI = KI.g.getItem("enabledDebugFeatures")) && void 0 !== NI ? NI : {},
+             enabledDebugFeatures: null !== (JV = fV.j.getItem("enabledDebugFeatures")) && void 0 !== JV ? JV : {},
```

#### 35. `bundles/bloxd.io/main.js` (Changed code · before: `L376-L379` → after: `L376-L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L376-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L376-L379) · [Before (L376-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L376-L379)

```diff
-               useProfanityFilter: null === (ZI = KI.g.getItem("UseProfanityFilter")) || void 0 === ZI || ZI,
-               showChat: null === (jI = KI.g.getItem("showChat")) || void 0 === jI || jI,
-               showNewItemIndicator: null === (QI = KI.g.getItem("showNewItemIndicator")) || void 0 === QI || QI,
-               showFriendOnlineToasts: null === (iI = KI.g.getItem("showFriendOnlineToasts")) || void 0 === iI || iI,
+               useProfanityFilter: null === (EV = fV.j.getItem("UseProfanityFilter")) || void 0 === EV || EV,
+               showChat: null === (uV = fV.j.getItem("showChat")) || void 0 === uV || uV,
+               showNewItemIndicator: null === (rV = fV.j.getItem("showNewItemIndicator")) || void 0 === rV || rV,
+               showFriendOnlineToasts: null === (ZV = fV.j.getItem("showFriendOnlineToasts")) || void 0 === ZV || ZV,
```

#### 36. `bundles/bloxd.io/main.js` (Changed code · before: `L382-L383` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L382-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L382-L383) · [Before (L382-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L382-L383)

```diff
-                 const LI = KI.g.getItem("friendRequestNotifications");
-                 return null !== (II = wI.d.find((II => II === LI))) && void 0 !== II ? II : "toastAndTray"
+                 const GV = fV.j.getItem("friendRequestNotifications");
+                 return null !== (VV = qV.c.find((VV => VV === GV))) && void 0 !== VV ? VV : "toastAndTray"
```

#### 37. `bundles/bloxd.io/main.js` (Changed code · before: `L385-L389` → after: `L385-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L385-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L385-L389) · [Before (L385-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L385-L389)

```diff
-               touchscreenSensitivity: null !== (VI = KI.g.getItem("touchscreenSensitivity")) && void 0 !== VI ? VI : 150,
-               mouseSensitivity: null !== (EI = KI.g.getItem("mouseSensitivity")) && void 0 !== EI ? EI : 15,
-               showCoordinates: null !== (xI = KI.g.getItem("showCoordinates")) && void 0 !== xI && xI,
-               showChunkCoordinates: null !== (YI = KI.g.getItem("showChunkCoordinates")) && void 0 !== YI && YI,
-               showFPS: null !== (rI = KI.g.getItem("showFPS")) && void 0 !== rI && rI,
+               touchscreenSensitivity: null !== (WV = fV.j.getItem("touchscreenSensitivity")) && void 0 !== WV ? WV : 150,
+               mouseSensitivity: null !== (vV = fV.j.getItem("mouseSensitivity")) && void 0 !== vV ? vV : 15,
+               showCoordinates: null !== (SV = fV.j.getItem("showCoordinates")) && void 0 !== SV && SV,
+               showChunkCoordinates: null !== (PV = fV.j.getItem("showChunkCoordinates")) && void 0 !== PV && PV,
+               showFPS: null !== (HV = fV.j.getItem("showFPS")) && void 0 !== HV && HV,
```

#### 38. `bundles/bloxd.io/main.js` (Changed code · before: `L391-L392` → after: `L391-L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L391-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L391-L392) · [Before (L391-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L391-L392)

```diff
-                 const II = KI.g.getItem("hudInfoPosition");
-                 return null === II || XI.Nb.includes(II) ? II : (console.warn("Dropping stored stats position", II), KI.g.removeItem("hudInfoPosition"), null)
+                 const VV = fV.j.getItem("hudInfoPosition");
+                 return null === VV || iV.Rb.includes(VV) ? VV : (console.warn("Dropping stored stats position", VV), fV.j.removeItem("hudInfoPosition"), null)
```

#### 39. `bundles/bloxd.io/main.js` (Changed code · before: `L394-L407` → after: `L394-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L394-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L394-L407) · [Before (L394-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L394-L407)

```diff
-               disableBunnyHopping: null !== (RI = KI.g.getItem("disableBunnyHopping")) && void 0 !== RI && RI,
-               disableTexAtlas: null !== (qI = KI.g.getItem("disableTexAtlas")) && void 0 !== qI && qI,
-               disableFullscreen: null !== (tI = KI.g.getItem("disableFullscreen")) && void 0 !== tI && tI,
-               ezBridging: null === (gI = KI.g.getItem("ezBridging")) || void 0 === gI || gI,
-               ezTowering: null === (PI = KI.g.getItem("ezTowering")) || void 0 === PI || PI,
-               crouchIsToggle: null !== (bI = KI.g.getItem("crouchIsToggle")) && void 0 !== bI && bI,
-               vibration: null === (kI = KI.g.getItem("vibration")) || void 0 === kI || kI,
-               hideUiIsToggle: null !== (oI = KI.g.getItem("hideUiIsToggle")) && void 0 !== oI && oI,
-               enableLighting: null !== (IL = KI.g.getItem("enableLighting")) && void 0 !== IL && IL,
-               showFog: null !== (LL = KI.g.getItem("showFog")) && void 0 !== LL && LL,
-               fogChunkDistance: null !== (eL = KI.g.getItem("fogChunkDistance")) && void 0 !== eL ? eL : 2,
-               disableBobbing: null === (AL = KI.g.getItem("disableBobbing")) || void 0 === AL || AL,
-               disableAmbientOcclusion: null !== (XL = KI.g.getItem("disableAmbientOcclusion")) && void 0 !== XL && XL,
-               ambientLightIntensity: null !== (aL = KI.g.getItem("ambientLightIntensity")) && void 0 !== aL ? aL : .5,
+               disableBunnyHopping: null !== (nV = fV.j.getItem("disableBunnyHopping")) && void 0 !== nV && nV,
+               disableTexAtlas: null !== (xV = fV.j.getItem("disableTexAtlas")) && void 0 !== xV && xV,
+               disableFullscreen: null !== (sV = fV.j.getItem("disableFullscreen")) && void 0 !== sV && sV,
+               ezBridging: null === (NV = fV.j.getItem("ezBridging")) || void 0 === NV || NV,
+               ezTowering: null === (zV = fV.j.getItem("ezTowering")) || void 0 === zV || zV,
+               crouchIsToggle: null !== (bV = fV.j.getItem("crouchIsToggle")) && void 0 !== bV && bV,
+               vibration: null === (hV = fV.j.getItem("vibration")) || void 0 === hV || hV,
+               hideUiIsToggle: null !== (QV = fV.j.getItem("hideUiIsToggle")) && void 0 !== QV && QV,
+               enableLighting: null !== (VG = fV.j.getItem("enableLighting")) && void 0 !== VG && VG,
+               showFog: null !== (GG = fV.j.getItem("showFog")) && void 0 !== GG && GG,
+               fogChunkDistance: null !== (FG = fV.j.getItem("fogChunkDistance")) && void 0 !== FG ? FG : 2,
+               disableBobbing: null === (kG = fV.j.getItem("disableBobbing")) || void 0 === kG || kG,
+               disableAmbientOcclusion: null !== (iG = fV.j.getItem("disableAmbientOcclusion")) && void 0 !== iG && iG,
+               ambientLightIntensity: null !== (lG = fV.j.getItem("ambientLightIntensity")) && void 0 !== lG ? lG : .5,
```

#### 40. `bundles/bloxd.io/main.js` (Changed code · before: `L411-L424` → after: `L411-L424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L411-L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L411-L424) · [Before (L411-L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L411-L424)

```diff
-               useWebGpu: null !== (KL = KI.g.getItem(XI.Yc)) && void 0 !== KL ? KL : UL,
-               pixelScale: null !== (SL = KI.g.getItem("pixelScale")) && void 0 !== SL ? SL : (0, TI.getDeviceDefaultPixelScale)(),
-               pixelSmoothing: null === (fL = KI.g.getItem("pixelSmoothing")) || void 0 === fL || fL,
-               uiSize: null !== (GL = KI.g.getItem("uiSize")) && void 0 !== GL ? GL : 1,
-               showChunkBorders: null !== (uL = KI.g.getItem("showChunkBorders")) && void 0 !== uL && uL,
-               showWeaponRaycasts: null !== (yL = KI.g.getItem("showWeaponRaycasts")) && void 0 !== yL && yL,
-               hideNametags: null !== (TL = KI.g.getItem("hideNametags")) && void 0 !== TL && TL,
-               chunkFadeIn: null === (HL = KI.g.getItem("chunkFadeIn")) || void 0 === HL || HL,
-               enableClipping: null !== (vL = KI.g.getItem("enableClipping")) && void 0 !== vL && vL,
-               clipDurationSeconds: null !== (cL = KI.g.getItem("clipDurationSeconds")) && void 0 !== cL ? cL : mI.c,
-               showSoundDirections: null !== (JL = KI.g.getItem("showSoundDirections")) && void 0 !== JL && JL,
-               showTeamSymbols: null !== (BL = KI.g.getItem("showTeamSymbols")) && void 0 !== BL && BL,
-               legacyNavigationBar: null !== (hL = KI.g.getItem("legacyNavigationBar")) && void 0 !== hL && hL,
-               experimentalNewHud: null !== (pL = KI.g.getItem("experimentalNewHud")) && void 0 !== pL && pL,
+               useWebGpu: null !== (fG = fV.j.getItem(iV._c)) && void 0 !== fG ? fG : TG,
+               pixelScale: null !== (KG = fV.j.getItem("pixelScale")) && void 0 !== KG ? KG : (0, MV.getDeviceDefaultPixelScale)(),
+               pixelSmoothing: null === (yG = fV.j.getItem("pixelSmoothing")) || void 0 === yG || yG,
+               uiSize: null !== (IG = fV.j.getItem("uiSize")) && void 0 !== IG ? IG : 1,
+               showChunkBorders: null !== (dG = fV.j.getItem("showChunkBorders")) && void 0 !== dG && dG,
+               showWeaponRaycasts: null !== (XG = fV.j.getItem("showWeaponRaycasts")) && void 0 !== XG && XG,
+               hideNametags: null !== (MG = fV.j.getItem("hideNametags")) && void 0 !== MG && MG,
+               chunkFadeIn: null === (LG = fV.j.getItem("chunkFadeIn")) || void 0 === LG || LG,
+               enableClipping: null !== (jG = fV.j.getItem("enableClipping")) && void 0 !== jG && jG,
+               clipDurationSeconds: null !== (RG = fV.j.getItem("clipDurationSeconds")) && void 0 !== RG ? RG : AV.f,
+               showSoundDirections: null !== (eG = fV.j.getItem("showSoundDirections")) && void 0 !== eG && eG,
+               showTeamSymbols: null !== (gG = fV.j.getItem("showTeamSymbols")) && void 0 !== gG && gG,
+               legacyNavigationBar: null !== (YG = fV.j.getItem("legacyNavigationBar")) && void 0 !== YG && YG,
+               experimentalNewHud: null !== (wG = fV.j.getItem("experimentalNewHud")) && void 0 !== wG && wG,
```

#### 41. `bundles/bloxd.io/main.js` (Changed code · before: `L426` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L426) · [Before (L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L426)

```diff
-                 const II = KI.g.getItem(OI);
+                 const VV = fV.j.getItem(CV);
```

#### 42. `bundles/bloxd.io/main.js` (Changed code · before: `L437` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L437) · [Before (L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L437)

```diff
-                     return [eI, null !== (LI = KI.g.getItem(eI)) && void 0 !== LI ? LI : AI]
+                     return [FV, null !== (GV = fV.j.getItem(FV)) && void 0 !== GV ? GV : kV]
```

#### 43. `bundles/bloxd.io/main.js` (Changed code · before: `L439` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L439) · [Before (L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L439)

```diff
-                 return LI.cameraFOVPortrait = (0, lI.j)(), XI.Xb.includes(LI.joystickMode) || (console.warn("Dropping stored joystick mode", LI.joystickMode), KI.g.removeItem("joystickMode"), LI.joystickMode = II.joystickMode), LI
+                 return GV.cameraFOVPortrait = (0, BV.o)(), iV.cc.includes(GV.joystickMode) || (console.warn("Dropping stored joystick mode", GV.joystickMode), fV.j.removeItem("joystickMode"), GV.joystickMode = VV.joystickMode), GV
```

#### 44. `bundles/bloxd.io/main.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L447) · [Before (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L447)

```diff
-             const eI = null !== (LI = KI.g.getItem(JI.b)) && void 0 !== LI ? LI : (0, HI.l)();
+             const FV = null !== (GV = fV.j.getItem(eV.d)) && void 0 !== GV ? GV : (0, LV.f)();
```

#### 45. `bundles/bloxd.io/main.js` (Changed code · before: `L457` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L457) · [Before (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L457)

```diff
-             return null !== KI.g.getItem(JI.b)
+             return null !== fV.j.getItem(eV.d)
```

#### 46. `bundles/bloxd.io/main.js` (Changed code · before: `L463` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L463) · [Before (L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L463)

```diff
-               for (const LI in II) AI.i.zy(`appManagerUpdated|${LI}`, II[LI])
+               for (const GV in VV) kV.i.wX(`appManagerUpdated|${GV}`, VV[GV])
```

#### 47. `bundles/bloxd.io/main.js` (Changed code · before: `L477` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L477) · [Before (L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L477)

```diff
-               for (const XI in II)(0, aI.id)(WL[XI], II[XI]) || (LI[XI] = II[XI], eI = !0);
+               for (const iV in VV)(0, lV.Rc)(pG[iV], VV[iV]) || (GV[iV] = VV[iV], FV = !0);
```

#### 48. `bundles/bloxd.io/main.js` (Changed code · before: `L484` → after: `L484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L484) · [Before (L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L484)

```diff
-                 KI.g.setItem("UseProfanityFilter", II.useProfanityFilter), KI.g.setItem("showChat", II.showChat), KI.g.setItem("showNewItemIndicator", II.showNewItemIndicator), KI.g.setItem("showFriendOnlineToasts", II.showFriendOnlineToasts), KI.g.setItem("friendRequestNotificat … [truncated]
+                 fV.j.setItem("UseProfanityFilter", VV.useProfanityFilter), fV.j.setItem("showChat", VV.showChat), fV.j.setItem("showNewItemIndicator", VV.showNewItemIndicator), fV.j.setItem("showFriendOnlineToasts", VV.showFriendOnlineToasts), fV.j.setItem("friendRequestNotificat … [truncated]
```

#### 49. `bundles/bloxd.io/main.js` (Changed code · before: `L487-L490` → after: `L487-L490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L487-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L487-L490) · [Before (L487-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L487-L490)

```diff
-                       AI = (0, lI.c)(),
-                       XI = (0, lI.n)();
-                     for (const aI of Object.keys(eI)) II[aI] !== LI[aI] && "cameraFOVPortrait" !== aI && (II[aI] === eI[aI] ? KI.g.removeItem(aI) : KI.g.setItem(aI, II[aI]));
-                     (0, lI.p)(II, LI, AI, XI)
+                       kV = (0, BV.e)(),
+                       iV = (0, BV.t)();
+                     for (const lV of Object.keys(FV)) VV[lV] !== GV[lV] && "cameraFOVPortrait" !== lV && (VV[lV] === FV[lV] ? fV.j.removeItem(lV) : fV.j.setItem(lV, VV[lV]));
+                     (0, BV.x)(VV, GV, kV, iV)
```

#### 50. `bundles/bloxd.io/main.js` (Changed code · before: `L494` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L494) · [Before (L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L494)

```diff
-               void 0 !== LI.soundVolume && KI.g.setItem("soundVol", LI.soundVolume), void 0 !== LI.musicVolume && KI.g.setItem("musicVol", LI.musicVolume), void 0 !== LI.showDistantNametags && KI.g.setItem("showDistantNametags", LI.showDistantNametags), void 0 !== LI.enabledDebug … [truncated]
+               void 0 !== GV.soundVolume && fV.j.setItem("soundVol", GV.soundVolume), void 0 !== GV.musicVolume && fV.j.setItem("musicVol", GV.musicVolume), void 0 !== GV.showDistantNametags && fV.j.setItem("showDistantNametags", GV.showDistantNametags), void 0 !== GV.enabledDebug … [truncated]
```

#### 51. `bundles/bloxd.io/main.js` (Changed code · before: `L516` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L516) · [Before (L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L516)

```diff
-               return lL() ? WL.clientEscMenuOptions.antiAliasing : null !== (LI = (0, HI.e)(II)) && void 0 !== LI ? LI : (0, HI.l)()
+               return BG() ? pG.clientEscMenuOptions.antiAliasing : null !== (GV = (0, LV.b)(VV)) && void 0 !== GV ? GV : (0, LV.f)()
```

#### 52. `bundles/bloxd.io/main.js` (Changed code · before: `L519` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L519) · [Before (L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L519)

```diff
-               (0, HI.i)(II);
+               (0, LV.c)(VV);
```

#### 53. `bundles/bloxd.io/main.js` (Changed code · before: `L521` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L521) · [Before (L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L521)

```diff
-               if (lL() || (eI = null !== LI && void 0 !== LI ? LI : (0, HI.l)()), eI !== WL.clientEscMenuOptions.antiAliasing) {
+               if (BG() || (FV = null !== GV && void 0 !== GV ? GV : (0, LV.f)()), FV !== pG.clientEscMenuOptions.antiAliasing) {
```

#### 54. `bundles/bloxd.io/main.js` (Changed code · before: `L544` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L544) · [Before (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L544)

```diff
-               let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, BI.j)(),
+               let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, gV.o)(),
```

#### 55. `bundles/bloxd.io/main.js` (Changed code · before: `L547-L548` → after: `L547-L548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L547-L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L547-L548) · [Before (L547-L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L547-L548)

```diff
-               const AI = (0, BI.v)(II, LI, eI);
-               return (0, BI.z)() && !0 === KI.g.getItem(XI.Yc) && (KI.g.removeItem(XI.Yc), (0, pI.b)()), AI
+               const kV = (0, gV.A)(VV, GV, FV);
+               return (0, gV.E)() && !0 === fV.j.getItem(iV._c) && (fV.j.removeItem(iV._c), (0, wV.b)()), kV
```

#### 56. `bundles/bloxd.io/main.js` (Changed code · before: `L551` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L551) · [Before (L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L551)

```diff
-               (0, hI.e)(II) && (0, BI.z)() && sL && WL.clientEscMenuOptions.useWebGpu && (mL = CL(), this.setEscMenuOptionsUnstored({
+               (0, YV.d)(VV) && (0, gV.E)() && cG && pG.clientEscMenuOptions.useWebGpu && (AG = tG(), this.setEscMenuOptionsUnstored({
```

#### 57. `bundles/bloxd.io/main.js` (Changed code · before: `L556` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L556) · [Before (L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L556)

```diff
-               return (0, BI.I)() || null !== wL() || (0, cI.b)() || (0, vI.d)()
+               return (0, gV.M)() || null !== qG() || (0, RV.e)() || (0, jV.d)()
```

#### 58. `bundles/bloxd.io/main.js` (Changed code · before: `L559` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L559) · [Before (L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L559)

```diff
-               return (0, BI.z)()
+               return (0, gV.E)()
```

#### 59. `bundles/bloxd.io/main.js` (Changed code · before: `L562` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L562) · [Before (L562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L562)

```diff
-               return sL ? mL : null
+               return cG ? AG : null
```

#### 60. `bundles/bloxd.io/main.js` (Changed code · before: `L565` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L565) · [Before (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L565)

```diff
-               !0 === KI.g.getItem(zI.I) && (0, TI.hasUsableWebGpuAdapter)()
+               !0 === fV.j.getItem(oV.R) && (0, MV.hasUsableWebGpuAdapter)()
```

#### 61. `bundles/bloxd.io/main.js` (Changed code · before: `L609` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L609) · [Before (L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L609)

```diff
-         }, , , (II, LI, eI) => {
+         }, , , , , , (VV, GV, FV) => {
```

#### 62. `bundles/bloxd.io/main.js` (Changed code · before: `L611-L612` → after: `L611-L612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L611-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L611-L612) · [Before (L611-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L611-L612)

```diff
-             c: () => SI,
-             e: () => aI,
+             d: () => KV,
+             g: () => lV,
```

#### 63. `bundles/bloxd.io/main.js` (Changed code · before: `L615` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L615) · [Before (L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L615)

```diff
-             j: () => yI
+             m: () => XV
```

#### 64. `bundles/bloxd.io/main.js` (Changed code · before: `L617` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L617) · [Before (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L617)

```diff
-           var AI = eI(38),
+           var kV = FV(34),
```

#### 65. `bundles/bloxd.io/main.js` (Changed code · before: `L627` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L627) · [Before (L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L627)

```diff
-               super(...arguments), this.Qv = !1, this.LJ = [], this.AJ = {}
+               super(...arguments), this.iR = !1, this.lR = [], this.fR = {}
```

#### 66. `bundles/bloxd.io/main.js` (Changed code · before: `L631` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L631) · [Before (L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L631)

```diff
-               this.Qv || !eI ? this.emit(II, LI) : this.LJ.push({
+               this.iR || !FV ? this.emit(VV, GV) : this.lR.push({
```

#### 67. `bundles/bloxd.io/main.js` (Changed code · before: `L638-L639` → after: `L638-L639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L638-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L638-L639) · [Before (L638-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L638-L639)

```diff
-               const AI = this.KJ(II, LI);
-               return this.on(II, AI), this.AJ[II] = (null !== (eI = this.AJ[II]) && void 0 !== eI ? eI : 0) + 1, {
+               const kV = this.yR(VV, GV);
+               return this.on(VV, kV), this.fR[VV] = (null !== (FV = this.fR[VV]) && void 0 !== FV ? FV : 0) + 1, {
```

#### 68. `bundles/bloxd.io/main.js` (Changed code · before: `L648` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L648) · [Before (L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L648)

```diff
-               const eI = this.KJ(II, LI);
+               const FV = this.yR(VV, GV);
```

#### 69. `bundles/bloxd.io/main.js` (Changed code · before: `L657-L658` → after: `L657-L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L657-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L657-L658) · [Before (L657-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L657-L658)

```diff
-                 eI = this.AJ[LI];
-               eI > 1 ? this.AJ[LI] = eI - 1 : 1 === eI && delete this.AJ[LI]
+                 FV = this.fR[GV];
+               FV > 1 ? this.fR[GV] = FV - 1 : 1 === FV && delete this.fR[GV]
```

#### 70. `bundles/bloxd.io/main.js` (Changed code · before: `L665` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L665) · [Before (L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L665)

```diff
-                   console.error(`Error in PubSub listener for event ${II}:`, AI)
+                   console.error(`Error in PubSub listener for event ${VV}:`, kV)
```

#### 71. `bundles/bloxd.io/main.js` (Changed code · before: `L670` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L670) · [Before (L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L670)

```diff
-               this.Qv = II, II && (this.LJ.forEach((II => {
+               this.iR = VV, VV && (this.lR.forEach((VV => {
```

#### 72. `bundles/bloxd.io/main.js` (Changed code · before: `L675-L676` → after: `L675-L676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L675-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L675-L676) · [Before (L675-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L675-L676)

```diff
-                 this.zy(LI, eI)
-               })), this.LJ = [])
+                 this.wX(GV, FV)
+               })), this.lR = [])
```

#### 73. `bundles/bloxd.io/main.js` (Changed code · before: `L679` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L679) · [Before (L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L679)

```diff
-               this.LJ = []
+               this.lR = []
```

#### 74. `bundles/bloxd.io/main.js` (Changed code · before: `L685` → after: `L685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L685) · [Before (L685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L685)

```diff
-             GI.dJ(!0)
+             IV.gR(!0)
```

#### 75. `bundles/bloxd.io/main.js` (Changed code · before: `L694` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L694) · [Before (L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L694)

```diff
-         }, , , , , , , , , II => {
+         }, , , , , , , VV => {
```

#### 76. `bundles/bloxd.io/main.js` (Changed code · before: `L701` → after: `L701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L701) · [Before (L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L701)

```diff
-             this.ly = II, this.context = LI, this.once = eI || !1
+             this.cX = VV, this.context = GV, this.once = FV || !1
```

#### 77. `bundles/bloxd.io/main.js` (Changed code · before: `L707-L708` → after: `L707-L708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L707-L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L707-L708) · [Before (L707-L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L707-L708)

```diff
-               fI = eI ? eI + LI : LI;
-             return II._events[fI] ? II._events[fI].ly ? II._events[fI] = [II._events[fI], SI] : II._events[fI].push(SI) : (II._events[fI] = SI, II._eventsCount++), II
+               yV = FV ? FV + GV : GV;
+             return VV._events[yV] ? VV._events[yV].cX ? VV._events[yV] = [VV._events[yV], KV] : VV._events[yV].push(KV) : (VV._events[yV] = KV, VV._eventsCount++), VV
```

#### 78. `bundles/bloxd.io/main.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L712) · [Before (L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L712)

```diff
-             0 === --II._eventsCount ? II._events = new AI : delete II._events[LI]
+             0 === --VV._eventsCount ? VV._events = new kV : delete VV._events[GV]
```

#### 79. `bundles/bloxd.io/main.js` (Changed code · before: `L724` → after: `L724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L724) · [Before (L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L724)

```diff
-             var LI = eI ? eI + II : II,
+             var GV = FV ? FV + VV : VV,
```

#### 80. `bundles/bloxd.io/main.js` (Changed code · before: `L727-L728` → after: `L727-L728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L727-L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L727-L728) · [Before (L727-L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L727-L728)

```diff
-             if (AI.ly) return [AI.ly];
-             for (var XI = 0, aI = AI.length, KI = new Array(aI); XI < aI; XI++) KI[XI] = AI[XI].ly;
+             if (kV.cX) return [kV.cX];
+             for (var iV = 0, lV = kV.length, fV = new Array(lV); iV < lV; iV++) fV[iV] = kV[iV].cX;
```

#### 81. `bundles/bloxd.io/main.js` (Changed code · before: `L731` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L731) · [Before (L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L731)

```diff
-             var LI = eI ? eI + II : II,
+             var GV = FV ? FV + VV : VV,
```

#### 82. `bundles/bloxd.io/main.js` (Changed code · before: `L733` → after: `L733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L733) · [Before (L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L733)

```diff
-             return AI ? AI.ly ? 1 : AI.length : 0
+             return kV ? kV.cX ? 1 : kV.length : 0
```

#### 83. `bundles/bloxd.io/main.js` (Changed code · before: `L735` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L735) · [Before (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L735)

```diff
-             var SI = eI ? eI + II : II;
+             var KV = FV ? FV + VV : VV;
```

#### 84. `bundles/bloxd.io/main.js` (Changed code · before: `L739-L740` → after: `L739-L740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L739-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L739-L740) · [Before (L739-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L739-L740)

```diff
-             if (uI.ly) {
-               switch (uI.once && this.removeListener(II, uI.ly, void 0, !0), yI) {
+             if (dV.cX) {
+               switch (dV.once && this.removeListener(VV, dV.cX, void 0, !0), XV) {
```

#### 85. `bundles/bloxd.io/main.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L742) · [Before (L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L742)

```diff
-                   return uI.ly.call(uI.context), !0;
+                   return dV.cX.call(dV.context), !0;
```

#### 86. `bundles/bloxd.io/main.js` (Changed code · before: `L744` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L744) · [Before (L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L744)

```diff
-                   return uI.ly.call(uI.context, LI), !0;
+                   return dV.cX.call(dV.context, GV), !0;
```

#### 87. `bundles/bloxd.io/main.js` (Changed code · before: `L746` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L746) · [Before (L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L746)

```diff
-                   return uI.ly.call(uI.context, LI, AI), !0;
+                   return dV.cX.call(dV.context, GV, kV), !0;
```

#### 88. `bundles/bloxd.io/main.js` (Changed code · before: `L748` → after: `L748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L748) · [Before (L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L748)

```diff
-                   return uI.ly.call(uI.context, LI, AI, XI), !0;
+                   return dV.cX.call(dV.context, GV, kV, iV), !0;
```

#### 89. `bundles/bloxd.io/main.js` (Changed code · before: `L750` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L750) · [Before (L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L750)

```diff
-                   return uI.ly.call(uI.context, LI, AI, XI, aI), !0;
+                   return dV.cX.call(dV.context, GV, kV, iV, lV), !0;
```

#### 90. `bundles/bloxd.io/main.js` (Changed code · before: `L752` → after: `L752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L752) · [Before (L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L752)

```diff
-                   return uI.ly.call(uI.context, LI, AI, XI, aI, KI), !0
+                   return dV.cX.call(dV.context, GV, kV, iV, lV, fV), !0
```

#### 91. `bundles/bloxd.io/main.js` (Changed code · before: `L755` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L755) · [Before (L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L755)

```diff
-               uI.ly.apply(uI.context, fI)
+               dV.cX.apply(dV.context, yV)
```

#### 92. `bundles/bloxd.io/main.js` (Changed code · before: `L758` → after: `L758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L758) · [Before (L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L758)

```diff
-               for (GI = 0; GI < HI; GI++) switch (uI[GI].once && this.removeListener(II, uI[GI].ly, void 0, !0), yI) {
+               for (IV = 0; IV < LV; IV++) switch (dV[IV].once && this.removeListener(VV, dV[IV].cX, void 0, !0), XV) {
```

#### 93. `bundles/bloxd.io/main.js` (Changed code · before: `L760` → after: `L760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L760) · [Before (L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L760)

```diff
-                   uI[GI].ly.call(uI[GI].context);
+                   dV[IV].cX.call(dV[IV].context);
```

#### 94. `bundles/bloxd.io/main.js` (Changed code · before: `L763` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L763) · [Before (L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L763)

```diff
-                   uI[GI].ly.call(uI[GI].context, LI);
+                   dV[IV].cX.call(dV[IV].context, GV);
```

#### 95. `bundles/bloxd.io/main.js` (Changed code · before: `L766` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L766) · [Before (L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L766)

```diff
-                   uI[GI].ly.call(uI[GI].context, LI, AI);
+                   dV[IV].cX.call(dV[IV].context, GV, kV);
```

#### 96. `bundles/bloxd.io/main.js` (Changed code · before: `L769` → after: `L769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L769) · [Before (L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L769)

```diff
-                   uI[GI].ly.call(uI[GI].context, LI, AI, XI);
+                   dV[IV].cX.call(dV[IV].context, GV, kV, iV);
```

#### 97. `bundles/bloxd.io/main.js` (Changed code · before: `L774` → after: `L774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L774) · [Before (L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L774)

```diff
-                   uI[GI].ly.apply(uI[GI].context, fI)
+                   dV[IV].cX.apply(dV[IV].context, yV)
```

#### 98. `bundles/bloxd.io/main.js` (Changed code · before: `L783` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L783) · [Before (L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L783)

```diff
-             var aI = eI ? eI + II : II;
+             var lV = FV ? FV + VV : VV;
```

#### 99. `bundles/bloxd.io/main.js` (Changed code · before: `L787` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L787) · [Before (L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L787)

```diff
-             if (SI.ly) SI.ly !== LI || XI && !SI.once || AI && SI.context !== AI || KI(this, aI);
+             if (KV.cX) KV.cX !== GV || iV && !KV.once || kV && KV.context !== kV || fV(this, lV);
```

#### 100. `bundles/bloxd.io/main.js` (Changed code · before: `L789-L790` → after: `L789-L790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L789-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L789-L790) · [Before (L789-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L789-L790)

```diff
-               for (var fI = 0, GI = [], uI = SI.length; fI < uI; fI++)(SI[fI].ly !== LI || XI && !SI[fI].once || AI && SI[fI].context !== AI) && GI.push(SI[fI]);
-               GI.length ? this._events[aI] = 1 === GI.length ? GI[0] : GI : KI(this, aI)
+               for (var yV = 0, IV = [], dV = KV.length; yV < dV; yV++)(KV[yV].cX !== GV || iV && !KV[yV].once || kV && KV[yV].context !== kV) && IV.push(KV[yV]);
+               IV.length ? this._events[lV] = 1 === IV.length ? IV[0] : IV : fV(this, lV)
```

#### 101. `bundles/bloxd.io/main.js` (Changed code · before: `L793` → after: `L793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L793) · [Before (L793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L793)

```diff
-           }, SI.prototype.JT = function(II) {
+           }, KV.prototype.wM = function(VV) {
```

#### 102. `bundles/bloxd.io/main.js` (Changed code · before: `L795` → after: `L795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L795) · [Before (L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L795)

```diff
-             return II ? (LI = eI ? eI + II : II, this._events[LI] && KI(this, LI)) : (this._events = new AI, this._eventsCount = 0), this
+             return VV ? (GV = FV ? FV + VV : VV, this._events[GV] && fV(this, GV)) : (this._events = new kV, this._eventsCount = 0), this
```

#### 103. `bundles/bloxd.io/main.js` (Changed code · before: `L797` → after: `L797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L797) · [Before (L797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L797)

```diff
-         }, , , , (II, LI, eI) => {
+         }, , (VV, GV, FV) => {
```

#### 104. `bundles/bloxd.io/main.js` (Changed code · before: `L799-L800` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L799) · [Before (L799-L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L799-L800)

```diff
-             b: () => pI,
-             d: () => wI,
+             e: () => wV,
```

#### 105. `bundles/bloxd.io/main.js` (Changed code · before: `L803-L805` → after: `L802-L805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L802-L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L802-L805) · [Before (L803-L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L803-L805)

```diff
-             l: () => mI,
-             k: () => UI,
-             o: () => hI
+             m: () => tV,
+             u: () => AV,
+             q: () => TV,
+             v: () => YV
```

#### 106. `bundles/bloxd.io/main.js` (Changed code · before: `L807` → after: `L807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L807) · [Before (L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L807)

```diff
-           var AI = eI(48),
+           var kV = FV(44),
```

#### 107. `bundles/bloxd.io/main.js` (Changed code · before: `L809` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L809) · [Before (L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L809)

```diff
-             aI = eI(55),
+             lV = FV(48),
```

#### 108. `bundles/bloxd.io/main.js` (Changed code · before: `L811-L812` → after: `L811-L812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L811-L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L811-L812) · [Before (L811-L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L811-L812)

```diff
-             SI = eI(58),
-             fI = eI(61);
+             KV = FV(55),
+             yV = FV(60);
```

#### 109. `bundles/bloxd.io/main.js` (Changed code · before: `L863` → after: `L863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L863) · [Before (L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L863)

```diff
-                   LI.push(`${eI}:${AI.join("/")}`)
+                   GV.push(`${FV}:${kV.join("/")}`)
```

#### 110. `bundles/bloxd.io/main.js` (Changed code · before: `L867` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L867) · [Before (L867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L867)

```diff
-               null === LI || LI.length > 3e3 ? console.warn("Key bindings not kept after reload: " + (null === LI ? "a key name the bindings cookie can't hold" : `${LI.length} characters, over 3000`)) : "" === LI ? this.cookies.removeItem(GI, {
+               null === GV || GV.length > 3e3 ? console.warn("Key bindings not kept after reload: " + (null === GV ? "a key name the bindings cookie can't hold" : `${GV.length} characters, over 3000`)) : "" === GV ? this.cookies.removeItem(IV, {
```

#### 111. `bundles/bloxd.io/main.js` (Changed code · before: `L877` → after: `L877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L877) · [Before (L877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L877)

```diff
-               return `bloxd-${II}`
+               return `bloxd-${VV}`
```

#### 112. `bundles/bloxd.io/main.js` (Changed code · before: `L905` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L905) · [Before (L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L905)

```diff
-                   ...eI ? BI : JI,
+                   ...FV ? gV : eV,
```

#### 113. `bundles/bloxd.io/main.js` (Changed code · before: `L917` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L917) · [Before (L917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L917)

```diff
-                 return console.error("Caught error", eI, "when attempting to read from cookies. Some parts of bloxd may not work as intended. Please enable cookies in your browser settings."), null !== (LI = this._cachedVals[II]) && void 0 !== LI ? LI : null
+                 return console.error("Caught error", FV, "when attempting to read from cookies. Some parts of bloxd may not work as intended. Please enable cookies in your browser settings."), null !== (GV = this._cachedVals[VV]) && void 0 !== GV ? GV : null
```

#### 114. `bundles/bloxd.io/main.js` (Changed code · before: `L926` → after: `L926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L926) · [Before (L926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L926)

```diff
-                 KI().remove(II, LI ? BI : JI)
+                 fV().remove(VV, GV ? gV : eV)
```

#### 115. `bundles/bloxd.io/main.js` (Changed code · before: `L959` → after: `L959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L959) · [Before (L959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L959)

```diff
-                 return console.error("Caught error", XI, "when attempting to read from localStorage. Some parts of bloxd may not work as intended. Please use a browser that supports localStorage (some browsers such as Brave do not). Also try playing bloxd in a normal tab instead  … [truncated]
+                 return console.error("Caught error", iV, "when attempting to read from localStorage. Some parts of bloxd may not work as intended. Please use a browser that supports localStorage (some browsers such as Brave do not). Also try playing bloxd in a normal tab instead  … [truncated]
```

#### 116. `bundles/bloxd.io/main.js` (Changed code · before: `L991` → after: `L991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L991) · [Before (L991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L991)

```diff
-                 return console.error("Caught error", eI, "when attempting to read from sessionStorage."), null !== (LI = this._cachedVals[II]) && void 0 !== LI ? LI : null
+                 return console.error("Caught error", FV, "when attempting to read from sessionStorage."), null !== (GV = this._cachedVals[VV]) && void 0 !== GV ? GV : null
```

#### 117. `bundles/bloxd.io/main.js` (Changed code · before: `L1018` → after: `L1018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L1018) · [Before (L1018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L1018)

```diff
-                 return null !== (AI = this._cachedVals[II]) && void 0 !== AI ? AI : null
+                 return null !== (kV = this._cachedVals[VV]) && void 0 !== kV ? kV : null
```

#### 118. `bundles/bloxd.io/main.js` (Changed code · before: `L1040` → after: `L1040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L1040) · [Before (L1040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L1040)

```diff
-                   for (let AI, XI, aI = 0, KI = 0; XI = II.charAt(KI++); ~XI && (AI = aI % 4 ? 64 * AI + XI : XI, aI++ % 4) ? LI += String.fromCharCode(255 & AI >> (-2 * aI & 6)) : 0) XI = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(XI);
+                   for (let kV, iV, lV = 0, fV = 0; iV = VV.charAt(fV++); ~iV && (kV = lV % 4 ? 64 * kV + iV : iV, lV++ % 4) ? GV += String.fromCharCode(255 & kV >> (-2 * lV & 6)) : 0) iV = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(iV);
```

#### 119. `bundles/bloxd.io/main.js` (Changed code · before: `L1047` → after: `L1047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L1047) · [Before (L1047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L1047)

```diff
-               return KI ? XI = KI : (XI = sI.FZAkcO(XI), II[aI] = XI), XI
+               return fV ? iV = fV : (iV = cV.FZAkcO(iV), VV[lV] = iV), iV
```

#### 120. `bundles/bloxd.io/main.js` (Changed code · before: `L1094` → after: `L1094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L1094) · [Before (L1094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L1094)

```diff
-         }, , , , , , (II, LI, eI) => {
+         }, , , , , , , , (VV, GV, FV) => {
```

#### 121. `bundles/bloxd.io/main.js` (Changed code · before: `L1226` → after: `L1226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L1226) · [Before (L1226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L1226)

```diff
-                 return II instanceof this ? II : aI.resolve(new this(XI), II)
+                 return VV instanceof this ? VV : lV.resolve(new this(iV), VV)
```

#### 122. `bundles/bloxd.io/main.js` (Changed code · before: `L1275` → after: `L1275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L1275) · [Before (L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L1275)

```diff
-                 return this.state !== fI ? yI(eI, this.state === SI ? II : LI, this.outcome) : this.queue.push(new uI(eI, II, LI)), eI
+                 return this.state !== yV ? XV(FV, this.state === KV ? VV : GV, this.outcome) : this.queue.push(new dV(FV, VV, GV)), FV
```

#### 123. `bundles/bloxd.io/main.js` (Changed code · before: `L1648` → after: `L1648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L1648) · [Before (L1648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L1648)

```diff
-                       return II ? LI : nI(LI)
+                       return VV ? GV : mV(GV)
```

#### 124. `bundles/bloxd.io/main.js` (Changed code · before: `L1924` → after: `L1924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L1924) · [Before (L1924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L1924)

```diff
-                   II instanceof ArrayBuffer ? (AI = II, XI += eL) : (AI = II.buffer, "[object Int8Array]" === eI ? XI += XL : "[object Uint8Array]" === eI ? XI += aL : "[object Uint8ClampedArray]" === eI ? XI += KL : "[object Int16Array]" === eI ? XI += SL : "[object Uint16Array] … [truncated]
+                   VV instanceof ArrayBuffer ? (kV = VV, iV += FG) : (kV = VV.buffer, "[object Int8Array]" === FV ? iV += iG : "[object Uint8Array]" === FV ? iV += lG : "[object Uint8ClampedArray]" === FV ? iV += fG : "[object Int16Array]" === FV ? iV += KG : "[object Uint16Array] … [truncated]
```

#### 125. `bundles/bloxd.io/main.js` (Changed code · before: `L1948` → after: `L1948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L1948) · [Before (L1948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L1948)

```diff
-                   case eL:
+                   case FG:
```

#### 126. `bundles/bloxd.io/main.js` (Changed code · before: `L1950` → after: `L1950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L1950) · [Before (L1950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L1950)

```diff
-                   case AL:
+                   case kG:
```

#### 127. `bundles/bloxd.io/main.js` (Changed code · before: `L1954` → after: `L1954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L1954) · [Before (L1954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L1954)

```diff
-                   case XL:
+                   case iG:
```

#### 128. `bundles/bloxd.io/main.js` (Changed code · before: `L1956` → after: `L1956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L1956) · [Before (L1956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L1956)

```diff
-                   case aL:
+                   case lG:
```

#### 129. `bundles/bloxd.io/main.js` (Changed code · before: `L1958` → after: `L1958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L1958) · [Before (L1958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L1958)

```diff
-                   case KL:
+                   case fG:
```

#### 130. `bundles/bloxd.io/main.js` (Changed code · before: `L1960` → after: `L1960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L1960) · [Before (L1960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L1960)

```diff
-                   case SL:
+                   case KG:
```

#### 131. `bundles/bloxd.io/main.js` (Changed code · before: `L1962` → after: `L1962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L1962) · [Before (L1962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L1962)

```diff
-                   case GL:
+                   case IG:
```

#### 132. `bundles/bloxd.io/main.js` (Changed code · before: `L1964` → after: `L1964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L1964) · [Before (L1964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L1964)

```diff
-                   case fL:
+                   case yG:
```

#### 133. `bundles/bloxd.io/main.js` (Changed code · before: `L1966` → after: `L1966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L1966) · [Before (L1966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L1966)

```diff
-                   case uL:
+                   case dG:
```

#### 134. `bundles/bloxd.io/main.js` (Changed code · before: `L1968` → after: `L1968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L1968) · [Before (L1968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L1968)

```diff
-                   case yL:
+                   case XG:
```

#### 135. `bundles/bloxd.io/main.js` (Changed code · before: `L1970` → after: `L1970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L1970) · [Before (L1970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L1970)

```diff
-                   case TL:
+                   case MG:
```

#### 136. `bundles/bloxd.io/main.js` (Changed code · before: `L2008` → after: `L2008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L2008) · [Before (L2008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L2008)

```diff
-                 return eI.iJ = pL, XI
+                 return FV.pR = wG, iV
```

#### 137. `bundles/bloxd.io/main.js` (Changed code · before: `L2030` → after: `L2030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L2030) · [Before (L2030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L2030)

```diff
-                         AI && (AI = XI.iJ.deserialize(AI)), LI(AI)
+                         kV && (kV = iV.pR.deserialize(kV)), GV(kV)
```

#### 138. `bundles/bloxd.io/main.js` (Changed code · before: `L2050` → after: `L2050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L2050) · [Before (L2050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L2050)

```diff
-                             if (GI && (GI = XI.iJ.deserialize(GI)), void 0 !== (GI = II(GI, fI.key, SI + 1))) return void LI(GI)
+                             if (IV && (IV = iV.pR.deserialize(IV)), void 0 !== (IV = VV(IV, yV.key, KV + 1))) return void GV(IV)
```

#### 139. `bundles/bloxd.io/main.js` (Changed code · before: `L2070` → after: `L2070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L2070) · [Before (L2070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L2070)

```diff
-                     fI.iJ.serialize(LI, (function(LI, GI) {
+                     yV.pR.serialize(GV, (function(GV, IV) {
```

#### 140. `bundles/bloxd.io/main.js` (Changed code · before: `L2281` → after: `L2281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L2281) · [Before (L2281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L2281)

```diff
-                 return eI.keyPrefix = jL(II, LI._defaultConfig), iL() ? (LI._dbInfo = eI, eI.iJ = pL, GI.resolve()) : GI.reject()
+                 return FV.keyPrefix = uG(VV, GV._defaultConfig), ZG() ? (GV._dbInfo = FV, FV.pR = wG, IV.resolve()) : IV.reject()
```

#### 141. `bundles/bloxd.io/main.js` (Changed code · before: `L2301` → after: `L2301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L2301) · [Before (L2301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L2301)

```diff
-                   return AI && (AI = LI.iJ.deserialize(AI)), AI
+                   return kV && (kV = GV.pR.deserialize(kV)), kV
```

#### 142. `bundles/bloxd.io/main.js` (Changed code · before: `L2313` → after: `L2313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L2313) · [Before (L2313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L2313)

```diff
-                         if (GI && (GI = LI.iJ.deserialize(GI)), void 0 !== (GI = II(GI, fI.substring(XI), KI++))) return GI
+                         if (IV && (IV = GV.pR.deserialize(IV)), void 0 !== (IV = VV(IV, yV.substring(iV), fV++))) return IV
```

#### 143. `bundles/bloxd.io/main.js` (Changed code · before: `L2371` → after: `L2371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L2371) · [Before (L2371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L2371)

```diff
-                     KI.iJ.serialize(LI, (function(LI, AI) {
+                     fV.pR.serialize(GV, (function(GV, kV) {
```

#### 144. `bundles/bloxd.io/main.js` (Changed code · before: `L2591` → after: `L2591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L2591) · [Before (L2591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L2591)

```diff
-         }, , , , , , , (II, LI, eI) => {
+         }, , , , (VV, GV, FV) => {
```

#### 145. `bundles/bloxd.io/main.js` (Changed code · before: `L2660` → after: `L2660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L2660) · [Before (L2660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L2660)

```diff
-         }, , , (II, LI, eI) => {
+         }, , , , , , , (VV, GV, FV) => {
```

#### 146. `bundles/bloxd.io/main.js` (Changed code · before: `L2662` → after: `L2662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L2662) · [Before (L2662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L2662)

```diff
-             d: () => XI,
+             e: () => iV,
```

#### 147. `bundles/bloxd.io/main.js` (Changed code · before: `L2735` → after: `L2735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L2735) · [Before (L2735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L2735)

```diff
-             return eI ? XI : II
+             return FV ? iV : VV
```

#### 148. `bundles/bloxd.io/main.js` (Changed code · before: `L2737` → after: `L2737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L2737) · [Before (L2737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L2737)

```diff
-         }, , , (II, LI, eI) => {
+         }, , , , , (VV, GV, FV) => {
```

#### 149. `bundles/bloxd.io/main.js` (Changed code · before: `L2741-L2742` → after: `L2742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L2742) · [Before (L2741-L2742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L2741-L2742)

```diff
-             f: () => aI,
-             j: () => AI
+             i: () => kV
```

#### 150. `bundles/bloxd.io/main.js` (Changed code · before: `L2938` → after: `L2938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L2938) · [Before (L2938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L2938)

```diff
-         }, , , , (II, LI, eI) => {
+         }, , , , , , , , , (VV, GV, FV) => {
```

#### 151. `bundles/bloxd.io/main.js` (Changed code · before: `L2940` → after: `L2940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L2940) · [Before (L2940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L2940)

```diff
-             c: () => XI
+             e: () => iV
```

#### 152. `bundles/bloxd.io/main.js` (Changed code · before: `L2942` → after: `L2942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L2942) · [Before (L2942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L2942)

```diff
-           var AI = eI(42);
+           var kV = FV(36);
```

#### 153. `bundles/bloxd.io/main.js` (Changed code · before: `L2946` → after: `L2946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L2946) · [Before (L2946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L2946)

```diff
-             return null !== (II = AI.g.getItem("soundVol")) && void 0 !== II ? II : .5
+             return null !== (VV = kV.j.getItem("soundVol")) && void 0 !== VV ? VV : .5
```

#### 154. `bundles/bloxd.io/main.js` (Changed code · before: `L2949-L2951` → after: `L2951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L2951) · [Before (L2949-L2951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L2949-L2951)

```diff
-           II.exports = eI(81)
-         }, , , , , , , , (II, LI, eI) => {
-           var AI = eI(89),
+           var kV = FV(86),
```

#### 155. `bundles/bloxd.io/main.js` (Changed code · before: `L3062-L3063` → after: `L3062-L3063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3062-L3063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L3062-L3063) · [Before (L3062-L3063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L3062-L3063)

```diff
-                   case XI:
-                   case aI:
+                   case iV:
+                   case lV:
```

#### 156. `bundles/bloxd.io/main.js` (Changed code · before: `L3084` → after: `L3084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L3084) · [Before (L3084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L3084)

```diff
-                   return null === II || "object" !== typeof II ? null : "function" === typeof(II = TI && II[TI] || II["@@iterator"]) ? II : null
+                   return null === VV || "object" !== typeof VV ? null : "function" === typeof(VV = MV && VV[MV] || VV["@@iterator"]) ? VV : null
```

#### 157. `bundles/bloxd.io/main.js` (Changed code · before: `L3238` → after: `L3238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L3238) · [Before (L3238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L3238)

```diff
-         }, , , , , , , , II => {
+         }, , VV => {
```

#### 158. `bundles/bloxd.io/main.js` (Changed code · before: `L3271` → after: `L3271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L3271) · [Before (L3271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L3271)

```diff
-         }, , , , , , , , (II, LI, eI) => {
+         }, , , (VV, GV, FV) => {
```

#### 159. `bundles/bloxd.io/main.js` (Changed code · before: `L3278` → after: `L3278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L3278) · [Before (L3278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L3278)

```diff
-           }(), II.exports = eI(103)
+           }(), VV.exports = FV(95)
```

#### 160. `bundles/bloxd.io/main.js` (Changed code · before: `L3280-L3282` → after: `L3280-L3282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3280-L3282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L3280-L3282) · [Before (L3280-L3282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L3280-L3282)

```diff
-           var AI = eI(73),
-             XI = eI(89),
-             aI = eI(107);
+           var kV = FV(76),
+             iV = FV(86),
+             lV = FV(104);
```

#### 161. `bundles/bloxd.io/main.js` (Changed code · before: `L3369` → after: `L3369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L3369) · [Before (L3369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L3369)

```diff
-             }(LI) && (null === eI ? II.removeAttribute(LI) : II.setAttribute(LI, "" + eI)) : XI.mustUseProperty ? II[XI.propertyName] = null === eI ? 3 !== XI.type && "" : eI : (LI = XI.attributeName, AI = XI.attributeNamespace, null === eI ? II.removeAttribute(LI) : (eI = 3 ===  … [truncated]
+             }(GV) && (null === FV ? VV.removeAttribute(GV) : VV.setAttribute(GV, "" + FV)) : iV.mustUseProperty ? VV[iV.propertyName] = null === FV ? 3 !== iV.type && "" : FV : (GV = iV.attributeName, kV = iV.attributeNamespace, null === FV ? VV.removeAttribute(GV) : (FV = 3 ===  … [truncated]
```

#### 162. `bundles/bloxd.io/main.js` (Changed code · before: `L3410` → after: `L3410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L3410) · [Before (L3410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L3410)

```diff
-             return null === II || "object" !== typeof II ? null : "function" === typeof(II = xI && II[xI] || II["@@iterator"]) ? II : null
+             return null === VV || "object" !== typeof VV ? null : "function" === typeof(VV = SV && VV[SV] || VV["@@iterator"]) ? VV : null
```

#### 163. `bundles/bloxd.io/main.js` (Changed code · before: `L3508` → after: `L3508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L3508) · [Before (L3508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L3508)

```diff
-               case mI:
+               case AV:
```

#### 164. `bundles/bloxd.io/main.js` (Changed code · before: `L3510` → after: `L3510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L3510) · [Before (L3510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L3510)

```diff
-               case wI:
+               case qV:
```

#### 165. `bundles/bloxd.io/main.js` (Changed code · before: `L3512` → after: `L3512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L3512) · [Before (L3512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L3512)

```diff
-               case sI:
+               case cV:
```

#### 166. `bundles/bloxd.io/main.js` (Changed code · before: `L3514` → after: `L3514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L3514) · [Before (L3514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L3514)

```diff
-               case UI:
+               case TV:
```

#### 167. `bundles/bloxd.io/main.js` (Changed code · before: `L3516` → after: `L3516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L3516) · [Before (L3516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L3516)

```diff
-               case nI:
+               case mV:
```

#### 168. `bundles/bloxd.io/main.js` (Changed code · before: `L3518` → after: `L3518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L3518) · [Before (L3518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L3518)

```diff
-               case DI:
+               case DV:
```

#### 169. `bundles/bloxd.io/main.js` (Changed code · before: `L3522` → after: `L3522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L3522) · [Before (L3522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L3522)

```diff
-               case FI:
+               case aV:
```

#### 170. `bundles/bloxd.io/main.js` (Changed code · before: `L3524` → after: `L3524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L3524) · [Before (L3524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L3524)

```diff
-               case WI:
+               case pV:
```

#### 171. `bundles/bloxd.io/main.js` (Changed code · before: `L3526` → after: `L3526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L3526) · [Before (L3526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L3526)

```diff
-               case lI:
+               case BV:
```

#### 172. `bundles/bloxd.io/main.js` (Changed code · before: `L3529` → after: `L3529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L3529) · [Before (L3529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L3529)

```diff
-               case OI:
+               case CV:
```

#### 173. `bundles/bloxd.io/main.js` (Changed code · before: `L3531` → after: `L3531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L3531) · [Before (L3531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L3531)

```diff
-               case NI:
+               case JV:
```

#### 174. `bundles/bloxd.io/main.js` (Changed code · before: `L3533` → after: `L3533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L3533) · [Before (L3533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L3533)

```diff
-               case MI:
+               case UV:
```

#### 175. `bundles/bloxd.io/main.js` (Changed code · before: `L3617` → after: `L3617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L3617) · [Before (L3617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L3617)

```diff
-               checked: null != eI ? eI : II._wrapperState.initialChecked
+               checked: null != FV ? FV : VV._wrapperState.initialChecked
```

#### 176. `bundles/bloxd.io/main.js` (Changed code · before: `L3917` → after: `L3917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L3917) · [Before (L3917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L3917)

```diff
-             II: switch (LI) {
+             VV: switch (GV) {
```

#### 177. `bundles/bloxd.io/main.js` (Changed code · before: `L3983` → after: `L3983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L3983) · [Before (L3983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L3983)

```diff
-             return 3 === LI.tag ? eI : null
+             return 3 === GV.tag ? FV : null
```

#### 178. `bundles/bloxd.io/main.js` (Changed code · before: `L4055` → after: `L4055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L4055) · [Before (L4055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L4055)

```diff
-                 return eI.stateNode.current === eI ? II : LI
+                 return FV.stateNode.current === FV ? VV : GV
```

#### 179. `bundles/bloxd.io/main.js` (Changed code · before: `L4267` → after: `L4267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L4267) · [Before (L4267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L4267)

```diff
-             return 0 !== (II = -1073741825 & II.pendingLanes) ? II : 1073741824 & II ? 1073741824 : 0
+             return 0 !== (VV = -1073741825 & VV.pendingLanes) ? VV : 1073741824 & VV ? 1073741824 : 0
```

#### 180. `bundles/bloxd.io/main.js` (Changed code · before: `L4391` → after: `L4391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L4391) · [Before (L4391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L4391)

```diff
-             return fA = XI.slice(II, 1 < LI ? 1 - LI : void 0)
+             return yk = iV.slice(VV, 1 < GV ? 1 - GV : void 0)
```

#### 181. `bundles/bloxd.io/main.js` (Changed code · before: `L4396` → after: `L4396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L4396) · [Before (L4396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L4396)

```diff
-             return "charCode" in II ? 0 === (II = II.charCode) && 13 === LI && (II = 13) : II = LI, 10 === II && (II = 13), 32 <= II || 13 === II ? II : 0
+             return "charCode" in VV ? 0 === (VV = VV.charCode) && 13 === GV && (VV = 13) : VV = GV, 10 === VV && (VV = 13), 32 <= VV || 13 === VV ? VV : 0
```

#### 182. `bundles/bloxd.io/main.js` (Changed code · before: `L4410` → after: `L4410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L4410) · [Before (L4410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L4410)

```diff
-               return this.isDefaultPrevented = (null != XI.defaultPrevented ? XI.defaultPrevented : !1 === XI.returnValue) ? yA : TA, this.isPropagationStopped = TA, this
+               return this.isDefaultPrevented = (null != iV.defaultPrevented ? iV.defaultPrevented : !1 === iV.returnValue) ? Xk : Mk, this.isPropagationStopped = Mk, this
```

#### 183. `bundles/bloxd.io/main.js` (Changed code · before: `L4770` → after: `L4770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L4770) · [Before (L4770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L4770)

```diff
-               II: {
+               VV: {
```

#### 184. `bundles/bloxd.io/main.js` (Changed code · before: `L4812` → after: `L4812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L4812) · [Before (L4812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L4812)

```diff
-             var AI = eI.window === eI ? eI.document : 9 === eI.nodeType ? eI : eI.ownerDocument;
+             var kV = FV.window === FV ? FV.document : 9 === FV.nodeType ? FV : FV.ownerDocument;
```

#### 185. `bundles/bloxd.io/main.js` (Changed code · before: `L4850` → after: `L4850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L4850) · [Before (L4850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L4850)

```diff
-               II: {
+               VV: {
```

#### 186. `bundles/bloxd.io/main.js` (Changed code · before: `L4916` → after: `L4916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L4916) · [Before (L4916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L4916)

```diff
-             if (0 === (1 & LI) && 0 === (2 & LI) && null !== AI) II: for (;;) {
+             if (0 === (1 & GV) && 0 === (2 & GV) && null !== kV) VV: for (;;) {
```

#### 187. `bundles/bloxd.io/main.js` (Changed code · before: `L4950` → after: `L4950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L4950) · [Before (L4950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L4950)

```diff
-               II: {
+               VV: {
```

#### 188. `bundles/bloxd.io/main.js` (Changed code · before: `L5000-L5002` → after: `L5000-L5002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5000-L5002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5000-L5002) · [Before (L5000-L5002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5000-L5002)

```diff
-                     case Oe:
-                     case Me:
-                     case Ne:
+                     case CF:
+                     case UF:
+                     case JF:
```

#### 189. `bundles/bloxd.io/main.js` (Changed code · before: `L5005` → after: `L5005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5005) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5005) · [Before (L5005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5005)

```diff
-                     case Ze:
+                     case EF:
```

#### 190. `bundles/bloxd.io/main.js` (Changed code · before: `L5045-L5046` → after: `L5045-L5046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5045-L5046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5045-L5046) · [Before (L5045-L5046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5045-L5046)

```diff
-                 if (fI = "mouseout" === II || "pointerout" === II, (!(SI = "mouseover" === II || "pointerover" === II) || 0 !== (16 & LI) || !(GI = eI.relatedTarget || eI.fromElement) || !ya(GI) && !GI[Ga]) && (fI || SI) && (SI = XI.window === XI ? XI : (SI = XI.ownerDocument) ?  … [truncated]
-                   if (uI = CA, cI = "onMouseLeave", TI = "onMouseEnter", vI = "mouse", "pointerout" !== II && "pointerover" !== II || (uI = jA, cI = "onPointerLeave", TI = "onPointerEnter", vI = "pointer"), yI = null == fI ? SI : Ha(fI), HI = null == GI ? SI : Ha(GI), (SI = new u … [truncated]
+                 if (yV = "mouseout" === VV || "pointerout" === VV, (!(KV = "mouseover" === VV || "pointerover" === VV) || 0 !== (16 & GV) || !(IV = FV.relatedTarget || FV.fromElement) || !jl(IV) && !IV[Ml]) && (yV || KV) && (KV = iV.window === iV ? iV : (KV = iV.ownerDocument) ?  … [truncated]
+                   if (dV = qk, RV = "onMouseLeave", MV = "onMouseEnter", jV = "mouse", "pointerout" !== VV && "pointerover" !== VV || (dV = rk, RV = "onPointerLeave", MV = "onPointerEnter", jV = "pointer"), XV = null == yV ? KV : el(yV), LV = null == IV ? KV : el(IV), (KV = new d … [truncated]
```

#### 191. `bundles/bloxd.io/main.js` (Changed code · before: `L5092` → after: `L5092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5092) · [Before (L5092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5092)

```diff
-                 if (YA) II: {
+                 if (Hk) VV: {
```

#### 192. `bundles/bloxd.io/main.js` (Changed code · before: `L5110` → after: `L5110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5110) · [Before (L5110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5110)

```diff
-                 }), hI ? pI.data = hI : null !== (hI = bA(eI)) && (pI.data = hI))), (hI = RA ? function(II, LI) {
+                 }), YV ? wV.data = YV : null !== (YV = hk(FV)) && (wV.data = YV))), (YV = xk ? function(VV, GV) {
```

#### 193. `bundles/bloxd.io/main.js` (Changed code · before: `L5348` → after: `L5348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5348) · [Before (L5348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5348)

```diff
-             ga = void 0 !== ia ? ia : function() {},
+             hl = void 0 !== Sl ? Sl : function() {},
```

#### 194. `bundles/bloxd.io/main.js` (Changed code · before: `L5353` → after: `L5353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5353) · [Before (L5353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5353)

```diff
-             IK = 1e4 > oa ? Va : function() {
+             kf = 1e4 > Ff ? Pl : function() {
```

#### 195. `bundles/bloxd.io/main.js` (Changed code · before: `L5359` → after: `L5359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5359) · [Before (L5359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5359)

```diff
-               case xa:
+               case nl:
```

#### 196. `bundles/bloxd.io/main.js` (Changed code · before: `L5361` → after: `L5361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5361) · [Before (L5361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5361)

```diff
-               case Ya:
+               case xl:
```

#### 197. `bundles/bloxd.io/main.js` (Changed code · before: `L5363` → after: `L5363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5363) · [Before (L5363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5363)

```diff
-               case ra:
+               case sl:
```

#### 198. `bundles/bloxd.io/main.js` (Changed code · before: `L5365` → after: `L5365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5365) · [Before (L5365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5365)

```diff
-               case Ra:
+               case Nl:
```

#### 199. `bundles/bloxd.io/main.js` (Changed code · before: `L5367` → after: `L5367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5367) · [Before (L5367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5367)

```diff
-               case qa:
+               case zl:
```

#### 200. `bundles/bloxd.io/main.js` (Changed code · before: `L5462` → after: `L5462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5462) · [Before (L5462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5462)

```diff
-           function JK(II, LI) {
+           function of(VV, GV) {
```

#### 201. `bundles/bloxd.io/main.js` (Changed code · before: `L5520` → after: `L5520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5520) · [Before (L5520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5520)

```diff
-               null === eI ? LI.next = LI : (LI.next = eI.next, eI.next = LI), II.pending = LI
+               null === FV ? GV.next = GV : (GV.next = FV.next, FV.next = GV), VV.pending = GV
```

#### 202. `bundles/bloxd.io/main.js` (Changed code · before: `L5540` → after: `L5540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5540) · [Before (L5540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5540)

```diff
-                   null === aI ? XI = aI = KI : aI = aI.next = KI, eI = eI.next
+                   null === lV ? iV = lV = fV : lV = lV.next = fV, FV = FV.next
```

#### 203. `bundles/bloxd.io/main.js` (Changed code · before: `L5542` → after: `L5542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5542) · [Before (L5542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5542)

```diff
-                 null === aI ? XI = aI = LI : aI = aI.next = LI
+                 null === lV ? iV = lV = GV : lV = lV.next = GV
```

#### 204. `bundles/bloxd.io/main.js` (Changed code · before: `L5552` → after: `L5552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5552) · [Before (L5552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5552)

```diff
-             null === (II = eI.lastBaseUpdate) ? eI.firstBaseUpdate = LI : II.next = LI, eI.lastBaseUpdate = LI
+             null === (VV = FV.lastBaseUpdate) ? FV.firstBaseUpdate = GV : VV.next = GV, FV.lastBaseUpdate = GV
```

#### 205. `bundles/bloxd.io/main.js` (Changed code · before: `L5565` → after: `L5565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5565) · [Before (L5565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5565)

```diff
-               GI.next = null, null === SI ? KI = uI : SI.next = uI, SI = GI;
+               IV.next = null, null === KV ? fV = dV : KV.next = dV, KV = IV;
```

#### 206. `bundles/bloxd.io/main.js` (Changed code · before: `L5569` → after: `L5569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5569) · [Before (L5569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5569)

```diff
-                 TI !== SI && (null === TI ? yI.firstBaseUpdate = uI : TI.next = uI, yI.lastBaseUpdate = GI)
+                 MV !== KV && (null === MV ? XV.firstBaseUpdate = dV : MV.next = dV, XV.lastBaseUpdate = IV)
```

#### 207. `bundles/bloxd.io/main.js` (Changed code · before: `L5585` → after: `L5585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5585) · [Before (L5585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5585)

```diff
-                   II: {
+                   VV: {
```

#### 208. `bundles/bloxd.io/main.js` (Changed code · before: `L5638` → after: `L5638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5638) · [Before (L5638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5638)

```diff
-             eI = null === (eI = eI(AI, LI = II.memoizedState)) || void 0 === eI ? LI : XI({}, LI, eI), II.memoizedState = eI, 0 === II.lanes && (II.updateQueue.baseState = eI)
+             FV = null === (FV = FV(kV, GV = VV.memoizedState)) || void 0 === FV ? GV : iV({}, GV, FV), VV.memoizedState = FV, 0 === VV.lanes && (VV.updateQueue.baseState = FV)
```

#### 209. `bundles/bloxd.io/main.js` (Changed code · before: `L5675` → after: `L5675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5675) · [Before (L5675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5675)

```diff
-             return "object" === typeof aI && null !== aI ? aI = BK(aI) : (XI = sa(LI) ? ma : Ca.current, aI = (AI = null !== (AI = LI.contextTypes) && void 0 !== AI) ? Ua(II, XI) : da), LI = new LI(eI, aI), II.memoizedState = null !== LI.state && void 0 !== LI.state ? LI.state :  … [truncated]
+             return "object" === typeof lV && null !== lV ? lV = Of(lV) : (iV = Bl(GV) ? pl : Tl.current, lV = (kV = null !== (kV = GV.contextTypes) && void 0 !== kV) ? al(VV, iV) : Al), GV = new GV(FV, lV), VV.memoizedState = null !== GV.state && void 0 !== GV.state ? GV.state :  … [truncated]
```

#### 210. `bundles/bloxd.io/main.js` (Changed code · before: `L5686` → after: `L5686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5686) · [Before (L5686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5686)

```diff
-             "object" === typeof aI && null !== aI ? XI.context = BK(aI) : (aI = sa(LI) ? ma : Ca.current, XI.context = Ua(II, aI)), mK(II, eI, XI, AI), XI.state = II.memoizedState, "function" === typeof(aI = LI.getDerivedStateFromProps) && (WK(II, LI, aI, eI), XI.state = II.memoi … [truncated]
+             "object" === typeof lV && null !== lV ? iV.context = Of(lV) : (lV = Bl(GV) ? pl : Tl.current, iV.context = al(VV, lV)), Bf(VV, FV, iV, kV), iV.state = VV.memoizedState, "function" === typeof(lV = GV.getDerivedStateFromProps) && (Cf(VV, GV, lV, FV), iV.state = VV.memoi … [truncated]
```

#### 211. `bundles/bloxd.io/main.js` (Changed code · before: `L5738` → after: `L5738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5738) · [Before (L5738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5738)

```diff
-               return LI.index = AI, II ? null !== (AI = LI.alternate) ? (AI = AI.index) < eI ? (LI.flags = 2, eI) : AI : (LI.flags = 2, eI) : eI
+               return GV.index = kV, VV ? null !== (kV = GV.alternate) ? (kV = kV.index) < FV ? (GV.flags = 2, FV) : kV : (GV.flags = 2, FV) : FV
```

#### 212. `bundles/bloxd.io/main.js` (Changed code · before: `L5765` → after: `L5765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5765) · [Before (L5765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5765)

```diff
-                   case CI:
+                   case tV:
```

#### 213. `bundles/bloxd.io/main.js` (Changed code · before: `L5767` → after: `L5767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5767) · [Before (L5767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5767)

```diff
-                   case wI:
+                   case qV:
```

#### 214. `bundles/bloxd.io/main.js` (Changed code · before: `L5781` → after: `L5781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5781) · [Before (L5781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5781)

```diff
-                   case CI:
+                   case tV:
```

#### 215. `bundles/bloxd.io/main.js` (Changed code · before: `L5783` → after: `L5783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5783) · [Before (L5783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5783)

```diff
-                   case wI:
+                   case qV:
```

#### 216. `bundles/bloxd.io/main.js` (Changed code · before: `L5796-L5799` → after: `L5796-L5799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5796-L5799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5796-L5799) · [Before (L5796-L5799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5796-L5799)

```diff
-                   case CI:
-                     return II = II.get(null === AI.key ? eI : AI.key) || null, AI.type === mI ? yI(LI, II, AI.props.children, XI, AI.key) : GI(LI, II, AI, XI);
-                   case wI:
-                     return uI(LI, II = II.get(null === AI.key ? eI : AI.key) || null, AI, XI)
+                   case tV:
+                     return VV = VV.get(null === kV.key ? FV : kV.key) || null, kV.type === AV ? XV(GV, VV, kV.props.children, iV, kV.key) : IV(GV, VV, kV, iV);
+                   case qV:
+                     return dV(GV, VV = VV.get(null === kV.key ? FV : kV.key) || null, kV, iV)
```

#### 217. `bundles/bloxd.io/main.js` (Changed code · before: `L5815` → after: `L5815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5815) · [Before (L5815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5815)

```diff
-                 II && yI && null === BI.alternate && LI(XI, yI), KI = aI(BI, KI, cI), null === uI ? GI = BI : uI.sibling = BI, uI = BI, yI = JI
+                 VV && XV && null === gV.alternate && GV(iV, XV), fV = lV(gV, fV, RV), null === dV ? IV = gV : dV.sibling = gV, dV = gV, XV = eV
```

#### 218. `bundles/bloxd.io/main.js` (Changed code · before: `L5819` → after: `L5819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5819) · [Before (L5819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5819)

```diff
-                 for (; cI < SI.length; cI++) null !== (yI = TI(XI, SI[cI], fI)) && (KI = aI(yI, KI, cI), null === uI ? GI = yI : uI.sibling = yI, uI = yI);
+                 for (; RV < KV.length; RV++) null !== (XV = MV(iV, KV[RV], yV)) && (fV = lV(XV, fV, RV), null === dV ? IV = XV : dV.sibling = XV, dV = XV);
```

#### 219. `bundles/bloxd.io/main.js` (Changed code · before: `L5822` → after: `L5822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5822) · [Before (L5822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5822)

```diff
-               for (yI = AI(XI, yI); cI < SI.length; cI++) null !== (JI = vI(yI, XI, cI, SI[cI], fI)) && (II && null !== JI.alternate && yI.delete(null === JI.key ? cI : JI.key), KI = aI(JI, KI, cI), null === uI ? GI = JI : uI.sibling = JI, uI = JI);
+               for (XV = kV(iV, XV); RV < KV.length; RV++) null !== (eV = jV(XV, iV, RV, KV[RV], yV)) && (VV && null !== eV.alternate && XV.delete(null === eV.key ? RV : eV.key), fV = lV(eV, fV, RV), null === dV ? IV = eV : dV.sibling = eV, dV = eV);
```

#### 220. `bundles/bloxd.io/main.js` (Changed code · before: `L5839` → after: `L5839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5839) · [Before (L5839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5839)

```diff
-                 II && cI && null === pI.alternate && LI(XI, cI), SI = aI(pI, SI, JI), null === yI ? uI = pI : yI.sibling = pI, yI = pI, cI = BI
+                 VV && RV && null === wV.alternate && GV(iV, RV), KV = lV(wV, KV, eV), null === XV ? dV = wV : XV.sibling = wV, XV = wV, RV = gV
```

#### 221. `bundles/bloxd.io/main.js` (Changed code · before: `L5843` → after: `L5843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5843) · [Before (L5843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5843)

```diff
-                 for (; !hI.done; JI++, hI = fI.next()) null !== (hI = TI(XI, hI.value, GI)) && (SI = aI(hI, SI, JI), null === yI ? uI = hI : yI.sibling = hI, yI = hI);
+                 for (; !YV.done; eV++, YV = yV.next()) null !== (YV = MV(iV, YV.value, IV)) && (KV = lV(YV, KV, eV), null === XV ? dV = YV : XV.sibling = YV, XV = YV);
```

#### 222. `bundles/bloxd.io/main.js` (Changed code · before: `L5846` → after: `L5846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5846) · [Before (L5846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5846)

```diff
-               for (cI = AI(XI, cI); !hI.done; JI++, hI = fI.next()) null !== (hI = vI(cI, XI, JI, hI.value, GI)) && (II && null !== hI.alternate && cI.delete(null === hI.key ? JI : hI.key), SI = aI(hI, SI, JI), null === yI ? uI = hI : yI.sibling = hI, yI = hI);
+               for (RV = kV(iV, RV); !YV.done; eV++, YV = yV.next()) null !== (YV = jV(RV, iV, eV, YV.value, IV)) && (VV && null !== YV.alternate && RV.delete(null === YV.key ? eV : YV.key), KV = lV(YV, KV, eV), null === XV ? dV = YV : XV.sibling = YV, XV = YV);
```

#### 223. `bundles/bloxd.io/main.js` (Changed code · before: `L5856-L5857` → after: `L5856-L5857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5856-L5857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5856-L5857) · [Before (L5856-L5857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5856-L5857)

```diff
-                 case CI:
-                   II: {
+                 case tV:
+                   VV: {
```

#### 224. `bundles/bloxd.io/main.js` (Changed code · before: `L5877-L5878` → after: `L5877-L5878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5877-L5878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L5877-L5878) · [Before (L5877-L5878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L5877-L5878)

```diff
-                 case wI:
-                   II: {
+                 case qV:
+                   VV: {
```

#### 225. `bundles/bloxd.io/main.js` (Changed code · before: `L6016` → after: `L6016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L6016) · [Before (L6016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L6016)

```diff
-               II: {
+               VV: {
```

#### 226. `bundles/bloxd.io/main.js` (Changed code · before: `L6066` → after: `L6066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L6066) · [Before (L6066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L6066)

```diff
-             if (yS = aI, TS = LI, LI.memoizedState = null, LI.updateQueue = null, LI.lanes = 0, GS.current = null === II || null === II.memoizedState ? qS : tS, II = eI(AI, XI), JS) {
+             if (eK = lV, gK = GV, GV.memoizedState = null, GV.updateQueue = null, GV.lanes = 0, jK.current = null === VV || null === VV.memoizedState ? hK : QK, VV = FV(kV, iV), OK) {
```

#### 227. `bundles/bloxd.io/main.js` (Changed code · before: `L6085` → after: `L6085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L6085) · [Before (L6085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L6085)

```diff
-             return null === vS ? TS.memoizedState = vS = II : vS = vS.next = II, vS
+             return null === wK ? gK.memoizedState = wK = VV : wK = wK.next = VV, wK
```

#### 228. `bundles/bloxd.io/main.js` (Changed code · before: `L6103` → after: `L6103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L6103) · [Before (L6103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L6103)

```diff
-               }, null === vS ? TS.memoizedState = vS = II : vS = vS.next = II
+               }, null === wK ? gK.memoizedState = wK = VV : wK = wK.next = VV
```

#### 229. `bundles/bloxd.io/main.js` (Changed code · before: `L6152` → after: `L6152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L6152) · [Before (L6152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L6152)

```diff
-               null === fI ? aI = AI : fI.next = SI, BX(AI, LI.memoizedState) || (bS = !0), LI.memoizedState = AI, LI.baseState = aI, LI.baseQueue = fI, eI.lastRenderedState = AI
+               null === yV ? lV = kV : yV.next = KV, Yi(kV, GV.memoizedState) || (Fy = !0), GV.memoizedState = kV, GV.baseState = lV, GV.baseQueue = yV, FV.lastRenderedState = kV
```

#### 230. `bundles/bloxd.io/main.js` (Changed code · before: `L6180` → after: `L6180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L6180) · [Before (L6180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L6180)

```diff
-             if (null !== XI ? II = XI === AI : (II = II.mutableReadLanes, (II = (yS & II) === II) && (LI._workInProgressVersionPrimary = AI, SS.push(LI))), II) return eI(LI._source);
+             if (null !== iV ? VV = iV === kV : (VV = VV.mutableReadLanes, (VV = (eK & VV) === VV) && (GV._workInProgressVersionPrimary = kV, MK.push(GV))), VV) return FV(GV._source);
```

#### 231. `bundles/bloxd.io/main.js` (Changed code · before: `L6262` → after: `L6262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L6262) · [Before (L6262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L6262)

```diff
-             }, TS.updateQueue = LI, LI.lastEffect = II.next = II) : null === (eI = LI.lastEffect) ? LI.lastEffect = II.next = II : (AI = eI.next, eI.next = II, II.next = AI, LI.lastEffect = II), II
+             }, gK.updateQueue = GV, GV.lastEffect = VV.next = VV) : null === (FV = GV.lastEffect) ? GV.lastEffect = VV.next = VV : (kV = FV.next, FV.next = VV, VV.next = kV, GV.lastEffect = VV), VV
```

#### 232. `bundles/bloxd.io/main.js` (Changed code · before: `L6357` → after: `L6357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L6357) · [Before (L6357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L6357)

```diff
-             if (null === KI ? aI.next = aI : (aI.next = KI.next, KI.next = aI), LI.pending = aI, KI = II.alternate, II === TS || null !== KI && KI === TS) JS = cS = !0;
+             if (null === fV ? lV.next = lV : (lV.next = fV.next, fV.next = lV), GV.pending = lV, fV = VV.alternate, VV === gK || null !== fV && fV === gK) OK = oK = !0;
```

#### 233. `bundles/bloxd.io/main.js` (Changed code · before: `L6551` → after: `L6551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L6551) · [Before (L6551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L6551)

```diff
-             return JK(LI, XI), AI = pS(II, LI, eI, AI, aI, XI), null === II || bS ? (LI.flags |= 1, kS(II, LI, AI, XI), LI.child) : (LI.updateQueue = II.updateQueue, LI.flags &= -517, II.lanes &= ~XI, df(II, LI, XI))
+             return of(GV, iV), kV = AK(VV, GV, FV, kV, lV, iV), null === VV || Fy ? (GV.flags |= 1, ky(VV, GV, kV, iV), GV.child) : (GV.updateQueue = VV.updateQueue, GV.flags &= -517, VV.lanes &= ~iV, Ty(VV, GV, iV))
```

#### 234. `bundles/bloxd.io/main.js` (Changed code · before: `L6559` → after: `L6559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L6559) · [Before (L6559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L6559)

```diff
-             return KI = II.child, 0 === (XI & aI) && (XI = KI.memoizedProps, (eI = null !== (eI = eI.compare) ? eI : pX)(XI, AI) && II.ref === LI.ref) ? df(II, LI, aI) : (LI.flags |= 1, (II = Hu(KI, AI)).ref = LI.ref, II.return = LI, LI.child = II)
+             return fV = VV.child, 0 === (iV & lV) && (iV = fV.memoizedProps, (FV = null !== (FV = FV.compare) ? FV : oi)(iV, kV) && VV.ref === GV.ref) ? Ty(VV, GV, lV) : (GV.flags |= 1, (VV = ed(fV, kV)).ref = GV.ref, VV.return = GV, GV.child = VV)
```

#### 235. `bundles/bloxd.io/main.js` (Changed code · before: `L6579` → after: `L6579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L6579) · [Before (L6579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L6579)

```diff
-                 if (0 === (1073741824 & eI)) return II = null !== aI ? aI.baseLanes | eI : eI, LI.lanes = LI.childLanes = 1073741824, LI.memoizedState = {
+                 if (0 === (1073741824 & FV)) return VV = null !== lV ? lV.baseLanes | FV : FV, GV.lanes = GV.childLanes = 1073741824, GV.memoizedState = {
```

#### 236. `bundles/bloxd.io/main.js` (Changed code · before: `L6596-L6597` → after: `L6596-L6597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6596-L6597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L6596-L6597) · [Before (L6596-L6597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L6596-L6597)

```diff
-             var aI = sa(eI) ? ma : Ca.current;
-             return aI = Ua(LI, aI), JK(LI, XI), eI = pS(II, LI, eI, AI, aI, XI), null === II || bS ? (LI.flags |= 1, kS(II, LI, eI, XI), LI.child) : (LI.updateQueue = II.updateQueue, LI.flags &= -517, II.lanes &= ~XI, df(II, LI, XI))
+             var lV = Bl(FV) ? pl : Tl.current;
+             return lV = al(GV, lV), of(GV, iV), FV = AK(VV, GV, FV, kV, lV, iV), null === VV || Fy ? (GV.flags |= 1, ky(VV, GV, FV, iV), GV.child) : (GV.updateQueue = VV.updateQueue, GV.flags &= -517, VV.lanes &= ~iV, Ty(VV, GV, iV))
```

#### 237. `bundles/bloxd.io/main.js` (Changed code · before: `L6605` → after: `L6605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L6605) · [Before (L6605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L6605)

```diff
-             if (JK(LI, XI), null === LI.stateNode) null !== II && (II.alternate = null, LI.alternate = null, LI.flags |= 2), nK(LI, eI, AI), OK(LI, eI, AI, XI), AI = !0;
+             if (of(GV, iV), null === GV.stateNode) null !== VV && (VV.alternate = null, GV.alternate = null, GV.flags |= 2), Ef(GV, FV, kV), rf(GV, FV, kV, iV), kV = !0;
```

#### 238. `bundles/bloxd.io/main.js` (Changed code · before: `L6612` → after: `L6612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L6612) · [Before (L6612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L6612)

```diff
-               "object" === typeof GI && null !== GI ? GI = BK(GI) : GI = Ua(LI, GI = sa(eI) ? ma : Ca.current);
+               "object" === typeof IV && null !== IV ? IV = Of(IV) : IV = al(GV, IV = Bl(FV) ? pl : Tl.current);
```

#### 239. `bundles/bloxd.io/main.js` (Changed code · before: `L6619` → after: `L6619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L6619) · [Before (L6619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L6619)

```diff
-               KI = LI.stateNode, zK(II, LI), SI = LI.memoizedProps, GI = LI.type === LI.elementType ? SI : fK(LI.type, SI), KI.props = GI, yI = LI.pendingProps, TI = KI.context, "object" === typeof(fI = eI.contextType) && null !== fI ? fI = BK(fI) : fI = Ua(LI, fI = sa(eI) ? ma : … [truncated]
+               fV = GV.stateNode, Af(VV, GV), KV = GV.memoizedProps, IV = GV.type === GV.elementType ? KV : Mf(GV.type, KV), fV.props = IV, XV = GV.pendingProps, MV = fV.context, "object" === typeof(yV = FV.contextType) && null !== yV ? yV = Of(yV) : yV = al(GV, yV = Bl(FV) ? pl : … [truncated]
```

#### 240. `bundles/bloxd.io/main.js` (Changed code · before: `L6702` → after: `L6702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L6702) · [Before (L6702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L6702)

```diff
-               qy: null,
+               vX: null,
```

#### 241. `bundles/bloxd.io/main.js` (Changed code · before: `L6708` → after: `L6708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L6708) · [Before (L6708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L6708)

```diff
-             } : (KI.isBackwards = LI, KI.qy = null, KI.renderingStartTime = 0, KI.last = AI, KI.tail = eI, KI.tailMode = XI, KI.lastEffect = aI)
+             } : (fV.isBackwards = GV, fV.vX = null, fV.renderingStartTime = 0, fV.last = kV, fV.tail = FV, fV.tailMode = iV, fV.lastEffect = lV)
```

#### 242. `bundles/bloxd.io/main.js` (Changed code · before: `L6717` → after: `L6717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L6717) · [Before (L6717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L6717)

```diff
-               if (null !== II && 0 !== (64 & II.flags)) II: for (II = LI.child; null !== II;) {
+               if (null !== VV && 0 !== (64 & VV.flags)) VV: for (VV = GV.child; null !== VV;) {
```

#### 243. `bundles/bloxd.io/main.js` (Changed code · before: `L6866` → after: `L6866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L6866) · [Before (L6866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L6866)

```diff
-                     switch (GI = 9 === aI.nodeType ? aI : aI.ownerDocument, II === HL && (II = cL(eI)), II === HL ? "script" === eI ? ((II = GI.createElement("div")).innerHTML = "<script><\/script>", II = II.removeChild(II.firstChild)) : "string" === typeof AI.is ? II = GI.create … [truncated]
+                     switch (IV = 9 === lV.nodeType ? lV : lV.ownerDocument, VV === LG && (VV = RG(FV)), VV === LG ? "script" === FV ? ((VV = IV.createElement("div")).innerHTML = "<script><\/script>", VV = VV.removeChild(VV.firstChild)) : "string" === typeof kV.is ? VV = IV.create … [truncated]
```

#### 244. `bundles/bloxd.io/main.js` (Changed code · before: `L6943` → after: `L6943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L6943) · [Before (L6943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L6943)

```diff
-                   eI = rK(YK.current), rK(EK.current), aS(LI) ? (AI = LI.stateNode, eI = LI.memoizedProps, AI[Sa] = LI, AI.nodeValue !== eI && (LI.flags |= 4)) : ((AI = (9 === eI.nodeType ? eI : eI.ownerDocument).createTextNode(AI))[Sa] = LI, LI.stateNode = AI)
+                   FV = zf(Nf.current), zf(xf.current), dK(GV) ? (kV = GV.stateNode, FV = GV.memoizedProps, kV[dl] = GV, kV.nodeValue !== FV && (GV.flags |= 4)) : ((kV = (9 === FV.nodeType ? FV : FV.ownerDocument).createTextNode(kV))[dl] = GV, GV.stateNode = kV)
```

#### 245. `bundles/bloxd.io/main.js` (Changed code · before: `L6954` → after: `L6954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L6954) · [Before (L6954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L6954)

```diff
-                 if (SI = 0 !== (64 & LI.flags), null === (GI = AI.qy))
+                 if (KV = 0 !== (64 & GV.flags), null === (IV = kV.vX))
```

#### 246. `bundles/bloxd.io/main.js` (Changed code · before: `L6975` → after: `L6975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L6975) · [Before (L6975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L6975)

```diff
-                   AI.isBackwards ? (GI.sibling = LI.child, LI.child = GI) : (null !== (eI = AI.last) ? eI.sibling = GI : LI.child = GI, AI.last = GI)
+                   kV.isBackwards ? (IV.sibling = GV.child, GV.child = IV) : (null !== (FV = kV.last) ? FV.sibling = IV : GV.child = IV, kV.last = IV)
```

#### 247. `bundles/bloxd.io/main.js` (Changed code · before: `L6977` → after: `L6977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L6977) · [Before (L6977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L6977)

```diff
-                 return null !== AI.tail ? (eI = AI.tail, AI.qy = eI, AI.tail = eI.sibling, AI.lastEffect = LI.lastEffect, AI.renderingStartTime = IK(), eI.sibling = null, LI = PK.current, za(PK, SI ? 1 & LI | 2 : 1 & LI), eI) : null;
+                 return null !== kV.tail ? (FV = kV.tail, kV.vX = FV, kV.tail = FV.sibling, kV.lastEffect = GV.lastEffect, kV.renderingStartTime = kf(), FV.sibling = null, GV = GK.current, ql(GK, KV ? 1 & GV | 2 : 1 & GV), FV) : null;
```

#### 248. `bundles/bloxd.io/main.js` (Changed code · before: `L7127` → after: `L7127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L7127) · [Before (L7127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L7127)

```diff
-                 componentStack: null !== II ? II : ""
+                 componentStack: null !== VV ? VV : ""
```

#### 249. `bundles/bloxd.io/main.js` (Changed code · before: `L7158` → after: `L7158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L7158) · [Before (L7158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L7158)

```diff
-                   LI = (II = LI.stateNode).getSnapshotBeforeUpdate(LI.elementType === LI.type ? eI : fK(LI.type, eI), AI), II.__reactInternalSnapshotBeforeUpdate = LI
+                   GV = (VV = GV.stateNode).getSnapshotBeforeUpdate(GV.elementType === GV.type ? FV : Mf(GV.type, FV), kV), VV.__reactInternalSnapshotBeforeUpdate = GV
```

#### 250. `bundles/bloxd.io/main.js` (Changed code · before: `L7297` → after: `L7297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L7297) · [Before (L7297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L7297)

```diff
-             II: {
+             VV: {
```

#### 251. `bundles/bloxd.io/main.js` (Changed code · before: `L7316` → after: `L7316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L7316) · [Before (L7316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L7316)

```diff
-             16 & eI.flags && (zL(LI, ""), eI.flags &= -17);II: LI: for (eI = II;;) {
+             16 & FV.flags && (oG(GV, ""), FV.flags &= -17);VV: GV: for (FV = VV;;) {
```

#### 252. `bundles/bloxd.io/main.js` (Changed code · before: `L7357` → after: `L7357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L7357) · [Before (L7357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L7357)

```diff
-                 II: for (;;) {
+                 VV: for (;;) {
```

#### 253. `bundles/bloxd.io/main.js` (Changed code · before: `L7373` → after: `L7373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L7373) · [Before (L7373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L7373)

```diff
-                 II: for (var SI = II, fI = XI, GI = fI;;)
+                 VV: for (var KV = VV, yV = iV, IV = yV;;)
```

#### 254. `bundles/bloxd.io/main.js` (Changed code · before: `L7482` → after: `L7482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L7482) · [Before (L7482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L7482)

```diff
-             of = null,
+             FI = null,
```

#### 255. `bundles/bloxd.io/main.js` (Changed code · before: `L7518` → after: `L7518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L7518) · [Before (L7518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L7518)

```diff
-             return 0 !== (48 & bf) ? IK() : -1 !== sG ? sG : sG = IK()
+             return 0 !== (48 & VI) ? kf() : -1 !== BI ? BI : BI = kf()
```

#### 256. `bundles/bloxd.io/main.js` (Changed code · before: `L7575` → after: `L7575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L7575) · [Before (L7575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L7575)

```diff
-             if (AI = Ye(II, II === kf ? IG : 0), LI = Ee, 0 === AI) null !== eI && (eI !== ta && ja(eI), II.callbackNode = null, II.callbackPriority = 0);
+             if (kV = PF(VV, VV === GI ? kI : 0), GV = vF, 0 === kV) null !== FV && (FV !== bl && Wl(FV), VV.callbackNode = null, VV.callbackPriority = 0);
```

#### 257. `bundles/bloxd.io/main.js` (Changed code · before: `L7615` → after: `L7615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L7615) · [Before (L7615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L7615)

```diff
-             var eI = Ye(II, II === kf ? IG : 0);
+             var FV = PF(VV, VV === GI ? kI : 0);
```

#### 258. `bundles/bloxd.io/main.js` (Changed code · before: `L7627` → after: `L7627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L7627) · [Before (L7627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L7627)

```diff
-             if (HK(), gf.current = aI, bf = XI, null !== of ? AI = 0 : (kf = null, IG = 0, AI = AG), 0 !== (aG & SG)) rG(II, 0);
+             if (gf(), hy.current = lV, VI = iV, null !== FI ? kV = 0 : (GI = null, kI = 0, kV = fI), 0 !== (yI & dI)) sI(VV, 0);
```

#### 259. `bundles/bloxd.io/main.js` (Changed code · before: `L7719-L7720` → after: `L7719-L7720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7719-L7720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L7719-L7720) · [Before (L7719-L7720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L7719-L7720)

```diff
-             if (-1 !== eI && (II.timeoutHandle = -1, La(eI)), null !== of)
-               for (eI = of.return; null !== eI;) {
+             if (-1 !== FV && (VV.timeoutHandle = -1, il(FV)), null !== FI)
+               for (FV = FI.return; null !== FV;) {
```

#### 260. `bundles/bloxd.io/main.js` (Changed code · before: `L7748` → after: `L7748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L7748) · [Before (L7748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L7748)

```diff
-             kf = II, of = Hu(II.current, null), IG = LG = aG = LI, AG = 0, XG = null, fG = SG = KG = 0
+             GI = VV, FI = ed(VV.current, null), kI = iI = yI = GV, fI = 0, KI = null, XI = dI = II = 0
```

#### 261. `bundles/bloxd.io/main.js` (Changed code · before: `L7753` → after: `L7753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L7753) · [Before (L7753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L7753)

```diff
-               var eI = of;
+               var FV = FI;
```

#### 262. `bundles/bloxd.io/main.js` (Changed code · before: `L7763` → after: `L7763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L7763) · [Before (L7763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L7763)

```diff
-                   AG = 1, XG = LI, of = null;
+                   fI = 1, KI = GV, FI = null;
```

#### 263. `bundles/bloxd.io/main.js` (Changed code · before: `L7766` → after: `L7766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L7766) · [Before (L7766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L7766)

```diff
-                 II: {
+                 VV: {
```

#### 264. `bundles/bloxd.io/main.js` (Changed code · before: `L7839` → after: `L7839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L7839) · [Before (L7839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L7839)

```diff
-                 LI = wI, of === eI && null !== eI && (of = eI = eI.return);
+                 GV = qV, FI === FV && null !== FV && (FI = FV = FV.return);
```

#### 265. `bundles/bloxd.io/main.js` (Changed code · before: `L7848` → after: `L7848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L7848) · [Before (L7848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L7848)

```diff
-             return gf.current = RS, null === II ? RS : II
+             return hy.current = bK, null === VV ? bK : VV
```

#### 266. `bundles/bloxd.io/main.js` (Changed code · before: `L7861` → after: `L7861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L7861) · [Before (L7861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L7861)

```diff
-             if (HK(), bf = eI, gf.current = AI, null !== of) throw Error(KI(261));
+             if (gf(), VI = FV, hy.current = kV, null !== FI) throw Error(fV(261));
```

#### 267. `bundles/bloxd.io/main.js` (Changed code · before: `L7866` → after: `L7866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L7866) · [Before (L7866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L7866)

```diff
-             for (; null !== of;) bG(of)
+             for (; null !== FI;) Vd(FI)
```

#### 268. `bundles/bloxd.io/main.js` (Changed code · before: `L7870` → after: `L7870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L7870) · [Before (L7870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L7870)

```diff
-             for (; null !== of && !Qa();) bG(of)
+             for (; null !== FI && !vl();) Vd(FI)
```

#### 269. `bundles/bloxd.io/main.js` (Changed code · before: `L7875` → after: `L7875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L7875) · [Before (L7875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L7875)

```diff
-             II.memoizedProps = II.pendingProps, null === LI ? kG(II) : of = LI, Pf.current = null
+             VV.memoizedProps = VV.pendingProps, null === GV ? Gd(VV) : FI = GV, Qy.current = null
```

#### 270. `bundles/bloxd.io/main.js` (Changed code · before: `L7883` → after: `L7883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L7883) · [Before (L7883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L7883)

```diff
-                 if (null !== (eI = wf(eI, LI, LG))) return void(of = eI);
+                 if (null !== (FV = py(FV, GV, iI))) return void(FI = FV);
```

#### 271. `bundles/bloxd.io/main.js` (Changed code · before: `L7888` → after: `L7888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L7888) · [Before (L7888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L7888)

```diff
-                 null !== II && 0 === (2048 & II.flags) && (null === II.firstEffect && (II.firstEffect = LI.firstEffect), null !== LI.lastEffect && (null !== II.lastEffect && (II.lastEffect.nextEffect = LI.firstEffect), II.lastEffect = LI.lastEffect), 1 < LI.flags && (null !== II. … [truncated]
+                 null !== VV && 0 === (2048 & VV.flags) && (null === VV.firstEffect && (VV.firstEffect = GV.firstEffect), null !== GV.lastEffect && (null !== VV.lastEffect && (VV.lastEffect.nextEffect = GV.firstEffect), VV.lastEffect = GV.lastEffect), 1 < GV.flags && (null !== VV. … [truncated]
```

#### 272. `bundles/bloxd.io/main.js` (Changed code · before: `L7890` → after: `L7890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L7890) · [Before (L7890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L7890)

```diff
-                 if (null !== (eI = mf(LI))) return eI.flags &= 2047, void(of = eI);
+                 if (null !== (FV = ay(GV))) return FV.flags &= 2047, void(FI = FV);
```

#### 273. `bundles/bloxd.io/main.js` (Changed code · before: `L7893-L7894` → after: `L7893-L7894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7893-L7894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L7893-L7894) · [Before (L7893-L7894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L7893-L7894)

```diff
-               if (null !== (LI = LI.sibling)) return void(of = LI);
-               of = LI = II
+               if (null !== (GV = GV.sibling)) return void(FI = GV);
+               FI = GV = VV
```

#### 274. `bundles/bloxd.io/main.js` (Changed code · before: `L7922` → after: `L7922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L7922) · [Before (L7922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L7922)

```diff
-             if (null !== wG && 0 === (24 & AI) && wG.has(II) && wG.delete(II), II === kf && (of = kf = null, IG = 0), 1 < eI.flags ? null !== eI.lastEffect ? (eI.lastEffect.nextEffect = eI, AI = eI.firstEffect) : AI = eI : AI = eI.firstEffect, null !== AI) {
+             if (null !== cI && 0 === (24 & kV) && cI.has(VV) && cI.delete(VV), VV === GI && (FI = GI = null, kI = 0), 1 < FV.flags ? null !== FV.lastEffect ? (FV.lastEffect.nextEffect = FV, kV = FV.firstEffect) : kV = FV : kV = FV.firstEffect, null !== kV) {
```

#### 275. `bundles/bloxd.io/main.js` (Changed code · before: `L7928` → after: `L7928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L7928) · [Before (L7928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L7928)

```diff
-                 else II: if (fI = (fI = SI.ownerDocument) && fI.defaultView || window, (uI = fI.getSelection && fI.getSelection()) && 0 !== uI.rangeCount) {
+                 else VV: if (yV = (yV = KV.ownerDocument) && yV.defaultView || window, (dV = yV.getSelection && yV.getSelection()) && 0 !== dV.rangeCount) {
```

#### 276. `bundles/bloxd.io/main.js` (Changed code · before: `L7943` → after: `L7943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L7943) · [Before (L7943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L7943)

```diff
-                   LI: for (;;) {
+                   GV: for (;;) {
```

#### 277. `bundles/bloxd.io/main.js` (Changed code · before: `L8015` → after: `L8015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8015) · [Before (L8015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8015)

```diff
-                 null !== SI && mX(pI) && (zI = SI.start, void 0 === (dI = SI.end) && (dI = zI), "selectionStart" in pI ? (pI.selectionStart = zI, pI.selectionEnd = Math.min(dI, pI.value.length)) : (dI = (zI = pI.ownerDocument || document) && zI.defaultView || window).getSelection … [truncated]
+                 null !== KV && Ti(wV) && (oV = KV.start, void 0 === (OV = KV.end) && (OV = oV), "selectionStart" in wV ? (wV.selectionStart = oV, wV.selectionEnd = Math.min(OV, wV.value.length)) : (OV = (oV = wV.ownerDocument || document) && oV.defaultView || window).getSelection … [truncated]
```

#### 278. `bundles/bloxd.io/main.js` (Changed code · before: `L8180-L8181` → after: `L8180-L8181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8180-L8181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8180-L8181) · [Before (L8180-L8181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8180-L8181)

```diff
-             else II: switch (II) {
-               case mI:
+             else VV: switch (VV) {
+               case AV:
```

#### 279. `bundles/bloxd.io/main.js` (Changed code · before: `L8183` → after: `L8183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8183) · [Before (L8183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8183)

```diff
-               case jI:
+               case uV:
```

#### 280. `bundles/bloxd.io/main.js` (Changed code · before: `L8186` → after: `L8186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8186) · [Before (L8186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8186)

```diff
-               case UI:
+               case TV:
```

#### 281. `bundles/bloxd.io/main.js` (Changed code · before: `L8189` → after: `L8189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8189) · [Before (L8189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8189)

```diff
-               case sI:
+               case cV:
```

#### 282. `bundles/bloxd.io/main.js` (Changed code · before: `L8191` → after: `L8191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8191) · [Before (L8191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8191)

```diff
-               case nI:
+               case mV:
```

#### 283. `bundles/bloxd.io/main.js` (Changed code · before: `L8193` → after: `L8193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8193) · [Before (L8193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8193)

```diff
-               case DI:
+               case DV:
```

#### 284. `bundles/bloxd.io/main.js` (Changed code · before: `L8195` → after: `L8195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8195) · [Before (L8195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8195)

```diff
-               case QI:
+               case rV:
```

#### 285. `bundles/bloxd.io/main.js` (Changed code · before: `L8197` → after: `L8197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8197) · [Before (L8197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8197)

```diff
-               case iI:
+               case ZV:
```

#### 286. `bundles/bloxd.io/main.js` (Changed code · before: `L8201` → after: `L8201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8201) · [Before (L8201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8201)

```diff
-                   case WI:
+                   case pV:
```

#### 287. `bundles/bloxd.io/main.js` (Changed code · before: `L8204` → after: `L8204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8204) · [Before (L8204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8204)

```diff
-                   case FI:
+                   case aV:
```

#### 288. `bundles/bloxd.io/main.js` (Changed code · before: `L8207` → after: `L8207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8207) · [Before (L8207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8207)

```diff
-                   case lI:
+                   case BV:
```

#### 289. `bundles/bloxd.io/main.js` (Changed code · before: `L8210` → after: `L8210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8210) · [Before (L8210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8210)

```diff
-                   case OI:
+                   case CV:
```

#### 290. `bundles/bloxd.io/main.js` (Changed code · before: `L8213` → after: `L8213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8213) · [Before (L8213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8213)

```diff
-                   case MI:
+                   case UV:
```

#### 291. `bundles/bloxd.io/main.js` (Changed code · before: `L8216` → after: `L8216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8216) · [Before (L8216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8216)

```diff
-                   case NI:
+                   case JV:
```

#### 292. `bundles/bloxd.io/main.js` (Changed code · before: `L8220` → after: `L8220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8220) · [Before (L8220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8220)

```diff
-                 throw Error(KI(130, null == II ? II : typeof II, ""))
+                 throw Error(fV(130, null == VV ? VV : typeof VV, ""))
```

#### 293. `bundles/bloxd.io/main.js` (Changed code · before: `L8253-L8254` → after: `L8253-L8254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8253-L8254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8253-L8254) · [Before (L8253-L8254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8253-L8254)

```diff
-             II: if (eI) {
-               LI: {
+             VV: if (FV) {
+               GV: {
```

#### 294. `bundles/bloxd.io/main.js` (Changed code · before: `L8281` → after: `L8281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8281) · [Before (L8281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8281)

```diff
-             return null === LI.context ? LI.context = eI : LI.pendingContext = eI, (LI = dK(aI, SI)).payload = {
+             return null === GV.context ? GV.context = FV : GV.pendingContext = FV, (GV = Tf(lV, KV)).payload = {
```

#### 295. `bundles/bloxd.io/main.js` (Changed code · before: `L8293` → after: `L8293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8293) · [Before (L8293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8293)

```diff
-               II.retryLane = 0 !== eI && eI < LI ? eI : LI
+               VV.retryLane = 0 !== FV && FV < GV ? FV : GV
```

#### 296. `bundles/bloxd.io/main.js` (Changed code · before: `L8395` → after: `L8395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8395) · [Before (L8395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8395)

```diff
-                       if (null !== (XI = LI.memoizedState) && (XI.qy = null, XI.tail = null, XI.lastEffect = null), za(PK, PK.current), AI) break;
+                       if (null !== (iV = GV.memoizedState) && (iV.vX = null, iV.tail = null, iV.lastEffect = null), ql(GK, GK.current), kV) break;
```

#### 297. `bundles/bloxd.io/main.js` (Changed code · before: `L8408` → after: `L8408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8408) · [Before (L8408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8408)

```diff
-                 if (AI = LI.type, null !== II && (II.alternate = null, LI.alternate = null, LI.flags |= 2), II = LI.pendingProps, XI = Ua(LI, Ca.current), JK(LI, eI), XI = pS(null, LI, AI, II, XI, eI), LI.flags |= 1, "object" === typeof XI && null !== XI && "function" === typeof  … [truncated]
+                 if (kV = GV.type, null !== VV && (VV.alternate = null, GV.alternate = null, GV.flags |= 2), VV = GV.pendingProps, iV = al(GV, Tl.current), of(GV, FV), iV = AK(null, GV, kV, VV, iV, FV), GV.flags |= 1, "object" === typeof iV && null !== iV && "function" === typeof  … [truncated]
```

#### 298. `bundles/bloxd.io/main.js` (Changed code · before: `L8420` → after: `L8420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8420) · [Before (L8420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8420)

```diff
-                 II: {
+                 VV: {
```

#### 299. `bundles/bloxd.io/main.js` (Changed code · before: `L8446` → after: `L8446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8446) · [Before (L8446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8446)

```diff
-                 return AI = LI.type, XI = LI.pendingProps, Xf(II, LI, AI, XI = LI.elementType === AI ? XI : fK(AI, XI), eI);
+                 return kV = GV.type, iV = GV.pendingProps, Iy(VV, GV, kV, iV = GV.elementType === kV ? iV : Mf(kV, iV), FV);
```

#### 300. `bundles/bloxd.io/main.js` (Changed code · before: `L8448` → after: `L8448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8448) · [Before (L8448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8448)

```diff
-                 return AI = LI.type, XI = LI.pendingProps, af(II, LI, AI, XI = LI.elementType === AI ? XI : fK(AI, XI), eI);
+                 return kV = GV.type, iV = GV.pendingProps, dy(VV, GV, kV, iV = GV.elementType === kV ? iV : Mf(kV, iV), FV);
```

#### 301. `bundles/bloxd.io/main.js` (Changed code · before: `L8470` → after: `L8470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8470) · [Before (L8470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8470)

```diff
-                 return AI = LI.type, XI = LI.pendingProps, oS(II, LI, AI, XI = LI.elementType === AI ? XI : fK(AI, XI), eI);
+                 return kV = GV.type, iV = GV.pendingProps, iy(VV, GV, kV, iV = GV.elementType === kV ? iV : Mf(kV, iV), FV);
```

#### 302. `bundles/bloxd.io/main.js` (Changed code · before: `L8477` → after: `L8477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8477) · [Before (L8477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8477)

```diff
-                 II: {
+                 VV: {
```

#### 303. `bundles/bloxd.io/main.js` (Changed code · before: `L8522` → after: `L8522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8522) · [Before (L8522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8522)

```diff
-                 return XI = LI.type, AI = (aI = LI.pendingProps).children, JK(LI, eI), AI = AI(XI = BK(XI, aI.unstable_observedBits)), LI.flags |= 1, kS(II, LI, AI, eI), LI.child;
+                 return iV = GV.type, kV = (lV = GV.pendingProps).children, of(GV, FV), kV = kV(iV = Of(iV, lV.unstable_observedBits)), GV.flags |= 1, ky(VV, GV, kV, FV), GV.child;
```

#### 304. `bundles/bloxd.io/main.js` (Changed code · before: `L8528` → after: `L8528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8528) · [Before (L8528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8528)

```diff
-                 return AI = LI.type, XI = LI.pendingProps, XI = LI.elementType === AI ? XI : fK(AI, XI), null !== II && (II.alternate = null, LI.alternate = null, LI.flags |= 2), LI.tag = 1, sa(AI) ? (II = !0, na(LI)) : II = !1, JK(LI, eI), nK(LI, AI, XI), OK(LI, AI, XI, eI), Kf( … [truncated]
+                 return kV = GV.type, iV = GV.pendingProps, iV = GV.elementType === kV ? iV : Mf(kV, iV), null !== VV && (VV.alternate = null, GV.alternate = null, GV.flags |= 2), GV.tag = 1, Bl(kV) ? (VV = !0, Ul(GV)) : VV = !1, of(GV, FV), Ef(GV, kV, iV), rf(GV, kV, iV, FV), Xy( … [truncated]
```

#### 305. `bundles/bloxd.io/main.js` (Changed code · before: `L8685-L8687` → after: `L8685-L8687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8685-L8687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8685-L8687) · [Before (L8685-L8687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8685-L8687)

```diff
-         }, , , , (II, LI, eI) => {
-           II.exports = eI(114)
-         }, , , , , , , (II, LI) => {
+         }, , , , , , , , , (VV, GV, FV) => {
+           VV.exports = FV(110)
+         }, , , , , , (VV, GV) => {
```

#### 306. `bundles/bloxd.io/main.js` (Changed code · before: `L8764` → after: `L8764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8764) · [Before (L8764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8764)

```diff
-             II: for (;;) {
+             VV: for (;;) {
```

#### 307. `bundles/bloxd.io/main.js` (Changed code · before: `L8782` → after: `L8782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8782) · [Before (L8782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8782)

```diff
-                 II: for (var AI = 0, XI = II.length; AI < XI;) {
+                 VV: for (var kV = 0, iV = VV.length; kV < iV;) {
```

#### 308. `bundles/bloxd.io/main.js` (Changed code · before: `L8801` → after: `L8801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8801) · [Before (L8801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8801)

```diff
-             return 0 !== eI ? eI : II.id - LI.id
+             return 0 !== FV ? FV : VV.id - GV.id
```

#### 309. `bundles/bloxd.io/main.js` (Changed code · before: `L8841` → after: `L8841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8841) · [Before (L8841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8841)

```diff
-                   eI = LI.unstable_now(), "function" === typeof SI ? lI.callback = SI : lI === wI(sI) && mI(sI), NI(eI)
+                   FV = GV.unstable_now(), "function" === typeof KV ? BV.callback = KV : BV === qV(cV) && AV(cV), JV(FV)
```

#### 310. `bundles/bloxd.io/main.js` (Changed code · before: `L8901` → after: `L8901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8901) · [Before (L8901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8901)

```diff
-             switch ("object" === typeof KI && null !== KI ? KI = "number" === typeof(KI = KI.delay) && 0 < KI ? SI + KI : SI : KI = SI, II) {
+             switch ("object" === typeof fV && null !== fV ? fV = "number" === typeof(fV = fV.delay) && 0 < fV ? KV + fV : KV : fV = KV, VV) {
```

#### 311. `bundles/bloxd.io/main.js` (Changed code · before: `L8937` → after: `L8937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8937) · [Before (L8937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8937)

```diff
-         }, , , , , , , (II, LI, eI) => {
+         }, , , , , , (VV, GV, FV) => {
```

#### 312. `bundles/bloxd.io/main.js` (Changed code · before: `L8975-L8977` → after: `L8973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8973) · [Before (L8975-L8977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8975-L8977)

```diff
-             seedGpuVendor: () => tI,
-             setWebGpuFallbackReason: () => oI,
-             setWebGpuRequested: () => PI
+             seedGpuVendor: () => sV
```

#### 313. `bundles/bloxd.io/main.js` (Changed code · before: `L8979-L8982` → after: `L8975-L8978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8975-L8978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8975-L8978) · [Before (L8979-L8982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8979-L8982)

```diff
-           var AI = eI(885),
-             XI = eI(887),
-             aI = eI(896),
-             KI = eI(123),
+           var kV = FV(929),
+             iV = FV(931),
+             lV = FV(948),
+             fV = FV(124),
```

#### 314. `bundles/bloxd.io/main.js` (Changed code · before: `L8984-L8988` → after: `L8980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8980) · [Before (L8984-L8988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8984-L8988)

```diff
-             fI = eI(131),
-             GI = eI(767),
-             uI = eI(769),
-             yI = eI(42),
-             TI = eI(787),
+             yV = FV(130),
```

#### 315. `bundles/bloxd.io/main.js` (Changed code · before: `L8991-L8993` → after: `L8986-L8989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8986-L8989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8986-L8989) · [Before (L8991-L8993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L8991-L8993)

```diff
-             cI = eI(870),
-             JI = eI(784);
-           HI.subsiteUsed && !HI.subsiteUsedData[HI.subsiteUsed].enabled && console.error(`Selected subsiteUsed ${HI.subsiteUsed} but it is not enabled`);
+             jV = FV(906),
+             RV = FV(913),
+             eV = FV(829);
+           LV.subsiteUsed && !LV.subsiteUsedData[LV.subsiteUsed].enabled && console.error(`Selected subsiteUsed ${LV.subsiteUsed} but it is not enabled`);
```

#### 316. `bundles/bloxd.io/main.js` (Changed code · before: `L9001` → after: `L8997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L8997) · [Before (L9001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L9001)

```diff
-             return [`Browser: ${zI()}`, `Version: ${dI()}`, `Platform: ${navigator.platform}`, `Platform Type: ${FI()}`, `Input Type: ${(0,GI.d)()}`].join(II)
+             return [`Browser: ${oV()}`, `Version: ${OV()}`, `Platform: ${navigator.platform}`, `Platform Type: ${aV()}`, `Input Type: ${(0,IV.b)()}`].join(VV)
```

#### 317. `bundles/bloxd.io/main.js` (Changed code · before: `L9029` → after: `L9025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L9025) · [Before (L9029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L9029)

```diff
-             return hI().getPlatformType() || ("touchOnly" === (0, GI.d)() ? "tablet" : "desktop")
+             return YV().getPlatformType() || ("touchOnly" === (0, IV.b)() ? "tablet" : "desktop")
```

#### 318. `bundles/bloxd.io/main.js` (Changed code · before: `L9047` → after: `L9043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L9043) · [Before (L9047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L9047)

```diff
-             return (0, AI.l)(FI())
+             return (0, kV.g)(aV())
```

#### 319. `bundles/bloxd.io/main.js` (Changed code · before: `L9052` → after: `L9048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L9048) · [Before (L9052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L9052)

```diff
-             return "macos" === II && navigator.maxTouchPoints > 1 ? "ios" : "linux" !== II || "Linux armv81" !== navigator.platform && "touchOnly" !== (0, GI.d)() ? XI.G.includes(II) ? II : "other" : "android"
+             return "macos" === VV && navigator.maxTouchPoints > 1 ? "ios" : "linux" !== VV || "Linux armv81" !== navigator.platform && "touchOnly" !== (0, IV.b)() ? iV.G.includes(VV) ? VV : "other" : "android"
```

#### 320. `bundles/bloxd.io/main.js` (Changed code · before: `L9065` → after: `L9061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L9061) · [Before (L9065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L9065)

```diff
-             return XI.S.includes(II) ? II : "other"
+             return iV.V.includes(VV) ? VV : "other"
```

#### 321. `bundles/bloxd.io/main.js` (Changed code · before: `L9070` → after: `L9066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L9066) · [Before (L9070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L9070)

```diff
-             return !iI() && ("mobile" === II || "tablet" === II || "touchOnly" === (0, GI.d)() || fI.currentUrl.hasSearchParam("mobile"))
+             return !ZV() && ("mobile" === VV || "tablet" === VV || "touchOnly" === (0, IV.b)() || yV.currentUrl.hasSearchParam("mobile"))
```

#### 322. `bundles/bloxd.io/main.js` (Changed code · before: `L9082` → after: `L9078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L9078) · [Before (L9082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L9082)

```diff
-             return (0, XI.v)(HI.siteUsed)
+             return (0, iV.x)(LV.siteUsed)
```

#### 323. `bundles/bloxd.io/main.js` (Changed code · before: `L9086` → after: `L9082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L9082) · [Before (L9086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L9086)

```diff
-             return MI() || "mouseOnly" !== (0, GI.d)() || navigator.maxTouchPoints > 0
+             return UV() || "mouseOnly" !== (0, IV.b)() || navigator.maxTouchPoints > 0
```

#### 324. `bundles/bloxd.io/main.js` (Changed code · before: `L9106-L9107` → after: `L9102-L9103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9102-L9103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L9102-L9103) · [Before (L9106-L9107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L9106-L9107)

```diff
-               useRecaptcha: !aI.i.recaptchaDisabled && !(0, HI.isDiscordClient)(),
-               useTurnstile: !aI.i.turnstileDisabled && !(0, HI.isDiscordClient)() && "mobileIos" !== HI.siteUsed && !vI.c,
+               useRecaptcha: !lV.h.recaptchaDisabled && !(0, LV.isDiscordClient)(),
+               useTurnstile: !lV.h.turnstileDisabled && !(0, LV.isDiscordClient)() && "mobileIos" !== LV.siteUsed && !jV.d,
```

#### 325. `bundles/bloxd.io/main.js` (Changed code · before: `L9160-L9161` → after: `L9138-L9139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9138-L9139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L9138-L9139) · [Before (L9160-L9161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L9160-L9161)

```diff
-               const II = (0, JI.w)();
-               return void 0 === II ? "not_probed" : (0, cI.d)(II)
+               const VV = (0, eV.x)();
+               return void 0 === VV ? "not_probed" : (0, RV.c)(VV)
```

#### 326. `bundles/bloxd.io/main.js` (Changed code · before: `L9163` → after: `L9141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L9141) · [Before (L9163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L9163)

```diff
-             return eL ??= (0, cI.d)((0, JI.B)()), eL
+             return zV ??= (0, RV.c)((0, eV.E)()), zV
```

#### 327. `bundles/bloxd.io/main.js` (Changed code · before: `L9192` → after: `L9170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L9170) · [Before (L9192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L9192)

```diff
-             const AI = null !== (II = null !== (LI = qI) && void 0 !== LI ? LI : null === (eI = (0, JI.B)()) || void 0 === eI ? void 0 : eI.vendor) && void 0 !== II ? II : null;
+             const kV = null !== (VV = null !== (GV = xV) && void 0 !== GV ? GV : null === (FV = (0, eV.E)()) || void 0 === FV ? void 0 : FV.vendor) && void 0 !== VV ? VV : null;
```

#### 328. `bundles/bloxd.io/main.js` (Changed code · before: `L9199` → after: `L9177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L9177) · [Before (L9199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L9199)

```diff
-               const AI = null !== (II = null !== (LI = qI) && void 0 !== LI ? LI : null === (eI = (0, JI.w)()) || void 0 === eI ? void 0 : eI.vendor) && void 0 !== II ? II : null;
+               const kV = null !== (VV = null !== (GV = xV) && void 0 !== GV ? GV : null === (FV = (0, eV.x)()) || void 0 === FV ? void 0 : FV.vendor) && void 0 !== VV ? VV : null;
```

#### 329. `bundles/bloxd.io/main.js` (Changed code · before: `L9231` → after: `L9208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L9208) · [Before (L9231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L9231)

```diff
-               const AI = await (0, uI.w)(eI);
+               const GV = await (0, dV.I)(VV);
```

#### 330. `bundles/bloxd.io/main.js` (Changed code · before: `L9236` → after: `L9213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L9213) · [Before (L9236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L9236)

```diff
-               return yI.g.setItem(uI.I, aI), (0, TI.b)(aI), yI.g.setItem(uI.F, (0, uI.q)(XI)), yI.g.setItem(uI.z, (0, uI.g)(null !== (II = XI.info) && void 0 !== II ? II : {}, null !== (LI = DI()) && void 0 !== LI ? LI : "other")), "usable"
+               return XV.j.setItem(dV.R, kV), (0, MV.e)(kV), XV.j.setItem(dV.Q, (0, dV.u)(FV)), "usable"
```

#### 331. `bundles/bloxd.io/main.js` (Changed code · before: `L9250` → after: `L9227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L9227) · [Before (L9250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L9250)

```diff
-                     for (let AI, XI, aI = 0, KI = 0; XI = II.charAt(KI++); ~XI && (AI = aI % 4 ? 64 * AI + XI : XI, aI++ % 4) ? LI += String.fromCharCode(255 & AI >> (-2 * aI & 6)) : 0) XI = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(XI);
+                     for (let kV, iV, lV = 0, fV = 0; iV = VV.charAt(fV++); ~iV && (kV = lV % 4 ? 64 * kV + iV : iV, lV++ % 4) ? GV += String.fromCharCode(255 & kV >> (-2 * lV & 6)) : 0) iV = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(iV);
```

#### 332. `bundles/bloxd.io/main.js` (Changed code · before: `L9257` → after: `L9234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L9234) · [Before (L9257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L9257)

```diff
-                 return KI ? XI = KI : (XI = JL.kGdYVv(XI), II[aI] = XI), XI
+                 return fV ? iV = fV : (iV = dG.kGdYVv(iV), VV[lV] = iV), iV
```

#### 333. `bundles/bloxd.io/main.js` (Changed code · before: `L9278` → after: `L9255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L9255) · [Before (L9278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L9278)

```diff
-                 II = null !== (LI = II) && void 0 !== LI ? LI : "";
+                 VV = null !== (GV = VV) && void 0 !== GV ? GV : "";
```

#### 334. `bundles/bloxd.io/main.js` (Changed code · before: `L9282` → after: `L9259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L9259) · [Before (L9282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L9282)

```diff
-                   eI += (null !== (AI = II[XI]) && void 0 !== AI ? AI : XI.toString()).charCodeAt(0).toString(32)
+                   FV += (null !== (kV = VV[iV]) && void 0 !== kV ? kV : iV.toString()).charCodeAt(0).toString(32)
```

#### 335. `bundles/bloxd.io/main.js` (Changed code · before: `L9286` → after: `L9263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L9263) · [Before (L9286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L9286)

```diff
-               pL = eI(899).shouldUseUkPrivacyPolicy;
+               LG = FV(950).shouldUseUkPrivacyPolicy;
```

#### 336. `bundles/bloxd.io/main.js` (Changed code · before: `L9289` → after: `L9266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L9266) · [Before (L9289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L9289)

```diff
-         }, , function(II) {
+         }, , , , , , , , function(VV) {
```

#### 337. `bundles/bloxd.io/main.js` (Changed code · before: `L9571` → after: `L9548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L9548) · [Before (L9571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L9571)

```diff
-               var AI, XI = (AI = eI(91)) && AI.__esModule ? AI : {
+               var kV, iV = (kV = FV(91)) && kV.__esModule ? kV : {
```

#### 338. `bundles/bloxd.io/main.js` (Changed code · before: `L9623` → after: `L9600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L9600) · [Before (L9623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L9623)

```diff
-                 return II && II.__esModule ? II : {
+                 return VV && VV.__esModule ? VV : {
```

#### 339. `bundles/bloxd.io/main.js` (Changed code · before: `L9689` → after: `L9666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L9666) · [Before (L9689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L9689)

```diff
-                 }, LI.RJ = function() {
+                 }, GV.JR = function() {
```

#### 340. `bundles/bloxd.io/main.js` (Changed code · before: `L9692` → after: `L9669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L9669) · [Before (L9692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L9692)

```diff
-                   return II ? String(this.RJ().name).toLowerCase() || "" : this.RJ().name || ""
+                   return VV ? String(this.JR().name).toLowerCase() || "" : this.JR().name || ""
```

#### 341. `bundles/bloxd.io/main.js` (Changed code · before: `L9772` → after: `L9749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L9749) · [Before (L9772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L9772)

```diff
-               var AI, XI = (AI = eI(17)) && AI.__esModule ? AI : {
+               var kV, iV = (kV = FV(17)) && kV.__esModule ? kV : {
```

#### 342. `bundles/bloxd.io/main.js` (Changed code · before: `L10172` → after: `L10149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10149) · [Before (L10172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10172)

```diff
-               var AI, XI = (AI = eI(17)) && AI.__esModule ? AI : {
+               var kV, iV = (kV = FV(17)) && kV.__esModule ? kV : {
```

#### 343. `bundles/bloxd.io/main.js` (Changed code · before: `L10313` → after: `L10290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10290) · [Before (L10313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10313)

```diff
-               var AI, XI = (AI = eI(17)) && AI.__esModule ? AI : {
+               var kV, iV = (kV = FV(17)) && kV.__esModule ? kV : {
```

#### 344. `bundles/bloxd.io/main.js` (Changed code · before: `L10513` → after: `L10490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10490) · [Before (L10513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10513)

```diff
-               var AI, XI = (AI = eI(17)) && AI.__esModule ? AI : {
+               var kV, iV = (kV = FV(17)) && kV.__esModule ? kV : {
```

#### 345. `bundles/bloxd.io/main.js` (Changed code · before: `L10584` → after: `L10561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10561) · [Before (L10584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10584)

```diff
-         }, , , , , , , , (II, LI, eI) => {
+         }, , , , , , (VV, GV, FV) => {
```

#### 346. `bundles/bloxd.io/main.js` (Changed code · before: `L10589` → after: `L10566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10566) · [Before (L10589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10589)

```diff
-           var AI = eI(139);
+           var kV = FV(138);
```

#### 347. `bundles/bloxd.io/main.js` (Changed code · before: `L10591` → after: `L10568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10568) · [Before (L10591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10591)

```diff
-             aI = ["lobby", "vm", "scope", "category", "section", "page", "tab", "sort", "filters", "q", "replay", "endedAt", XI, AI.n];
+             lV = ["lobby", "vm", "scope", "category", "section", "page", "tab", "sort", "filters", "q", "replay", "endedAt", iV, kV.k];
```

#### 348. `bundles/bloxd.io/main.js` (Changed code · before: `L10626` → after: `L10603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10603) · [Before (L10626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10626)

```diff
-                 SI = AI.pathname + (KI ? `?${KI}` : "") + AI.hash;
+                 KV = kV.pathname + (fV ? `?${fV}` : "") + kV.hash;
```

#### 349. `bundles/bloxd.io/main.js` (Changed code · before: `L10643` → after: `L10620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10620) · [Before (L10643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10643)

```diff
-                     for (let AI, XI, aI = 0, KI = 0; XI = II.charAt(KI++); ~XI && (AI = aI % 4 ? 64 * AI + XI : XI, aI++ % 4) ? LI += String.fromCharCode(255 & AI >> (-2 * aI & 6)) : 0) XI = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(XI);
+                     for (let kV, iV, lV = 0, fV = 0; iV = VV.charAt(fV++); ~iV && (kV = lV % 4 ? 64 * kV + iV : iV, lV++ % 4) ? GV += String.fromCharCode(255 & kV >> (-2 * lV & 6)) : 0) iV = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(iV);
```

#### 350. `bundles/bloxd.io/main.js` (Changed code · before: `L10650` → after: `L10627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10627) · [Before (L10650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10650)

```diff
-                 return KI ? XI = KI : (XI = SI.TgIWQA(XI), II[aI] = XI), XI
+                 return fV ? iV = fV : (iV = KV.TgIWQA(iV), VV[lV] = iV), iV
```

#### 351. `bundles/bloxd.io/main.js` (Changed code · before: `L10662` → after: `L10639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10639) · [Before (L10662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10662)

```diff
-                 "string" === typeof(null === (LI = II.data) || void 0 === LI ? void 0 : LI.type) && "updateSearchParam" === (null === (eI = II.data) || void 0 === eI ? void 0 : eI.type) && (console.log(`Adding search param ${II.data.name} with value ${II.data.value}`), KI.setSear … [truncated]
+                 "string" === typeof(null === (GV = VV.data) || void 0 === GV ? void 0 : GV.type) && "updateSearchParam" === (null === (FV = VV.data) || void 0 === FV ? void 0 : FV.type) && (console.log(`Adding search param ${VV.data.name} with value ${VV.data.value}`), fV.setSear … [truncated]
```

#### 352. `bundles/bloxd.io/main.js` (Changed code · before: `L10691-L10693` → after: `L10668-L10670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10668-L10670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10668-L10670) · [Before (L10691-L10693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10691-L10693)

```diff
-             d: () => uI,
-             g: () => HI,
-             i: () => GI,
+             b: () => dV,
+             e: () => LV,
+             h: () => IV,
```

#### 353. `bundles/bloxd.io/main.js` (Changed code · before: `L10695-L10696` → after: `L10672-L10673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10672-L10673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10672-L10673) · [Before (L10695-L10696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10695-L10696)

```diff
-             n: () => yI,
-             p: () => TI
+             k: () => XV,
+             n: () => MV
```

#### 354. `bundles/bloxd.io/main.js` (Changed code · before: `L10699-L10701` → after: `L10676-L10678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10676-L10678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10676-L10678) · [Before (L10699-L10701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10699-L10701)

```diff
-             XI = eI(424),
-             aI = eI(763),
-             KI = eI(441),
+             iV = FV(786),
+             lV = FV(806),
+             fV = FV(169),
```

#### 355. `bundles/bloxd.io/main.js` (Changed code · before: `L10703` → after: `L10680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10680) · [Before (L10703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10703)

```diff
-             fI = eI(725);
+             yV = FV(472);
```

#### 356. `bundles/bloxd.io/main.js` (Changed code · before: `L10707` → after: `L10684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10684) · [Before (L10707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10707)

```diff
-             return !(null === (eI = (0, SI.b)(AI.d, II)) || void 0 === eI || !eI.showWorldsInsteadOfCustomLobbies) && (0, XI.q)(LI)
+             return !(null === (FV = (0, KV.d)(kV.d, VV)) || void 0 === FV || !FV.showWorldsInsteadOfCustomLobbies) && (0, iV.w)(GV)
```

#### 357. `bundles/bloxd.io/main.js` (Changed code · before: `L10712-L10713` → after: `L10689-L10690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10689-L10690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10689-L10690) · [Before (L10712-L10713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10712-L10713)

```diff
-             AI = GI(II, LI) ? vI : HI(II);
-             let XI = `/play/${encodeURIComponent(AI)}`;
+             kV = IV(VV, GV) ? jV : LV(VV);
+             let iV = `/play/${encodeURIComponent(kV)}`;
```

#### 358. `bundles/bloxd.io/main.js` (Changed code · before: `L10715` → after: `L10692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10692) · [Before (L10715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10715)

```diff
-             (0, fI.G)(LI) || aI.set("lobby", LI), (0, fI.G)(LI) || (0, fI.G)(eI) || aI.set("vm", eI);
+             (0, yV.E)(GV) || lV.set("lobby", GV), (0, yV.E)(GV) || (0, yV.E)(FV) || lV.set("vm", FV);
```

#### 359. `bundles/bloxd.io/main.js` (Changed code · before: `L10717` → after: `L10694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10694) · [Before (L10717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10717)

```diff
-             return KI && (XI += `?${KI}`), XI
+             return fV && (iV += `?${fV}`), iV
```

#### 360. `bundles/bloxd.io/main.js` (Changed code · before: `L10722` → after: `L10699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10699) · [Before (L10722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10722)

```diff
-             const eI = new URL(II, aI.e);
+             const FV = new URL(VV, lV.c);
```

#### 361. `bundles/bloxd.io/main.js` (Changed code · before: `L10725` → after: `L10702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10702) · [Before (L10725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10725)

```diff
-             return `${eI.pathname}${""===eI.search?"?":`${eI.search}&`}${yI}=${AI}`
+             return `${FV.pathname}${""===FV.search?"?":`${FV.search}&`}${XV}=${kV}`
```

#### 362. `bundles/bloxd.io/main.js` (Changed code · before: `L10730` → after: `L10707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10707) · [Before (L10730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10730)

```diff
-             const XI = null === (LI = (0, SI.b)(AI.d, II)) || void 0 === LI ? void 0 : LI.urlGameName;
+             const iV = null === (GV = (0, KV.d)(kV.d, VV)) || void 0 === GV ? void 0 : GV.urlGameName;
```

#### 363. `bundles/bloxd.io/main.js` (Changed code · before: `L10732-L10734` → after: `L10709-L10711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10709-L10711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10709-L10711) · [Before (L10732-L10734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10732-L10734)

```diff
-             const aI = (0, KI.Ib)(II),
-               fI = null === (eI = (0, SI.b)(AI.d, aI)) || void 0 === eI ? void 0 : eI.urlGameNameWithoutVariation;
-             return fI ? `${fI}${II.slice(aI.length)}` : II
+             const lV = (0, fV.Ab)(VV),
+               yV = null === (FV = (0, KV.d)(kV.d, lV)) || void 0 === FV ? void 0 : FV.urlGameNameWithoutVariation;
+             return yV ? `${yV}${VV.slice(lV.length)}` : VV
```

#### 364. `bundles/bloxd.io/main.js` (Changed code · before: `L10746` → after: `L10723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10723) · [Before (L10746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10746)

```diff
-             return (0, XI.s)(eI) ? eI : null !== (LI = function() {
+             return (0, iV.A)(FV) ? FV : null !== (GV = function() {
```

#### 365. `bundles/bloxd.io/main.js` (Changed code · before: `L10755` → after: `L10732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10732) · [Before (L10755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10755)

```diff
-             }().get(II.toLowerCase())) && void 0 !== LI ? LI : eI
+             }().get(VV.toLowerCase())) && void 0 !== GV ? GV : FV
```

#### 366. `bundles/bloxd.io/main.js` (Changed code · before: `L10757` → after: `L10734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10734) · [Before (L10757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10757)

```diff
-         }, , , , , , , (II, LI, eI) => {
+         }, , , , , , , , (VV, GV, FV) => {
```

#### 367. `bundles/bloxd.io/main.js` (Changed code · before: `L10760` → after: `L10737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10737) · [Before (L10760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10760)

```diff
-             g: () => uL,
+             f: () => MG,
```

#### 368. `bundles/bloxd.io/main.js` (Changed code · before: `L10762-L10764` → after: `L10739-L10742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10739-L10742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10739-L10742) · [Before (L10762-L10764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10762-L10764)

```diff
-             n: () => SL,
-             r: () => yL,
-             s: () => GL
+             m: () => yG,
+             p: () => LG,
+             q: () => XG,
+             t: () => dG
```

#### 369. `bundles/bloxd.io/main.js` (Changed code · before: `L10766` → after: `L10744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10744) · [Before (L10766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10766)

```diff
-           var AI = eI(151),
+           var kV = FV(153),
```

#### 370. `bundles/bloxd.io/main.js` (Changed code · before: `L10768-L10776` → after: `L10746-L10755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10746-L10755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10746-L10755) · [Before (L10768-L10776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10768-L10776)

```diff
-             aI = eI(164),
-             KI = eI(167);
-           var SI = eI(173),
-             fI = eI(182),
-             GI = eI(187),
-             uI = eI(190),
-             yI = eI(193),
-             TI = eI(202),
-             HI = eI(205);
+             lV = FV(167),
+             fV = FV(496),
+             KV = FV(501);
+           var yV = FV(509),
+             IV = FV(511),
+             dV = FV(519),
+             XV = FV(525),
+             MV = FV(531),
+             LV = FV(536),
+             jV = FV(540);
```

#### 371. `bundles/bloxd.io/main.js` (Changed code · before: `L10792-L10797` → after: `L10771-L10776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10771-L10776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10771-L10776) · [Before (L10792-L10797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10792-L10797)

```diff
-           var cI = eI(215),
-             JI = eI(221),
-             BI = eI(230),
-             hI = eI(232),
-             pI = eI(239),
-             zI = eI(241);
+           var eV = FV(554),
+             gV = FV(562),
+             YV = FV(565),
+             wV = FV(572),
+             oV = FV(579),
+             OV = FV(587);
```

#### 372. `bundles/bloxd.io/main.js` (Changed code · before: `L10813-L10840` → after: `L10792-L10819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10792-L10819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10792-L10819) · [Before (L10813-L10840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10813-L10840)

```diff
-           var CI = eI(245),
-             wI = eI(247),
-             mI = eI(249),
-             UI = eI(252),
-             sI = eI(254),
-             WI = eI(256),
-             FI = eI(260),
-             lI = eI(265),
-             nI = eI(274),
-             DI = eI(277),
-             OI = eI(279),
-             MI = eI(283),
-             NI = eI(291),
-             ZI = eI(295),
-             jI = eI(303),
-             QI = eI(311),
- ... (12 more removed lines; see GitHub link above)
+           var qV = FV(591),
+             AV = FV(598),
+             TV = FV(605),
+             cV = FV(610),
+             pV = FV(613),
+             aV = FV(616),
+             BV = FV(624),
+             mV = FV(627),
+             DV = FV(631),
+             CV = FV(634),
+             UV = FV(643),
+             JV = FV(646),
+             EV = FV(654),
+             uV = FV(660),
+             rV = FV(669),
+             ZV = FV(671),
+ ... (12 more added lines; see GitHub link above)
```

#### 373. `bundles/bloxd.io/main.js` (Changed code · before: `L10855-L10858` → after: `L10834-L10837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10834-L10837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10834-L10837) · [Before (L10855-L10858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10855-L10858)

```diff
-           var oI = eI(391),
-             IL = eI(395),
-             LL = eI(401);
-           var eL = eI(410);
+           var VG = FV(754),
+             GG = FV(761),
+             FG = FV(767);
+           var kG = FV(770);
```

#### 374. `bundles/bloxd.io/main.js` (Changed code · before: `L10862` → after: `L10841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10841) · [Before (L10862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10862)

```diff
-               parkour: aI.d,
+               parkour: fV.e,
```

#### 375. `bundles/bloxd.io/main.js` (Changed code · before: `L10891-L10897` → after: `L10870-L10876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10870-L10876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10870-L10876) · [Before (L10891-L10897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10891-L10897)

```diff
-               testGym: GI.b,
-               dressUp: RI.b,
-               eatToGrow: IL.c,
-               backrooms: LL.d,
-               heroesvbrainrots: gI.c,
-               coreDefenders: PI.b,
-               containmentBreach: bI.e,
+               testGym: dV.d,
+               dressUp: xV.d,
+               eatToGrow: GG.d,
+               backrooms: FG.e,
+               heroesvbrainrots: zV.d,
+               coreDefenders: bV.c,
+               containmentBreach: hV.d,
```

#### 376. `bundles/bloxd.io/main.js` (Changed code · before: `L10899` → after: `L10878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10878) · [Before (L10899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10899)

```diff
-                 ...bI.e,
+                 ...hV.d,
```

#### 377. `bundles/bloxd.io/main.js` (Changed code · before: `L10903` → after: `L10882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10882) · [Before (L10903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10903)

```diff
-                 ...bI.e,
+                 ...hV.d,
```

#### 378. `bundles/bloxd.io/main.js` (Changed code · before: `L10907` → after: `L10886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10886) · [Before (L10907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10907)

```diff
-                 ...bI.e,
+                 ...hV.d,
```

#### 379. `bundles/bloxd.io/main.js` (Changed code · before: `L10935` → after: `L10914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10914) · [Before (L10935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10935)

```diff
-                 ...iI.b
+                 ...WV.e
```

#### 380. `bundles/bloxd.io/main.js` (Changed code · before: `L10938` → after: `L10917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10917) · [Before (L10938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10938)

```diff
-                 ...iI.b,
+                 ...WV.e,
```

#### 381. `bundles/bloxd.io/main.js` (Changed code · before: `L10942` → after: `L10921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10921) · [Before (L10942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10942)

```diff
-                 ...iI.b,
+                 ...WV.e,
```

#### 382. `bundles/bloxd.io/main.js` (Changed code · before: `L10946` → after: `L10925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10925) · [Before (L10946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10946)

```diff
-                 ...iI.b,
+                 ...WV.e,
```

#### 383. `bundles/bloxd.io/main.js` (Changed code · before: `L10950` → after: `L10929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10929) · [Before (L10950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10950)

```diff
-                 ...iI.b,
+                 ...WV.e,
```

#### 384. `bundles/bloxd.io/main.js` (Changed code · before: `L10953` → after: `L10932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10932) · [Before (L10953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10953)

```diff
-               eviltower: yI.e,
+               eviltower: MV.d,
```

#### 385. `bundles/bloxd.io/main.js` (Changed code · before: `L10955` → after: `L10934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10934) · [Before (L10955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10955)

```diff
-               skyblock: HI.b,
+               skyblock: jV.c,
```

#### 386. `bundles/bloxd.io/main.js` (Changed code · before: `L10958` → after: `L10937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10937) · [Before (L10958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10958)

```diff
-                 ...HI.b,
+                 ...jV.c,
```

#### 387. `bundles/bloxd.io/main.js` (Changed code · before: `L10966` → after: `L10945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10945) · [Before (L10966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10966)

```diff
-                 ...HI.b,
+                 ...jV.c,
```

#### 388. `bundles/bloxd.io/main.js` (Changed code · before: `L10971` → after: `L10950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10950) · [Before (L10971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10971)

```diff
-                 ...HI.b,
+                 ...jV.c,
```

#### 389. `bundles/bloxd.io/main.js` (Changed code · before: `L10976` → after: `L10955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10955) · [Before (L10976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10976)

```diff
-                 ...HI.b,
+                 ...jV.c,
```

#### 390. `bundles/bloxd.io/main.js` (Changed code · before: `L10981` → after: `L10960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10960) · [Before (L10981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10981)

```diff
-                 ...HI.b,
+                 ...jV.c,
```

#### 391. `bundles/bloxd.io/main.js` (Changed code · before: `L10986` → after: `L10965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10965) · [Before (L10986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10986)

```diff
-                 ...HI.b,
+                 ...jV.c,
```

#### 392. `bundles/bloxd.io/main.js` (Changed code · before: `L10991` → after: `L10970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10970) · [Before (L10991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10991)

```diff
-                 ...HI.b,
+                 ...jV.c,
```

#### 393. `bundles/bloxd.io/main.js` (Changed code · before: `L10995-L10999` → after: `L10974-L10978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10974-L10978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10974-L10978) · [Before (L10995-L10999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L10995-L10999)

```diff
-               skywars: cI.c,
-               plots: JI.e,
-               pirates: BI.d,
-               rocketSpleef: hI.b,
-               luckyTowers: pI.e,
+               skywars: eV.e,
+               plots: gV.c,
+               pirates: YV.e,
+               rocketSpleef: wV.e,
+               luckyTowers: oV.c,
```

#### 394. `bundles/bloxd.io/main.js` (Changed code · before: `L11020` → after: `L10999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L10999) · [Before (L11020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11020)

```diff
-               simonSays: xI.e,
+               simonSays: PV.c,
```

#### 395. `bundles/bloxd.io/main.js` (Changed code · before: `L11022-L11023` → after: `L11001-L11002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11001-L11002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11001-L11002) · [Before (L11022-L11023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11022-L11023)

```diff
-               carDash: EI.c,
-               goalRush: tI.b,
+               carDash: SV.e,
+               goalRush: NV.c,
```

#### 396. `bundles/bloxd.io/main.js` (Changed code · before: `L11033` → after: `L11012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11012) · [Before (L11033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11033)

```diff
-               greenville: wI.e,
+               greenville: AV.d,
```

#### 397. `bundles/bloxd.io/main.js` (Changed code · before: `L11035` → after: `L11014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11014) · [Before (L11035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11035)

```diff
-                 ...wI.e,
+                 ...AV.d,
```

#### 398. `bundles/bloxd.io/main.js` (Changed code · before: `L11039` → after: `L11018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11018) · [Before (L11039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11039)

```diff
-                 ...wI.e,
+                 ...AV.d,
```

#### 399. `bundles/bloxd.io/main.js` (Changed code · before: `L11044` → after: `L11023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11023) · [Before (L11044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11044)

```diff
-                 ...mI.e,
+                 ...TV.d,
```

#### 400. `bundles/bloxd.io/main.js` (Changed code · before: `L11055` → after: `L11034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11034) · [Before (L11055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11055)

```diff
-                 ...mI.e,
+                 ...TV.d,
```

#### 401. `bundles/bloxd.io/main.js` (Changed code · before: `L11065` → after: `L11044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11044) · [Before (L11065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11065)

```diff
-                 ...mI.e,
+                 ...TV.d,
```

#### 402. `bundles/bloxd.io/main.js` (Changed code · before: `L11075` → after: `L11054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11054) · [Before (L11075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11075)

```diff
-                 ...mI.e,
+                 ...TV.d,
```

#### 403. `bundles/bloxd.io/main.js` (Changed code · before: `L11085` → after: `L11064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11064) · [Before (L11085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11085)

```diff
-                 ...mI.e,
+                 ...TV.d,
```

#### 404. `bundles/bloxd.io/main.js` (Changed code · before: `L11095` → after: `L11074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11074) · [Before (L11095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11095)

```diff
-                 ...mI.e,
+                 ...TV.d,
```

#### 405. `bundles/bloxd.io/main.js` (Changed code · before: `L11109` → after: `L11088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11088) · [Before (L11109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11109)

```diff
-                 ...mI.e,
+                 ...TV.d,
```

#### 406. `bundles/bloxd.io/main.js` (Changed code · before: `L11122-L11123` → after: `L11101-L11102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11101-L11102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11101-L11102) · [Before (L11122-L11123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11122-L11123)

```diff
-               murderMystery: UI.c,
-               ranked: ZI.e,
+               murderMystery: cV.b,
+               ranked: uV.b,
```

#### 407. `bundles/bloxd.io/main.js` (Changed code · before: `L11125` → after: `L11104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11104) · [Before (L11125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11125)

```diff
-                 ...ZI.e,
+                 ...uV.b,
```

#### 408. `bundles/bloxd.io/main.js` (Changed code · before: `L11133` → after: `L11112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11112) · [Before (L11133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11133)

```diff
-                 ...ZI.e,
+                 ...uV.b,
```

#### 409. `bundles/bloxd.io/main.js` (Changed code · before: `L11141` → after: `L11120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11120) · [Before (L11141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11141)

```diff
-                 ...ZI.e,
+                 ...uV.b,
```

#### 410. `bundles/bloxd.io/main.js` (Changed code · before: `L11149` → after: `L11128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11128) · [Before (L11149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11149)

```diff
-                 ...ZI.e,
+                 ...uV.b,
```

#### 411. `bundles/bloxd.io/main.js` (Changed code · before: `L11157` → after: `L11136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11136) · [Before (L11157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11157)

```diff
-               hideseek: sI.e,
+               hideseek: pV.c,
```

#### 412. `bundles/bloxd.io/main.js` (Changed code · before: `L11171` → after: `L11150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11150) · [Before (L11171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11171)

```diff
-                 ...WI.g,
+                 ...aV.e,
```

#### 413. `bundles/bloxd.io/main.js` (Changed code · before: `L11187` → after: `L11166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11166) · [Before (L11187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11187)

```diff
-                 ...WI.g,
+                 ...aV.e,
```

#### 414. `bundles/bloxd.io/main.js` (Changed code · before: `L11207` → after: `L11186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11186) · [Before (L11207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11207)

```diff
-                 ...WI.g,
+                 ...aV.e,
```

#### 415. `bundles/bloxd.io/main.js` (Changed code · before: `L11225` → after: `L11204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11204) · [Before (L11225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11225)

```diff
-                 ...WI.g,
+                 ...aV.e,
```

#### 416. `bundles/bloxd.io/main.js` (Changed code · before: `L11242` → after: `L11221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11221) · [Before (L11242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11242)

```diff
-                 ...WI.g,
+                 ...aV.e,
```

#### 417. `bundles/bloxd.io/main.js` (Changed code · before: `L11250` → after: `L11229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11229) · [Before (L11250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11250)

```diff
-                 ...WI.g,
+                 ...aV.e,
```

#### 418. `bundles/bloxd.io/main.js` (Changed code · before: `L11259` → after: `L11238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11238) · [Before (L11259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11259)

```diff
-                 ...WI.g,
+                 ...aV.e,
```

#### 419. `bundles/bloxd.io/main.js` (Changed code · before: `L11269` → after: `L11248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11248) · [Before (L11269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11269)

```diff
-                 ...WI.g,
+                 ...aV.e,
```

#### 420. `bundles/bloxd.io/main.js` (Changed code · before: `L11275` → after: `L11254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11254) · [Before (L11275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11275)

```diff
-                 ...WI.g,
+                 ...aV.e,
```

#### 421. `bundles/bloxd.io/main.js` (Changed code · before: `L11292` → after: `L11271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11271) · [Before (L11292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11292)

```diff
-                 ...WI.g,
+                 ...aV.e,
```

#### 422. `bundles/bloxd.io/main.js` (Changed code · before: `L11304` → after: `L11283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11283) · [Before (L11304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11304)

```diff
-                 ...WI.g,
+                 ...aV.e,
```

#### 423. `bundles/bloxd.io/main.js` (Changed code · before: `L11320` → after: `L11299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11299) · [Before (L11320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11320)

```diff
-                 ...WI.g,
+                 ...aV.e,
```

#### 424. `bundles/bloxd.io/main.js` (Changed code · before: `L11335` → after: `L11314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11314) · [Before (L11335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11335)

```diff
-                 ...WI.g,
+                 ...aV.e,
```

#### 425. `bundles/bloxd.io/main.js` (Changed code · before: `L11351` → after: `L11330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11330) · [Before (L11351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11351)

```diff
-                 ...WI.g,
+                 ...aV.e,
```

#### 426. `bundles/bloxd.io/main.js` (Changed code · before: `L11363` → after: `L11342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11342) · [Before (L11363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11363)

```diff
-                 ...GI.b,
+                 ...dV.d,
```

#### 427. `bundles/bloxd.io/main.js` (Changed code · before: `L11367` → after: `L11346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11346) · [Before (L11367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11367)

```diff
-                 ...GI.b,
+                 ...dV.d,
```

#### 428. `bundles/bloxd.io/main.js` (Changed code · before: `L11371` → after: `L11350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11350) · [Before (L11371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11371)

```diff
-                 ...GI.b,
+                 ...dV.d,
```

#### 429. `bundles/bloxd.io/main.js` (Changed code · before: `L11375` → after: `L11354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11354) · [Before (L11375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11375)

```diff
-                 ...GI.b,
+                 ...dV.d,
```

#### 430. `bundles/bloxd.io/main.js` (Changed code · before: `L11379` → after: `L11358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11358) · [Before (L11379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11379)

```diff
-                 ...GI.b,
+                 ...dV.d,
```

#### 431. `bundles/bloxd.io/main.js` (Changed code · before: `L11383` → after: `L11362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11362) · [Before (L11383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11383)

```diff
-                 ...GI.b,
+                 ...dV.d,
```

#### 432. `bundles/bloxd.io/main.js` (Changed code · before: `L11387` → after: `L11366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11366) · [Before (L11387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11387)

```diff
-                 ...GI.b,
+                 ...dV.d,
```

#### 433. `bundles/bloxd.io/main.js` (Changed code · before: `L11391` → after: `L11370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11370) · [Before (L11391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11391)

```diff
-                 ...GI.b,
+                 ...dV.d,
```

#### 434. `bundles/bloxd.io/main.js` (Changed code · before: `L11395` → after: `L11374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11374) · [Before (L11395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11395)

```diff
-                 ...GI.b,
+                 ...dV.d,
```

#### 435. `bundles/bloxd.io/main.js` (Changed code · before: `L11399` → after: `L11378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11378) · [Before (L11399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11399)

```diff
-                 ...GI.b,
+                 ...dV.d,
```

#### 436. `bundles/bloxd.io/main.js` (Changed code · before: `L11403` → after: `L11382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11382) · [Before (L11403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11403)

```diff
-                 ...GI.b,
+                 ...dV.d,
```

#### 437. `bundles/bloxd.io/main.js` (Changed code · before: `L11407` → after: `L11386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11386) · [Before (L11407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11407)

```diff
-                 ...GI.b,
+                 ...dV.d,
```

#### 438. `bundles/bloxd.io/main.js` (Changed code · before: `L11411` → after: `L11390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11390) · [Before (L11411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11411)

```diff
-                 ...GI.b,
+                 ...dV.d,
```

#### 439. `bundles/bloxd.io/main.js` (Changed code · before: `L11415` → after: `L11394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11394) · [Before (L11415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11415)

```diff
-                 ...GI.b,
+                 ...dV.d,
```

#### 440. `bundles/bloxd.io/main.js` (Changed code · before: `L11419` → after: `L11398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11398) · [Before (L11419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11419)

```diff
-                 ...GI.b,
+                 ...dV.d,
```

#### 441. `bundles/bloxd.io/main.js` (Changed code · before: `L11435-L11437` → after: `L11414-L11416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11414-L11416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11414-L11416) · [Before (L11435-L11437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11435-L11437)

```diff
-               naturalDisaster: nI.e,
-               ninetyNineNights: DI.d,
-               lastStand: OI.c,
+               naturalDisaster: DV.c,
+               ninetyNineNights: CV.e,
+               lastStand: UV.d,
```

#### 442. `bundles/bloxd.io/main.js` (Changed code · before: `L11439` → after: `L11418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11418) · [Before (L11439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11439)

```diff
-                 ...MI.c,
+                 ...JV.b,
```

#### 443. `bundles/bloxd.io/main.js` (Changed code · before: `L11446` → after: `L11425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11425) · [Before (L11446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11446)

```diff
-                 ...MI.c,
+                 ...JV.b,
```

#### 444. `bundles/bloxd.io/main.js` (Changed code · before: `L11452` → after: `L11431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11431) · [Before (L11452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11452)

```diff
-                 ...MI.c,
+                 ...JV.b,
```

#### 445. `bundles/bloxd.io/main.js` (Changed code · before: `L11457` → after: `L11436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11436) · [Before (L11457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11457)

```diff
-               arcadeMode: SI.c,
+               arcadeMode: yV.e,
```

#### 446. `bundles/bloxd.io/main.js` (Changed code · before: `L11459-L11461` → after: `L11438-L11440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11438-L11440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11438-L11440) · [Before (L11459-L11461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11459-L11461)

```diff
-               tsunami: jI.b,
-               cooking: QI.d,
-               knockout: YI.c,
+               tsunami: rV.e,
+               cooking: ZV.c,
+               knockout: HV.e,
```

#### 447. `bundles/bloxd.io/main.js` (Changed code · before: `L11493-L11494` → after: `L11472-L11473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11472-L11473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11472-L11473) · [Before (L11493-L11494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11493-L11494)

```diff
-               pvpCiv: oI.b,
-               clutch: rI.b,
+               pvpCiv: VG.c,
+               clutch: nV.d,
```

#### 448. `bundles/bloxd.io/main.js` (Changed code · before: `L11496` → after: `L11475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11475) · [Before (L11496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11496)

```diff
-                 ...rI.b,
+                 ...nV.d,
```

#### 449. `bundles/bloxd.io/main.js` (Changed code · before: `L11500` → after: `L11479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11479) · [Before (L11500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11500)

```diff
-                 ...rI.b,
+                 ...nV.d,
```

#### 450. `bundles/bloxd.io/main.js` (Changed code · before: `L11504` → after: `L11483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11483) · [Before (L11504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11504)

```diff
-                 ...rI.b,
+                 ...nV.d,
```

#### 451. `bundles/bloxd.io/main.js` (Changed code · before: `L11574` → after: `L11553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11553) · [Before (L11574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11574)

```diff
-           }((0, AI.c)() || (0, AI.h)()) && Object.assign(aL, KL);
+           }((0, kV.i)() || (0, kV.n)()) && Object.assign(fG, KG);
```

#### 452. `bundles/bloxd.io/main.js` (Changed code · before: `L11577` → after: `L11556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11556) · [Before (L11577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11577)

```diff
-             ...fI.e,
+             ...IV.b,
```

#### 453. `bundles/bloxd.io/main.js` (Changed code · before: `L11605` → after: `L11594-L11601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11594-L11601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11594-L11601) · [Before (L11605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11605)

```diff
-             return null !== (LI = (0, XI.b)(aL, II)) && void 0 !== LI ? LI : null
+             const FV = (0, lV.v)(VV),
+               kV = null === FV ? XG(VV) : (0, iV.d)(IG, FV);
+             return null !== (GV = null === kV || void 0 === kV ? void 0 : kV.thumbnailUseLongRatio) && void 0 !== GV && GV
+           }
+ 
+           function XG(VV) {
+             var GV;
+             return null !== (GV = (0, iV.d)(fG, VV)) && void 0 !== GV ? GV : null
```

#### 454. `bundles/bloxd.io/main.js` (Changed code · before: `L11615` → after: `L11611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11611) · [Before (L11615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11615)

```diff
-             return null !== (LI = null === (eI = GL(II)) || void 0 === eI ? void 0 : eI.shaderPackPolicy) && void 0 !== LI ? LI : "strict"
+             return null !== (GV = null === (FV = XG(VV)) || void 0 === FV ? void 0 : FV.shaderPackPolicy) && void 0 !== GV ? GV : "strict"
```

#### 455. `bundles/bloxd.io/main.js` (Changed code · before: `L11617` → after: `L11613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11613) · [Before (L11617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11617)

```diff
-         }, , , , , (II, LI, eI) => {
+         }, , , , , , , (VV, GV, FV) => {
```

#### 456. `bundles/bloxd.io/main.js` (Changed code · before: `L11619-L11622` → after: `L11615-L11618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11615-L11618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11615-L11618) · [Before (L11619-L11622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11619-L11622)

```diff
-             b: () => XI,
-             c: () => KI,
-             g: () => JI,
-             h: () => aI
+             e: () => iV,
+             i: () => fV,
+             k: () => eV,
+             n: () => lV
```

#### 457. `bundles/bloxd.io/main.js` (Changed code · before: `L11624` → after: `L11620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11620) · [Before (L11624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11624)

```diff
-           var AI = eI(156);
+           var kV = FV(160);
```

#### 458. `bundles/bloxd.io/main.js` (Changed code · before: `L11635` → after: `L11631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11631) · [Before (L11635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11635)

```diff
-               return II.includes("preprod") || II.includes(AI.f)
+               return VV.includes("preprod") || VV.includes(kV.e)
```

#### 459. `bundles/bloxd.io/main.js` (Changed code · before: `L11646` → after: `L11642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L11642) · [Before (L11646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L11646)

```diff
-               if (!GI.includes(LI)) throw new Error(`Invalid port offset "${II}". Must be one of: ${GI.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
+               if (!IV.includes(GV)) throw new Error(`Invalid port offset "${VV}". Must be one of: ${IV.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
```
