# Changed — Bundle Modifications Report (Part 086 / 091)

- **Updated at**: `2026-12-23T01:02 JST`
- **Part**: `86 / 91` (**431** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 085](part-085.md) · [Part 087 →](part-087.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6 · continued)

- **File**: `bundles/bloxd.io/main.js` (2315 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 27. `bundles/bloxd.io/main.js` (Changed code · before: `L313-L315` → after: `L313-L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L313-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L313-L315) · [Before (L313-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L313-L315)

```diff
-           const jm = bE.k && null === hm;
-           let zm = null === lE.f.getItem(OE.Sc);
-           null !== lE.f.getItem("showDebugOverlay") && lE.f.removeItem("showDebugOverlay");
+           const im = Rk.h && null === Lm;
+           let Im = null === xk.j.getItem(hk.Gc);
+           null !== xk.j.getItem("showDebugOverlay") && xk.j.removeItem("showDebugOverlay");
```

#### 28. `bundles/bloxd.io/main.js` (Changed code · before: `L328-L329` → after: `L328-L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L328-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L328-L329) · [Before (L328-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L328-L329)

```diff
-             soundVolume: (0, UE.d)(),
-             musicVolume: null !== (fE = lE.f.getItem("musicVol")) && void 0 !== fE ? fE : .5,
+             soundVolume: (0, Hk.b)(),
+             musicVolume: null !== (wk = xk.j.getItem("musicVol")) && void 0 !== wk ? wk : .5,
```

#### 29. `bundles/bloxd.io/main.js` (Changed code · before: `L347-L348` → after: `L347-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L347-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L347-L348) · [Before (L347-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L347-L348)

```diff
-               const EE = lE.f.getItem("showDistantNametags");
-               return "boolean" === typeof EE ? EE : null
+               const kk = xk.j.getItem("showDistantNametags");
+               return "boolean" === typeof kk ? kk : null
```

#### 30. `bundles/bloxd.io/main.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L362) · [Before (L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L362)

```diff
-             purchaseProtectionPrompt: (0, Tm.d)(),
+             purchaseProtectionPrompt: (0, Cm.c)(),
```

#### 31. `bundles/bloxd.io/main.js` (Changed code · before: `L364` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L364) · [Before (L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L364)

```diff
-             enabledDebugFeatures: null !== (KE = lE.f.getItem("enabledDebugFeatures")) && void 0 !== KE ? KE : {},
+             enabledDebugFeatures: null !== (Ek = xk.j.getItem("enabledDebugFeatures")) && void 0 !== Ek ? Ek : {},
```

#### 32. `bundles/bloxd.io/main.js` (Changed code · before: `L376-L379` → after: `L376-L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L376-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L376-L379) · [Before (L376-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L376-L379)

```diff
-               useProfanityFilter: null === (gE = lE.f.getItem("UseProfanityFilter")) || void 0 === gE || gE,
-               showChat: null === (WE = lE.f.getItem("showChat")) || void 0 === WE || WE,
-               showNewItemIndicator: null === (xE = lE.f.getItem("showNewItemIndicator")) || void 0 === xE || xE,
-               showFriendOnlineToasts: null === (NE = lE.f.getItem("showFriendOnlineToasts")) || void 0 === NE || NE,
+               useProfanityFilter: null === (Yk = xk.j.getItem("UseProfanityFilter")) || void 0 === Yk || Yk,
+               showChat: null === (Ok = xk.j.getItem("showChat")) || void 0 === Ok || Ok,
+               showNewItemIndicator: null === (Kk = xk.j.getItem("showNewItemIndicator")) || void 0 === Kk || Kk,
+               showFriendOnlineToasts: null === (bk = xk.j.getItem("showFriendOnlineToasts")) || void 0 === bk || bk,
```

#### 33. `bundles/bloxd.io/main.js` (Changed code · before: `L382-L383` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L382-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L382-L383) · [Before (L382-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L382-L383)

```diff
-                 const mE = lE.f.getItem("friendRequestNotifications");
-                 return null !== (EE = HE.d.find((EE => EE === mE))) && void 0 !== EE ? EE : "toastAndTray"
+                 const mk = xk.j.getItem("friendRequestNotifications");
+                 return null !== (kk = Pk.e.find((kk => kk === mk))) && void 0 !== kk ? kk : "toastAndTray"
```

#### 34. `bundles/bloxd.io/main.js` (Changed code · before: `L385-L389` → after: `L385-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L385-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L385-L389) · [Before (L385-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L385-L389)

```diff
-               touchscreenSensitivity: null !== (FE = lE.f.getItem("touchscreenSensitivity")) && void 0 !== FE ? FE : 150,
-               mouseSensitivity: null !== (wE = lE.f.getItem("mouseSensitivity")) && void 0 !== wE ? wE : 15,
-               showCoordinates: null !== (GE = lE.f.getItem("showCoordinates")) && void 0 !== GE && GE,
-               showChunkCoordinates: null !== (vE = lE.f.getItem("showChunkCoordinates")) && void 0 !== vE && vE,
-               showFPS: null !== (nE = lE.f.getItem("showFPS")) && void 0 !== nE && nE,
+               touchscreenSensitivity: null !== (tk = xk.j.getItem("touchscreenSensitivity")) && void 0 !== tk ? tk : 150,
+               mouseSensitivity: null !== (Bk = xk.j.getItem("mouseSensitivity")) && void 0 !== Bk ? Bk : 15,
+               showCoordinates: null !== (Nk = xk.j.getItem("showCoordinates")) && void 0 !== Nk && Nk,
+               showChunkCoordinates: null !== (Wk = xk.j.getItem("showChunkCoordinates")) && void 0 !== Wk && Wk,
+               showFPS: null !== (Vk = xk.j.getItem("showFPS")) && void 0 !== Vk && Vk,
```

#### 35. `bundles/bloxd.io/main.js` (Changed code · before: `L391-L392` → after: `L391-L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L391-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L391-L392) · [Before (L391-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L391-L392)

```diff
-                 const EE = lE.f.getItem("hudInfoPosition");
-                 return null === EE || OE.Pb.includes(EE) ? EE : (console.warn("Dropping stored stats position", EE), lE.f.removeItem("hudInfoPosition"), null)
+                 const kk = xk.j.getItem("hudInfoPosition");
+                 return null === kk || hk.Ib.includes(kk) ? kk : (console.warn("Dropping stored stats position", kk), xk.j.removeItem("hudInfoPosition"), null)
```

#### 36. `bundles/bloxd.io/main.js` (Changed code · before: `L394-L407` → after: `L394-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L394-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L394-L407) · [Before (L394-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L394-L407)

```diff
-               disableBunnyHopping: null !== (VE = lE.f.getItem("disableBunnyHopping")) && void 0 !== VE && VE,
-               disableTexAtlas: null !== (YE = lE.f.getItem("disableTexAtlas")) && void 0 !== YE && YE,
-               disableFullscreen: null !== (kE = lE.f.getItem("disableFullscreen")) && void 0 !== kE && kE,
-               ezBridging: null === (rE = lE.f.getItem("ezBridging")) || void 0 === rE || rE,
-               ezTowering: null === (ZE = lE.f.getItem("ezTowering")) || void 0 === ZE || ZE,
-               crouchIsToggle: null !== (dE = lE.f.getItem("crouchIsToggle")) && void 0 !== dE && dE,
-               vibration: null === (aE = lE.f.getItem("vibration")) || void 0 === aE || aE,
-               hideUiIsToggle: null !== (tE = lE.f.getItem("hideUiIsToggle")) && void 0 !== tE && tE,
-               enableLighting: null !== (Em = lE.f.getItem("enableLighting")) && void 0 !== Em && Em,
-               showFog: null !== (mm = lE.f.getItem("showFog")) && void 0 !== mm && mm,
-               fogChunkDistance: null !== (Xm = lE.f.getItem("fogChunkDistance")) && void 0 !== Xm ? Xm : 2,
-               disableBobbing: null === (um = lE.f.getItem("disableBobbing")) || void 0 === um || um,
-               disableAmbientOcclusion: null !== (Om = lE.f.getItem("disableAmbientOcclusion")) && void 0 !== Om && Om,
-               ambientLightIntensity: null !== (pm = lE.f.getItem("ambientLightIntensity")) && void 0 !== pm ? pm : .5,
+               disableBunnyHopping: null !== (zk = xk.j.getItem("disableBunnyHopping")) && void 0 !== zk && zk,
+               disableTexAtlas: null !== (Ak = xk.j.getItem("disableTexAtlas")) && void 0 !== Ak && Ak,
+               disableFullscreen: null !== (yk = xk.j.getItem("disableFullscreen")) && void 0 !== yk && yk,
+               ezBridging: null === (Fk = xk.j.getItem("ezBridging")) || void 0 === Fk || Fk,
+               ezTowering: null === (fk = xk.j.getItem("ezTowering")) || void 0 === fk || fk,
+               crouchIsToggle: null !== (rk = xk.j.getItem("crouchIsToggle")) && void 0 !== rk && rk,
+               vibration: null === (sk = xk.j.getItem("vibration")) || void 0 === sk || sk,
+               hideUiIsToggle: null !== (km = xk.j.getItem("hideUiIsToggle")) && void 0 !== km && km,
+               enableLighting: null !== (mm = xk.j.getItem("enableLighting")) && void 0 !== mm && mm,
+               showFog: null !== (Gm = xk.j.getItem("showFog")) && void 0 !== Gm && Gm,
+               fogChunkDistance: null !== (Qm = xk.j.getItem("fogChunkDistance")) && void 0 !== Qm ? Qm : 2,
+               disableBobbing: null === (hm = xk.j.getItem("disableBobbing")) || void 0 === hm || hm,
+               disableAmbientOcclusion: null !== (cm = xk.j.getItem("disableAmbientOcclusion")) && void 0 !== cm && cm,
+               ambientLightIntensity: null !== (xm = xk.j.getItem("ambientLightIntensity")) && void 0 !== xm ? xm : .5,
```

#### 37. `bundles/bloxd.io/main.js` (Changed code · before: `L411-L424` → after: `L411-L424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L411-L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L411-L424) · [Before (L411-L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L411-L424)

```diff
-               useWebGpu: null !== (lm = lE.f.getItem(OE.Sc)) && void 0 !== lm ? lm : jm,
-               pixelScale: null !== (Um = lE.f.getItem("pixelScale")) && void 0 !== Um ? Um : (0, cE.getDeviceDefaultPixelScale)(),
-               pixelSmoothing: null === (Dm = lE.f.getItem("pixelSmoothing")) || void 0 === Dm || Dm,
-               uiSize: null !== (qm = lE.f.getItem("uiSize")) && void 0 !== qm ? qm : 1,
-               showChunkBorders: null !== (Cm = lE.f.getItem("showChunkBorders")) && void 0 !== Cm && Cm,
-               showWeaponRaycasts: null !== (Im = lE.f.getItem("showWeaponRaycasts")) && void 0 !== Im && Im,
-               hideNametags: null !== (cm = lE.f.getItem("hideNametags")) && void 0 !== cm && cm,
-               chunkFadeIn: null === (Lm = lE.f.getItem("chunkFadeIn")) || void 0 === Lm || Lm,
-               enableClipping: null !== (Mm = lE.f.getItem("enableClipping")) && void 0 !== Mm && Mm,
-               clipDurationSeconds: null !== (em = lE.f.getItem("clipDurationSeconds")) && void 0 !== em ? em : hE.g,
-               showSoundDirections: null !== (Am = lE.f.getItem("showSoundDirections")) && void 0 !== Am && Am,
-               showTeamSymbols: null !== (Pm = lE.f.getItem("showTeamSymbols")) && void 0 !== Pm && Pm,
-               legacyNavigationBar: null !== (om = lE.f.getItem("legacyNavigationBar")) && void 0 !== om && om,
-               experimentalNewHud: null !== (Jm = lE.f.getItem("experimentalNewHud")) && void 0 !== Jm && Jm,
+               useWebGpu: null !== (Hm = xk.j.getItem(hk.Gc)) && void 0 !== Hm ? Hm : im,
+               pixelScale: null !== (Jm = xk.j.getItem("pixelScale")) && void 0 !== Jm ? Jm : (0, Mk.getDeviceDefaultPixelScale)(),
+               pixelSmoothing: null === (dm = xk.j.getItem("pixelSmoothing")) || void 0 === dm || dm,
+               uiSize: null !== (Zm = xk.j.getItem("uiSize")) && void 0 !== Zm ? Zm : 1,
+               showChunkBorders: null !== (jm = xk.j.getItem("showChunkBorders")) && void 0 !== jm && jm,
+               showWeaponRaycasts: null !== (Mm = xk.j.getItem("showWeaponRaycasts")) && void 0 !== Mm && Mm,
+               hideNametags: null !== (nm = xk.j.getItem("hideNametags")) && void 0 !== nm && nm,
+               chunkFadeIn: null === (em = xk.j.getItem("chunkFadeIn")) || void 0 === em || em,
+               enableClipping: null !== (Xm = xk.j.getItem("enableClipping")) && void 0 !== Xm && Xm,
+               clipDurationSeconds: null !== (Um = xk.j.getItem("clipDurationSeconds")) && void 0 !== Um ? Um : Lk.c,
+               showSoundDirections: null !== (gm = xk.j.getItem("showSoundDirections")) && void 0 !== gm && gm,
+               showTeamSymbols: null !== (lm = xk.j.getItem("showTeamSymbols")) && void 0 !== lm && lm,
+               legacyNavigationBar: null !== (pm = xk.j.getItem("legacyNavigationBar")) && void 0 !== pm && pm,
+               experimentalNewHud: null !== (qm = xk.j.getItem("experimentalNewHud")) && void 0 !== qm && qm,
```

#### 38. `bundles/bloxd.io/main.js` (Changed code · before: `L426` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L426) · [Before (L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L426)

```diff
-                 const EE = lE.f.getItem(BE);
+                 const kk = xk.j.getItem(ak);
```

#### 39. `bundles/bloxd.io/main.js` (Changed code · before: `L437` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L437) · [Before (L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L437)

```diff
-                     return [XE, null !== (mE = lE.f.getItem(XE)) && void 0 !== mE ? mE : uE]
+                     return [Gk, null !== (mk = xk.j.getItem(Gk)) && void 0 !== mk ? mk : Qk]
```

#### 40. `bundles/bloxd.io/main.js` (Changed code · before: `L439` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L439) · [Before (L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L439)

```diff
-                 return mE.cameraFOVPortrait = (0, iE.e)(), OE.Zb.includes(mE.joystickMode) || (console.warn("Dropping stored joystick mode", mE.joystickMode), lE.f.removeItem("joystickMode"), mE.joystickMode = EE.joystickMode), mE
+                 return mk.cameraFOVPortrait = (0, Sk.l)(), hk.Ub.includes(mk.joystickMode) || (console.warn("Dropping stored joystick mode", mk.joystickMode), xk.j.removeItem("joystickMode"), mk.joystickMode = kk.joystickMode), mk
```

#### 41. `bundles/bloxd.io/main.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L447) · [Before (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L447)

```diff
-             const XE = null !== (mE = lE.f.getItem(AE.e)) && void 0 !== mE ? mE : (0, LE.f)();
+             const Gk = null !== (mk = xk.j.getItem(Uk.b)) && void 0 !== mk ? mk : (0, nk.g)();
```

#### 42. `bundles/bloxd.io/main.js` (Changed code · before: `L457` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L457) · [Before (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L457)

```diff
-             return null !== lE.f.getItem(AE.e)
+             return null !== xk.j.getItem(Uk.b)
```

#### 43. `bundles/bloxd.io/main.js` (Changed code · before: `L463` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L463) · [Before (L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L463)

```diff
-               for (const mE in EE) uE.n.DI(`appManagerUpdated|${mE}`, EE[mE])
+               for (const mk in kk) Qk.l.Ij(`appManagerUpdated|${mk}`, kk[mk])
```

#### 44. `bundles/bloxd.io/main.js` (Changed code · before: `L477` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L477) · [Before (L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L477)

```diff
-               for (const OE in EE)(0, pE.ad)(Qm[OE], EE[OE]) || (mE[OE] = EE[OE], XE = !0);
+               for (const hk in kk)(0, ck.Xc)(Tm[hk], kk[hk]) || (mk[hk] = kk[hk], Gk = !0);
```

#### 45. `bundles/bloxd.io/main.js` (Changed code · before: `L484` → after: `L484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L484) · [Before (L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L484)

```diff
-                 lE.f.setItem("UseProfanityFilter", EE.useProfanityFilter), lE.f.setItem("showChat", EE.showChat), lE.f.setItem("showNewItemIndicator", EE.showNewItemIndicator), lE.f.setItem("showFriendOnlineToasts", EE.showFriendOnlineToasts), lE.f.setItem("friendRequestNotificat … [truncated]
+                 xk.j.setItem("UseProfanityFilter", kk.useProfanityFilter), xk.j.setItem("showChat", kk.showChat), xk.j.setItem("showNewItemIndicator", kk.showNewItemIndicator), xk.j.setItem("showFriendOnlineToasts", kk.showFriendOnlineToasts), xk.j.setItem("friendRequestNotificat … [truncated]
```

#### 46. `bundles/bloxd.io/main.js` (Changed code · before: `L487-L490` → after: `L487-L490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L487-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L487-L490) · [Before (L487-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L487-L490)

```diff
-                       uE = (0, iE.b)(),
-                       OE = (0, iE.j)();
-                     for (const pE of Object.keys(XE)) EE[pE] !== mE[pE] && "cameraFOVPortrait" !== pE && (EE[pE] === XE[pE] ? lE.f.removeItem(pE) : lE.f.setItem(pE, EE[pE]));
-                     (0, iE.m)(EE, mE, uE, OE)
+                       Qk = (0, Sk.d)(),
+                       hk = (0, Sk.n)();
+                     for (const ck of Object.keys(Gk)) kk[ck] !== mk[ck] && "cameraFOVPortrait" !== ck && (kk[ck] === Gk[ck] ? xk.j.removeItem(ck) : xk.j.setItem(ck, kk[ck]));
+                     (0, Sk.r)(kk, mk, Qk, hk)
```

#### 47. `bundles/bloxd.io/main.js` (Changed code · before: `L494` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L494) · [Before (L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L494)

```diff
-               void 0 !== mE.soundVolume && lE.f.setItem("soundVol", mE.soundVolume), void 0 !== mE.musicVolume && lE.f.setItem("musicVol", mE.musicVolume), void 0 !== mE.showDistantNametags && lE.f.setItem("showDistantNametags", mE.showDistantNametags), void 0 !== mE.enabledDebug … [truncated]
+               void 0 !== mk.soundVolume && xk.j.setItem("soundVol", mk.soundVolume), void 0 !== mk.musicVolume && xk.j.setItem("musicVol", mk.musicVolume), void 0 !== mk.showDistantNametags && xk.j.setItem("showDistantNametags", mk.showDistantNametags), void 0 !== mk.enabledDebug … [truncated]
```

#### 48. `bundles/bloxd.io/main.js` (Changed code · before: `L516` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L516) · [Before (L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L516)

```diff
-               return im() ? Qm.clientEscMenuOptions.antiAliasing : null !== (mE = (0, LE.b)(EE)) && void 0 !== mE ? mE : (0, LE.f)()
+               return um() ? Tm.clientEscMenuOptions.antiAliasing : null !== (mk = (0, nk.c)(kk)) && void 0 !== mk ? mk : (0, nk.g)()
```

#### 49. `bundles/bloxd.io/main.js` (Changed code · before: `L519` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L519) · [Before (L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L519)

```diff
-               (0, LE.c)(EE);
+               (0, nk.d)(kk);
```

#### 50. `bundles/bloxd.io/main.js` (Changed code · before: `L521` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L521) · [Before (L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L521)

```diff
-               if (im() || (XE = null !== mE && void 0 !== mE ? mE : (0, LE.f)()), XE !== Qm.clientEscMenuOptions.antiAliasing) {
+               if (um() || (Gk = null !== mk && void 0 !== mk ? mk : (0, nk.g)()), Gk !== Tm.clientEscMenuOptions.antiAliasing) {
```

#### 51. `bundles/bloxd.io/main.js` (Changed code · before: `L544` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L544) · [Before (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L544)

```diff
-               let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, PE.k)(),
+               let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, gk.n)(),
```

#### 52. `bundles/bloxd.io/main.js` (Changed code · before: `L547-L548` → after: `L547-L548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L547-L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L547-L548) · [Before (L547-L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L547-L548)

```diff
-               const uE = (0, PE.y)(EE, mE, XE);
-               return (0, PE.E)() && !0 === lE.f.getItem(OE.Sc) && (lE.f.removeItem(OE.Sc), (0, JE.c)()), uE
+               const Qk = (0, gk.B)(kk, mk, Gk);
+               return (0, gk.H)() && !0 === xk.j.getItem(hk.Gc) && (xk.j.removeItem(hk.Gc), (0, pk.d)()), Qk
```

#### 53. `bundles/bloxd.io/main.js` (Changed code · before: `L551` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L551) · [Before (L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L551)

```diff
-               (0, oE.d)(EE) && (0, PE.E)() && zm && Qm.clientEscMenuOptions.useWebGpu && (hm = bm(), this.setEscMenuOptionsUnstored({
+               (0, lk.e)(kk) && (0, gk.H)() && Im && Tm.clientEscMenuOptions.useWebGpu && (Lm = Rm(), this.setEscMenuOptionsUnstored({
```

#### 54. `bundles/bloxd.io/main.js` (Changed code · before: `L556` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L556) · [Before (L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L556)

```diff
-               return (0, PE.P)() || null !== Hm() || (0, eE.d)() || (0, ME.d)()
+               return (0, gk.Q)() || null !== Pm() || (0, Xk.b)() || (0, ek.e)()
```

#### 55. `bundles/bloxd.io/main.js` (Changed code · before: `L559` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L559) · [Before (L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L559)

```diff
-               return (0, PE.E)()
+               return (0, gk.H)()
```

#### 56. `bundles/bloxd.io/main.js` (Changed code · before: `L562` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L562) · [Before (L562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L562)

```diff
-               return zm ? hm : null
+               return Im ? Lm : null
```

#### 57. `bundles/bloxd.io/main.js` (Changed code · before: `L565` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L565) · [Before (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L565)

```diff
-               !0 === lE.f.getItem(TE.K) && (0, cE.hasUsableWebGpuAdapter)()
+               !0 === xk.j.getItem(qk.L) && (0, Mk.hasUsableWebGpuAdapter)()
```

#### 58. `bundles/bloxd.io/main.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L611) · [Before (L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L611)

```diff
-             d: () => UE,
+             c: () => Hk,
```

#### 59. `bundles/bloxd.io/main.js` (Changed code · before: `L613-L615` → after: `L613-L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L613-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L613-L615) · [Before (L613-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L613-L615)

```diff
-             j: () => CE,
-             n: () => qE,
-             q: () => IE
+             h: () => Zk,
+             l: () => dk,
+             n: () => jk
```

#### 60. `bundles/bloxd.io/main.js` (Changed code · before: `L617` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L617) · [Before (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L617)

```diff
-           var uE = XE(42),
+           var Qk = Gk(34),
```

#### 61. `bundles/bloxd.io/main.js` (Changed code · before: `L627` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L627) · [Before (L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L627)

```diff
-               super(...arguments), this.YL = !1, this.dL = [], this.XM = {}
+               super(...arguments), this.BX = !1, this.FX = [], this.jU = {}
```

#### 62. `bundles/bloxd.io/main.js` (Changed code · before: `L631` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L631) · [Before (L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L631)

```diff
-               this.YL || !XE ? this.emit(EE, mE) : this.dL.push({
+               this.BX || !Gk ? this.emit(kk, mk) : this.FX.push({
```

#### 63. `bundles/bloxd.io/main.js` (Changed code · before: `L638-L639` → after: `L638-L639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L638-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L638-L639) · [Before (L638-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L638-L639)

```diff
-               const uE = this.YM(EE, mE);
-               return this.on(EE, uE), this.XM[EE] = (null !== (XE = this.XM[EE]) && void 0 !== XE ? XE : 0) + 1, {
+               const Qk = this.pU(kk, mk);
+               return this.on(kk, Qk), this.jU[kk] = (null !== (Gk = this.jU[kk]) && void 0 !== Gk ? Gk : 0) + 1, {
```

#### 64. `bundles/bloxd.io/main.js` (Changed code · before: `L648` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L648) · [Before (L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L648)

```diff
-               const XE = this.YM(EE, mE);
+               const Gk = this.pU(kk, mk);
```

#### 65. `bundles/bloxd.io/main.js` (Changed code · before: `L657-L658` → after: `L657-L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L657-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L657-L658) · [Before (L657-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L657-L658)

```diff
-                 XE = this.XM[mE];
-               XE > 1 ? this.XM[mE] = XE - 1 : 1 === XE && delete this.XM[mE]
+                 Gk = this.jU[mk];
+               Gk > 1 ? this.jU[mk] = Gk - 1 : 1 === Gk && delete this.jU[mk]
```

#### 66. `bundles/bloxd.io/main.js` (Changed code · before: `L665` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L665) · [Before (L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L665)

```diff
-                   console.error(`Error in PubSub listener for event ${EE}:`, uE)
+                   console.error(`Error in PubSub listener for event ${kk}:`, Qk)
```

#### 67. `bundles/bloxd.io/main.js` (Changed code · before: `L670` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L670) · [Before (L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L670)

```diff
-               this.YL = EE, EE && (this.dL.forEach((EE => {
+               this.BX = kk, kk && (this.FX.forEach((kk => {
```

#### 68. `bundles/bloxd.io/main.js` (Changed code · before: `L675-L676` → after: `L675-L676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L675-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L675-L676) · [Before (L675-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L675-L676)

```diff
-                 this.DI(mE, XE)
-               })), this.dL = [])
+                 this.Ij(mk, Gk)
+               })), this.FX = [])
```

#### 69. `bundles/bloxd.io/main.js` (Changed code · before: `L679` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L679) · [Before (L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L679)

```diff
-               this.dL = []
+               this.FX = []
```

#### 70. `bundles/bloxd.io/main.js` (Changed code · before: `L685` → after: `L685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L685) · [Before (L685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L685)

```diff
-             qE.qP(!0)
+             dk.IU(!0)
```

#### 71. `bundles/bloxd.io/main.js` (Changed code · before: `L694` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L694) · [Before (L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L694)

```diff
-         }, , , , , , , , , EE => {
+         }, , , , , , , kk => {
```

#### 72. `bundles/bloxd.io/main.js` (Changed code · before: `L701` → after: `L701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L701) · [Before (L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L701)

```diff
-             this.eI = EE, this.context = mE, this.once = XE || !1
+             this.wj = kk, this.context = mk, this.once = Gk || !1
```

#### 73. `bundles/bloxd.io/main.js` (Changed code · before: `L707-L708` → after: `L707-L708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L707-L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L707-L708) · [Before (L707-L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L707-L708)

```diff
-               DE = XE ? XE + mE : mE;
-             return EE._events[DE] ? EE._events[DE].eI ? EE._events[DE] = [EE._events[DE], UE] : EE._events[DE].push(UE) : (EE._events[DE] = UE, EE._eventsCount++), EE
+               Jk = Gk ? Gk + mk : mk;
+             return kk._events[Jk] ? kk._events[Jk].wj ? kk._events[Jk] = [kk._events[Jk], Hk] : kk._events[Jk].push(Hk) : (kk._events[Jk] = Hk, kk._eventsCount++), kk
```

#### 74. `bundles/bloxd.io/main.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L712) · [Before (L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L712)

```diff
-             0 === --EE._eventsCount ? EE._events = new uE : delete EE._events[mE]
+             0 === --kk._eventsCount ? kk._events = new Qk : delete kk._events[mk]
```

#### 75. `bundles/bloxd.io/main.js` (Changed code · before: `L724` → after: `L724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L724) · [Before (L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L724)

```diff
-             var mE = XE ? XE + EE : EE,
+             var mk = Gk ? Gk + kk : kk,
```

#### 76. `bundles/bloxd.io/main.js` (Changed code · before: `L727-L728` → after: `L727-L728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L727-L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L727-L728) · [Before (L727-L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L727-L728)

```diff
-             if (uE.eI) return [uE.eI];
-             for (var OE = 0, pE = uE.length, lE = new Array(pE); OE < pE; OE++) lE[OE] = uE[OE].eI;
+             if (Qk.wj) return [Qk.wj];
+             for (var hk = 0, ck = Qk.length, xk = new Array(ck); hk < ck; hk++) xk[hk] = Qk[hk].wj;
```

#### 77. `bundles/bloxd.io/main.js` (Changed code · before: `L731` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L731) · [Before (L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L731)

```diff
-             var mE = XE ? XE + EE : EE,
+             var mk = Gk ? Gk + kk : kk,
```

#### 78. `bundles/bloxd.io/main.js` (Changed code · before: `L733` → after: `L733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L733) · [Before (L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L733)

```diff
-             return uE ? uE.eI ? 1 : uE.length : 0
+             return Qk ? Qk.wj ? 1 : Qk.length : 0
```

#### 79. `bundles/bloxd.io/main.js` (Changed code · before: `L735` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L735) · [Before (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L735)

```diff
-             var UE = XE ? XE + EE : EE;
+             var Hk = Gk ? Gk + kk : kk;
```

#### 80. `bundles/bloxd.io/main.js` (Changed code · before: `L739-L740` → after: `L739-L740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L739-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L739-L740) · [Before (L739-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L739-L740)

```diff
-             if (CE.eI) {
-               switch (CE.once && this.removeListener(EE, CE.eI, void 0, !0), IE) {
+             if (Zk.wj) {
+               switch (Zk.once && this.removeListener(kk, Zk.wj, void 0, !0), jk) {
```

#### 81. `bundles/bloxd.io/main.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L742) · [Before (L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L742)

```diff
-                   return CE.eI.call(CE.context), !0;
+                   return Zk.wj.call(Zk.context), !0;
```

#### 82. `bundles/bloxd.io/main.js` (Changed code · before: `L744` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L744) · [Before (L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L744)

```diff
-                   return CE.eI.call(CE.context, mE), !0;
+                   return Zk.wj.call(Zk.context, mk), !0;
```

#### 83. `bundles/bloxd.io/main.js` (Changed code · before: `L746` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L746) · [Before (L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L746)

```diff
-                   return CE.eI.call(CE.context, mE, uE), !0;
+                   return Zk.wj.call(Zk.context, mk, Qk), !0;
```

#### 84. `bundles/bloxd.io/main.js` (Changed code · before: `L748` → after: `L748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L748) · [Before (L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L748)

```diff
-                   return CE.eI.call(CE.context, mE, uE, OE), !0;
+                   return Zk.wj.call(Zk.context, mk, Qk, hk), !0;
```

#### 85. `bundles/bloxd.io/main.js` (Changed code · before: `L750` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L750) · [Before (L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L750)

```diff
-                   return CE.eI.call(CE.context, mE, uE, OE, pE), !0;
+                   return Zk.wj.call(Zk.context, mk, Qk, hk, ck), !0;
```

#### 86. `bundles/bloxd.io/main.js` (Changed code · before: `L752` → after: `L752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L752) · [Before (L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L752)

```diff
-                   return CE.eI.call(CE.context, mE, uE, OE, pE, lE), !0
+                   return Zk.wj.call(Zk.context, mk, Qk, hk, ck, xk), !0
```

#### 87. `bundles/bloxd.io/main.js` (Changed code · before: `L755` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L755) · [Before (L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L755)

```diff
-               CE.eI.apply(CE.context, DE)
+               Zk.wj.apply(Zk.context, Jk)
```

#### 88. `bundles/bloxd.io/main.js` (Changed code · before: `L758` → after: `L758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L758) · [Before (L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L758)

```diff
-               for (qE = 0; qE < LE; qE++) switch (CE[qE].once && this.removeListener(EE, CE[qE].eI, void 0, !0), IE) {
+               for (dk = 0; dk < nk; dk++) switch (Zk[dk].once && this.removeListener(kk, Zk[dk].wj, void 0, !0), jk) {
```

#### 89. `bundles/bloxd.io/main.js` (Changed code · before: `L760` → after: `L760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L760) · [Before (L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L760)

```diff
-                   CE[qE].eI.call(CE[qE].context);
+                   Zk[dk].wj.call(Zk[dk].context);
```

#### 90. `bundles/bloxd.io/main.js` (Changed code · before: `L763` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L763) · [Before (L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L763)

```diff
-                   CE[qE].eI.call(CE[qE].context, mE);
+                   Zk[dk].wj.call(Zk[dk].context, mk);
```

#### 91. `bundles/bloxd.io/main.js` (Changed code · before: `L766` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L766) · [Before (L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L766)

```diff
-                   CE[qE].eI.call(CE[qE].context, mE, uE);
+                   Zk[dk].wj.call(Zk[dk].context, mk, Qk);
```

#### 92. `bundles/bloxd.io/main.js` (Changed code · before: `L769` → after: `L769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L769) · [Before (L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L769)

```diff
-                   CE[qE].eI.call(CE[qE].context, mE, uE, OE);
+                   Zk[dk].wj.call(Zk[dk].context, mk, Qk, hk);
```

#### 93. `bundles/bloxd.io/main.js` (Changed code · before: `L774` → after: `L774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L774) · [Before (L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L774)

```diff
-                   CE[qE].eI.apply(CE[qE].context, DE)
+                   Zk[dk].wj.apply(Zk[dk].context, Jk)
```

#### 94. `bundles/bloxd.io/main.js` (Changed code · before: `L783` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L783) · [Before (L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L783)

```diff
-             var pE = XE ? XE + EE : EE;
+             var ck = Gk ? Gk + kk : kk;
```

#### 95. `bundles/bloxd.io/main.js` (Changed code · before: `L787` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L787) · [Before (L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L787)

```diff
-             if (UE.eI) UE.eI !== mE || OE && !UE.once || uE && UE.context !== uE || lE(this, pE);
+             if (Hk.wj) Hk.wj !== mk || hk && !Hk.once || Qk && Hk.context !== Qk || xk(this, ck);
```

#### 96. `bundles/bloxd.io/main.js` (Changed code · before: `L789-L790` → after: `L789-L790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L789-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L789-L790) · [Before (L789-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L789-L790)

```diff
-               for (var DE = 0, qE = [], CE = UE.length; DE < CE; DE++)(UE[DE].eI !== mE || OE && !UE[DE].once || uE && UE[DE].context !== uE) && qE.push(UE[DE]);
-               qE.length ? this._events[pE] = 1 === qE.length ? qE[0] : qE : lE(this, pE)
+               for (var Jk = 0, dk = [], Zk = Hk.length; Jk < Zk; Jk++)(Hk[Jk].wj !== mk || hk && !Hk[Jk].once || Qk && Hk[Jk].context !== Qk) && dk.push(Hk[Jk]);
+               dk.length ? this._events[ck] = 1 === dk.length ? dk[0] : dk : xk(this, ck)
```

#### 97. `bundles/bloxd.io/main.js` (Changed code · before: `L793` → after: `L793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L793) · [Before (L793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L793)

```diff
-           }, UE.prototype.qc = function(EE) {
+           }, Hk.prototype.PM = function(kk) {
```

#### 98. `bundles/bloxd.io/main.js` (Changed code · before: `L795` → after: `L795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L795) · [Before (L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L795)

```diff
-             return EE ? (mE = XE ? XE + EE : EE, this._events[mE] && lE(this, mE)) : (this._events = new uE, this._eventsCount = 0), this
+             return kk ? (mk = Gk ? Gk + kk : kk, this._events[mk] && xk(this, mk)) : (this._events = new Qk, this._eventsCount = 0), this
```

#### 99. `bundles/bloxd.io/main.js` (Changed code · before: `L797` → after: `L797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L797) · [Before (L797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L797)

```diff
-         }, , , , , , , , , (EE, mE, XE) => {
+         }, , , , , (kk, mk, Gk) => {
```

#### 100. `bundles/bloxd.io/main.js` (Changed code · before: `L803-L805` → after: `L802-L805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L802-L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L802-L805) · [Before (L803-L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L803-L805)

```diff
-             n: () => hE,
-             k: () => jE,
-             o: () => oE
+             l: () => Rk,
+             q: () => Lk,
+             o: () => ik,
+             t: () => lk
```

#### 101. `bundles/bloxd.io/main.js` (Changed code · before: `L807` → after: `L807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L807) · [Before (L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L807)

```diff
-           var uE = XE(57),
+           var Qk = Gk(42),
```

#### 102. `bundles/bloxd.io/main.js` (Changed code · before: `L809` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L809) · [Before (L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L809)

```diff
-             pE = XE(59),
+             ck = Gk(50),
```

#### 103. `bundles/bloxd.io/main.js` (Changed code · before: `L811-L812` → after: `L811-L812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L811-L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L811-L812) · [Before (L811-L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L811-L812)

```diff
-             UE = XE(64),
-             DE = XE(69);
+             Hk = Gk(54),
+             Jk = Gk(60);
```

#### 104. `bundles/bloxd.io/main.js` (Changed code · before: `L863` → after: `L863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L863) · [Before (L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L863)

```diff
-                   mE.push(`${XE}:${uE.join("/")}`)
+                   mk.push(`${Gk}:${Qk.join("/")}`)
```

#### 105. `bundles/bloxd.io/main.js` (Changed code · before: `L867` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L867) · [Before (L867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L867)

```diff
-               null === mE || mE.length > 3e3 ? console.warn("Key bindings not kept after reload: " + (null === mE ? "a key name the bindings cookie can't hold" : `${mE.length} characters, over 3000`)) : "" === mE ? this.cookies.removeItem(qE, {
+               null === mk || mk.length > 3e3 ? console.warn("Key bindings not kept after reload: " + (null === mk ? "a key name the bindings cookie can't hold" : `${mk.length} characters, over 3000`)) : "" === mk ? this.cookies.removeItem(dk, {
```

#### 106. `bundles/bloxd.io/main.js` (Changed code · before: `L877` → after: `L877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L877) · [Before (L877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L877)

```diff
-               return `bloxd-${EE}`
+               return `bloxd-${kk}`
```

#### 107. `bundles/bloxd.io/main.js` (Changed code · before: `L905` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L905) · [Before (L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L905)

```diff
-                   ...XE ? PE : AE,
+                   ...Gk ? gk : Uk,
```

#### 108. `bundles/bloxd.io/main.js` (Changed code · before: `L917` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L917) · [Before (L917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L917)

```diff
-                 return console.error("Caught error", XE, "when attempting to read from cookies. Some parts of bloxd may not work as intended. Please enable cookies in your browser settings."), null !== (mE = this._cachedVals[EE]) && void 0 !== mE ? mE : null
+                 return console.error("Caught error", Gk, "when attempting to read from cookies. Some parts of bloxd may not work as intended. Please enable cookies in your browser settings."), null !== (mk = this._cachedVals[kk]) && void 0 !== mk ? mk : null
```

#### 109. `bundles/bloxd.io/main.js` (Changed code · before: `L926` → after: `L926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L926) · [Before (L926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L926)

```diff
-                 lE().remove(EE, mE ? PE : AE)
+                 xk().remove(kk, mk ? gk : Uk)
```

#### 110. `bundles/bloxd.io/main.js` (Changed code · before: `L959` → after: `L959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L959) · [Before (L959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L959)

```diff
-                 return console.error("Caught error", OE, "when attempting to read from localStorage. Some parts of bloxd may not work as intended. Please use a browser that supports localStorage (some browsers such as Brave do not). Also try playing bloxd in a normal tab instead  … [truncated]
+                 return console.error("Caught error", hk, "when attempting to read from localStorage. Some parts of bloxd may not work as intended. Please use a browser that supports localStorage (some browsers such as Brave do not). Also try playing bloxd in a normal tab instead  … [truncated]
```

#### 111. `bundles/bloxd.io/main.js` (Changed code · before: `L991` → after: `L991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L991) · [Before (L991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L991)

```diff
-                 return console.error("Caught error", XE, "when attempting to read from sessionStorage."), null !== (mE = this._cachedVals[EE]) && void 0 !== mE ? mE : null
+                 return console.error("Caught error", Gk, "when attempting to read from sessionStorage."), null !== (mk = this._cachedVals[kk]) && void 0 !== mk ? mk : null
```

#### 112. `bundles/bloxd.io/main.js` (Changed code · before: `L1018` → after: `L1018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L1018) · [Before (L1018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L1018)

```diff
-                 return null !== (uE = this._cachedVals[EE]) && void 0 !== uE ? uE : null
+                 return null !== (Qk = this._cachedVals[kk]) && void 0 !== Qk ? Qk : null
```

#### 113. `bundles/bloxd.io/main.js` (Changed code · before: `L1040` → after: `L1040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L1040) · [Before (L1040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L1040)

```diff
-                   for (let uE, OE, pE = 0, lE = 0; OE = EE.charAt(lE++); ~OE && (uE = pE % 4 ? 64 * uE + OE : OE, pE++ % 4) ? mE += String.fromCharCode(255 & uE >> (-2 * pE & 6)) : 0) OE = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(OE);
+                   for (let Qk, hk, ck = 0, xk = 0; hk = kk.charAt(xk++); ~hk && (Qk = ck % 4 ? 64 * Qk + hk : hk, ck++ % 4) ? mk += String.fromCharCode(255 & Qk >> (-2 * ck & 6)) : 0) hk = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(hk);
```

#### 114. `bundles/bloxd.io/main.js` (Changed code · before: `L1047` → after: `L1047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L1047) · [Before (L1047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L1047)

```diff
-               return lE ? OE = lE : (OE = zE.FZAkcO(OE), EE[pE] = OE), OE
+               return xk ? hk = xk : (hk = Ik.FZAkcO(hk), kk[ck] = hk), hk
```

#### 115. `bundles/bloxd.io/main.js` (Changed code · before: `L1094` → after: `L1094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L1094) · [Before (L1094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L1094)

```diff
-         }, , , , , , (EE, mE, XE) => {
+         }, , , (kk, mk, Gk) => {
```

#### 116. `bundles/bloxd.io/main.js` (Changed code · before: `L1226` → after: `L1226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L1226) · [Before (L1226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L1226)

```diff
-                 return EE instanceof this ? EE : pE.resolve(new this(OE), EE)
+                 return kk instanceof this ? kk : ck.resolve(new this(hk), kk)
```

#### 117. `bundles/bloxd.io/main.js` (Changed code · before: `L1275` → after: `L1275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L1275) · [Before (L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L1275)

```diff
-                 return this.state !== DE ? IE(XE, this.state === UE ? EE : mE, this.outcome) : this.queue.push(new CE(XE, EE, mE)), XE
+                 return this.state !== Jk ? jk(Gk, this.state === Hk ? kk : mk, this.outcome) : this.queue.push(new Zk(Gk, kk, mk)), Gk
```

#### 118. `bundles/bloxd.io/main.js` (Changed code · before: `L1648` → after: `L1648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L1648) · [Before (L1648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L1648)

```diff
-                       return EE ? mE : sE(mE)
+                       return kk ? mk : uk(mk)
```

#### 119. `bundles/bloxd.io/main.js` (Changed code · before: `L1924` → after: `L1924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L1924) · [Before (L1924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L1924)

```diff
-                   EE instanceof ArrayBuffer ? (uE = EE, OE += Xm) : (uE = EE.buffer, "[object Int8Array]" === XE ? OE += Om : "[object Uint8Array]" === XE ? OE += pm : "[object Uint8ClampedArray]" === XE ? OE += lm : "[object Int16Array]" === XE ? OE += Um : "[object Uint16Array] … [truncated]
+                   kk instanceof ArrayBuffer ? (Qk = kk, hk += Qm) : (Qk = kk.buffer, "[object Int8Array]" === Gk ? hk += cm : "[object Uint8Array]" === Gk ? hk += xm : "[object Uint8ClampedArray]" === Gk ? hk += Hm : "[object Int16Array]" === Gk ? hk += Jm : "[object Uint16Array] … [truncated]
```

#### 120. `bundles/bloxd.io/main.js` (Changed code · before: `L1948` → after: `L1948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L1948) · [Before (L1948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L1948)

```diff
-                   case Xm:
+                   case Qm:
```

#### 121. `bundles/bloxd.io/main.js` (Changed code · before: `L1950` → after: `L1950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L1950) · [Before (L1950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L1950)

```diff
-                   case um:
+                   case hm:
```

#### 122. `bundles/bloxd.io/main.js` (Changed code · before: `L1954` → after: `L1954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L1954) · [Before (L1954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L1954)

```diff
-                   case Om:
+                   case cm:
```

#### 123. `bundles/bloxd.io/main.js` (Changed code · before: `L1956` → after: `L1956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L1956) · [Before (L1956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L1956)

```diff
-                   case pm:
+                   case xm:
```

#### 124. `bundles/bloxd.io/main.js` (Changed code · before: `L1958` → after: `L1958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L1958) · [Before (L1958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L1958)

```diff
-                   case lm:
+                   case Hm:
```

#### 125. `bundles/bloxd.io/main.js` (Changed code · before: `L1960` → after: `L1960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L1960) · [Before (L1960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L1960)

```diff
-                   case Um:
+                   case Jm:
```

#### 126. `bundles/bloxd.io/main.js` (Changed code · before: `L1962` → after: `L1962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L1962) · [Before (L1962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L1962)

```diff
-                   case qm:
+                   case Zm:
```

#### 127. `bundles/bloxd.io/main.js` (Changed code · before: `L1964` → after: `L1964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L1964) · [Before (L1964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L1964)

```diff
-                   case Dm:
+                   case dm:
```

#### 128. `bundles/bloxd.io/main.js` (Changed code · before: `L1966` → after: `L1966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L1966) · [Before (L1966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L1966)

```diff
-                   case Cm:
+                   case jm:
```

#### 129. `bundles/bloxd.io/main.js` (Changed code · before: `L1968` → after: `L1968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L1968) · [Before (L1968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L1968)

```diff
-                   case Im:
+                   case Mm:
```

#### 130. `bundles/bloxd.io/main.js` (Changed code · before: `L1970` → after: `L1970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L1970) · [Before (L1970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L1970)

```diff
-                   case cm:
+                   case nm:
```

#### 131. `bundles/bloxd.io/main.js` (Changed code · before: `L2008` → after: `L2008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L2008) · [Before (L2008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L2008)

```diff
-                 return XE.qJ = Jm, OE
+                 return Gk.WU = qm, hk
```

#### 132. `bundles/bloxd.io/main.js` (Changed code · before: `L2030` → after: `L2030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L2030) · [Before (L2030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L2030)

```diff
-                         uE && (uE = OE.qJ.deserialize(uE)), mE(uE)
+                         Qk && (Qk = hk.WU.deserialize(Qk)), mk(Qk)
```

#### 133. `bundles/bloxd.io/main.js` (Changed code · before: `L2050` → after: `L2050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L2050) · [Before (L2050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L2050)

```diff
-                             if (qE && (qE = OE.qJ.deserialize(qE)), void 0 !== (qE = EE(qE, DE.key, UE + 1))) return void mE(qE)
+                             if (dk && (dk = hk.WU.deserialize(dk)), void 0 !== (dk = kk(dk, Jk.key, Hk + 1))) return void mk(dk)
```

#### 134. `bundles/bloxd.io/main.js` (Changed code · before: `L2070` → after: `L2070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L2070) · [Before (L2070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L2070)

```diff
-                     DE.qJ.serialize(mE, (function(mE, qE) {
+                     Jk.WU.serialize(mk, (function(mk, dk) {
```

#### 135. `bundles/bloxd.io/main.js` (Changed code · before: `L2281` → after: `L2281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L2281) · [Before (L2281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L2281)

```diff
-                 return XE.keyPrefix = Wm(EE, mE._defaultConfig), Nm() ? (mE._dbInfo = XE, XE.qJ = Jm, qE.resolve()) : qE.reject()
+                 return Gk.keyPrefix = Km(kk, mk._defaultConfig), tm() ? (mk._dbInfo = Gk, Gk.WU = qm, dk.resolve()) : dk.reject()
```

#### 136. `bundles/bloxd.io/main.js` (Changed code · before: `L2301` → after: `L2301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L2301) · [Before (L2301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L2301)

```diff
-                   return uE && (uE = mE.qJ.deserialize(uE)), uE
+                   return Qk && (Qk = mk.WU.deserialize(Qk)), Qk
```

#### 137. `bundles/bloxd.io/main.js` (Changed code · before: `L2313` → after: `L2313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L2313) · [Before (L2313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L2313)

```diff
-                         if (qE && (qE = mE.qJ.deserialize(qE)), void 0 !== (qE = EE(qE, DE.substring(OE), lE++))) return qE
+                         if (dk && (dk = mk.WU.deserialize(dk)), void 0 !== (dk = kk(dk, Jk.substring(hk), xk++))) return dk
```

#### 138. `bundles/bloxd.io/main.js` (Changed code · before: `L2371` → after: `L2371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L2371) · [Before (L2371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L2371)

```diff
-                     lE.qJ.serialize(mE, (function(mE, uE) {
+                     xk.WU.serialize(mk, (function(mk, Qk) {
```

#### 139. `bundles/bloxd.io/main.js` (Changed code · before: `L2591` → after: `L2591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L2591) · [Before (L2591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L2591)

```diff
-         }, , (EE, mE, XE) => {
+         }, , , , , , , , (kk, mk, Gk) => {
```

#### 140. `bundles/bloxd.io/main.js` (Changed code · before: `L2660` → after: `L2660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L2660) · [Before (L2660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L2660)

```diff
-         }, , , , , (EE, mE, XE) => {
+         }, , , , (kk, mk, Gk) => {
```

#### 141. `bundles/bloxd.io/main.js` (Changed code · before: `L2662` → after: `L2662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L2662) · [Before (L2662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L2662)

```diff
-             d: () => OE,
+             c: () => hk,
```

#### 142. `bundles/bloxd.io/main.js` (Changed code · before: `L2735` → after: `L2735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L2735) · [Before (L2735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L2735)

```diff
-             return XE ? OE : EE
+             return Gk ? hk : kk
```

#### 143. `bundles/bloxd.io/main.js` (Changed code · before: `L2737` → after: `L2737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L2737) · [Before (L2737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L2737)

```diff
-         }, , , , , (EE, mE, XE) => {
+         }, , , , , , (kk, mk, Gk) => {
```

#### 144. `bundles/bloxd.io/main.js` (Changed code · before: `L2741-L2742` → after: `L2741-L2742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2741-L2742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L2741-L2742) · [Before (L2741-L2742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L2741-L2742)

```diff
-             g: () => pE,
-             h: () => uE
+             j: () => ck,
+             m: () => Qk
```

#### 145. `bundles/bloxd.io/main.js` (Changed code · before: `L2938` → after: `L2938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L2938) · [Before (L2938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L2938)

```diff
-         }, , , , , , , , (EE, mE, XE) => {
+         }, , , (kk, mk, Gk) => {
```

#### 146. `bundles/bloxd.io/main.js` (Changed code · before: `L2940` → after: `L2940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L2940) · [Before (L2940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L2940)

```diff
-             d: () => OE
+             b: () => hk
```

#### 147. `bundles/bloxd.io/main.js` (Changed code · before: `L2942` → after: `L2942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L2942) · [Before (L2942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L2942)

```diff
-           var uE = XE(51);
+           var Qk = Gk(39);
```

#### 148. `bundles/bloxd.io/main.js` (Changed code · before: `L2946` → after: `L2946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L2946) · [Before (L2946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L2946)

```diff
-             return null !== (EE = uE.f.getItem("soundVol")) && void 0 !== EE ? EE : .5
+             return null !== (kk = Qk.j.getItem("soundVol")) && void 0 !== kk ? kk : .5
```

#### 149. `bundles/bloxd.io/main.js` (Changed code · before: `L2948-L2951` → after: `L2948-L2951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2948-L2951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L2948-L2951) · [Before (L2948-L2951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L2948-L2951)

```diff
-         }, , , , , , , , , (EE, mE, XE) => {
-           EE.exports = XE(92)
-         }, , , , , , (EE, mE, XE) => {
-           var uE = XE(97),
+         }, , , , , (kk, mk, Gk) => {
+           kk.exports = Gk(75)
+         }, , , , , , , (kk, mk, Gk) => {
+           var Qk = Gk(84),
```

#### 150. `bundles/bloxd.io/main.js` (Changed code · before: `L3062-L3063` → after: `L3062-L3063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3062-L3063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L3062-L3063) · [Before (L3062-L3063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L3062-L3063)

```diff
-                   case OE:
-                   case pE:
+                   case hk:
+                   case ck:
```

#### 151. `bundles/bloxd.io/main.js` (Changed code · before: `L3084` → after: `L3084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L3084) · [Before (L3084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L3084)

```diff
-                   return null === EE || "object" !== typeof EE ? null : "function" === typeof(EE = cE && EE[cE] || EE["@@iterator"]) ? EE : null
+                   return null === kk || "object" !== typeof kk ? null : "function" === typeof(kk = Mk && kk[Mk] || kk["@@iterator"]) ? kk : null
```

#### 152. `bundles/bloxd.io/main.js` (Changed code · before: `L3238` → after: `L3238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L3238) · [Before (L3238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L3238)

```diff
-         }, , , , , EE => {
+         }, , , , , , , , , kk => {
```

#### 153. `bundles/bloxd.io/main.js` (Changed code · before: `L3271` → after: `L3271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L3271) · [Before (L3271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L3271)

```diff
-         }, , , , , , , , (EE, mE, XE) => {
+         }, , , (kk, mk, Gk) => {
```

#### 154. `bundles/bloxd.io/main.js` (Changed code · before: `L3278-L3282` → after: `L3278-L3282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3278-L3282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L3278-L3282) · [Before (L3278-L3282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L3278-L3282)

```diff
-           }(), EE.exports = XE(109)
-         }, , , , (EE, mE, XE) => {
-           var uE = XE(86),
-             OE = XE(97),
-             pE = XE(118);
+           }(), kk.exports = Gk(93)
+         }, , , , , , (kk, mk, Gk) => {
+           var Qk = Gk(68),
+             hk = Gk(84),
+             ck = Gk(101);
```

#### 155. `bundles/bloxd.io/main.js` (Changed code · before: `L3369` → after: `L3369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L3369) · [Before (L3369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L3369)

```diff
-             }(mE) && (null === XE ? EE.removeAttribute(mE) : EE.setAttribute(mE, "" + XE)) : OE.mustUseProperty ? EE[OE.propertyName] = null === XE ? 3 !== OE.type && "" : XE : (mE = OE.attributeName, uE = OE.attributeNamespace, null === XE ? EE.removeAttribute(mE) : (XE = 3 ===  … [truncated]
+             }(mk) && (null === Gk ? kk.removeAttribute(mk) : kk.setAttribute(mk, "" + Gk)) : hk.mustUseProperty ? kk[hk.propertyName] = null === Gk ? 3 !== hk.type && "" : Gk : (mk = hk.attributeName, Qk = hk.attributeNamespace, null === Gk ? kk.removeAttribute(mk) : (Gk = 3 ===  … [truncated]
```

#### 156. `bundles/bloxd.io/main.js` (Changed code · before: `L3410` → after: `L3410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L3410) · [Before (L3410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L3410)

```diff
-             return null === EE || "object" !== typeof EE ? null : "function" === typeof(EE = GE && EE[GE] || EE["@@iterator"]) ? EE : null
+             return null === kk || "object" !== typeof kk ? null : "function" === typeof(kk = Nk && kk[Nk] || kk["@@iterator"]) ? kk : null
```

#### 157. `bundles/bloxd.io/main.js` (Changed code · before: `L3508` → after: `L3508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L3508) · [Before (L3508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L3508)

```diff
-               case hE:
+               case Lk:
```

#### 158. `bundles/bloxd.io/main.js` (Changed code · before: `L3510` → after: `L3510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L3510) · [Before (L3510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L3510)

```diff
-               case HE:
+               case Pk:
```

#### 159. `bundles/bloxd.io/main.js` (Changed code · before: `L3512` → after: `L3512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L3512) · [Before (L3512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L3512)

```diff
-               case zE:
+               case Ik:
```

#### 160. `bundles/bloxd.io/main.js` (Changed code · before: `L3514` → after: `L3514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L3514) · [Before (L3514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L3514)

```diff
-               case jE:
+               case ik:
```

#### 161. `bundles/bloxd.io/main.js` (Changed code · before: `L3516` → after: `L3516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L3516) · [Before (L3516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L3516)

```diff
-               case sE:
+               case uk:
```

#### 162. `bundles/bloxd.io/main.js` (Changed code · before: `L3518` → after: `L3518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L3518) · [Before (L3518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L3518)

```diff
-               case RE:
+               case Dk:
```

#### 163. `bundles/bloxd.io/main.js` (Changed code · before: `L3522` → after: `L3522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L3522) · [Before (L3522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L3522)

```diff
-               case SE:
+               case vk:
```

#### 164. `bundles/bloxd.io/main.js` (Changed code · before: `L3524` → after: `L3524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L3524) · [Before (L3524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L3524)

```diff
-               case QE:
+               case Tk:
```

#### 165. `bundles/bloxd.io/main.js` (Changed code · before: `L3526` → after: `L3526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L3526) · [Before (L3526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L3526)

```diff
-               case iE:
+               case Sk:
```

#### 166. `bundles/bloxd.io/main.js` (Changed code · before: `L3529` → after: `L3529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L3529) · [Before (L3529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L3529)

```diff
-               case BE:
+               case ak:
```

#### 167. `bundles/bloxd.io/main.js` (Changed code · before: `L3531` → after: `L3531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L3531) · [Before (L3531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L3531)

```diff
-               case KE:
+               case Ek:
```

#### 168. `bundles/bloxd.io/main.js` (Changed code · before: `L3533` → after: `L3533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L3533) · [Before (L3533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L3533)

```diff
-               case fE:
+               case wk:
```

#### 169. `bundles/bloxd.io/main.js` (Changed code · before: `L3617` → after: `L3617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L3617) · [Before (L3617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L3617)

```diff
-               checked: null != XE ? XE : EE._wrapperState.initialChecked
+               checked: null != Gk ? Gk : kk._wrapperState.initialChecked
```

#### 170. `bundles/bloxd.io/main.js` (Changed code · before: `L3917` → after: `L3917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L3917) · [Before (L3917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L3917)

```diff
-             EE: switch (mE) {
+             kk: switch (mk) {
```

#### 171. `bundles/bloxd.io/main.js` (Changed code · before: `L3983` → after: `L3983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L3983) · [Before (L3983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L3983)

```diff
-             return 3 === mE.tag ? XE : null
+             return 3 === mk.tag ? Gk : null
```

#### 172. `bundles/bloxd.io/main.js` (Changed code · before: `L4055` → after: `L4055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L4055) · [Before (L4055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L4055)

```diff
-                 return XE.stateNode.current === XE ? EE : mE
+                 return Gk.stateNode.current === Gk ? kk : mk
```

#### 173. `bundles/bloxd.io/main.js` (Changed code · before: `L4267` → after: `L4267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L4267) · [Before (L4267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L4267)

```diff
-             return 0 !== (EE = -1073741825 & EE.pendingLanes) ? EE : 1073741824 & EE ? 1073741824 : 0
+             return 0 !== (kk = -1073741825 & kk.pendingLanes) ? kk : 1073741824 & kk ? 1073741824 : 0
```

#### 174. `bundles/bloxd.io/main.js` (Changed code · before: `L4391` → after: `L4391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L4391) · [Before (L4391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L4391)

```diff
-             return qu = OE.slice(EE, 1 < mE ? 1 - mE : void 0)
+             return ZQ = hk.slice(kk, 1 < mk ? 1 - mk : void 0)
```

#### 175. `bundles/bloxd.io/main.js` (Changed code · before: `L4396` → after: `L4396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L4396) · [Before (L4396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L4396)

```diff
-             return "charCode" in EE ? 0 === (EE = EE.charCode) && 13 === mE && (EE = 13) : EE = mE, 10 === EE && (EE = 13), 32 <= EE || 13 === EE ? EE : 0
+             return "charCode" in kk ? 0 === (kk = kk.charCode) && 13 === mk && (kk = 13) : kk = mk, 10 === kk && (kk = 13), 32 <= kk || 13 === kk ? kk : 0
```

#### 176. `bundles/bloxd.io/main.js` (Changed code · before: `L4410` → after: `L4410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L4410) · [Before (L4410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L4410)

```diff
-               return this.isDefaultPrevented = (null != OE.defaultPrevented ? OE.defaultPrevented : !1 === OE.returnValue) ? cu : Lu, this.isPropagationStopped = Lu, this
+               return this.isDefaultPrevented = (null != hk.defaultPrevented ? hk.defaultPrevented : !1 === hk.returnValue) ? nQ : eQ, this.isPropagationStopped = eQ, this
```

#### 177. `bundles/bloxd.io/main.js` (Changed code · before: `L4770` → after: `L4770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L4770) · [Before (L4770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L4770)

```diff
-               EE: {
+               kk: {
```

#### 178. `bundles/bloxd.io/main.js` (Changed code · before: `L4812` → after: `L4812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L4812) · [Before (L4812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L4812)

```diff
-             var uE = XE.window === XE ? XE.document : 9 === XE.nodeType ? XE : XE.ownerDocument;
+             var Qk = Gk.window === Gk ? Gk.document : 9 === Gk.nodeType ? Gk : Gk.ownerDocument;
```

#### 179. `bundles/bloxd.io/main.js` (Changed code · before: `L4850` → after: `L4850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L4850) · [Before (L4850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L4850)

```diff
-               EE: {
+               kk: {
```

#### 180. `bundles/bloxd.io/main.js` (Changed code · before: `L4916` → after: `L4916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L4916) · [Before (L4916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L4916)

```diff
-             if (0 === (1 & mE) && 0 === (2 & mE) && null !== uE) EE: for (;;) {
+             if (0 === (1 & mk) && 0 === (2 & mk) && null !== Qk) kk: for (;;) {
```

#### 181. `bundles/bloxd.io/main.js` (Changed code · before: `L4950` → after: `L4950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L4950) · [Before (L4950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L4950)

```diff
-               EE: {
+               kk: {
```

#### 182. `bundles/bloxd.io/main.js` (Changed code · before: `L5000-L5002` → after: `L5000-L5002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5000-L5002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5000-L5002) · [Before (L5000-L5002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5000-L5002)

```diff
-                     case fX:
-                     case KX:
-                     case gX:
+                     case wG:
+                     case EG:
+                     case YG:
```

#### 183. `bundles/bloxd.io/main.js` (Changed code · before: `L5005` → after: `L5005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5005) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5005) · [Before (L5005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5005)

```diff
-                     case WX:
+                     case OG:
```

#### 184. `bundles/bloxd.io/main.js` (Changed code · before: `L5045-L5046` → after: `L5045-L5046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5045-L5046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5045-L5046) · [Before (L5045-L5046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5045-L5046)

```diff
-                 if (DE = "mouseout" === EE || "pointerout" === EE, (!(UE = "mouseover" === EE || "pointerover" === EE) || 0 !== (16 & mE) || !(qE = XE.relatedTarget || XE.fromElement) || !Lp(qE) && !qE[Ip]) && (DE || UE) && (UE = OE.window === OE ? OE : (UE = OE.ownerDocument) ?  … [truncated]
-                   if (CE = Hu, eE = "onMouseLeave", cE = "onMouseEnter", ME = "mouse", "pointerout" !== EE && "pointerover" !== EE || (CE = xu, eE = "onPointerLeave", cE = "onPointerEnter", ME = "pointer"), IE = null == DE ? UE : ep(DE), LE = null == qE ? UE : ep(qE), (UE = new C … [truncated]
+                 if (Jk = "mouseout" === kk || "pointerout" === kk, (!(Hk = "mouseover" === kk || "pointerover" === kk) || 0 !== (16 & mk) || !(dk = Gk.relatedTarget || Gk.fromElement) || !nc(dk) && !dk[jc]) && (Jk || Hk) && (Hk = hk.window === hk ? hk : (Hk = hk.ownerDocument) ?  … [truncated]
+                   if (Zk = PQ, Xk = "onMouseLeave", Mk = "onMouseEnter", ek = "mouse", "pointerout" !== kk && "pointerover" !== kk || (Zk = KQ, Xk = "onPointerLeave", Mk = "onPointerEnter", ek = "pointer"), jk = null == Jk ? Hk : Xc(Jk), nk = null == dk ? Hk : Xc(dk), (Hk = new Z … [truncated]
```

#### 185. `bundles/bloxd.io/main.js` (Changed code · before: `L5092` → after: `L5092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5092) · [Before (L5092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5092)

```diff
-                 if (nu) EE: {
+                 if (VQ) kk: {
```

#### 186. `bundles/bloxd.io/main.js` (Changed code · before: `L5110` → after: `L5110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5110) · [Before (L5110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5110)

```diff
-                 }), oE ? JE.data = oE : null !== (oE = au(XE)) && (JE.data = oE))), (oE = Yu ? function(EE, mE) {
+                 }), lk ? pk.data = lk : null !== (lk = sQ(Gk)) && (pk.data = lk))), (lk = AQ ? function(kk, mk) {
```

#### 187. `bundles/bloxd.io/main.js` (Changed code · before: `L5348` → after: `L5348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5348) · [Before (L5348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5348)

```diff
-             dp = void 0 !== wp ? wp : function() {},
+             fc = void 0 !== tc ? tc : function() {},
```

#### 188. `bundles/bloxd.io/main.js` (Changed code · before: `L5353` → after: `L5353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5353) · [Before (L5353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5353)

```diff
-             Xl = 1e4 > ml ? Gp : function() {
+             Gx = 1e4 > mx ? Bc : function() {
```

#### 189. `bundles/bloxd.io/main.js` (Changed code · before: `L5359` → after: `L5359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5359) · [Before (L5359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5359)

```diff
-               case np:
+               case Wc:
```

#### 190. `bundles/bloxd.io/main.js` (Changed code · before: `L5361` → after: `L5361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5361) · [Before (L5361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5361)

```diff
-               case Vp:
+               case Vc:
```

#### 191. `bundles/bloxd.io/main.js` (Changed code · before: `L5363` → after: `L5363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5363) · [Before (L5363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5363)

```diff
-               case Yp:
+               case zc:
```

#### 192. `bundles/bloxd.io/main.js` (Changed code · before: `L5365` → after: `L5365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5365) · [Before (L5365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5365)

```diff
-               case kp:
+               case Ac:
```

#### 193. `bundles/bloxd.io/main.js` (Changed code · before: `L5367` → after: `L5367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5367) · [Before (L5367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5367)

```diff
-               case rp:
+               case yc:
```

#### 194. `bundles/bloxd.io/main.js` (Changed code · before: `L5520` → after: `L5520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5520) · [Before (L5520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5520)

```diff
-               null === XE ? mE.next = mE : (mE.next = XE.next, XE.next = mE), EE.pending = mE
+               null === Gk ? mk.next = mk : (mk.next = Gk.next, Gk.next = mk), kk.pending = mk
```

#### 195. `bundles/bloxd.io/main.js` (Changed code · before: `L5540` → after: `L5540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5540) · [Before (L5540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5540)

```diff
-                   null === pE ? OE = pE = lE : pE = pE.next = lE, XE = XE.next
+                   null === ck ? hk = ck = xk : ck = ck.next = xk, Gk = Gk.next
```

#### 196. `bundles/bloxd.io/main.js` (Changed code · before: `L5542` → after: `L5542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5542) · [Before (L5542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5542)

```diff
-                 null === pE ? OE = pE = mE : pE = pE.next = mE
+                 null === ck ? hk = ck = mk : ck = ck.next = mk
```

#### 197. `bundles/bloxd.io/main.js` (Changed code · before: `L5552` → after: `L5552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5552) · [Before (L5552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5552)

```diff
-             null === (EE = XE.lastBaseUpdate) ? XE.firstBaseUpdate = mE : EE.next = mE, XE.lastBaseUpdate = mE
+             null === (kk = Gk.lastBaseUpdate) ? Gk.firstBaseUpdate = mk : kk.next = mk, Gk.lastBaseUpdate = mk
```

#### 198. `bundles/bloxd.io/main.js` (Changed code · before: `L5565` → after: `L5565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5565) · [Before (L5565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5565)

```diff
-               qE.next = null, null === UE ? lE = CE : UE.next = CE, UE = qE;
+               dk.next = null, null === Hk ? xk = Zk : Hk.next = Zk, Hk = dk;
```

#### 199. `bundles/bloxd.io/main.js` (Changed code · before: `L5569` → after: `L5569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5569) · [Before (L5569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5569)

```diff
-                 cE !== UE && (null === cE ? IE.firstBaseUpdate = CE : cE.next = CE, IE.lastBaseUpdate = qE)
+                 Mk !== Hk && (null === Mk ? jk.firstBaseUpdate = Zk : Mk.next = Zk, jk.lastBaseUpdate = dk)
```

#### 200. `bundles/bloxd.io/main.js` (Changed code · before: `L5585` → after: `L5585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5585) · [Before (L5585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5585)

```diff
-                   EE: {
+                   kk: {
```

#### 201. `bundles/bloxd.io/main.js` (Changed code · before: `L5638` → after: `L5638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5638) · [Before (L5638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5638)

```diff
-             XE = null === (XE = XE(uE, mE = EE.memoizedState)) || void 0 === XE ? mE : OE({}, mE, XE), EE.memoizedState = XE, 0 === EE.lanes && (EE.updateQueue.baseState = XE)
+             Gk = null === (Gk = Gk(Qk, mk = kk.memoizedState)) || void 0 === Gk ? mk : hk({}, mk, Gk), kk.memoizedState = Gk, 0 === kk.lanes && (kk.updateQueue.baseState = Gk)
```

#### 202. `bundles/bloxd.io/main.js` (Changed code · before: `L5675` → after: `L5675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5675) · [Before (L5675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5675)

```diff
-             return "object" === typeof pE && null !== pE ? pE = Jl(pE) : (OE = Sp(mE) ? zp : hp.current, pE = (uE = null !== (uE = mE.contextTypes) && void 0 !== uE) ? Qp(EE, OE) : Hp), mE = new mE(XE, pE), EE.memoizedState = null !== mE.state && void 0 !== mE.state ? mE.state :  … [truncated]
+             return "object" === typeof ck && null !== ck ? ck = px(ck) : (hk = Tc(mk) ? ic : Pc.current, ck = (Qk = null !== (Qk = mk.contextTypes) && void 0 !== Qk) ? Ic(kk, hk) : Rc), mk = new mk(Gk, ck), kk.memoizedState = null !== mk.state && void 0 !== mk.state ? mk.state :  … [truncated]
```

#### 203. `bundles/bloxd.io/main.js` (Changed code · before: `L5686` → after: `L5686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5686) · [Before (L5686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5686)

```diff
-             "object" === typeof pE && null !== pE ? OE.context = Jl(pE) : (pE = Sp(mE) ? zp : hp.current, OE.context = Qp(EE, pE)), zl(EE, XE, OE, uE), OE.state = EE.memoizedState, "function" === typeof(pE = mE.getDerivedStateFromProps) && (il(EE, mE, pE, XE), OE.state = EE.memoi … [truncated]
+             "object" === typeof ck && null !== ck ? hk.context = px(ck) : (ck = Tc(mk) ? ic : Pc.current, hk.context = Ic(kk, ck)), ix(kk, Gk, hk, Qk), hk.state = kk.memoizedState, "function" === typeof(ck = mk.getDerivedStateFromProps) && (vx(kk, mk, ck, Gk), hk.state = kk.memoi … [truncated]
```

#### 204. `bundles/bloxd.io/main.js` (Changed code · before: `L5738` → after: `L5738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5738) · [Before (L5738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5738)

```diff
-               return mE.index = uE, EE ? null !== (uE = mE.alternate) ? (uE = uE.index) < XE ? (mE.flags = 2, XE) : uE : (mE.flags = 2, XE) : XE
+               return mk.index = Qk, kk ? null !== (Qk = mk.alternate) ? (Qk = Qk.index) < Gk ? (mk.flags = 2, Gk) : Qk : (mk.flags = 2, Gk) : Gk
```

#### 205. `bundles/bloxd.io/main.js` (Changed code · before: `L5765` → after: `L5765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5765) · [Before (L5765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5765)

```diff
-                   case bE:
+                   case Rk:
```

#### 206. `bundles/bloxd.io/main.js` (Changed code · before: `L5767` → after: `L5767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5767) · [Before (L5767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5767)

```diff
-                   case HE:
+                   case Pk:
```

#### 207. `bundles/bloxd.io/main.js` (Changed code · before: `L5781` → after: `L5781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5781) · [Before (L5781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5781)

```diff
-                   case bE:
+                   case Rk:
```

#### 208. `bundles/bloxd.io/main.js` (Changed code · before: `L5783` → after: `L5783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5783) · [Before (L5783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5783)

```diff
-                   case HE:
+                   case Pk:
```

#### 209. `bundles/bloxd.io/main.js` (Changed code · before: `L5796-L5799` → after: `L5796-L5799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5796-L5799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5796-L5799) · [Before (L5796-L5799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5796-L5799)

```diff
-                   case bE:
-                     return EE = EE.get(null === uE.key ? XE : uE.key) || null, uE.type === hE ? IE(mE, EE, uE.props.children, OE, uE.key) : qE(mE, EE, uE, OE);
-                   case HE:
-                     return CE(mE, EE = EE.get(null === uE.key ? XE : uE.key) || null, uE, OE)
+                   case Rk:
+                     return kk = kk.get(null === Qk.key ? Gk : Qk.key) || null, Qk.type === Lk ? jk(mk, kk, Qk.props.children, hk, Qk.key) : dk(mk, kk, Qk, hk);
+                   case Pk:
+                     return Zk(mk, kk = kk.get(null === Qk.key ? Gk : Qk.key) || null, Qk, hk)
```

#### 210. `bundles/bloxd.io/main.js` (Changed code · before: `L5815` → after: `L5815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5815) · [Before (L5815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5815)

```diff
-                 EE && IE && null === PE.alternate && mE(OE, IE), lE = pE(PE, lE, eE), null === CE ? qE = PE : CE.sibling = PE, CE = PE, IE = AE
+                 kk && jk && null === gk.alternate && mk(hk, jk), xk = ck(gk, xk, Xk), null === Zk ? dk = gk : Zk.sibling = gk, Zk = gk, jk = Uk
```

#### 211. `bundles/bloxd.io/main.js` (Changed code · before: `L5819` → after: `L5819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5819) · [Before (L5819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5819)

```diff
-                 for (; eE < UE.length; eE++) null !== (IE = cE(OE, UE[eE], DE)) && (lE = pE(IE, lE, eE), null === CE ? qE = IE : CE.sibling = IE, CE = IE);
+                 for (; Xk < Hk.length; Xk++) null !== (jk = Mk(hk, Hk[Xk], Jk)) && (xk = ck(jk, xk, Xk), null === Zk ? dk = jk : Zk.sibling = jk, Zk = jk);
```

#### 212. `bundles/bloxd.io/main.js` (Changed code · before: `L5822` → after: `L5822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5822) · [Before (L5822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5822)

```diff
-               for (IE = uE(OE, IE); eE < UE.length; eE++) null !== (AE = ME(IE, OE, eE, UE[eE], DE)) && (EE && null !== AE.alternate && IE.delete(null === AE.key ? eE : AE.key), lE = pE(AE, lE, eE), null === CE ? qE = AE : CE.sibling = AE, CE = AE);
+               for (jk = Qk(hk, jk); Xk < Hk.length; Xk++) null !== (Uk = ek(jk, hk, Xk, Hk[Xk], Jk)) && (kk && null !== Uk.alternate && jk.delete(null === Uk.key ? Xk : Uk.key), xk = ck(Uk, xk, Xk), null === Zk ? dk = Uk : Zk.sibling = Uk, Zk = Uk);
```

#### 213. `bundles/bloxd.io/main.js` (Changed code · before: `L5839` → after: `L5839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5839) · [Before (L5839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5839)

```diff
-                 EE && eE && null === JE.alternate && mE(OE, eE), UE = pE(JE, UE, AE), null === IE ? CE = JE : IE.sibling = JE, IE = JE, eE = PE
+                 kk && Xk && null === pk.alternate && mk(hk, Xk), Hk = ck(pk, Hk, Uk), null === jk ? Zk = pk : jk.sibling = pk, jk = pk, Xk = gk
```

#### 214. `bundles/bloxd.io/main.js` (Changed code · before: `L5843` → after: `L5843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5843) · [Before (L5843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5843)

```diff
-                 for (; !oE.done; AE++, oE = DE.next()) null !== (oE = cE(OE, oE.value, qE)) && (UE = pE(oE, UE, AE), null === IE ? CE = oE : IE.sibling = oE, IE = oE);
+                 for (; !lk.done; Uk++, lk = Jk.next()) null !== (lk = Mk(hk, lk.value, dk)) && (Hk = ck(lk, Hk, Uk), null === jk ? Zk = lk : jk.sibling = lk, jk = lk);
```

#### 215. `bundles/bloxd.io/main.js` (Changed code · before: `L5846` → after: `L5846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5846) · [Before (L5846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5846)

```diff
-               for (eE = uE(OE, eE); !oE.done; AE++, oE = DE.next()) null !== (oE = ME(eE, OE, AE, oE.value, qE)) && (EE && null !== oE.alternate && eE.delete(null === oE.key ? AE : oE.key), UE = pE(oE, UE, AE), null === IE ? CE = oE : IE.sibling = oE, IE = oE);
+               for (Xk = Qk(hk, Xk); !lk.done; Uk++, lk = Jk.next()) null !== (lk = ek(Xk, hk, Uk, lk.value, dk)) && (kk && null !== lk.alternate && Xk.delete(null === lk.key ? Uk : lk.key), Hk = ck(lk, Hk, Uk), null === jk ? Zk = lk : jk.sibling = lk, jk = lk);
```

#### 216. `bundles/bloxd.io/main.js` (Changed code · before: `L5856-L5857` → after: `L5856-L5857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5856-L5857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5856-L5857) · [Before (L5856-L5857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5856-L5857)

```diff
-                 case bE:
-                   EE: {
+                 case Rk:
+                   kk: {
```

#### 217. `bundles/bloxd.io/main.js` (Changed code · before: `L5877-L5878` → after: `L5877-L5878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5877-L5878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L5877-L5878) · [Before (L5877-L5878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L5877-L5878)

```diff
-                 case HE:
-                   EE: {
+                 case Pk:
+                   kk: {
```

#### 218. `bundles/bloxd.io/main.js` (Changed code · before: `L6016` → after: `L6016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L6016) · [Before (L6016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L6016)

```diff
-               EE: {
+               kk: {
```

#### 219. `bundles/bloxd.io/main.js` (Changed code · before: `L6066` → after: `L6066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L6066) · [Before (L6066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L6066)

```diff
-             if (LU = pE, MU = mE, mE.memoizedState = null, mE.updateQueue = null, mE.lanes = 0, IU.current = null === EE || null === EE.memoizedState ? rU : ZU, EE = XE(uE, OE), oU) {
+             if (nH = ck, eH = mk, mk.memoizedState = null, mk.updateQueue = null, mk.lanes = 0, jH.current = null === kk || null === kk.memoizedState ? yH : FH, kk = Gk(Qk, hk), lH) {
```

#### 220. `bundles/bloxd.io/main.js` (Changed code · before: `L6085` → after: `L6085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L6085) · [Before (L6085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L6085)

```diff
-             return null === AU ? MU.memoizedState = AU = EE : AU = AU.next = EE, AU
+             return null === UH ? eH.memoizedState = UH = kk : UH = UH.next = kk, UH
```

#### 221. `bundles/bloxd.io/main.js` (Changed code · before: `L6103` → after: `L6103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L6103) · [Before (L6103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L6103)

```diff
-               }, null === AU ? MU.memoizedState = AU = EE : AU = AU.next = EE
+               }, null === UH ? eH.memoizedState = UH = kk : UH = UH.next = kk
```

#### 222. `bundles/bloxd.io/main.js` (Changed code · before: `L6152` → after: `L6152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L6152) · [Before (L6152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L6152)

```diff
-               null === DE ? pE = uE : DE.next = UE, oO(uE, mE.memoizedState) || (tU = !0), mE.memoizedState = uE, mE.baseState = pE, mE.baseQueue = DE, XE.lastRenderedState = uE
+               null === Jk ? ck = Qk : Jk.next = Hk, ph(Qk, mk.memoizedState) || (sH = !0), mk.memoizedState = Qk, mk.baseState = ck, mk.baseQueue = Jk, Gk.lastRenderedState = Qk
```

#### 223. `bundles/bloxd.io/main.js` (Changed code · before: `L6180` → after: `L6180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L6180) · [Before (L6180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L6180)

```diff
-             if (null !== OE ? EE = OE === uE : (EE = EE.mutableReadLanes, (EE = (LU & EE) === EE) && (mE._workInProgressVersionPrimary = uE, qU.push(mE))), EE) return XE(mE._source);
+             if (null !== hk ? kk = hk === Qk : (kk = kk.mutableReadLanes, (kk = (nH & kk) === kk) && (mk._workInProgressVersionPrimary = Qk, dH.push(mk))), kk) return Gk(mk._source);
```

#### 224. `bundles/bloxd.io/main.js` (Changed code · before: `L6262` → after: `L6262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L6262) · [Before (L6262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L6262)

```diff
-             }, MU.updateQueue = mE, mE.lastEffect = EE.next = EE) : null === (XE = mE.lastEffect) ? mE.lastEffect = EE.next = EE : (uE = XE.next, XE.next = EE, EE.next = uE, mE.lastEffect = EE), EE
+             }, eH.updateQueue = mk, mk.lastEffect = kk.next = kk) : null === (Gk = mk.lastEffect) ? mk.lastEffect = kk.next = kk : (Qk = Gk.next, Gk.next = kk, kk.next = Qk, mk.lastEffect = kk), kk
```

#### 225. `bundles/bloxd.io/main.js` (Changed code · before: `L6357` → after: `L6357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L6357) · [Before (L6357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L6357)

```diff
-             if (null === lE ? pE.next = pE : (pE.next = lE.next, lE.next = pE), mE.pending = pE, lE = EE.alternate, EE === MU || null !== lE && lE === MU) oU = PU = !0;
+             if (null === xk ? ck.next = ck : (ck.next = xk.next, xk.next = ck), mk.pending = ck, xk = kk.alternate, kk === eH || null !== xk && xk === eH) lH = gH = !0;
```

#### 226. `bundles/bloxd.io/main.js` (Changed code · before: `L6559` → after: `L6559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L6559) · [Before (L6559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L6559)

```diff
-             return lE = EE.child, 0 === (OE & pE) && (OE = lE.memoizedProps, (XE = null !== (XE = XE.compare) ? XE : TO)(OE, uE) && EE.ref === mE.ref) ? bD(EE, mE, pE) : (mE.flags |= 1, (EE = LC(lE, uE)).ref = mE.ref, EE.return = mE, mE.child = EE)
+             return xk = kk.child, 0 === (hk & ck) && (hk = xk.memoizedProps, (Gk = null !== (Gk = Gk.compare) ? Gk : Ch)(hk, Qk) && kk.ref === mk.ref) ? oJ(kk, mk, ck) : (mk.flags |= 1, (kk = eZ(xk, Qk)).ref = mk.ref, kk.return = mk, mk.child = kk)
```

#### 227. `bundles/bloxd.io/main.js` (Changed code · before: `L6579` → after: `L6579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L6579) · [Before (L6579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L6579)

```diff
-                 if (0 === (1073741824 & XE)) return EE = null !== pE ? pE.baseLanes | XE : XE, mE.lanes = mE.childLanes = 1073741824, mE.memoizedState = {
+                 if (0 === (1073741824 & Gk)) return kk = null !== ck ? ck.baseLanes | Gk : Gk, mk.lanes = mk.childLanes = 1073741824, mk.memoizedState = {
```

#### 228. `bundles/bloxd.io/main.js` (Changed code · before: `L6596` → after: `L6596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L6596) · [Before (L6596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L6596)

```diff
-             var pE = Sp(XE) ? zp : hp.current;
+             var ck = Tc(Gk) ? ic : Pc.current;
```

#### 229. `bundles/bloxd.io/main.js` (Changed code · before: `L6612` → after: `L6612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L6612) · [Before (L6612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L6612)

```diff
-               "object" === typeof qE && null !== qE ? qE = Jl(qE) : qE = Qp(mE, qE = Sp(XE) ? zp : hp.current);
+               "object" === typeof dk && null !== dk ? dk = px(dk) : dk = Ic(mk, dk = Tc(Gk) ? ic : Pc.current);
```

#### 230. `bundles/bloxd.io/main.js` (Changed code · before: `L6619` → after: `L6619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L6619) · [Before (L6619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L6619)

```diff
-               lE = mE.stateNode, bl(EE, mE), UE = mE.memoizedProps, qE = mE.type === mE.elementType ? UE : Cl(mE.type, UE), lE.props = qE, IE = mE.pendingProps, cE = lE.context, "object" === typeof(DE = XE.contextType) && null !== DE ? DE = Jl(DE) : DE = Qp(mE, DE = Sp(XE) ? zp : … [truncated]
+               xk = mk.stateNode, ox(kk, mk), Hk = mk.memoizedProps, dk = mk.type === mk.elementType ? Hk : Zx(mk.type, Hk), xk.props = dk, jk = mk.pendingProps, Mk = xk.context, "object" === typeof(Jk = Gk.contextType) && null !== Jk ? Jk = px(Jk) : Jk = Ic(mk, Jk = Tc(Gk) ? ic : … [truncated]
```

#### 231. `bundles/bloxd.io/main.js` (Changed code · before: `L6702` → after: `L6702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L6702) · [Before (L6702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L6702)

```diff
-               BI: null,
+               rj: null,
```

#### 232. `bundles/bloxd.io/main.js` (Changed code · before: `L6708` → after: `L6708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L6708) · [Before (L6708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L6708)

```diff
-             } : (lE.isBackwards = mE, lE.BI = null, lE.renderingStartTime = 0, lE.last = uE, lE.tail = XE, lE.tailMode = OE, lE.lastEffect = pE)
+             } : (xk.isBackwards = mk, xk.rj = null, xk.renderingStartTime = 0, xk.last = Qk, xk.tail = Gk, xk.tailMode = hk, xk.lastEffect = ck)
```

#### 233. `bundles/bloxd.io/main.js` (Changed code · before: `L6717` → after: `L6717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L6717) · [Before (L6717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L6717)

```diff
-               if (null !== EE && 0 !== (64 & EE.flags)) EE: for (EE = mE.child; null !== EE;) {
+               if (null !== kk && 0 !== (64 & kk.flags)) kk: for (kk = mk.child; null !== kk;) {
```

#### 234. `bundles/bloxd.io/main.js` (Changed code · before: `L6866` → after: `L6866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L6866) · [Before (L6866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L6866)

```diff
-                     switch (qE = 9 === pE.nodeType ? pE : pE.ownerDocument, EE === Lm && (EE = em(XE)), EE === Lm ? "script" === XE ? ((EE = qE.createElement("div")).innerHTML = "<script><\/script>", EE = EE.removeChild(EE.firstChild)) : "string" === typeof uE.is ? EE = qE.create … [truncated]
+                     switch (dk = 9 === ck.nodeType ? ck : ck.ownerDocument, kk === em && (kk = Um(Gk)), kk === em ? "script" === Gk ? ((kk = dk.createElement("div")).innerHTML = "<script><\/script>", kk = kk.removeChild(kk.firstChild)) : "string" === typeof Qk.is ? kk = dk.create … [truncated]
```

#### 235. `bundles/bloxd.io/main.js` (Changed code · before: `L6943` → after: `L6943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L6943) · [Before (L6943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L6943)

```diff
-                   XE = Yl(Vl.current), Yl(vl.current), UU(mE) ? (uE = mE.stateNode, XE = mE.memoizedProps, uE[qp] = mE, uE.nodeValue !== XE && (mE.flags |= 4)) : ((uE = (9 === XE.nodeType ? XE : XE.ownerDocument).createTextNode(uE))[qp] = mE, mE.stateNode = uE)
+                   Gk = zx(Vx.current), zx(Nx.current), HH(mk) ? (Qk = mk.stateNode, Gk = mk.memoizedProps, Qk[dc] = mk, Qk.nodeValue !== Gk && (mk.flags |= 4)) : ((Qk = (9 === Gk.nodeType ? Gk : Gk.ownerDocument).createTextNode(Qk))[dc] = mk, mk.stateNode = Qk)
```

#### 236. `bundles/bloxd.io/main.js` (Changed code · before: `L6954` → after: `L6954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L6954) · [Before (L6954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L6954)

```diff
-                 if (UE = 0 !== (64 & mE.flags), null === (qE = uE.BI))
+                 if (Hk = 0 !== (64 & mk.flags), null === (dk = Qk.rj))
```

#### 237. `bundles/bloxd.io/main.js` (Changed code · before: `L6975` → after: `L6975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L6975) · [Before (L6975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L6975)

```diff
-                   uE.isBackwards ? (qE.sibling = mE.child, mE.child = qE) : (null !== (XE = uE.last) ? XE.sibling = qE : mE.child = qE, uE.last = qE)
+                   Qk.isBackwards ? (dk.sibling = mk.child, mk.child = dk) : (null !== (Gk = Qk.last) ? Gk.sibling = dk : mk.child = dk, Qk.last = dk)
```

#### 238. `bundles/bloxd.io/main.js` (Changed code · before: `L6977` → after: `L6977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L6977) · [Before (L6977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L6977)

```diff
-                 return null !== uE.tail ? (XE = uE.tail, uE.BI = XE, uE.tail = XE.sibling, uE.lastEffect = mE.lastEffect, uE.renderingStartTime = Xl(), XE.sibling = null, mE = al.current, bp(al, UE ? 1 & mE | 2 : 1 & mE), XE) : null;
+                 return null !== Qk.tail ? (Gk = Qk.tail, Qk.rj = Gk, Qk.tail = Gk.sibling, Qk.lastEffect = mk.lastEffect, Qk.renderingStartTime = Gx(), Gk.sibling = null, mk = rx.current, oc(rx, Hk ? 1 & mk | 2 : 1 & mk), Gk) : null;
```

#### 239. `bundles/bloxd.io/main.js` (Changed code · before: `L7127` → after: `L7127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L7127) · [Before (L7127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L7127)

```diff
-                 componentStack: null !== EE ? EE : ""
+                 componentStack: null !== kk ? kk : ""
```

#### 240. `bundles/bloxd.io/main.js` (Changed code · before: `L7158` → after: `L7158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L7158) · [Before (L7158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L7158)

```diff
-                   mE = (EE = mE.stateNode).getSnapshotBeforeUpdate(mE.elementType === mE.type ? XE : Cl(mE.type, XE), uE), EE.__reactInternalSnapshotBeforeUpdate = mE
+                   mk = (kk = mk.stateNode).getSnapshotBeforeUpdate(mk.elementType === mk.type ? Gk : Zx(mk.type, Gk), Qk), kk.__reactInternalSnapshotBeforeUpdate = mk
```

#### 241. `bundles/bloxd.io/main.js` (Changed code · before: `L7297` → after: `L7297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L7297) · [Before (L7297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L7297)

```diff
-             EE: {
+             kk: {
```

#### 242. `bundles/bloxd.io/main.js` (Changed code · before: `L7316` → after: `L7316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L7316) · [Before (L7316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L7316)

```diff
-             16 & XE.flags && (Tm(mE, ""), XE.flags &= -17);EE: mE: for (XE = EE;;) {
+             16 & Gk.flags && (Cm(mk, ""), Gk.flags &= -17);kk: mk: for (Gk = kk;;) {
```

#### 243. `bundles/bloxd.io/main.js` (Changed code · before: `L7357` → after: `L7357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L7357) · [Before (L7357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L7357)

```diff
-                 EE: for (;;) {
+                 kk: for (;;) {
```

#### 244. `bundles/bloxd.io/main.js` (Changed code · before: `L7373` → after: `L7373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L7373) · [Before (L7373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L7373)

```diff
-                 EE: for (var UE = EE, DE = OE, qE = DE;;)
+                 kk: for (var Hk = kk, Jk = hk, dk = Jk;;)
```

#### 245. `bundles/bloxd.io/main.js` (Changed code · before: `L7518` → after: `L7518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L7518) · [Before (L7518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L7518)

```diff
-             return 0 !== (48 & dD) ? Xl() : -1 !== zq ? zq : zq = Xl()
+             return 0 !== (48 & fJ) ? Gx() : -1 !== id ? id : id = Gx()
```

#### 246. `bundles/bloxd.io/main.js` (Changed code · before: `L7575` → after: `L7575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L7575) · [Before (L7575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L7575)

```diff
-             if (uE = nX(EE, EE === aD ? Eq : 0), mE = GX, 0 === uE) null !== XE && (XE !== Zp && Np(XE), EE.callbackNode = null, EE.callbackPriority = 0);
+             if (Qk = VG(kk, kk === rJ ? kd : 0), mk = NG, 0 === Qk) null !== Gk && (Gk !== Fc && Kc(Gk), kk.callbackNode = null, kk.callbackPriority = 0);
```

#### 247. `bundles/bloxd.io/main.js` (Changed code · before: `L7615` → after: `L7615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L7615) · [Before (L7615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L7615)

```diff
-             var XE = nX(EE, EE === aD ? Eq : 0);
+             var Gk = VG(kk, kk === rJ ? kd : 0);
```

#### 248. `bundles/bloxd.io/main.js` (Changed code · before: `L7766` → after: `L7766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L7766) · [Before (L7766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L7766)

```diff
-                 EE: {
+                 kk: {
```

#### 249. `bundles/bloxd.io/main.js` (Changed code · before: `L7848` → after: `L7848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L7848) · [Before (L7848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L7848)

```diff
-             return rD.current = kU, null === EE ? kU : EE
+             return yJ.current = AH, null === kk ? AH : kk
```

#### 250. `bundles/bloxd.io/main.js` (Changed code · before: `L7888` → after: `L7888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L7888) · [Before (L7888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L7888)

```diff
-                 null !== EE && 0 === (2048 & EE.flags) && (null === EE.firstEffect && (EE.firstEffect = mE.firstEffect), null !== mE.lastEffect && (null !== EE.lastEffect && (EE.lastEffect.nextEffect = mE.firstEffect), EE.lastEffect = mE.lastEffect), 1 < mE.flags && (null !== EE. … [truncated]
+                 null !== kk && 0 === (2048 & kk.flags) && (null === kk.firstEffect && (kk.firstEffect = mk.firstEffect), null !== mk.lastEffect && (null !== kk.lastEffect && (kk.lastEffect.nextEffect = mk.firstEffect), kk.lastEffect = mk.lastEffect), 1 < mk.flags && (null !== kk. … [truncated]
```

#### 251. `bundles/bloxd.io/main.js` (Changed code · before: `L7922` → after: `L7922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L7922) · [Before (L7922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L7922)

```diff
-             if (null !== Hq && 0 === (24 & uE) && Hq.has(EE) && Hq.delete(EE), EE === aD && (tD = aD = null, Eq = 0), 1 < XE.flags ? null !== XE.lastEffect ? (XE.lastEffect.nextEffect = XE, uE = XE.firstEffect) : uE = XE : uE = XE.firstEffect, null !== uE) {
+             if (null !== Rd && 0 === (24 & Qk) && Rd.has(kk) && Rd.delete(kk), kk === rJ && (sJ = rJ = null, kd = 0), 1 < Gk.flags ? null !== Gk.lastEffect ? (Gk.lastEffect.nextEffect = Gk, Qk = Gk.firstEffect) : Qk = Gk : Qk = Gk.firstEffect, null !== Qk) {
```

#### 252. `bundles/bloxd.io/main.js` (Changed code · before: `L7928` → after: `L7928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L7928) · [Before (L7928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L7928)

```diff
-                 else EE: if (DE = (DE = UE.ownerDocument) && DE.defaultView || window, (CE = DE.getSelection && DE.getSelection()) && 0 !== CE.rangeCount) {
+                 else kk: if (Jk = (Jk = Hk.ownerDocument) && Jk.defaultView || window, (Zk = Jk.getSelection && Jk.getSelection()) && 0 !== Zk.rangeCount) {
```

#### 253. `bundles/bloxd.io/main.js` (Changed code · before: `L7943` → after: `L7943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L7943) · [Before (L7943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L7943)

```diff
-                   mE: for (;;) {
+                   mk: for (;;) {
```

#### 254. `bundles/bloxd.io/main.js` (Changed code · before: `L8015` → after: `L8015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8015) · [Before (L8015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8015)

```diff
-                 null !== UE && jO(JE) && (TE = UE.start, void 0 === (yE = UE.end) && (yE = TE), "selectionStart" in JE ? (JE.selectionStart = TE, JE.selectionEnd = Math.min(yE, JE.value.length)) : (yE = (TE = JE.ownerDocument || document) && TE.defaultView || window).getSelection … [truncated]
+                 null !== Hk && ih(pk) && (qk = Hk.start, void 0 === (Ck = Hk.end) && (Ck = qk), "selectionStart" in pk ? (pk.selectionStart = qk, pk.selectionEnd = Math.min(Ck, pk.value.length)) : (Ck = (qk = pk.ownerDocument || document) && qk.defaultView || window).getSelection … [truncated]
```

#### 255. `bundles/bloxd.io/main.js` (Changed code · before: `L8180-L8181` → after: `L8180-L8181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8180-L8181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8180-L8181) · [Before (L8180-L8181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8180-L8181)

```diff
-             else EE: switch (EE) {
-               case hE:
+             else kk: switch (kk) {
+               case Lk:
```

#### 256. `bundles/bloxd.io/main.js` (Changed code · before: `L8183` → after: `L8183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8183) · [Before (L8183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8183)

```diff
-               case WE:
+               case Ok:
```

#### 257. `bundles/bloxd.io/main.js` (Changed code · before: `L8186` → after: `L8186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8186) · [Before (L8186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8186)

```diff
-               case jE:
+               case ik:
```

#### 258. `bundles/bloxd.io/main.js` (Changed code · before: `L8189` → after: `L8189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8189) · [Before (L8189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8189)

```diff
-               case zE:
+               case Ik:
```

#### 259. `bundles/bloxd.io/main.js` (Changed code · before: `L8191` → after: `L8191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8191) · [Before (L8191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8191)

```diff
-               case sE:
+               case uk:
```

#### 260. `bundles/bloxd.io/main.js` (Changed code · before: `L8193` → after: `L8193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8193) · [Before (L8193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8193)

```diff
-               case RE:
+               case Dk:
```

#### 261. `bundles/bloxd.io/main.js` (Changed code · before: `L8195` → after: `L8195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8195) · [Before (L8195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8195)

```diff
-               case xE:
+               case Kk:
```

#### 262. `bundles/bloxd.io/main.js` (Changed code · before: `L8197` → after: `L8197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8197) · [Before (L8197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8197)

```diff
-               case NE:
+               case bk:
```

#### 263. `bundles/bloxd.io/main.js` (Changed code · before: `L8201` → after: `L8201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8201) · [Before (L8201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8201)

```diff
-                   case QE:
+                   case Tk:
```

#### 264. `bundles/bloxd.io/main.js` (Changed code · before: `L8204` → after: `L8204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8204) · [Before (L8204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8204)

```diff
-                   case SE:
+                   case vk:
```

#### 265. `bundles/bloxd.io/main.js` (Changed code · before: `L8207` → after: `L8207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8207) · [Before (L8207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8207)

```diff
-                   case iE:
+                   case Sk:
```

#### 266. `bundles/bloxd.io/main.js` (Changed code · before: `L8210` → after: `L8210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8210) · [Before (L8210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8210)

```diff
-                   case BE:
+                   case ak:
```

#### 267. `bundles/bloxd.io/main.js` (Changed code · before: `L8213` → after: `L8213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8213) · [Before (L8213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8213)

```diff
-                   case fE:
+                   case wk:
```

#### 268. `bundles/bloxd.io/main.js` (Changed code · before: `L8216` → after: `L8216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8216) · [Before (L8216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8216)

```diff
-                   case KE:
+                   case Ek:
```

#### 269. `bundles/bloxd.io/main.js` (Changed code · before: `L8220` → after: `L8220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8220) · [Before (L8220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8220)

```diff
-                 throw Error(lE(130, null == EE ? EE : typeof EE, ""))
+                 throw Error(xk(130, null == kk ? kk : typeof kk, ""))
```

#### 270. `bundles/bloxd.io/main.js` (Changed code · before: `L8253-L8254` → after: `L8253-L8254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8253-L8254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8253-L8254) · [Before (L8253-L8254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8253-L8254)

```diff
-             EE: if (XE) {
-               mE: {
+             kk: if (Gk) {
+               mk: {
```

#### 271. `bundles/bloxd.io/main.js` (Changed code · before: `L8281` → after: `L8281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8281) · [Before (L8281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8281)

```diff
-             return null === mE.context ? mE.context = XE : mE.pendingContext = XE, (mE = Hl(pE, UE)).payload = {
+             return null === mk.context ? mk.context = Gk : mk.pendingContext = Gk, (mk = Rx(ck, Hk)).payload = {
```

#### 272. `bundles/bloxd.io/main.js` (Changed code · before: `L8293` → after: `L8293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8293) · [Before (L8293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8293)

```diff
-               EE.retryLane = 0 !== XE && XE < mE ? XE : mE
+               kk.retryLane = 0 !== Gk && Gk < mk ? Gk : mk
```

#### 273. `bundles/bloxd.io/main.js` (Changed code · before: `L8395` → after: `L8395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8395) · [Before (L8395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8395)

```diff
-                       if (null !== (OE = mE.memoizedState) && (OE.BI = null, OE.tail = null, OE.lastEffect = null), bp(al, al.current), uE) break;
+                       if (null !== (hk = mk.memoizedState) && (hk.rj = null, hk.tail = null, hk.lastEffect = null), oc(rx, rx.current), Qk) break;
```

#### 274. `bundles/bloxd.io/main.js` (Changed code · before: `L8420` → after: `L8420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8420) · [Before (L8420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8420)

```diff
-                 EE: {
+                 kk: {
```

#### 275. `bundles/bloxd.io/main.js` (Changed code · before: `L8446` → after: `L8446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8446) · [Before (L8446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8446)

```diff
-                 return uE = mE.type, OE = mE.pendingProps, lD(EE, mE, uE, OE = mE.elementType === uE ? OE : Cl(uE, OE), XE);
+                 return Qk = mk.type, hk = mk.pendingProps, xJ(kk, mk, Qk, hk = mk.elementType === Qk ? hk : Zx(Qk, hk), Gk);
```

#### 276. `bundles/bloxd.io/main.js` (Changed code · before: `L8448` → after: `L8448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8448) · [Before (L8448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8448)

```diff
-                 return uE = mE.type, OE = mE.pendingProps, UD(EE, mE, uE, OE = mE.elementType === uE ? OE : Cl(uE, OE), XE);
+                 return Qk = mk.type, hk = mk.pendingProps, HJ(kk, mk, Qk, hk = mk.elementType === Qk ? hk : Zx(Qk, hk), Gk);
```

#### 277. `bundles/bloxd.io/main.js` (Changed code · before: `L8470` → after: `L8470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8470) · [Before (L8470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8470)

```diff
-                 return uE = mE.type, OE = mE.pendingProps, mD(EE, mE, uE, OE = mE.elementType === uE ? OE : Cl(uE, OE), XE);
+                 return Qk = mk.type, hk = mk.pendingProps, mJ(kk, mk, Qk, hk = mk.elementType === Qk ? hk : Zx(Qk, hk), Gk);
```

#### 278. `bundles/bloxd.io/main.js` (Changed code · before: `L8477` → after: `L8477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8477) · [Before (L8477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8477)

```diff
-                 EE: {
+                 kk: {
```

#### 279. `bundles/bloxd.io/main.js` (Changed code · before: `L8528` → after: `L8528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8528) · [Before (L8528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8528)

```diff
-                 return uE = mE.type, OE = mE.pendingProps, OE = mE.elementType === uE ? OE : Cl(uE, OE), null !== EE && (EE.alternate = null, mE.alternate = null, mE.flags |= 2), mE.tag = 1, Sp(uE) ? (EE = !0, Bp(mE)) : EE = !1, ol(mE, XE), Bl(mE, uE, OE), Kl(mE, uE, OE, XE), DD( … [truncated]
+                 return Qk = mk.type, hk = mk.pendingProps, hk = mk.elementType === Qk ? hk : Zx(Qk, hk), null !== kk && (kk.alternate = null, mk.alternate = null, mk.flags |= 2), mk.tag = 1, Tc(Qk) ? (kk = !0, Dc(mk)) : kk = !1, lx(mk, Gk), Dx(mk, Qk, hk), wx(mk, Qk, hk, Gk), JJ( … [truncated]
```

#### 280. `bundles/bloxd.io/main.js` (Changed code · before: `L8685-L8686` → after: `L8685-L8686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8685-L8686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8685-L8686) · [Before (L8685-L8686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8685-L8686)

```diff
-         }, , , , , , , , , (EE, mE, XE) => {
-           EE.exports = XE(121)
+         }, , , , , , , , (kk, mk, Gk) => {
+           kk.exports = Gk(104)
```

#### 281. `bundles/bloxd.io/main.js` (Changed code · before: `L8764` → after: `L8764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8764) · [Before (L8764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8764)

```diff
-             EE: for (;;) {
+             kk: for (;;) {
```

#### 282. `bundles/bloxd.io/main.js` (Changed code · before: `L8782` → after: `L8782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8782) · [Before (L8782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8782)

```diff
-                 EE: for (var uE = 0, OE = EE.length; uE < OE;) {
+                 kk: for (var Qk = 0, hk = kk.length; Qk < hk;) {
```

#### 283. `bundles/bloxd.io/main.js` (Changed code · before: `L8801` → after: `L8801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8801) · [Before (L8801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8801)

```diff
-             return 0 !== XE ? XE : EE.id - mE.id
+             return 0 !== Gk ? Gk : kk.id - mk.id
```

#### 284. `bundles/bloxd.io/main.js` (Changed code · before: `L8841` → after: `L8841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8841) · [Before (L8841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8841)

```diff
-                   XE = mE.unstable_now(), "function" === typeof UE ? iE.callback = UE : iE === HE(zE) && hE(zE), KE(XE)
+                   Gk = mk.unstable_now(), "function" === typeof Hk ? Sk.callback = Hk : Sk === Pk(Ik) && Lk(Ik), Ek(Gk)
```

#### 285. `bundles/bloxd.io/main.js` (Changed code · before: `L8901` → after: `L8901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8901) · [Before (L8901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8901)

```diff
-             switch ("object" === typeof lE && null !== lE ? lE = "number" === typeof(lE = lE.delay) && 0 < lE ? UE + lE : UE : lE = UE, EE) {
+             switch ("object" === typeof xk && null !== xk ? xk = "number" === typeof(xk = xk.delay) && 0 < xk ? Hk + xk : Hk : xk = Hk, kk) {
```

#### 286. `bundles/bloxd.io/main.js` (Changed code · before: `L8937` → after: `L8937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8937) · [Before (L8937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8937)

```diff
-         }, , , , , , , , (EE, mE, XE) => {
+         }, , , , , , (kk, mk, Gk) => {
```

#### 287. `bundles/bloxd.io/main.js` (Changed code · before: `L8979-L8989` → after: `L8979-L8980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8979-L8980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8979-L8980) · [Before (L8979-L8989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8979-L8989)

```diff
-           var uE = XE(924),
-             OE = XE(930),
-             pE = XE(939),
-             lE = XE(133),
-             UE = XE.n(lE),
-             DE = XE(140),
-             qE = XE(799),
-             CE = XE(803),
-             IE = XE(51),
-             cE = XE(826),
-             LE = XE(848),
+           var Qk = Gk(893),
+             hk = Gk(898),
```

#### 288. `bundles/bloxd.io/main.js` (Changed code · before: `L8991-L8993` → after: `L8982-L8993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8982-L8993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L8982-L8993) · [Before (L8991-L8993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L8991-L8993)

```diff
-             eE = XE(911),
-             AE = XE(817);
-           LE.subsiteUsed && !LE.subsiteUsedData[LE.subsiteUsed].enabled && console.error(`Selected subsiteUsed ${LE.subsiteUsed} but it is not enabled`);
+             xk = Gk(113),
+             Hk = Gk.n(xk),
+             Jk = Gk(119),
+             dk = Gk(780),
+             Zk = Gk(787),
+             jk = Gk(39),
+             Mk = Gk(802),
+             nk = Gk(822),
+             ek = Gk(874),
+             Xk = Gk(880),
+             Uk = Gk(799);
+           nk.subsiteUsed && !nk.subsiteUsedData[nk.subsiteUsed].enabled && console.error(`Selected subsiteUsed ${nk.subsiteUsed} but it is not enabled`);
```

#### 289. `bundles/bloxd.io/main.js` (Changed code · before: `L9001` → after: `L9001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L9001) · [Before (L9001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L9001)

```diff
-             return [`Browser: ${TE()}`, `Version: ${yE()}`, `Platform: ${navigator.platform}`, `Platform Type: ${SE()}`, `Input Type: ${(0,qE.d)()}`].join(EE)
+             return [`Browser: ${qk()}`, `Version: ${Ck()}`, `Platform: ${navigator.platform}`, `Platform Type: ${vk()}`, `Input Type: ${(0,dk.b)()}`].join(kk)
```

#### 290. `bundles/bloxd.io/main.js` (Changed code · before: `L9029` → after: `L9029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L9029) · [Before (L9029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L9029)

```diff
-             return oE().getPlatformType() || ("touchOnly" === (0, qE.d)() ? "tablet" : "desktop")
+             return lk().getPlatformType() || ("touchOnly" === (0, dk.b)() ? "tablet" : "desktop")
```

#### 291. `bundles/bloxd.io/main.js` (Changed code · before: `L9047` → after: `L9047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L9047) · [Before (L9047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L9047)

```diff
-             return (0, uE.g)(SE())
+             return (0, Qk.f)(vk())
```

#### 292. `bundles/bloxd.io/main.js` (Changed code · before: `L9052` → after: `L9052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L9052) · [Before (L9052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L9052)

```diff
-             return "macos" === EE && navigator.maxTouchPoints > 1 ? "ios" : "linux" !== EE || "Linux armv81" !== navigator.platform && "touchOnly" !== (0, qE.d)() ? OE.F.includes(EE) ? EE : "other" : "android"
+             return "macos" === kk && navigator.maxTouchPoints > 1 ? "ios" : "linux" !== kk || "Linux armv81" !== navigator.platform && "touchOnly" !== (0, dk.b)() ? hk.M.includes(kk) ? kk : "other" : "android"
```

#### 293. `bundles/bloxd.io/main.js` (Changed code · before: `L9065` → after: `L9065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L9065) · [Before (L9065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L9065)

```diff
-             return OE.S.includes(EE) ? EE : "other"
+             return hk.Z.includes(kk) ? kk : "other"
```

#### 294. `bundles/bloxd.io/main.js` (Changed code · before: `L9070` → after: `L9070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L9070) · [Before (L9070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L9070)

```diff
-             return !NE() && ("mobile" === EE || "tablet" === EE || "touchOnly" === (0, qE.d)() || DE.currentUrl.hasSearchParam("mobile"))
+             return !bk() && ("mobile" === kk || "tablet" === kk || "touchOnly" === (0, dk.b)() || Jk.currentUrl.hasSearchParam("mobile"))
```

#### 295. `bundles/bloxd.io/main.js` (Changed code · before: `L9082` → after: `L9082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L9082) · [Before (L9082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L9082)

```diff
-             return (0, OE.A)(LE.siteUsed)
+             return (0, hk.w)(nk.siteUsed)
```

#### 296. `bundles/bloxd.io/main.js` (Changed code · before: `L9086` → after: `L9086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L9086) · [Before (L9086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L9086)

```diff
-             return fE() || "mouseOnly" !== (0, qE.d)() || navigator.maxTouchPoints > 0
+             return wk() || "mouseOnly" !== (0, dk.b)() || navigator.maxTouchPoints > 0
```

#### 297. `bundles/bloxd.io/main.js` (Changed code · before: `L9160-L9161` → after: `L9160-L9161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9160-L9161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L9160-L9161) · [Before (L9160-L9161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L9160-L9161)

```diff
-               const EE = (0, AE.p)();
-               return void 0 === EE ? "not_probed" : (0, eE.b)(EE)
+               const kk = (0, Uk.A)();
+               return void 0 === kk ? "not_probed" : (0, Xk.c)(kk)
```

#### 298. `bundles/bloxd.io/main.js` (Changed code · before: `L9163` → after: `L9163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L9163) · [Before (L9163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L9163)

```diff
-             return Xm ??= (0, eE.b)((0, AE.t)()), Xm
+             return Qm ??= (0, Xk.c)((0, Uk.F)()), Qm
```

#### 299. `bundles/bloxd.io/main.js` (Changed code · before: `L9192` → after: `L9192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L9192) · [Before (L9192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L9192)

```diff
-             const uE = null !== (EE = null !== (mE = YE) && void 0 !== mE ? mE : null === (XE = (0, AE.t)()) || void 0 === XE ? void 0 : XE.vendor) && void 0 !== EE ? EE : null;
+             const Qk = null !== (kk = null !== (mk = Ak) && void 0 !== mk ? mk : null === (Gk = (0, Uk.F)()) || void 0 === Gk ? void 0 : Gk.vendor) && void 0 !== kk ? kk : null;
```

#### 300. `bundles/bloxd.io/main.js` (Changed code · before: `L9199` → after: `L9199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L9199) · [Before (L9199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L9199)

```diff
-               const uE = null !== (EE = null !== (mE = YE) && void 0 !== mE ? mE : null === (XE = (0, AE.p)()) || void 0 === XE ? void 0 : XE.vendor) && void 0 !== EE ? EE : null;
+               const Qk = null !== (kk = null !== (mk = Ak) && void 0 !== mk ? mk : null === (Gk = (0, Uk.A)()) || void 0 === Gk ? void 0 : Gk.vendor) && void 0 !== kk ? kk : null;
```

#### 301. `bundles/bloxd.io/main.js` (Changed code · before: `L9231` → after: `L9231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L9231) · [Before (L9231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L9231)

```diff
-               const uE = await (0, CE.x)(XE);
+               const Qk = await (0, Zk.y)(Gk);
```

#### 302. `bundles/bloxd.io/main.js` (Changed code · before: `L9236` → after: `L9236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L9236) · [Before (L9236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L9236)

```diff
-               return IE.f.setItem(CE.K, pE), (0, cE.e)(pE), IE.f.setItem(CE.J, (0, CE.p)(OE)), IE.f.setItem(CE.D, (0, CE.g)(null !== (EE = OE.info) && void 0 !== EE ? EE : {}, null !== (mE = RE()) && void 0 !== mE ? mE : "other")), "usable"
+               return jk.j.setItem(Zk.L, ck), (0, Mk.b)(ck), jk.j.setItem(Zk.J, (0, Zk.o)(hk)), jk.j.setItem(Zk.D, (0, Zk.h)(null !== (kk = hk.info) && void 0 !== kk ? kk : {}, null !== (mk = Dk()) && void 0 !== mk ? mk : "other")), "usable"
```

#### 303. `bundles/bloxd.io/main.js` (Changed code · before: `L9250` → after: `L9250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L9250) · [Before (L9250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L9250)

```diff
-                     for (let uE, OE, pE = 0, lE = 0; OE = EE.charAt(lE++); ~OE && (uE = pE % 4 ? 64 * uE + OE : OE, pE++ % 4) ? mE += String.fromCharCode(255 & uE >> (-2 * pE & 6)) : 0) OE = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(OE);
+                     for (let Qk, hk, ck = 0, xk = 0; hk = kk.charAt(xk++); ~hk && (Qk = ck % 4 ? 64 * Qk + hk : hk, ck++ % 4) ? mk += String.fromCharCode(255 & Qk >> (-2 * ck & 6)) : 0) hk = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(hk);
```

#### 304. `bundles/bloxd.io/main.js` (Changed code · before: `L9257` → after: `L9257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L9257) · [Before (L9257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L9257)

```diff
-                 return lE ? OE = lE : (OE = Am.kGdYVv(OE), EE[pE] = OE), OE
+                 return xk ? hk = xk : (hk = gm.kGdYVv(hk), kk[ck] = hk), hk
```

#### 305. `bundles/bloxd.io/main.js` (Changed code · before: `L9278` → after: `L9278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L9278) · [Before (L9278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L9278)

```diff
-                 EE = null !== (mE = EE) && void 0 !== mE ? mE : "";
+                 kk = null !== (mk = kk) && void 0 !== mk ? mk : "";
```

#### 306. `bundles/bloxd.io/main.js` (Changed code · before: `L9282` → after: `L9282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L9282) · [Before (L9282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L9282)

```diff
-                   XE += (null !== (uE = EE[OE]) && void 0 !== uE ? uE : OE.toString()).charCodeAt(0).toString(32)
+                   Gk += (null !== (Qk = kk[hk]) && void 0 !== Qk ? Qk : hk.toString()).charCodeAt(0).toString(32)
```

#### 307. `bundles/bloxd.io/main.js` (Changed code · before: `L9286` → after: `L9286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L9286) · [Before (L9286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L9286)

```diff
-               Jm = XE(946).shouldUseUkPrivacyPolicy;
+               qm = Gk(911).shouldUseUkPrivacyPolicy;
```

#### 308. `bundles/bloxd.io/main.js` (Changed code · before: `L9289` → after: `L9289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L9289) · [Before (L9289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L9289)

```diff
-         }, , , , function(EE) {
+         }, , , function(kk) {
```

#### 309. `bundles/bloxd.io/main.js` (Changed code · before: `L9571` → after: `L9571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L9571) · [Before (L9571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L9571)

```diff
-               var uE, OE = (uE = XE(91)) && uE.__esModule ? uE : {
+               var Qk, hk = (Qk = Gk(91)) && Qk.__esModule ? Qk : {
```

#### 310. `bundles/bloxd.io/main.js` (Changed code · before: `L9623` → after: `L9623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L9623) · [Before (L9623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L9623)

```diff
-                 return EE && EE.__esModule ? EE : {
+                 return kk && kk.__esModule ? kk : {
```

#### 311. `bundles/bloxd.io/main.js` (Changed code · before: `L9689` → after: `L9689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L9689) · [Before (L9689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L9689)

```diff
-                 }, mE.LJ = function() {
+                 }, mk.rU = function() {
```

#### 312. `bundles/bloxd.io/main.js` (Changed code · before: `L9692` → after: `L9692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L9692) · [Before (L9692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L9692)

```diff
-                   return EE ? String(this.LJ().name).toLowerCase() || "" : this.LJ().name || ""
+                   return kk ? String(this.rU().name).toLowerCase() || "" : this.rU().name || ""
```

#### 313. `bundles/bloxd.io/main.js` (Changed code · before: `L9772` → after: `L9772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L9772) · [Before (L9772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L9772)

```diff
-               var uE, OE = (uE = XE(17)) && uE.__esModule ? uE : {
+               var Qk, hk = (Qk = Gk(17)) && Qk.__esModule ? Qk : {
```

#### 314. `bundles/bloxd.io/main.js` (Changed code · before: `L10172` → after: `L10172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10172) · [Before (L10172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10172)

```diff
-               var uE, OE = (uE = XE(17)) && uE.__esModule ? uE : {
+               var Qk, hk = (Qk = Gk(17)) && Qk.__esModule ? Qk : {
```

#### 315. `bundles/bloxd.io/main.js` (Changed code · before: `L10313` → after: `L10313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10313) · [Before (L10313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10313)

```diff
-               var uE, OE = (uE = XE(17)) && uE.__esModule ? uE : {
+               var Qk, hk = (Qk = Gk(17)) && Qk.__esModule ? Qk : {
```

#### 316. `bundles/bloxd.io/main.js` (Changed code · before: `L10513` → after: `L10513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10513) · [Before (L10513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10513)

```diff
-               var uE, OE = (uE = XE(17)) && uE.__esModule ? uE : {
+               var Qk, hk = (Qk = Gk(17)) && Qk.__esModule ? Qk : {
```

#### 317. `bundles/bloxd.io/main.js` (Changed code · before: `L10584` → after: `L10584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10584) · [Before (L10584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10584)

```diff
-         }, , , , , , , (EE, mE, XE) => {
+         }, , , , , , (kk, mk, Gk) => {
```

#### 318. `bundles/bloxd.io/main.js` (Changed code · before: `L10589` → after: `L10589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10589) · [Before (L10589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10589)

```diff
-           var uE = XE(146);
+           var Qk = Gk(128);
```

#### 319. `bundles/bloxd.io/main.js` (Changed code · before: `L10591` → after: `L10591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10591) · [Before (L10591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10591)

```diff
-             pE = ["lobby", "vm", "scope", "category", "section", "page", "tab", "sort", "filters", "q", "replay", "endedAt", OE, uE.m];
+             ck = ["lobby", "vm", "scope", "category", "section", "page", "tab", "sort", "filters", "q", "replay", "endedAt", hk, Qk.l];
```

#### 320. `bundles/bloxd.io/main.js` (Changed code · before: `L10626` → after: `L10626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10626) · [Before (L10626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10626)

```diff
-                 UE = uE.pathname + (lE ? `?${lE}` : "") + uE.hash;
+                 Hk = Qk.pathname + (xk ? `?${xk}` : "") + Qk.hash;
```

#### 321. `bundles/bloxd.io/main.js` (Changed code · before: `L10643` → after: `L10643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10643) · [Before (L10643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10643)

```diff
-                     for (let uE, OE, pE = 0, lE = 0; OE = EE.charAt(lE++); ~OE && (uE = pE % 4 ? 64 * uE + OE : OE, pE++ % 4) ? mE += String.fromCharCode(255 & uE >> (-2 * pE & 6)) : 0) OE = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(OE);
+                     for (let Qk, hk, ck = 0, xk = 0; hk = kk.charAt(xk++); ~hk && (Qk = ck % 4 ? 64 * Qk + hk : hk, ck++ % 4) ? mk += String.fromCharCode(255 & Qk >> (-2 * ck & 6)) : 0) hk = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(hk);
```

#### 322. `bundles/bloxd.io/main.js` (Changed code · before: `L10650` → after: `L10650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10650) · [Before (L10650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10650)

```diff
-                 return lE ? OE = lE : (OE = UE.TgIWQA(OE), EE[pE] = OE), OE
+                 return xk ? hk = xk : (hk = Hk.TgIWQA(hk), kk[ck] = hk), hk
```

#### 323. `bundles/bloxd.io/main.js` (Changed code · before: `L10662` → after: `L10662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10662) · [Before (L10662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10662)

```diff
-                 "string" === typeof(null === (mE = EE.data) || void 0 === mE ? void 0 : mE.type) && "updateSearchParam" === (null === (XE = EE.data) || void 0 === XE ? void 0 : XE.type) && (console.log(`Adding search param ${EE.data.name} with value ${EE.data.value}`), lE.setSear … [truncated]
+                 "string" === typeof(null === (mk = kk.data) || void 0 === mk ? void 0 : mk.type) && "updateSearchParam" === (null === (Gk = kk.data) || void 0 === Gk ? void 0 : Gk.type) && (console.log(`Adding search param ${kk.data.name} with value ${kk.data.value}`), xk.setSear … [truncated]
```

#### 324. `bundles/bloxd.io/main.js` (Changed code · before: `L10689` → after: `L10689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10689) · [Before (L10689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10689)

```diff
-         }, , , , , , (EE, mE, XE) => {
+         }, , , , , , , , , (kk, mk, Gk) => {
```

#### 325. `bundles/bloxd.io/main.js` (Changed code · before: `L10692-L10696` → after: `L10693-L10696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10693-L10696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10693-L10696) · [Before (L10692-L10696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10692-L10696)

```diff
-             e: () => LE,
-             g: () => qE,
-             k: () => PE,
-             m: () => IE,
-             n: () => cE
+             f: () => dk,
+             i: () => gk,
+             l: () => jk,
+             o: () => Mk
```

#### 326. `bundles/bloxd.io/main.js` (Changed code · before: `L10698-L10703` → after: `L10698-L10703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10698-L10703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10698-L10703) · [Before (L10698-L10703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10698-L10703)

```diff
-           var uE = XE(148),
-             OE = XE(441),
-             pE = XE(791),
-             lE = XE(460),
-             UE = XE(170),
-             DE = XE(756);
+           var Qk = Gk(131),
+             hk = Gk(434),
+             ck = Gk(771),
+             xk = Gk(450),
+             Hk = Gk(151),
+             Jk = Gk(745);
```

#### 327. `bundles/bloxd.io/main.js` (Changed code · before: `L10707` → after: `L10707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10707) · [Before (L10707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10707)

```diff
-             return !(null === (XE = (0, UE.e)(uE.c, EE)) || void 0 === XE || !XE.showWorldsInsteadOfCustomLobbies) && (0, OE.u)(mE)
+             return !(null === (Gk = (0, Hk.e)(Qk.e, kk)) || void 0 === Gk || !Gk.showWorldsInsteadOfCustomLobbies) && (0, hk.r)(mk)
```

#### 328. `bundles/bloxd.io/main.js` (Changed code · before: `L10712-L10713` → after: `L10712-L10713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10712-L10713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10712-L10713) · [Before (L10712-L10713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10712-L10713)

```diff
-             uE = qE(EE, mE) ? ME : LE(EE);
-             let OE = `/play/${encodeURIComponent(uE)}`;
+             Qk = dk(kk, mk) ? ek : nk(kk);
+             let hk = `/play/${encodeURIComponent(Qk)}`;
```

#### 329. `bundles/bloxd.io/main.js` (Changed code · before: `L10715` → after: `L10715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10715) · [Before (L10715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10715)

```diff
-             (0, DE.H)(mE) || pE.set("lobby", mE), (0, DE.H)(mE) || (0, DE.H)(XE) || pE.set("vm", XE);
+             (0, Jk.F)(mk) || ck.set("lobby", mk), (0, Jk.F)(mk) || (0, Jk.F)(Gk) || ck.set("vm", Gk);
```

#### 330. `bundles/bloxd.io/main.js` (Changed code · before: `L10717` → after: `L10717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10717) · [Before (L10717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10717)

```diff
-             return lE && (OE += `?${lE}`), OE
+             return xk && (hk += `?${xk}`), hk
```

#### 331. `bundles/bloxd.io/main.js` (Changed code · before: `L10722` → after: `L10722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10722) · [Before (L10722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10722)

```diff
-             const XE = new URL(EE, pE.c);
+             const Gk = new URL(kk, ck.e);
```

#### 332. `bundles/bloxd.io/main.js` (Changed code · before: `L10725` → after: `L10725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10725) · [Before (L10725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10725)

```diff
-             return `${XE.pathname}${""===XE.search?"?":`${XE.search}&`}${IE}=${uE}`
+             return `${Gk.pathname}${""===Gk.search?"?":`${Gk.search}&`}${jk}=${Qk}`
```

#### 333. `bundles/bloxd.io/main.js` (Changed code · before: `L10730` → after: `L10730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10730) · [Before (L10730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10730)

```diff
-             const OE = null === (mE = (0, UE.e)(uE.c, EE)) || void 0 === mE ? void 0 : mE.urlGameName;
+             const hk = null === (mk = (0, Hk.e)(Qk.e, kk)) || void 0 === mk ? void 0 : mk.urlGameName;
```

#### 334. `bundles/bloxd.io/main.js` (Changed code · before: `L10732-L10734` → after: `L10732-L10734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10732-L10734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10732-L10734) · [Before (L10732-L10734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10732-L10734)

```diff
-             const pE = (0, lE.Ab)(EE),
-               DE = null === (XE = (0, UE.e)(uE.c, pE)) || void 0 === XE ? void 0 : XE.urlGameNameWithoutVariation;
-             return DE ? `${DE}${EE.slice(pE.length)}` : EE
+             const ck = (0, xk.Cb)(kk),
+               Jk = null === (Gk = (0, Hk.e)(Qk.e, ck)) || void 0 === Gk ? void 0 : Gk.urlGameNameWithoutVariation;
+             return Jk ? `${Jk}${kk.slice(ck.length)}` : kk
```

#### 335. `bundles/bloxd.io/main.js` (Changed code · before: `L10746` → after: `L10746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10746) · [Before (L10746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10746)

```diff
-             return (0, OE.v)(XE) ? XE : null !== (mE = function() {
+             return (0, hk.s)(Gk) ? Gk : null !== (mk = function() {
```

#### 336. `bundles/bloxd.io/main.js` (Changed code · before: `L10752` → after: `L10752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10752) · [Before (L10752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10752)

```diff
-                 for (const EE of Object.keys(uE.c)) AE.set(EE.toLowerCase(), EE), AE.set(LE(EE).toLowerCase(), EE)
+                 for (const kk of Object.keys(Qk.e)) Uk.set(kk.toLowerCase(), kk), Uk.set(nk(kk).toLowerCase(), kk)
```

#### 337. `bundles/bloxd.io/main.js` (Changed code · before: `L10755` → after: `L10755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10755) · [Before (L10755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10755)

```diff
-             }().get(EE.toLowerCase())) && void 0 !== mE ? mE : XE
+             }().get(kk.toLowerCase())) && void 0 !== mk ? mk : Gk
```

#### 338. `bundles/bloxd.io/main.js` (Changed code · before: `L10757` → after: `L10757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10757) · [Before (L10757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10757)

```diff
-         }, , (EE, mE, XE) => {
+         }, , , (kk, mk, Gk) => {
```

#### 339. `bundles/bloxd.io/main.js` (Changed code · before: `L10761` → after: `L10760-L10761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10760-L10761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10760-L10761) · [Before (L10761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10761)

```diff
-             g: () => Dm,
+             f: () => jm,
+             i: () => dm,
```

#### 340. `bundles/bloxd.io/main.js` (Changed code · before: `L10764` → after: `L10764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10764) · [Before (L10764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10764)

```diff
-             s: () => qm
+             q: () => Zm
```

#### 341. `bundles/bloxd.io/main.js` (Changed code · before: `L10766-L10776` → after: `L10766-L10776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10766-L10776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10766-L10776) · [Before (L10766-L10776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10766-L10776)

```diff
-           var uE = XE(157),
-             OE = XE(170),
-             pE = XE(178),
-             lE = XE(185);
-           var UE = XE(188),
-             DE = XE(195),
-             qE = XE(202),
-             CE = XE(204),
-             IE = XE(212),
-             cE = XE(217),
-             LE = XE(219);
+           var Qk = Gk(133),
+             hk = Gk(151),
+             ck = Gk(160),
+             xk = Gk(169);
+           var Hk = Gk(171),
+             Jk = Gk(180),
+             dk = Gk(184),
+             Zk = Gk(187),
+             jk = Gk(191),
+             Mk = Gk(199),
+             nk = Gk(208);
```

#### 342. `bundles/bloxd.io/main.js` (Changed code · before: `L10792-L10797` → after: `L10792-L10797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10792-L10797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10792-L10797) · [Before (L10792-L10797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10792-L10797)

```diff
-           var eE = XE(232),
-             AE = XE(240),
-             PE = XE(242),
-             oE = XE(250),
-             JE = XE(256),
-             TE = XE(265);
+           var Xk = Gk(219),
+             Uk = Gk(223),
+             gk = Gk(228),
+             lk = Gk(233),
+             pk = Gk(236),
+             qk = Gk(244);
```

#### 343. `bundles/bloxd.io/main.js` (Changed code · before: `L10813-L10819` → after: `L10813-L10823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10813-L10823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10813-L10823) · [Before (L10813-L10819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10813-L10819)

```diff
-           var bE = XE(269),
-             HE = XE(275),
-             hE = XE(283),
-             jE = XE(287),
-             zE = XE(291),
-             QE = XE(298),
-             SE = XE(300),
+           var Rk = Gk(247),
+             Pk = Gk(249),
+             Lk = Gk(254),
+             ik = Gk(259),
+             Ik = Gk(268),
+             Tk = Gk(273),
+             vk = Gk(281),
+             Sk = Gk(286),
+             uk = Gk(289),
+             Dk = Gk(297),
+             ak = Gk(299),
```

#### 344. `bundles/bloxd.io/main.js` (Changed code · before: `L10821-L10825` → after: `L10825-L10831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10825-L10831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10825-L10831) · [Before (L10821-L10825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10821-L10825)

```diff
-             sE = XE(308),
-             RE = XE(314),
-             BE = XE(316),
-             fE = XE(319),
-             KE = XE(328),
+             Ek = Gk(310),
+             Yk = Gk(313),
+             Ok = Gk(318),
+             Kk = Gk(321),
+             bk = Gk(324),
+             tk = Gk(327),
+             Bk = Gk(329),
```

#### 345. `bundles/bloxd.io/main.js` (Changed code · before: `L10827-L10829` → after: `L10833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10833) · [Before (L10827-L10829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10827-L10829)

```diff
-             WE = XE(341),
-             xE = XE(343),
-             NE = XE(350),
+             Wk = Gk(345),
```

#### 346. `bundles/bloxd.io/main.js` (Changed code · before: `L10831-L10840` → after: `L10835-L10840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10835-L10840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10835-L10840) · [Before (L10831-L10840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10831-L10840)

```diff
-             wE = XE(355),
-             GE = XE(364),
-             vE = XE(367),
-             nE = XE(371),
-             VE = XE(380),
-             YE = XE(387),
-             kE = XE(389),
-             rE = XE(397),
-             ZE = XE(404),
-             dE = XE(406);
+             zk = Gk(361),
+             Ak = Gk(368),
+             yk = Gk(370),
+             Fk = Gk(375),
+             fk = Gk(381),
+             rk = Gk(390);
```

#### 347. `bundles/bloxd.io/main.js` (Changed code · before: `L10855-L10858` → after: `L10855-L10858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10855-L10858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10855-L10858) · [Before (L10855-L10858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10855-L10858)

```diff
-           var tE = XE(408),
-             Em = XE(412),
-             mm = XE(418);
-           var Xm = XE(426);
+           var km = Gk(398),
+             mm = Gk(407),
+             Gm = Gk(416);
+           var Qm = Gk(420);
```

#### 348. `bundles/bloxd.io/main.js` (Changed code · before: `L10862-L10863` → after: `L10862-L10863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10862-L10863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10862-L10863) · [Before (L10862-L10863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10862-L10863)

```diff
-               parkour: pE.b,
-               fishing: lE.b,
+               parkour: ck.e,
+               fishing: xk.e,
```

#### 349. `bundles/bloxd.io/main.js` (Changed code · before: `L10893-L10897` → after: `L10893-L10897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10893-L10897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10893-L10897) · [Before (L10893-L10897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10893-L10897)

```diff
-               eatToGrow: Em.b,
-               backrooms: mm.e,
-               heroesvbrainrots: rE.d,
-               coreDefenders: ZE.b,
-               containmentBreach: dE.c,
+               eatToGrow: mm.c,
+               backrooms: Gm.d,
+               heroesvbrainrots: Fk.c,
+               coreDefenders: fk.d,
+               containmentBreach: rk.b,
```

#### 350. `bundles/bloxd.io/main.js` (Changed code · before: `L10899` → after: `L10899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10899) · [Before (L10899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10899)

```diff
-                 ...dE.c,
+                 ...rk.b,
```

#### 351. `bundles/bloxd.io/main.js` (Changed code · before: `L10903` → after: `L10903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10903) · [Before (L10903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10903)

```diff
-                 ...dE.c,
+                 ...rk.b,
```

#### 352. `bundles/bloxd.io/main.js` (Changed code · before: `L10907` → after: `L10907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10907) · [Before (L10907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10907)

```diff
-                 ...dE.c,
+                 ...rk.b,
```

#### 353. `bundles/bloxd.io/main.js` (Changed code · before: `L10915` → after: `L10915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10915) · [Before (L10915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10915)

```diff
-               shooting: CE.d,
+               shooting: Zk.c,
```

#### 354. `bundles/bloxd.io/main.js` (Changed code · before: `L10917` → after: `L10917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10917) · [Before (L10917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10917)

```diff
-                 ...CE.d,
+                 ...Zk.c,
```

#### 355. `bundles/bloxd.io/main.js` (Changed code · before: `L10926` → after: `L10926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10926) · [Before (L10926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10926)

```diff
-                 ...CE.d,
+                 ...Zk.c,
```

#### 356. `bundles/bloxd.io/main.js` (Changed code · before: `L10935` → after: `L10935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10935) · [Before (L10935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10935)

```diff
-                 ...NE.b
+                 ...bk.e
```

#### 357. `bundles/bloxd.io/main.js` (Changed code · before: `L10938` → after: `L10938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10938) · [Before (L10938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10938)

```diff
-                 ...NE.b,
+                 ...bk.e,
```

#### 358. `bundles/bloxd.io/main.js` (Changed code · before: `L10942` → after: `L10942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10942) · [Before (L10942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10942)

```diff
-                 ...NE.b,
+                 ...bk.e,
```

#### 359. `bundles/bloxd.io/main.js` (Changed code · before: `L10946` → after: `L10946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10946) · [Before (L10946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10946)

```diff
-                 ...NE.b,
+                 ...bk.e,
```

#### 360. `bundles/bloxd.io/main.js` (Changed code · before: `L10950` → after: `L10950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10950) · [Before (L10950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10950)

```diff
-                 ...NE.b,
+                 ...bk.e,
```

#### 361. `bundles/bloxd.io/main.js` (Changed code · before: `L10953-L10954` → after: `L10953-L10954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10953-L10954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10953-L10954) · [Before (L10953-L10954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10953-L10954)

```diff
-               eviltower: IE.e,
-               oneBlock: cE.d,
+               eviltower: jk.c,
+               oneBlock: Mk.e,
```

#### 362. `bundles/bloxd.io/main.js` (Changed code · before: `L10995-L11000` → after: `L10995-L11000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10995-L11000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L10995-L11000) · [Before (L10995-L11000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L10995-L11000)

```diff
-               skywars: eE.c,
-               plots: AE.e,
-               pirates: PE.e,
-               rocketSpleef: oE.d,
-               luckyTowers: JE.e,
-               luckyBattlegrounds: TE.b,
+               skywars: Xk.b,
+               plots: Uk.d,
+               pirates: gk.b,
+               rocketSpleef: lk.c,
+               luckyTowers: pk.d,
+               luckyBattlegrounds: qk.c,
```

#### 363. `bundles/bloxd.io/main.js` (Changed code · before: `L11020-L11022` → after: `L11020-L11022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11020-L11022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11020-L11022) · [Before (L11020-L11022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11020-L11022)

```diff
-               simonSays: GE.d,
-               snowballForts: FE.c,
-               carDash: wE.b,
+               simonSays: Nk.e,
+               snowballForts: tk.b,
+               carDash: Bk.d,
```

#### 364. `bundles/bloxd.io/main.js` (Changed code · before: `L11024` → after: `L11024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11024) · [Before (L11024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11024)

```diff
-               doodle: bE.c,
+               doodle: Rk.d,
```

#### 365. `bundles/bloxd.io/main.js` (Changed code · before: `L11026` → after: `L11026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11026) · [Before (L11026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11026)

```diff
-                 ...bE.c,
+                 ...Rk.d,
```

#### 366. `bundles/bloxd.io/main.js` (Changed code · before: `L11030` → after: `L11030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11030) · [Before (L11030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11030)

```diff
-                 ...bE.c,
+                 ...Rk.d,
```

#### 367. `bundles/bloxd.io/main.js` (Changed code · before: `L11033` → after: `L11033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11033) · [Before (L11033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11033)

```diff
-               greenville: HE.b,
+               greenville: Pk.e,
```

#### 368. `bundles/bloxd.io/main.js` (Changed code · before: `L11035` → after: `L11035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11035) · [Before (L11035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11035)

```diff
-                 ...HE.b,
+                 ...Pk.e,
```

#### 369. `bundles/bloxd.io/main.js` (Changed code · before: `L11039` → after: `L11039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11039) · [Before (L11039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11039)

```diff
-                 ...HE.b,
+                 ...Pk.e,
```

#### 370. `bundles/bloxd.io/main.js` (Changed code · before: `L11044` → after: `L11044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11044) · [Before (L11044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11044)

```diff
-                 ...hE.b,
+                 ...Lk.d,
```

#### 371. `bundles/bloxd.io/main.js` (Changed code · before: `L11055` → after: `L11055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11055) · [Before (L11055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11055)

```diff
-                 ...hE.b,
+                 ...Lk.d,
```

#### 372. `bundles/bloxd.io/main.js` (Changed code · before: `L11065` → after: `L11065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11065) · [Before (L11065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11065)

```diff
-                 ...hE.b,
+                 ...Lk.d,
```

#### 373. `bundles/bloxd.io/main.js` (Changed code · before: `L11075` → after: `L11075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11075) · [Before (L11075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11075)

```diff
-                 ...hE.b,
+                 ...Lk.d,
```

#### 374. `bundles/bloxd.io/main.js` (Changed code · before: `L11085` → after: `L11085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11085) · [Before (L11085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11085)

```diff
-                 ...hE.b,
+                 ...Lk.d,
```

#### 375. `bundles/bloxd.io/main.js` (Changed code · before: `L11095` → after: `L11095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11095) · [Before (L11095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11095)

```diff
-                 ...hE.b,
+                 ...Lk.d,
```

#### 376. `bundles/bloxd.io/main.js` (Changed code · before: `L11109` → after: `L11109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11109) · [Before (L11109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11109)

```diff
-                 ...hE.b,
+                 ...Lk.d,
```

#### 377. `bundles/bloxd.io/main.js` (Changed code · before: `L11122-L11123` → after: `L11122-L11123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11122-L11123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11122-L11123) · [Before (L11122-L11123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11122-L11123)

```diff
-               murderMystery: jE.e,
-               ranked: gE.c,
+               murderMystery: ik.d,
+               ranked: Yk.e,
```

#### 378. `bundles/bloxd.io/main.js` (Changed code · before: `L11125` → after: `L11125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11125) · [Before (L11125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11125)

```diff
-                 ...gE.c,
+                 ...Yk.e,
```

#### 379. `bundles/bloxd.io/main.js` (Changed code · before: `L11133` → after: `L11133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11133) · [Before (L11133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11133)

```diff
-                 ...gE.c,
+                 ...Yk.e,
```

#### 380. `bundles/bloxd.io/main.js` (Changed code · before: `L11141` → after: `L11141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11141) · [Before (L11141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11141)

```diff
-                 ...gE.c,
+                 ...Yk.e,
```

#### 381. `bundles/bloxd.io/main.js` (Changed code · before: `L11149` → after: `L11149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11149) · [Before (L11149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11149)

```diff
-                 ...gE.c,
+                 ...Yk.e,
```

#### 382. `bundles/bloxd.io/main.js` (Changed code · before: `L11157` → after: `L11157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11157) · [Before (L11157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11157)

```diff
-               hideseek: zE.b,
+               hideseek: Ik.d,
```

#### 383. `bundles/bloxd.io/main.js` (Changed code · before: `L11422` → after: `L11422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11422) · [Before (L11422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11422)

```diff
-               infection: SE.b,
+               infection: vk.e,
```

#### 384. `bundles/bloxd.io/main.js` (Changed code · before: `L11434-L11437` → after: `L11434-L11437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11434-L11437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11434-L11437) · [Before (L11434-L11437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11434-L11437)

```diff
-               paintball: iE.d,
-               naturalDisaster: sE.b,
-               ninetyNineNights: RE.d,
-               lastStand: BE.b,
+               paintball: Sk.b,
+               naturalDisaster: uk.c,
+               ninetyNineNights: Dk.e,
+               lastStand: ak.c,
```

#### 385. `bundles/bloxd.io/main.js` (Changed code · before: `L11457-L11461` → after: `L11457-L11461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11457-L11461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11457-L11461) · [Before (L11457-L11461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11457-L11461)

```diff
-               arcadeMode: UE.c,
-               bridgeBattle: KE.b,
-               tsunami: WE.d,
-               cooking: xE.c,
-               knockout: vE.e,
+               arcadeMode: Hk.e,
+               bridgeBattle: Ek.c,
+               tsunami: Ok.b,
+               cooking: Kk.e,
+               knockout: Wk.b,
```

#### 386. `bundles/bloxd.io/main.js` (Changed code · before: `L11574` → after: `L11574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11574) · [Before (L11574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11574)

```diff
-           }((0, uE.d)() || (0, uE.l)()) && Object.assign(pm, lm);
+           }((0, Qk.f)() || (0, Qk.k)()) && Object.assign(xm, Hm);
```

#### 387. `bundles/bloxd.io/main.js` (Changed code · before: `L11576-L11578` → after: `L11576-L11578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11576-L11578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11576-L11578) · [Before (L11576-L11578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11576-L11578)

```diff
-           Xm.b.localGameName && void 0 === pm[Xm.b.localGameName] && (pm[Xm.b.localGameName] = {
-             ...DE.b,
-             title: Xm.b.localGameName
+           Qm.e.localGameName && void 0 === xm[Qm.e.localGameName] && (xm[Qm.e.localGameName] = {
+             ...Jk.e,
+             title: Qm.e.localGameName
```

#### 388. `bundles/bloxd.io/main.js` (Changed code · before: `L11605` → after: `L11605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11605) · [Before (L11605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11605)

```diff
-             return null !== (mE = (0, OE.e)(pm, EE)) && void 0 !== mE ? mE : null
+             return null !== (mk = (0, hk.e)(xm, kk)) && void 0 !== mk ? mk : null
```

#### 389. `bundles/bloxd.io/main.js` (Changed code · before: `L11615` → after: `L11615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11615) · [Before (L11615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11615)

```diff
-             return null !== (mE = null === (XE = qm(EE)) || void 0 === XE ? void 0 : XE.shaderPackPolicy) && void 0 !== mE ? mE : "strict"
+             return null !== (mk = null === (Gk = Zm(kk)) || void 0 === Gk ? void 0 : Gk.shaderPackPolicy) && void 0 !== mk ? mk : "strict"
```

#### 390. `bundles/bloxd.io/main.js` (Changed code · before: `L11617` → after: `L11617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11617) · [Before (L11617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11617)

```diff
-         }, , , , , , , , , (EE, mE, XE) => {
+         }, , (kk, mk, Gk) => {
```

#### 391. `bundles/bloxd.io/main.js` (Changed code · before: `L11619-L11622` → after: `L11619-L11622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11619-L11622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11619-L11622) · [Before (L11619-L11622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11619-L11622)

```diff
-             b: () => OE,
-             d: () => lE,
-             h: () => AE,
-             l: () => pE
+             c: () => hk,
+             f: () => xk,
+             g: () => Uk,
+             k: () => ck
```

#### 392. `bundles/bloxd.io/main.js` (Changed code · before: `L11624` → after: `L11624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11624) · [Before (L11624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11624)

```diff
-           var uE = XE(165);
+           var Qk = Gk(142);
```

#### 393. `bundles/bloxd.io/main.js` (Changed code · before: `L11635` → after: `L11635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11635) · [Before (L11635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11635)

```diff
-               return EE.includes("preprod") || EE.includes(uE.f)
+               return kk.includes("preprod") || kk.includes(Qk.d)
```

#### 394. `bundles/bloxd.io/main.js` (Changed code · before: `L11646` → after: `L11646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11646) · [Before (L11646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11646)

```diff
-               if (!qE.includes(mE)) throw new Error(`Invalid port offset "${EE}". Must be one of: ${qE.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
+               if (!dk.includes(mk)) throw new Error(`Invalid port offset "${kk}". Must be one of: ${dk.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
```

#### 395. `bundles/bloxd.io/main.js` (Changed code · before: `L11724` → after: `L11724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11724) · [Before (L11724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11724)

```diff
-             const mE = lE() ? LE : ME;
+             const mk = xk() ? nk : ek;
```

#### 396. `bundles/bloxd.io/main.js` (Changed code · before: `L11736` → after: `L11736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11736) · [Before (L11736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11736)

```diff
-         }, , , , , , , , (EE, mE, XE) => {
+         }, , , , , , , , , (kk, mk, Gk) => {
```

#### 397. `bundles/bloxd.io/main.js` (Changed code · before: `L11739-L11740` → after: `L11739-L11740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11739-L11740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11739-L11740) · [Before (L11739-L11740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11739-L11740)

```diff
-             f: () => OE,
-             j: () => uE
+             d: () => hk,
+             h: () => Qk
```

#### 398. `bundles/bloxd.io/main.js` (Changed code · before: `L11748` → after: `L11748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11748) · [Before (L11748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11748)

```diff
-         }, , , , , (EE, mE, XE) => {
+         }, , , , , , , , , (kk, mk, Gk) => {
```

#### 399. `bundles/bloxd.io/main.js` (Changed code · before: `L11768-L11770` → after: `L11768-L11770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11768-L11770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11768-L11770) · [Before (L11768-L11770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11768-L11770)

```diff
-             i: () => uE,
-             j: () => pE,
-             l: () => lE
+             h: () => Qk,
+             l: () => ck,
+             p: () => xk
```

#### 400. `bundles/bloxd.io/main.js` (Changed code · before: `L11772` → after: `L11772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11772) · [Before (L11772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11772)

```diff
-         }, , , , , , , , (EE, mE, XE) => {
+         }, , , , , , , , , (kk, mk, Gk) => {
```

#### 401. `bundles/bloxd.io/main.js` (Changed code · before: `L11774` → after: `L11774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11774) · [Before (L11774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11774)

```diff
-             b: () => uE
+             e: () => Qk
```

#### 402. `bundles/bloxd.io/main.js` (Changed code · before: `L11797` → after: `L11797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11797) · [Before (L11797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11797)

```diff
-         }, , , , , , , (EE, mE, XE) => {
+         }, , , , , , , , , (kk, mk, Gk) => {
```

#### 403. `bundles/bloxd.io/main.js` (Changed code · before: `L11799` → after: `L11799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11799) · [Before (L11799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11799)

```diff
-             b: () => uE
+             e: () => Qk
```

#### 404. `bundles/bloxd.io/main.js` (Changed code · before: `L11814` → after: `L11814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11814) · [Before (L11814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11814)

```diff
-         }, , , (EE, mE, XE) => {
+         }, , (kk, mk, Gk) => {
```

#### 405. `bundles/bloxd.io/main.js` (Changed code · before: `L11816` → after: `L11816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11816) · [Before (L11816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11816)

```diff
-             c: () => uE
+             e: () => Qk
```

#### 406. `bundles/bloxd.io/main.js` (Changed code · before: `L11833` → after: `L11833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11833) · [Before (L11833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11833)

```diff
-         }, , , , , , , (EE, mE, XE) => {
+         }, , , , , , , , , (kk, mk, Gk) => {
```

#### 407. `bundles/bloxd.io/main.js` (Changed code · before: `L11835` → after: `L11835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11835) · [Before (L11835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11835)

```diff
-             b: () => uE
+             e: () => Qk
```

#### 408. `bundles/bloxd.io/main.js` (Changed code · before: `L11857` → after: `L11857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11857) · [Before (L11857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11857)

```diff
-         }, , , , , , , (EE, mE, XE) => {
+         }, , , , (kk, mk, Gk) => {
```

#### 409. `bundles/bloxd.io/main.js` (Changed code · before: `L11883` → after: `L11883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11883) · [Before (L11883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11883)

```diff
-         }, , (EE, mE, XE) => {
+         }, , , (kk, mk, Gk) => {
```

#### 410. `bundles/bloxd.io/main.js` (Changed code · before: `L11885` → after: `L11885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11885) · [Before (L11885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11885)

```diff
-             d: () => uE
+             c: () => Qk
```

#### 411. `bundles/bloxd.io/main.js` (Changed code · before: `L11913` → after: `L11913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11913) · [Before (L11913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11913)

```diff
-         }, , , , , , , , (EE, mE, XE) => {
+         }, , , , (kk, mk, Gk) => {
```

#### 412. `bundles/bloxd.io/main.js` (Changed code · before: `L11915` → after: `L11915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11915) · [Before (L11915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11915)

```diff
-             e: () => uE
+             c: () => Qk
```

#### 413. `bundles/bloxd.io/main.js` (Changed code · before: `L11937` → after: `L11937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11937) · [Before (L11937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11937)

```diff
-         }, , , , , (EE, mE, XE) => {
+         }, , , , , , , , (kk, mk, Gk) => {
```

#### 414. `bundles/bloxd.io/main.js` (Changed code · before: `L11939` → after: `L11939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11939) · [Before (L11939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11939)

```diff
-             d: () => uE
+             e: () => Qk
```

#### 415. `bundles/bloxd.io/main.js` (Changed code · before: `L11965` → after: `L11965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11965) · [Before (L11965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11965)

```diff
-         }, , (EE, mE, XE) => {
+         }, , , , , , , , , (kk, mk, Gk) => {
```

#### 416. `bundles/bloxd.io/main.js` (Changed code · before: `L11980` → after: `L11980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11980) · [Before (L11980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11980)

```diff
-               dateAdded: XE(227).e
+               dateAdded: Gk(215).e
```

#### 417. `bundles/bloxd.io/main.js` (Changed code · before: `L11984` → after: `L11984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11984) · [Before (L11984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11984)

```diff
-         }, , , , , , , , (EE, mE, XE) => {
+         }, , , , , , , (kk, mk, Gk) => {
```

#### 418. `bundles/bloxd.io/main.js` (Changed code · before: `L11992` → after: `L11992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11992) · [Before (L11992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11992)

```diff
-         }, , , , , (EE, mE, XE) => {
+         }, , , , (kk, mk, Gk) => {
```

#### 419. `bundles/bloxd.io/main.js` (Changed code · before: `L11994` → after: `L11994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L11994) · [Before (L11994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L11994)

```diff
-             c: () => uE
+             b: () => Qk
```

#### 420. `bundles/bloxd.io/main.js` (Changed code · before: `L12024` → after: `L12024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12024) · [Before (L12024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12024)

```diff
-         }, , , , , , , , (EE, mE, XE) => {
+         }, , , , (kk, mk, Gk) => {
```

#### 421. `bundles/bloxd.io/main.js` (Changed code · before: `L12026` → after: `L12026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12026) · [Before (L12026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12026)

```diff
-             e: () => uE
+             d: () => Qk
```

#### 422. `bundles/bloxd.io/main.js` (Changed code · before: `L12041` → after: `L12041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12041) · [Before (L12041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12041)

```diff
-         }, , (EE, mE, XE) => {
+         }, , , , , (kk, mk, Gk) => {
```

#### 423. `bundles/bloxd.io/main.js` (Changed code · before: `L12043` → after: `L12043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12043) · [Before (L12043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12043)

```diff
-             e: () => uE
+             b: () => Qk
```

#### 424. `bundles/bloxd.io/main.js` (Changed code · before: `L12060` → after: `L12060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12060) · [Before (L12060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12060)

```diff
-         }, , , , , , , , (EE, mE, XE) => {
+         }, , , , , (kk, mk, Gk) => {
```

#### 425. `bundles/bloxd.io/main.js` (Changed code · before: `L12062` → after: `L12062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12062) · [Before (L12062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12062)

```diff
-             d: () => uE
+             c: () => Qk
```

#### 426. `bundles/bloxd.io/main.js` (Changed code · before: `L12085` → after: `L12085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12085) · [Before (L12085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12085)

```diff
-         }, , , , , , (EE, mE, XE) => {
+         }, , , (kk, mk, Gk) => {
```

#### 427. `bundles/bloxd.io/main.js` (Changed code · before: `L12087` → after: `L12087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12087) · [Before (L12087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12087)

```diff
-             e: () => uE
+             d: () => Qk
```

#### 428. `bundles/bloxd.io/main.js` (Changed code · before: `L12102` → after: `L12102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12102) · [Before (L12102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12102)

```diff
-         }, , , , , , , , , (EE, mE, XE) => {
+         }, , , , , , , , (kk, mk, Gk) => {
```

#### 429. `bundles/bloxd.io/main.js` (Changed code · before: `L12104` → after: `L12104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12104) · [Before (L12104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12104)

```diff
-             b: () => uE
+             c: () => Qk
```

#### 430. `bundles/bloxd.io/main.js` (Changed code · before: `L12120` → after: `L12120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12120) · [Before (L12120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12120)

```diff
-         }, , , , (EE, mE, XE) => {
+         }, , , (kk, mk, Gk) => {
```

#### 431. `bundles/bloxd.io/main.js` (Changed code · before: `L12122` → after: `L12122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12122) · [Before (L12122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12122)

```diff
-             c: () => uE
+             d: () => Qk
```

#### 432. `bundles/bloxd.io/main.js` (Changed code · before: `L12148` → after: `L12148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12148) · [Before (L12148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12148)

```diff
-         }, , , , , , (EE, mE, XE) => {
+         }, , (kk, mk, Gk) => {
```

#### 433. `bundles/bloxd.io/main.js` (Changed code · before: `L12150` → after: `L12150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12150) · [Before (L12150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12150)

```diff
-             b: () => uE
+             e: () => Qk
```

#### 434. `bundles/bloxd.io/main.js` (Changed code · before: `L12175` → after: `L12175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12175) · [Before (L12175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12175)

```diff
-         }, , , , , , , , (EE, mE, XE) => {
+         }, , , , , (kk, mk, Gk) => {
```

#### 435. `bundles/bloxd.io/main.js` (Changed code · before: `L12177` → after: `L12177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12177) · [Before (L12177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12177)

```diff
-             b: () => uE
+             d: () => Qk
```

#### 436. `bundles/bloxd.io/main.js` (Changed code · before: `L12202` → after: `L12202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12202) · [Before (L12202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12202)

```diff
-         }, , , , (EE, mE, XE) => {
+         }, , , , , (kk, mk, Gk) => {
```

#### 437. `bundles/bloxd.io/main.js` (Changed code · before: `L12204` → after: `L12204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12204) · [Before (L12204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12204)

```diff
-             e: () => uE
+             d: () => Qk
```

#### 438. `bundles/bloxd.io/main.js` (Changed code · before: `L12225` → after: `L12225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12225) · [Before (L12225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12225)

```diff
-         }, , , , (EE, mE, XE) => {
+         }, , , , , , , , , (kk, mk, Gk) => {
```

#### 439. `bundles/bloxd.io/main.js` (Changed code · before: `L12227` → after: `L12227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12227) · [Before (L12227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12227)

```diff
-             b: () => uE
+             d: () => Qk
```

#### 440. `bundles/bloxd.io/main.js` (Changed code · before: `L12241` → after: `L12241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12241) · [Before (L12241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12241)

```diff
-         }, , , , , , , (EE, mE, XE) => {
+         }, , , , , (kk, mk, Gk) => {
```

#### 441. `bundles/bloxd.io/main.js` (Changed code · before: `L12243` → after: `L12243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12243) · [Before (L12243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12243)

```diff
-             d: () => uE,
+             b: () => Qk,
```

#### 442. `bundles/bloxd.io/main.js` (Changed code · before: `L12267` → after: `L12267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12267) · [Before (L12267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12267)

```diff
-         }, , (EE, mE, XE) => {
+         }, , , , , , , , (kk, mk, Gk) => {
```

#### 443. `bundles/bloxd.io/main.js` (Changed code · before: `L12269` → after: `L12269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12269) · [Before (L12269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12269)

```diff
-             b: () => uE
+             e: () => Qk
```

#### 444. `bundles/bloxd.io/main.js` (Changed code · before: `L12287` → after: `L12287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12287) · [Before (L12287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12287)

```diff
-         }, , (EE, mE, XE) => {
+         }, , , , , (kk, mk, Gk) => {
```

#### 445. `bundles/bloxd.io/main.js` (Changed code · before: `L12289` → after: `L12289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12289) · [Before (L12289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12289)

```diff
-             d: () => uE
+             b: () => Qk
```

#### 446. `bundles/bloxd.io/main.js` (Changed code · before: `L12303` → after: `L12303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12303) · [Before (L12303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12303)

```diff
-         }, , , , , , (EE, mE, XE) => {
+         }, , , (kk, mk, Gk) => {
```

#### 447. `bundles/bloxd.io/main.js` (Changed code · before: `L12305` → after: `L12305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12305) · [Before (L12305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12305)

```diff
-             b: () => uE
+             c: () => Qk
```

#### 448. `bundles/bloxd.io/main.js` (Changed code · before: `L12331` → after: `L12331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12331) · [Before (L12331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12331)

```diff
-         }, , , , , , (EE, mE, XE) => {
+         }, , , , , , , , (kk, mk, Gk) => {
```

#### 449. `bundles/bloxd.io/main.js` (Changed code · before: `L12333` → after: `L12333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12333) · [Before (L12333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12333)

```diff
-             d: () => uE
+             e: () => Qk
```

#### 450. `bundles/bloxd.io/main.js` (Changed code · before: `L12351` → after: `L12351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12351) · [Before (L12351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12351)

```diff
-             b: () => uE
+             c: () => Qk
```

#### 451. `bundles/bloxd.io/main.js` (Changed code · before: `L12388` → after: `L12388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12388) · [Before (L12388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12388)

```diff
-         }, , , , , , , , , (EE, mE, XE) => {
+         }, , , , , , , , (kk, mk, Gk) => {
```

#### 452. `bundles/bloxd.io/main.js` (Changed code · before: `L12390` → after: `L12390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12390) · [Before (L12390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12390)

```diff
-             b: () => uE
+             c: () => Qk
```

#### 453. `bundles/bloxd.io/main.js` (Changed code · before: `L12406` → after: `L12406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12406) · [Before (L12406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12406)

```diff
-         }, , , , , , , , , (EE, mE, XE) => {
+         }, , , (kk, mk, Gk) => {
```

#### 454. `bundles/bloxd.io/main.js` (Changed code · before: `L12408` → after: `L12408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12408) · [Before (L12408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12408)

```diff
-             c: () => uE
+             e: () => Qk
```

#### 455. `bundles/bloxd.io/main.js` (Changed code · before: `L12428` → after: `L12428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12428) · [Before (L12428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12428)

```diff
-         }, , , , (EE, mE, XE) => {
+         }, , , , , (kk, mk, Gk) => {
```

#### 456. `bundles/bloxd.io/main.js` (Changed code · before: `L12430` → after: `L12430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12430) · [Before (L12430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12430)

```diff
-             d: () => uE
+             b: () => Qk
```

#### 457. `bundles/bloxd.io/main.js` (Changed code · before: `L12447` → after: `L12447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/main.js#L12447) · [Before (L12447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/main.js#L12447)

```diff
-         }, , (EE, mE, XE) => {
+         }, , , (kk, mk, Gk) => {
```
