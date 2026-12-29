# Changed — Bundle Modifications Report (Part 045 / 097)

- **Updated at**: `2026-12-30T02:01 JST`
- **Part**: `45 / 97` (**391** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 044](part-044.md) · [Part 046 →](part-046.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (766 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90)

#### 117. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1542` → after: `L1625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1625) · [Before (L1542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1542)

```diff
-                   left: null !== aZ && void 0 !== aZ ? aZ : 0,
+                   left: null !== xh && void 0 !== xh ? xh : 0,
```

#### 118. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1546` → after: `L1629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1629) · [Before (L1546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1546)

```diff
-               label: NZ ? `${gZ(NZ)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",JZ(NZ.distance,this.locale))}` : ""
+               label: Rh ? `${nh(Rh)} \xb7 ${this.distanceText(Rh.distance,Rh.distance<10?"tenths":"metres")}` : ""
```

#### 119. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1556-L1564` → after: `L1638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1638) · [Before (L1556-L1564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1556-L1564)

```diff
-             {
-               rotation: pZ,
-               transform: yZ
-             } = (0, GZ.e)(fZ, QZ, sZ, aZ.background.bounds);
-           IZ.minimap = {
-             transform: yZ,
-             iconRotation: -pZ + "rad"
-           };
-           const [rZ, NZ] = (0, GZ.d)(fZ, QZ, aZ.background.bounds);
+             [Oh, vh] = (0, kh.c)(bh, Bh, xh.background.bounds);
```

#### 120. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1569` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1643) · [Before (L1569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1569)

```diff
-             rotation: -pZ + "rad"
+             rotation: (0, kh.d)(Vh)
```

#### 121. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1578` → after: `L1652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1652) · [Before (L1578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1578)

```diff
-           } = aZ.background, [fZ, QZ] = (0, GZ.d)(KZ.position[0] - aZ.mapOrigin[0], KZ.position[2] - aZ.mapOrigin[2], ZZ);
+           } = xh.background, [bh, Bh] = (0, kh.c)(th.position[0] - xh.mapOrigin[0], th.position[2] - xh.mapOrigin[2], hh);
```

#### 122. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1590-L1594` → after: `L1664-L1669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1664-L1669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1664-L1669) · [Before (L1590-L1594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1590-L1594)

```diff
-           const fZ = Math.hypot(...KZ.position.map(((fZ, QZ) => fZ - ZZ[QZ]))),
-             aZ = Math.round(fZ),
-             sZ = "talk" === KZ.questMarkerIcon ? Math.min(1, Math.max(0, (10 - fZ) / 5)) : 0,
-             GZ = QZ.projectWorldPosToViewport(KZ.position),
-             pZ = GZ && QZ.projectWorldPosToViewport([KZ.position[0], KZ.position[1] - 1, KZ.position[2]]);
+           const {
+             position: bh
+           } = th, xh = Math.hypot(bh[0] - hh[0], bh[1] - hh[1], bh[2] - hh[2]), Vh = "talk" === th.questMarkerIcon ? Math.min(1, Math.max(0, (10 - xh) / 5)) : 0, kh = Bh.projectWorldPosToViewport(bh), Oh = Vh > 0 && kh ? Bh.projectWorldPosToViewport([bh[0], bh[1] - 1, bh[2]]) : n … [truncated]
+             x: vh,
+             y: Zh
+           } = null !== kh && void 0 !== kh ? kh : Bh.projectWorldPosToScreenPos(bh);
```

#### 123. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1596` → after: `L1671-L1672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1671-L1672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1671-L1672) · [Before (L1596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1596)

```diff
-             ...QZ.projectWorldPosToScreenPos(KZ.position),
+             x: vh,
+             y: Zh,
```

#### 124. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1604-L1605` → after: `L1680-L1681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1680-L1681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1680-L1681) · [Before (L1604-L1605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1604-L1605)

```diff
-             distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(aZ)),
-             hint: "search" === KZ.questMarkerIcon && Math.hypot(KZ.position[0] - ZZ[0], KZ.position[2] - ZZ[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
+             distance: this.distanceText(xh, "metres"),
+             hint: "search" === th.questMarkerIcon && Math.hypot(bh[0] - hh[0], bh[2] - hh[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
```

#### 125. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1611` → after: `L1687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1687) · [Before (L1611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1611)

```diff
-         this.Jv = !0, this.snapshot = null, this.display.dispose()
+         this.UH = !0, this.snapshot = null, this.display.dispose()
```

#### 126. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1638-L1639` → after: `L1714-L1715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1714-L1715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1714-L1715) · [Before (L1638-L1639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1638-L1639)

```diff
-           label: this.translate(`skyblockGame:${ZZ}`),
-           description: this.translate(`skyblockGame:${ZZ}Description`)
+           label: this.translate(`skyblockGame:${hh}`),
+           description: this.translate(`skyblockGame:${hh}Description`)
```

#### 127. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1659` → after: `L1735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1735) · [Before (L1659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1659)

```diff
-         }), fZ("skyblockGame:noYoungCropXp")] : Object.entries("mining" === ZZ ? uf : zf).map((ZZ => {
+         }), bh("skyblockGame:noYoungCropXp")] : Object.entries("mining" === hh ? fb : Kb).map((hh => {
```

#### 128. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1677` → after: `L1753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1753) · [Before (L1677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1677)

```diff
-         if (!this.Jv) {
+         if (!this.UH) {
```

#### 129. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1703` → after: `L1779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1779) · [Before (L1703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1703)

```diff
-         if (!this.progress || this.Jv || QZ) return;
+         if (!this.progress || this.UH || Bh) return;
```

#### 130. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1706` → after: `L1782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1782) · [Before (L1706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1706)

```diff
-           return "Air" === fZ || fZ === `Barkless ${ZZ}` ? Object.hasOwn(Kf, QZ) ? {
+           return "Air" === bh || bh === `Barkless ${hh}` ? Object.hasOwn(Hb, Bh) ? {
```

#### 131. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1739` → after: `L1815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1815) · [Before (L1739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1739)

```diff
-         if (this.Jv) return;
+         if (this.UH) return;
```

#### 132. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1756` → after: `L1832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1832) · [Before (L1756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1756)

```diff
-           levelUpToken: null !== sZ && void 0 !== sZ ? sZ : pZ
+           levelUpToken: null !== Vh && void 0 !== Vh ? Vh : Oh
```

#### 133. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1802` → after: `L1878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1878) · [Before (L1802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1802)

```diff
-           detail: null !== (ZZ = aZ.find((ZZ => ZZ.selected))) && void 0 !== ZZ ? ZZ : null,
+           detail: null !== (hh = xh.find((hh => hh.selected))) && void 0 !== hh ? hh : null,
```

#### 134. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1809` → after: `L1885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1885) · [Before (L1809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1809)

```diff
-             levelUpToken: null !== (fZ = null === (QZ = this.recent) || void 0 === QZ ? void 0 : QZ.levelUpToken) && void 0 !== fZ ? fZ : null,
+             levelUpToken: null !== (bh = null === (Bh = this.recent) || void 0 === Bh ? void 0 : Bh.levelUpToken) && void 0 !== bh ? bh : null,
```

#### 135. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1843` → after: `L1919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1919) · [Before (L1843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1843)

```diff
-           this.selected = null !== (ZZ = null === (fZ = this.authoritative) || void 0 === fZ ? void 0 : fZ.trackedQuestId) && void 0 !== ZZ ? ZZ : null, this.show()
+           this.selected = null !== (hh = null === (bh = this.authoritative) || void 0 === bh ? void 0 : bh.trackedQuestId) && void 0 !== hh ? hh : null, this.show()
```

#### 136. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1850` → after: `L1926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1926) · [Before (L1850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1850)

```diff
-           !this.Jv && null !== ZZ && void 0 !== ZZ && ZZ.canTrack && (this.trackReplyDeadline = this.now() + aZ.d, this.requestTracking(ZZ.id), this.emit())
+           !this.UH && null !== hh && void 0 !== hh && hh.canTrack && (this.trackReplyDeadline = this.now() + xh.d, this.requestTracking(hh.id), this.emit())
```

#### 137. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1859` → after: `L1935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1935) · [Before (L1859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1859)

```diff
-         return null !== (ZZ = null === (fZ = this.authoritative) || void 0 === fZ ? void 0 : fZ.trackedQuestId) && void 0 !== ZZ ? ZZ : null
+         return null !== (hh = null === (bh = this.authoritative) || void 0 === bh ? void 0 : bh.trackedQuestId) && void 0 !== hh ? hh : null
```

#### 138. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1862` → after: `L1938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1938) · [Before (L1862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1862)

```diff
-         !this.Jv && this.notifications.enqueue(ZZ) && this.emitNotification()
+         !this.UH && this.notifications.enqueue(hh) && this.emitNotification()
```

#### 139. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1869-L1870` → after: `L1945-L1946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1945-L1946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1945-L1946) · [Before (L1869-L1870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1869-L1870)

```diff
-         if (this.Jv) return;
-         this.notifications.oC() && this.emitNotification();
+         if (this.UH) return;
+         this.notifications.pW() && this.emitNotification();
```

#### 140. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1881` → after: `L1957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1957) · [Before (L1881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1881)

```diff
-         if (!this.Jv)
+         if (!this.UH)
```

#### 141. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1893-L1895` → after: `L1969-L1971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1969-L1971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1969-L1971) · [Before (L1893-L1895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1893-L1895)

```diff
-             params: null !== (fZ = ZZ.npcNoteParams) && void 0 !== fZ ? fZ : {},
-             nameKeys: null !== (QZ = ZZ.npcNoteNameKeys) && void 0 !== QZ ? QZ : {},
-             iconItem: null !== (aZ = ZZ.npcNoteIconItem) && void 0 !== aZ ? aZ : null
+             params: null !== (bh = hh.npcNoteParams) && void 0 !== bh ? bh : {},
+             nameKeys: null !== (Bh = hh.npcNoteNameKeys) && void 0 !== Bh ? Bh : {},
+             iconItem: null !== (xh = hh.npcNoteIconItem) && void 0 !== xh ? xh : null
```

#### 142. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1904` → after: `L1980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1980) · [Before (L1904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1904)

```diff
-           this.authoritative = ZZ.snapshot, this.notifications.oC() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
+           this.authoritative = hh.snapshot, this.notifications.pW() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
```

#### 143. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1913` → after: `L1989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1989) · [Before (L1913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1913)

```diff
-         this.Jv || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
+         this.UH || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
```

#### 144. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1917` → after: `L1993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1993) · [Before (L1917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1917)

```diff
-         return null !== (ZZ = this.translateWithIcons) && void 0 !== ZZ ? ZZ : this.translate
+         return null !== (hh = this.translateWithIcons) && void 0 !== hh ? hh : this.translate
```

#### 145. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1948-L1949` → after: `L2024-L2025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2024-L2025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2024-L2025) · [Before (L1948-L1949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1948-L1949)

```diff
-           finished: new Set([...null !== (QZ = null === rZ || void 0 === rZ ? void 0 : rZ.finished) && void 0 !== QZ ? QZ : [], ...pZ]),
-           unlocked: new Set([...null !== (aZ = null === rZ || void 0 === rZ ? void 0 : rZ.unlocked) && void 0 !== aZ ? aZ : [], ...yZ])
+           finished: new Set([...null !== (Bh = null === Zh || void 0 === Zh ? void 0 : Zh.finished) && void 0 !== Bh ? Bh : [], ...Oh]),
+           unlocked: new Set([...null !== (xh = null === Zh || void 0 === Zh ? void 0 : Zh.unlocked) && void 0 !== xh ? xh : [], ...vh])
```

#### 146. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1959` → after: `L2035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2035) · [Before (L1959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1959)

```diff
-             const gZ = null !== (QZ = fZ.handInNpcName) && void 0 !== QZ ? QZ : ZZ.giverName,
+             const nh = null !== (Bh = bh.handInNpcName) && void 0 !== Bh ? Bh : hh.giverName,
```

#### 147. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1981` → after: `L2057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2057) · [Before (L1981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1981)

```diff
-               iconItem: KZ && null !== (aZ = fZ.questIconItem) && void 0 !== aZ ? aZ : null,
+               iconItem: Th && null !== (xh = bh.questIconItem) && void 0 !== xh ? xh : null,
```

#### 148. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2002` → after: `L2078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2078) · [Before (L2002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2002)

```diff
-           focusStep: null !== (aZ = yZ.find((ZZ => null !== ZZ.barPercent))) && void 0 !== aZ ? aZ : null,
+           focusStep: null !== (xh = vh.find((hh => null !== hh.barPercent))) && void 0 !== xh ? xh : null,
```

#### 149. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2011` → after: `L2087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2087) · [Before (L2011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2011)

```diff
-         const gZ = [...null !== (ZZ = null === (fZ = this.authoritative) || void 0 === fZ ? void 0 : fZ.active) && void 0 !== ZZ ? ZZ : [], ...null !== (QZ = null === (aZ = this.authoritative) || void 0 === aZ ? void 0 : aZ.completed) && void 0 !== QZ ? QZ : []];
+         const nh = [...null !== (hh = null === (bh = this.authoritative) || void 0 === bh ? void 0 : bh.active) && void 0 !== hh ? hh : [], ...null !== (Bh = null === (xh = this.authoritative) || void 0 === xh ? void 0 : xh.completed) && void 0 !== Bh ? Bh : []];
```

#### 150. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2013-L2014` → after: `L2089-L2090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2089-L2090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2089-L2090) · [Before (L2013-L2014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2013-L2014)

```diff
-         gZ.some((ZZ => ZZ.id === this.selected)) || (this.selected = null !== (IZ = null !== (CZ = null === (KZ = this.authoritative) || void 0 === KZ ? void 0 : KZ.trackedQuestId) && void 0 !== CZ ? CZ : null === (vZ = gZ[0]) || void 0 === vZ ? void 0 : vZ.id) && void 0 !== IZ ? … [truncated]
-         const uZ = null !== (sZ = null === (GZ = this.authoritative) || void 0 === GZ ? void 0 : GZ.active.map((ZZ => this.entry(ZZ, !1)))) && void 0 !== sZ ? sZ : [];
+         nh.some((hh => hh.id === this.selected)) || (this.selected = null !== (oh = null !== (Wh = null === (Th = this.authoritative) || void 0 === Th ? void 0 : Th.trackedQuestId) && void 0 !== Wh ? Wh : null === (Hh = nh[0]) || void 0 === Hh ? void 0 : Hh.id) && void 0 !== oh ? … [truncated]
+         const th = null !== (Vh = null === (kh = this.authoritative) || void 0 === kh ? void 0 : kh.active.map((hh => this.entry(hh, !1)))) && void 0 !== Vh ? Vh : [];
```

#### 151. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2016` → after: `L2092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2092) · [Before (L2016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2016)

```diff
-         const qZ = null !== (pZ = null === (yZ = this.authoritative) || void 0 === yZ ? void 0 : yZ.completed.map((ZZ => this.entry(ZZ, !0)))) && void 0 !== pZ ? pZ : [];
+         const fh = null !== (Oh = null === (vh = this.authoritative) || void 0 === vh ? void 0 : vh.completed.map((hh => this.entry(hh, !0)))) && void 0 !== Oh ? Oh : [];
```

#### 152. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2023-L2024` → after: `L2099-L2100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2099-L2100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2099-L2100) · [Before (L2023-L2024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2023-L2024)

```diff
-           detail: null !== (rZ = [...uZ, ...qZ].find((ZZ => ZZ.selected))) && void 0 !== rZ ? rZ : null,
-           tracked: null !== (NZ = uZ.find((ZZ => ZZ.tracked))) && void 0 !== NZ ? NZ : null,
+           detail: null !== (Zh = [...th, ...fh].find((hh => hh.selected))) && void 0 !== Zh ? Zh : null,
+           tracked: null !== (Rh = th.find((hh => hh.tracked))) && void 0 !== Rh ? Rh : null,
```

#### 153. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2034` → after: `L2110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2110) · [Before (L2034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2034)

```diff
-       return null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.active.find((fZ => fZ.id === ZZ.trackedQuestId))) && void 0 !== fZ ? fZ : null
+       return null !== (bh = null === hh || void 0 === hh ? void 0 : hh.active.find((bh => bh.id === hh.trackedQuestId))) && void 0 !== bh ? bh : null
```

#### 154. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2065` → after: `L2141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2141) · [Before (L2065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2065)

```diff
-         if (!this.Jv) return "open" === ZZ.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== ZZ.kind ? "snapshot" === ZZ.kind && (this.authoritative = ZZ.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (fZ = null === (QZ = this.p … [truncated]
+         if (!this.UH) return "open" === hh.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== hh.kind ? "snapshot" === hh.kind && (this.authoritative = hh.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (bh = null === (Bh = this.p … [truncated]
```

#### 155. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2076` → after: `L2152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2152) · [Before (L2076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2076)

```diff
-         void 0 !== QZ ? this.open && this.pickerDungeonId === ZZ || (this.pickerDungeonId = ZZ, this.pageIndex = Math.max(0, QZ.difficulties.findLastIndex((ZZ => null !== ZZ.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknow … [truncated]
+         void 0 !== Bh ? this.open && this.pickerDungeonId === hh || (this.pickerDungeonId = hh, this.pageIndex = Math.max(0, Bh.difficulties.findLastIndex((hh => null !== hh.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknow … [truncated]
```

#### 156. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2080` → after: `L2156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2156) · [Before (L2080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2080)

```diff
-         const aZ = null !== (fZ = null === (QZ = this.pickerEntry()) || void 0 === QZ ? void 0 : QZ.difficulties.length) && void 0 !== fZ ? fZ : 0;
+         const xh = null !== (bh = null === (Bh = this.pickerEntry()) || void 0 === Bh ? void 0 : Bh.difficulties.length) && void 0 !== bh ? bh : 0;
```

#### 157. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2085` → after: `L2161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2161) · [Before (L2085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2085)

```diff
-         return null !== (ZZ = null === (fZ = this.authoritative) || void 0 === fZ ? void 0 : fZ.dungeons.find((ZZ => ZZ.id === this.pickerDungeonId))) && void 0 !== ZZ ? ZZ : null
+         return null !== (hh = null === (bh = this.authoritative) || void 0 === bh ? void 0 : bh.dungeons.find((hh => hh.id === this.pickerDungeonId))) && void 0 !== hh ? hh : null
```

#### 158. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2111` → after: `L2187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2187) · [Before (L2111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2111)

```diff
-           beatenSummary: `${QZ} / ${fZ.length}`,
+           beatenSummary: `${Bh} / ${bh.length}`,
```

#### 159. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2126-L2129` → after: `L2202-L2205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2202-L2205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2202-L2205) · [Before (L2126-L2129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2126-L2129)

```diff
-             bossMobType: null !== (aZ = null === yZ || void 0 === yZ ? void 0 : yZ.bossMobType) && void 0 !== aZ ? aZ : null,
-             bossMobVariation: null !== (sZ = null === yZ || void 0 === yZ ? void 0 : yZ.bossMobVariation) && void 0 !== sZ ? sZ : null,
-             lockedHint: null !== (GZ = null === rZ || void 0 === rZ ? void 0 : rZ.text) && void 0 !== GZ ? GZ : null,
-             lockedHintHighlight: null !== (pZ = null === rZ || void 0 === rZ ? void 0 : rZ.highlight) && void 0 !== pZ ? pZ : null,
+             bossMobType: null !== (xh = null === vh || void 0 === vh ? void 0 : vh.bossMobType) && void 0 !== xh ? xh : null,
+             bossMobVariation: null !== (Vh = null === vh || void 0 === vh ? void 0 : vh.bossMobVariation) && void 0 !== Vh ? Vh : null,
+             lockedHint: null !== (kh = null === Zh || void 0 === Zh ? void 0 : Zh.text) && void 0 !== kh ? kh : null,
+             lockedHintHighlight: null !== (Oh = null === Zh || void 0 === Zh ? void 0 : Zh.highlight) && void 0 !== Oh ? Oh : null,
```

#### 160. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2153-L2154` → after: `L2229-L2230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2229-L2230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2229-L2230) · [Before (L2153-L2154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2153-L2154)

```diff
-         const GZ = null !== (QZ = null === (aZ = this.authoritative) || void 0 === aZ ? void 0 : aZ.dungeons) && void 0 !== QZ ? QZ : [],
-           pZ = fZ > 0 ? ZZ : null !== (sZ = GZ[GZ.indexOf(ZZ) - 1]) && void 0 !== sZ ? sZ : null,
+         const kh = null !== (Bh = null === (xh = this.authoritative) || void 0 === xh ? void 0 : xh.dungeons) && void 0 !== Bh ? Bh : [],
+           Oh = bh > 0 ? hh : null !== (Vh = kh[kh.indexOf(hh) - 1]) && void 0 !== Vh ? Vh : null,
```

#### 161. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2208` → after: `L2284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2284) · [Before (L2208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2208)

```diff
-         const aZ = null !== (ZZ = null === (fZ = this.authoritative) || void 0 === fZ ? void 0 : fZ.dungeons) && void 0 !== ZZ ? ZZ : [];
+         const xh = null !== (hh = null === (bh = this.authoritative) || void 0 === bh ? void 0 : bh.dungeons) && void 0 !== hh ? hh : [];
```

#### 162. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2210` → after: `L2286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2286) · [Before (L2210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2210)

```diff
-         aZ.some((ZZ => ZZ.id === this.selected)) || (this.selected = null !== (sZ = null === (GZ = aZ[0]) || void 0 === GZ ? void 0 : GZ.id) && void 0 !== sZ ? sZ : null);
+         xh.some((hh => hh.id === this.selected)) || (this.selected = null !== (Vh = null === (kh = xh[0]) || void 0 === kh ? void 0 : kh.id) && void 0 !== Vh ? Vh : null);
```

#### 163. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2216` → after: `L2292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2292) · [Before (L2216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2216)

```diff
-           detail: null !== (QZ = pZ.find((ZZ => ZZ.selected))) && void 0 !== QZ ? QZ : null,
+           detail: null !== (Bh = Oh.find((hh => hh.selected))) && void 0 !== Bh ? Bh : null,
```

#### 164. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2397` → after: `L2473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2473) · [Before (L2397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2397)

```diff
-       for (const [ZZ, fZ] of Object.entries(null !== (uQ = Dy.blocks) && void 0 !== uQ ? uQ : {})) {
+       for (const [hh, bh] of Object.entries(null !== (tB = qv.blocks) && void 0 !== tB ? tB : {})) {
```

#### 165. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2404` → after: `L2480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2480) · [Before (L2404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2404)

```diff
-       for (const ZZ of null !== (qQ = Dy.drops) && void 0 !== qQ ? qQ : []) {
+       for (const hh of null !== (fB = qv.drops) && void 0 !== fB ? fB : []) {
```

#### 166. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2442` → after: `L2518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2518) · [Before (L2442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2442)

```diff
-         if (!this.Jv)
+         if (!this.UH)
```

#### 167. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2472` → after: `L2548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2548) · [Before (L2472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2472)

```diff
-           detail: null !== (ZZ = fZ.find((ZZ => ZZ.selected))) && void 0 !== ZZ ? ZZ : null,
+           detail: null !== (hh = bh.find((hh => hh.selected))) && void 0 !== hh ? hh : null,
```

#### 168. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2484` → after: `L2560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2560) · [Before (L2484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2484)

```diff
-           label: this.translate(`skyblockGame:${ZZ}`),
+           label: this.translate(`skyblockGame:${hh}`),
```

#### 169. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2495` → after: `L2571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2571) · [Before (L2495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2495)

```diff
-         const aZ = null !== (fZ = this.counts.get(ZZ.id)) && void 0 !== fZ ? fZ : 0,
+         const xh = null !== (bh = this.counts.get(hh.id)) && void 0 !== bh ? bh : 0,
```

#### 170. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2497` → after: `L2573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2573) · [Before (L2497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2497)

```diff
-           GZ = null !== (QZ = ZZ.tiers[sZ]) && void 0 !== QZ ? QZ : null,
+           kh = null !== (Bh = hh.tiers[Vh]) && void 0 !== Bh ? Bh : null,
```

#### 171. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2521` → after: `L2597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2597) · [Before (L2521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2521)

```diff
-           skill: this.translate(`skyblockGame:${ZZ.category}`)
+           skill: this.translate(`skyblockGame:${hh.category}`)
```

#### 172. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2531` → after: `L2607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2607) · [Before (L2531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2531)

```diff
-         return zQ(ZZ, null !== (fZ = this.counts.get(ZZ.id)) && void 0 !== fZ ? fZ : 0)
+         return XB(hh, null !== (bh = this.counts.get(hh.id)) && void 0 !== bh ? bh : 0)
```

#### 173. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2545` → after: `L2621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2621) · [Before (L2545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2545)

```diff
-         this.jI = ZZ, this.storage = fZ, this.now = QZ, this.view = null, this.token = 0, this.hideTimer = null
+         this.OW = hh, this.storage = bh, this.now = Bh, this.view = null, this.token = 0, this.hideTimer = null
```

#### 174. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2567` → after: `L2643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2643) · [Before (L2567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2567)

```diff
-         "arrival" === (null === (fZ = this.view) || void 0 === fZ ? void 0 : fZ.phase) && this.view.token === ZZ && (this.clearTimer(), this.view = null, this.jI(null))
+         "arrival" === (null === (bh = this.view) || void 0 === bh ? void 0 : bh.phase) && this.view.token === hh && (this.clearTimer(), this.view = null, this.OW(null))
```

#### 175. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2579-L2580` → after: `L2655-L2656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2655-L2656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2655-L2656) · [Before (L2579-L2580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2579-L2580)

```diff
-         }, this.jI(this.view), this.hideTimer = setTimeout((() => {
-           this.hideTimer = null, this.view = null, this.jI(null), null === GZ || void 0 === GZ || GZ()
+         }, this.OW(this.view), this.hideTimer = setTimeout((() => {
+           this.hideTimer = null, this.view = null, this.OW(null), null === kh || void 0 === kh || kh()
```

#### 176. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2596` → after: `L2672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2672) · [Before (L2596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2596)

```diff
-         this.jI = ZZ, this.isBusy = fZ, this.holdQuestPopups = QZ, this.onHeldCoinsChanged = aZ, this.onCoinLanded = sZ, this.onStarted = GZ, this.onFinished = pZ, this.onItemLanded = yZ, this.now = rZ, this.held = [], this.queue = [], this.playing = null, this.token = 0
+         this.OW = hh, this.isBusy = bh, this.holdQuestPopups = Bh, this.onHeldCoinsChanged = xh, this.onCoinLanded = Vh, this.onStarted = kh, this.onFinished = Oh, this.onItemLanded = vh, this.now = Zh, this.held = [], this.queue = [], this.playing = null, this.token = 0
```

#### 177. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2600` → after: `L2676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2676) · [Before (L2600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2600)

```diff
-         return null !== (ZZ = null === (fZ = this.playing) || void 0 === fZ ? void 0 : fZ.view) && void 0 !== ZZ ? ZZ : null
+         return null !== (hh = null === (bh = this.playing) || void 0 === bh ? void 0 : bh.view) && void 0 !== hh ? hh : null
```

#### 178. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2606` → after: `L2682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2682) · [Before (L2606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2606)

```diff
-         return QZ - (null !== (ZZ = null === (fZ = this.playing) || void 0 === fZ ? void 0 : fZ.released) && void 0 !== ZZ ? ZZ : 0)
+         return Bh - (null !== (hh = null === (bh = this.playing) || void 0 === bh ? void 0 : bh.released) && void 0 !== hh ? hh : 0)
```

#### 179. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2609` → after: `L2685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2685) · [Before (L2609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2609)

```diff
-         "dailyRewardClaimed" !== ZZ.kind ? (this.queue.push(ZZ), this.oC()) : this.held.push({
+         "dailyRewardClaimed" !== hh.kind ? (this.queue.push(hh), this.pW()) : this.held.push({
```

#### 180. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2633` → after: `L2709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2709) · [Before (L2633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2633)

```diff
-         null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.jI(null)
+         null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.OW(null)
```

#### 181. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2653` → after: `L2729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2729) · [Before (L2653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2653)

```diff
-         }, this.holdQuestPopups(!0), this.jI(QZ), this.onStarted(QZ)
+         }, this.holdQuestPopups(!0), this.OW(Bh), this.onStarted(Bh)
```

#### 182. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2656` → after: `L2732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2732) · [Before (L2656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2656)

```diff
-         this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.jI(null), this.onHeldCoinsChanged(), this.onFinished()
+         this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.OW(null), this.onHeldCoinsChanged(), this.onFinished()
```

#### 183. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2677` → after: `L2753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2753) · [Before (L2677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2677)

```diff
-         this.jI = ZZ, this.isBusy = fZ, this.onStarted = QZ, this.now = aZ, this.waiting = [], this.playing = null, this.token = 0, this.itemName = ZZ => ZZ
+         this.OW = hh, this.isBusy = bh, this.onStarted = Bh, this.now = xh, this.waiting = [], this.playing = null, this.token = 0, this.itemName = hh => hh
```

#### 184. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2681` → after: `L2757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2757) · [Before (L2681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2681)

```diff
-         return null !== (ZZ = null === (fZ = this.playing) || void 0 === fZ ? void 0 : fZ.view) && void 0 !== ZZ ? ZZ : null
+         return null !== (hh = null === (bh = this.playing) || void 0 === bh ? void 0 : bh.view) && void 0 !== hh ? hh : null
```

#### 185. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2687` → after: `L2763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2763) · [Before (L2687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2687)

```diff
-         this.waiting.push(...ZZ.mailLetters), this.oC()
+         this.waiting.push(...hh.mailLetters), this.pW()
```

#### 186. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2691` → after: `L2767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2767) · [Before (L2691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2691)

```diff
-         null !== this.playing && ZZ - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.jI(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(ZZ)
+         null !== this.playing && hh - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.OW(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(hh)
```

#### 187. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2694` → after: `L2770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2770) · [Before (L2694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2694)

```diff
-         this.playing = null, this.waiting = [], this.jI(null)
+         this.playing = null, this.waiting = [], this.OW(null)
```

#### 188. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2708` → after: `L2784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2784) · [Before (L2708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2708)

```diff
-         }, this.jI(QZ), this.onStarted(QZ)
+         }, this.OW(Bh), this.onStarted(Bh)
```

#### 189. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2718` → after: `L2794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2794) · [Before (L2718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2718)

```diff
-               label: null !== (fZ = ZZ.mailItemLabel) && void 0 !== fZ ? fZ : this.itemName(ZZ.mailItemName)
+               label: null !== (bh = hh.mailItemLabel) && void 0 !== bh ? bh : this.itemName(hh.mailItemName)
```

#### 190. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2731` → after: `L2807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2807) · [Before (L2731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2731)

```diff
-       const fZ = [`M ${ZZ[0].x} ${ZZ[0].y}`];
+       const bh = [`M ${hh[0].x} ${hh[0].y}`];
```

#### 191. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2734` → after: `L2810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2810) · [Before (L2734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2734)

```diff
-         fZ.push(`Q ${ZZ[aZ].x} ${ZZ[aZ].y} ${(ZZ[aZ].x+QZ.x)/2} ${(ZZ[aZ].y+QZ.y)/2}`)
+         bh.push(`Q ${hh[xh].x} ${hh[xh].y} ${(hh[xh].x+Bh.x)/2} ${(hh[xh].y+Bh.y)/2}`)
```

#### 192. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2737` → after: `L2813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2813) · [Before (L2737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2737)

```diff
-       return fZ.push(`L ${QZ.x} ${QZ.y}`), fZ.join(" ")
+       return bh.push(`L ${Bh.x} ${Bh.y}`), bh.join(" ")
```

#### 193. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2741` → after: `L2817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2817) · [Before (L2741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2741)

```diff
-       return ZZ < fZ ? `${ZZ}|${fZ}` : `${fZ}|${ZZ}`
+       return hh < bh ? `${hh}|${bh}` : `${bh}|${hh}`
```

#### 194. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2770` → after: `L2846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2846) · [Before (L2770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2770)

```diff
-         if (!this.Jv)
+         if (!this.UH)
```

#### 195. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2783` → after: `L2859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2859) · [Before (L2783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2783)

```diff
-             QZ.e(167).then((() => QZ(10017))).then((QZ => {
+             Bh.e(168).then((() => Bh(10054))).then((Bh => {
```

#### 196. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2787` → after: `L2863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2863) · [Before (L2787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2787)

```diff
-               this.Jv || fZ !== this.graphCount || (this.layout = function(ZZ, fZ, QZ) {
+               this.UH || bh !== this.graphCount || (this.layout = function(hh, bh, Bh) {
```

#### 197. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2811-L2812` → after: `L2887-L2888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2887-L2888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2887-L2888) · [Before (L2811-L2812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2811-L2812)

```diff
-                   width: Math.ceil(null !== (aZ = NZ.width) && void 0 !== aZ ? aZ : 0),
-                   height: Math.ceil(null !== (sZ = NZ.height) && void 0 !== sZ ? sZ : 0),
+                   width: Math.ceil(null !== (xh = Rh.width) && void 0 !== xh ? xh : 0),
+                   height: Math.ceil(null !== (Vh = Rh.height) && void 0 !== Vh ? Vh : 0),
```

#### 198. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2818-L2819` → after: `L2894-L2895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2894-L2895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2894-L2895) · [Before (L2818-L2819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2818-L2819)

```diff
-                       left: (null !== (fZ = aZ.x) && void 0 !== fZ ? fZ : 0) - 95,
-                       top: (null !== (QZ = aZ.y) && void 0 !== QZ ? QZ : 0) - 26
+                       left: (null !== (bh = xh.x) && void 0 !== bh ? bh : 0) - 95,
+                       top: (null !== (Bh = xh.y) && void 0 !== Bh ? Bh : 0) - 26
```

#### 199. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2825` → after: `L2901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2901) · [Before (L2825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2825)

```diff
-                       aZ = null !== (fZ = GZ.edge(QZ.graphFromId, QZ.graphToId).points) && void 0 !== fZ ? fZ : [];
+                       xh = null !== (bh = kh.edge(Bh.graphFromId, Bh.graphToId).points) && void 0 !== bh ? bh : [];
```

#### 200. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2828-L2829` → after: `L2904-L2905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2904-L2905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2904-L2905) · [Before (L2828-L2829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2828-L2829)

```diff
-                       key: `${ZZ.graphFromId}|${ZZ.graphToId}|${ZZ.graphEdgeKind}`,
-                       path: iQ(QZ.graphFromId === ZZ.graphFromId ? aZ : [...aZ].reverse())
+                       key: `${hh.graphFromId}|${hh.graphToId}|${hh.graphEdgeKind}`,
+                       path: gB(Bh.graphFromId === hh.graphFromId ? xh : [...xh].reverse())
```

#### 201. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2858` → after: `L2934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2934) · [Before (L2858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2858)

```diff
-         return null !== (ZZ = null === this.hoveredId || null === (fZ = this.layout) || void 0 === fZ ? void 0 : fZ.plans.get(this.hoveredId)) && void 0 !== ZZ ? ZZ : new Set
+         return null !== (hh = null === this.hoveredId || null === (bh = this.layout) || void 0 === bh ? void 0 : bh.plans.get(this.hoveredId)) && void 0 !== hh ? hh : new Set
```

#### 202. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2886` → after: `L2962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2962) · [Before (L2886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2886)

```diff
-               detail: null === QZ.graphGiverName ? QZ.graphZoneId : `${QZ.graphGiverName} \xb7 ${QZ.graphZoneId}`,
+               detail: null === Bh.graphGiverName ? Bh.graphZoneId : `${Bh.graphGiverName} \xb7 ${Bh.graphZoneId}`,
```

#### 203. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2911` → after: `L2987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2987) · [Before (L2911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2911)

```diff
-     var UQ = QZ(10391);
+     var qB = Bh(10431);
```

#### 204. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2940-L2941` → after: `L3016-L3017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3016-L3017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3016-L3017) · [Before (L2940-L2941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2940-L2941)

```diff
-             "--from-x": `calc(var(--sword-size) * ${(Math.cos(QZ)*aZ).toFixed(3)})`,
-             "--from-y": `calc(var(--sword-size) * ${(Math.sin(QZ)*aZ).toFixed(3)})`,
+             "--from-x": `calc(var(--sword-size) * ${(Math.cos(Bh)*xh).toFixed(3)})`,
+             "--from-y": `calc(var(--sword-size) * ${(Math.sin(Bh)*xh).toFixed(3)})`,
```

#### 205. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2944-L2945` → after: `L3020-L3021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3020-L3021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3020-L3021) · [Before (L2944-L2945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2944-L2945)

```diff
-             "--duration": `${(1.8+7*fZ%5*.35).toFixed(2)}s`,
-             "--delay": `${(-.83*fZ%3).toFixed(2)}s`
+             "--duration": `${(1.8+7*bh%5*.35).toFixed(2)}s`,
+             "--delay": `${(-.83*bh%3).toFixed(2)}s`
```

#### 206. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2963-L2966` → after: `L3039-L3042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3039-L3042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3039-L3042) · [Before (L2963-L2966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2963-L2966)

```diff
-           "--distance": `${sZ.toFixed(2)}rem`,
-           "--length": `${GZ.toFixed(2)}rem`,
-           "--width": `${pZ}rem`,
-           "--duration": `${Math.round(yZ)}ms`,
+           "--distance": `${Vh.toFixed(2)}rem`,
+           "--length": `${kh.toFixed(2)}rem`,
+           "--width": `${Oh}rem`,
+           "--duration": `${Math.round(vh)}ms`,
```

#### 207. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3018` → after: `L3094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3094) · [Before (L3018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3018)

```diff
-           yZ.push(`${(rZ/pZ*100).toFixed(3)}% { opacity: ${KZ.toFixed(3)}; transform: translate(${vZ.toFixed(3)}rem, ${uZ.toFixed(3)}rem) rotate(${qZ.toFixed(2)}deg) scale(${IZ.toFixed(3)}); filter: brightness(${CZ.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier … [truncated]
+           vh.push(`${(Zh/Oh*100).toFixed(3)}% { opacity: ${Th.toFixed(3)}; transform: translate(${Hh.toFixed(3)}rem, ${th.toFixed(3)}rem) rotate(${fh.toFixed(2)}deg) scale(${oh.toFixed(3)}); filter: brightness(${Wh.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier … [truncated]
```

#### 208. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3020` → after: `L3096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3096) · [Before (L3020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3020)

```diff
-         return `@keyframes SkyblockForgeSwordBurst { ${yZ.join(" ")} }`
+         return `@keyframes SkyblockForgeSwordBurst { ${vh.join(" ")} }`
```

#### 209. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3037` → after: `L3113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3113) · [Before (L3037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3037)

```diff
-           null !== this.forging || (null !== (QZ = this.owned[(0, UQ.n)(fZ, ZZ)]) && void 0 !== QZ ? QZ : 0) <= 0 || (this.selected[ZZ] = this.selected[ZZ] === fZ ? null : fZ, this.status = null, null === (aZ = this.onPartSelected) || void 0 === aZ || aZ.call(this), this.emit())
+           null !== this.forging || (null !== (Bh = this.owned[(0, qB.r)(bh, hh)]) && void 0 !== Bh ? Bh : 0) <= 0 || (this.selected[hh] = this.selected[hh] === bh ? null : bh, this.status = null, null === (xh = this.onPartSelected) || void 0 === xh || xh.call(this), this.emit())
```

#### 210. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3042` → after: `L3118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3118) · [Before (L3042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3042)

```diff
-           const GZ = (0, UQ.l)(sZ);
+           const kh = (0, qB.q)(Vh);
```

#### 211. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3045` → after: `L3121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3121) · [Before (L3045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3045)

```diff
-             yZ = null !== (fZ = null === (QZ = this.onForgeStarted) || void 0 === QZ ? void 0 : QZ.call(this, pZ.tier, pZ.named, ZZ)) && void 0 !== fZ ? fZ : () => {};
+             vh = null !== (bh = null === (Bh = this.onForgeStarted) || void 0 === Bh ? void 0 : Bh.call(this, Oh.tier, Oh.named, hh)) && void 0 !== bh ? bh : () => {};
```

#### 212. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3077` → after: `L3153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3153) · [Before (L3077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3077)

```diff
-           const QZ = (0, UQ.l)(ZZ.forgeForgedSwordId);
+           const Bh = (0, qB.q)(hh.forgeForgedSwordId);
```

#### 213. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3082` → after: `L3158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3158) · [Before (L3082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3082)

```diff
-               sword: null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.displayName) && void 0 !== fZ ? fZ : ""
+               sword: null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.displayName) && void 0 !== bh ? bh : ""
```

#### 214. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3109` → after: `L3185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3185) · [Before (L3109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3109)

```diff
-           sameSword: null !== QZ && (null === (fZ = (0, UQ.l)(QZ)) || void 0 === fZ ? void 0 : fZ.displayName) === ZZ.preview.name,
+           sameSword: null !== Bh && (null === (bh = (0, qB.q)(Bh)) || void 0 === bh ? void 0 : bh.displayName) === hh.preview.name,
```

#### 215. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3130-L3131` → after: `L3206-L3207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3206-L3207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3206-L3207) · [Before (L3130-L3131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3130-L3131)

```diff
-           sZ = null === aZ ? null : (0, UQ.l)(aZ),
-           GZ = null !== (ZZ = null === (fZ = this.forging) || void 0 === fZ ? void 0 : fZ.preview) && void 0 !== ZZ ? ZZ : null === sZ ? null : this.preview(sZ);
+           Vh = null === xh ? null : (0, qB.q)(xh),
+           kh = null !== (hh = null === (bh = this.forging) || void 0 === bh ? void 0 : bh.preview) && void 0 !== hh ? hh : null === Vh ? null : this.preview(Vh);
```

#### 216. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3135` → after: `L3211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3211) · [Before (L3135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3135)

```diff
-           slots: UQ.k.map((ZZ => ({
+           slots: qB.m.map((hh => ({
```

#### 217. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3142` → after: `L3218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3218) · [Before (L3142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3142)

```diff
-           unformedSword: UQ.j[null !== (QZ = this.selected.Blade) && void 0 !== QZ ? QZ : "Iron"].baseSword,
+           unformedSword: qB.i[null !== (Bh = this.selected.Blade) && void 0 !== Bh ? Bh : "Iron"].baseSword,
```

#### 218. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3175` → after: `L3251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3251) · [Before (L3175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3175)

```diff
-         for (const aZ of UQ.f) {
+         for (const xh of qB.g) {
```

#### 219. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3177-L3178` → after: `L3253-L3254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3253-L3254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3253-L3254) · [Before (L3177-L3178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3177-L3178)

```diff
-           const sZ = (0, UQ.n)(aZ, ZZ),
-             GZ = null !== (QZ = this.owned[sZ]) && void 0 !== QZ ? QZ : 0;
+           const Vh = (0, qB.r)(xh, hh),
+             kh = null !== (Bh = this.owned[Vh]) && void 0 !== Bh ? Bh : 0;
```

#### 220. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3188` → after: `L3264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3264) · [Before (L3188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3188)

```diff
-           const QZ = UQ.f[0];
+           const Bh = qB.g[0];
```

#### 221. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3191` → after: `L3267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3267) · [Before (L3191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3191)

```diff
-             itemName: (0, UQ.n)(QZ, ZZ),
+             itemName: (0, qB.r)(Bh, hh),
```

#### 222. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3202` → after: `L3278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3278) · [Before (L3202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3202)

```diff
-           value: `\xd7${ZZ.powerMultiplier.toFixed(2)}`,
+           value: `\xd7${hh.powerMultiplier.toFixed(2)}`,
```

#### 223. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3206` → after: `L3282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3282) · [Before (L3206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3206)

```diff
-           value: `\xd7${ZZ.damageMultiplier.toFixed(2)}`,
+           value: `\xd7${hh.damageMultiplier.toFixed(2)}`,
```

#### 224. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3210` → after: `L3286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3286) · [Before (L3210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3210)

```diff
-           value: `\xd7${(1/ZZ.cooldownMultiplier).toFixed(2)}`,
+           value: `\xd7${(1/hh.cooldownMultiplier).toFixed(2)}`,
```

#### 225. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3214` → after: `L3290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3290) · [Before (L3214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3214)

```diff
-           value: `\xd7${ZZ.knockbackMultiplier.toFixed(2)}`,
+           value: `\xd7${hh.knockbackMultiplier.toFixed(2)}`,
```

#### 226. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3219` → after: `L3295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3295) · [Before (L3219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3219)

```diff
-           value: `+${ZZ.reachBonus.toFixed(1)}`,
+           value: `+${hh.reachBonus.toFixed(1)}`,
```

#### 227. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3223` → after: `L3299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3299) · [Before (L3223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3223)

```diff
-           value: `${Math.round(100*ZZ.damageReduction)}%`,
+           value: `${Math.round(100*hh.damageReduction)}%`,
```

#### 228. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3240` → after: `L3316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3316) · [Before (L3240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3240)

```diff
-         for (const QZ of UQ.k) {
+         for (const Bh of qB.m) {
```

#### 229. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3243` → after: `L3319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3319) · [Before (L3243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3243)

```diff
-           if (null !== aZ && (null !== (fZ = this.owned[(0, UQ.n)(aZ, QZ)]) && void 0 !== fZ ? fZ : 0) > 0) continue;
+           if (null !== xh && (null !== (bh = this.owned[(0, qB.r)(xh, Bh)]) && void 0 !== bh ? bh : 0) > 0) continue;
```

#### 230. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3248` → after: `L3324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3324) · [Before (L3248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3248)

```diff
-           const sZ = [...UQ.f].reverse().find((ZZ => {
+           const Vh = [...qB.g].reverse().find((hh => {
```

#### 231. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3250` → after: `L3326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3326) · [Before (L3250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3250)

```diff
-             return (null !== (fZ = this.owned[(0, UQ.n)(ZZ, QZ)]) && void 0 !== fZ ? fZ : 0) > 0
+             return (null !== (bh = this.owned[(0, qB.r)(hh, Bh)]) && void 0 !== bh ? bh : 0) > 0
```

#### 232. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3252` → after: `L3328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3328) · [Before (L3252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3252)

```diff
-           this.selected[QZ] = null !== sZ && void 0 !== sZ ? sZ : null
+           this.selected[Bh] = null !== Vh && void 0 !== Vh ? Vh : null
```

#### 233. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3283` → after: `L3359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3359) · [Before (L3283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3283)

```diff
-               amount: String(null !== (fZ = null === aZ || void 0 === aZ ? void 0 : aZ.smugglerDealAmount) && void 0 !== fZ ? fZ : 0)
+               amount: String(null !== (bh = null === xh || void 0 === xh ? void 0 : xh.smugglerDealAmount) && void 0 !== bh ? bh : 0)
```

#### 234. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3432` → after: `L3508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3508) · [Before (L3432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3432)

```diff
-         return this.islands = ZZ.keepersChairIslands, this.favoured = ZZ.keepersChairFavoured, this.passage = null !== (fZ = ZZ.keepersChairPassage) && void 0 !== fZ ? fZ : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (QZ = ZZ.keepersChairAtChair) || void  … [truncated]
+         return this.islands = hh.keepersChairIslands, this.favoured = hh.keepersChairFavoured, this.passage = null !== (bh = hh.keepersChairPassage) && void 0 !== bh ? bh : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (Bh = hh.keepersChairAtChair) || void  … [truncated]
```

#### 235. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3466` → after: `L3542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3542) · [Before (L3466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3466)

```diff
-         return void 0 === fZ ? ZZ : this.translate(fZ.keepersChairIslandNameKey)
+         return void 0 === bh ? hh : this.translate(bh.keepersChairIslandNameKey)
```

#### 236. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3565` → after: `L3641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3641) · [Before (L3565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3565)

```diff
-         return null !== (ZZ = null !== (fZ = null === (QZ = this.pages.filter((ZZ => ZZ.reachLogIslandAwake)).at(-1)) || void 0 === QZ ? void 0 : QZ.reachLogIslandId) && void 0 !== fZ ? fZ : null === (aZ = this.pages[0]) || void 0 === aZ ? void 0 : aZ.reachLogIslandId) && void 0  … [truncated]
+         return null !== (hh = null !== (bh = null === (Bh = this.pages.filter((hh => hh.reachLogIslandAwake)).at(-1)) || void 0 === Bh ? void 0 : Bh.reachLogIslandId) && void 0 !== bh ? bh : null === (xh = this.pages[0]) || void 0 === xh ? void 0 : xh.reachLogIslandId) && void 0  … [truncated]
```

#### 237. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3621` → after: `L3697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3697) · [Before (L3621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3621)

```diff
-             returner: this.buildReturner(null !== (fZ = ZZ.reachLogPageReturner) && void 0 !== fZ ? fZ : null)
+             returner: this.buildReturner(null !== (bh = hh.reachLogPageReturner) && void 0 !== bh ? bh : null)
```

#### 238. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3645` → after: `L3721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3721) · [Before (L3645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3645)

```diff
-         this.jI = ZZ, this.translate = fZ, this.requestCommand = QZ, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGaine … [truncated]
+         this.OW = hh, this.translate = bh, this.requestCommand = Bh, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGaine … [truncated]
```

#### 239. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3652` → after: `L3728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3728) · [Before (L3652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3652)

```diff
-           this.send("socket", null !== ZZ && void 0 !== ZZ ? ZZ : tZ)
+           this.send("socket", null !== hh && void 0 !== hh ? hh : gh)
```

#### 240. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3654` → after: `L3730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3730) · [Before (L3654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3654)

```diff
-           this.send("tint", null !== ZZ && void 0 !== ZZ ? ZZ : tZ)
+           this.send("tint", null !== hh && void 0 !== hh ? hh : gh)
```

#### 241. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3667` → after: `L3743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3743) · [Before (L3667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3667)

```diff
-             count: (null !== (aZ = null === (sZ = this.sparkle) || void 0 === sZ ? void 0 : sZ.count) && void 0 !== aZ ? aZ : 0) + 1
+             count: (null !== (xh = null === (Vh = this.sparkle) || void 0 === Vh ? void 0 : Vh.count) && void 0 !== xh ? xh : 0) + 1
```

#### 242. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3676` → after: `L3752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3752) · [Before (L3676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3676)

```diff
-         this.translate = ZZ, this.locale = null !== fZ && void 0 !== fZ ? fZ : this.locale, this.emit()
+         this.translate = hh, this.locale = null !== bh && void 0 !== bh ? bh : this.locale, this.emit()
```

#### 243. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3682` → after: `L3758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3758) · [Before (L3682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3682)

```diff
-         this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.Jv = !0
+         this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.UH = !0
```

#### 244. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3711` → after: `L3787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3787) · [Before (L3711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3711)

```diff
-         this.Jv || (this.snapshot = this.buildSnapshot(), this.jI(this.snapshot))
+         this.UH || (this.snapshot = this.buildSnapshot(), this.OW(this.snapshot))
```

#### 245. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3748` → after: `L3824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3824) · [Before (L3748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3748)

```diff
-             } [ZZ]) && void 0 !== QZ ? QZ : 0
+             } [hh]) && void 0 !== Bh ? Bh : 0
```

#### 246. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3778-L3779` → after: `L3854-L3855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3854-L3855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3854-L3855) · [Before (L3778-L3779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3778-L3779)

```diff
-           name: this.translate(`skyblockGame:lampLightCharm${aZ}`),
-           effect: this.translate(`skyblockGame:lampLightCharm${aZ}Effect`),
+           name: this.translate(`skyblockGame:lampLightCharm${xh}`),
+           effect: this.translate(`skyblockGame:lampLightCharm${xh}Effect`),
```

#### 247. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3793` → after: `L3869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3869) · [Before (L3793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3793)

```diff
-           pZ = null !== (ZZ = null === sZ || void 0 === sZ ? void 0 : sZ.lampLightBalance) && void 0 !== ZZ ? ZZ : 0,
+           Oh = null !== (hh = null === Vh || void 0 === Vh ? void 0 : Vh.lampLightBalance) && void 0 !== hh ? hh : 0,
```

#### 248. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3796` → after: `L3872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3872) · [Before (L3796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3796)

```diff
-           NZ = "ready" !== (null === sZ || void 0 === sZ ? void 0 : sZ.lampLightStatus) || yZ ? null !== (fZ = this.refusalKey) && void 0 !== fZ ? fZ : rZ : "skyblockGame:lampLightTooFar";
+           Rh = "ready" !== (null === Vh || void 0 === Vh ? void 0 : Vh.lampLightStatus) || vh ? null !== (bh = this.refusalKey) && void 0 !== bh ? bh : Zh : "skyblockGame:lampLightTooFar";
```

#### 249. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3799` → after: `L3875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3875) · [Before (L3799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3799)

```diff
-           status: null !== (QZ = null === sZ || void 0 === sZ ? void 0 : sZ.lampLightStatus) && void 0 !== QZ ? QZ : "loading",
+           status: null !== (Bh = null === Vh || void 0 === Vh ? void 0 : Vh.lampLightStatus) && void 0 !== Bh ? Bh : "loading",
```

#### 250. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3824` → after: `L3900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3900) · [Before (L3824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3824)

```diff
-                 name: this.translate(`skyblockGame:lampLightTint${fZ.charAt(0).toUpperCase()}${fZ.slice(1)}`),
+                 name: this.translate(`skyblockGame:lampLightTint${bh.charAt(0).toUpperCase()}${bh.slice(1)}`),
```

#### 251. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3831` → after: `L3907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3907) · [Before (L3831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3831)

```diff
-                 colour: `rgb(${QZ}, ${aZ}, ${sZ})`
+                 colour: `rgb(${Bh}, ${xh}, ${Vh})`
```

#### 252. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3845` → after: `L3921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3921) · [Before (L3845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3845)

```diff
-         this.jI = ZZ, this.now = fZ, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = DZ.map((() => 0)), this.wornAt = DZ.map((() => -1 / 0))
+         this.OW = hh, this.now = bh, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = jh.map((() => 0)), this.wornAt = jh.map((() => -1 / 0))
```

#### 253. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3853` → after: `L3929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3929) · [Before (L3853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3853)

```diff
-         if (!aZ.includes(!0)) return this.snapshot = null, void this.jI(null);
+         if (!xh.includes(!0)) return this.snapshot = null, void this.OW(null);
```

#### 254. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3859-L3860` → after: `L3935-L3936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3935-L3936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3935-L3936) · [Before (L3859-L3860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3859-L3860)

```diff
-         let rZ = null !== (fZ = null === GZ || void 0 === GZ ? void 0 : GZ.pulse) && void 0 !== fZ ? fZ : null,
-           NZ = null !== (QZ = null === GZ || void 0 === GZ ? void 0 : GZ.flare) && void 0 !== QZ ? QZ : null;
+         let Zh = null !== (bh = null === kh || void 0 === kh ? void 0 : kh.pulse) && void 0 !== bh ? bh : null,
+           Rh = null !== (Bh = null === kh || void 0 === kh ? void 0 : kh.flare) && void 0 !== Bh ? Bh : null;
```

#### 255. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3874` → after: `L3950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3950) · [Before (L3874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3874)

```diff
-           pulse: this.isPlaying(this.pulseAt, sZ) ? rZ : null,
+           pulse: this.isPlaying(this.pulseAt, Vh) ? Zh : null,
```

#### 256. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3876` → after: `L3952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3952) · [Before (L3876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3876)

```diff
-           flare: this.isPlaying(this.flareAt, sZ) ? NZ : null,
+           flare: this.isPlaying(this.flareAt, Vh) ? Rh : null,
```

#### 257. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3880` → after: `L3956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3956) · [Before (L3880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3880)

```diff
-         }, this.jI(this.snapshot)
+         }, this.OW(this.snapshot)
```

#### 258. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3883` → after: `L3959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3959) · [Before (L3883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3883)

```diff
-         this.snapshot = null, this.jI(null)
+         this.snapshot = null, this.OW(null)
```

#### 259. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3892` → after: `L3968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3968) · [Before (L3892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3892)

```diff
-         this.jI = ZZ, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = ZZ => {
+         this.OW = hh, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = hh => {
```

#### 260. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3900` → after: `L3976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3976) · [Before (L3900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3900)

```diff
-         this.bloom = ZZ.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.jI(null))
+         this.bloom = hh.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.OW(null))
```

#### 261. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3918-L3920` → after: `L3994-L3996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3994-L3996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3994-L3996) · [Before (L3918-L3920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3918-L3920)

```diff
-         (null === pZ || NZ.colour !== pZ.colour || NZ.inRange !== pZ.inRange || !rZ && NZ.distance !== pZ.distance) && (this.snapshot = NZ, this.jI(NZ));
-         const gZ = CZ.d.computeShortestRotation(fZ, (0, CZ.zb)([aZ, 0, sZ]));
-         null === this.arrow || Math.abs(gZ - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${gZ}rad)`, this.arrowTurn = gZ)
+         (null === Oh || Rh.colour !== Oh.colour || Rh.inRange !== Oh.inRange || !Zh && Rh.distance !== Oh.distance) && (this.snapshot = Rh, this.OW(Rh));
+         const nh = Wh.e.computeShortestRotation(bh, (0, Wh.jb)([xh, 0, Vh]));
+         null === this.arrow || Math.abs(nh - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${nh}rad)`, this.arrowTurn = nh)
```

#### 262. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3923` → after: `L3999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3999) · [Before (L3923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3923)

```diff
-         this.bloom = null, this.arrow = null, this.snapshot = null, this.jI(null)
+         this.bloom = null, this.arrow = null, this.snapshot = null, this.OW(null)
```

#### 263. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3930` → after: `L4006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4006) · [Before (L3930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3930)

```diff
-         this.jI = ZZ, this.now = fZ, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
+         this.OW = hh, this.now = bh, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
```

#### 264. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3955` → after: `L4031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4031) · [Before (L3955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3955)

```diff
-         }, this.jI(this.snapshot)
+         }, this.OW(this.snapshot)
```

#### 265. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3958` → after: `L4034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4034) · [Before (L3958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3958)

```diff
-         this.snapshot = null, this.jI(null)
+         this.snapshot = null, this.OW(null)
```

#### 266. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3967` → after: `L4043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4043) · [Before (L3967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3967)

```diff
-         this.jI = ZZ, this.snapshot = null, this.token = 0, this.timers = []
+         this.OW = hh, this.snapshot = null, this.token = 0, this.timers = []
```

#### 267. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3989` → after: `L4065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4065) · [Before (L3989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3989)

```diff
-         const sZ = Math.max(null !== QZ && void 0 !== QZ ? QZ : fZ, fZ),
+         const Vh = Math.max(null !== Bh && void 0 !== Bh ? Bh : bh, bh),
```

#### 268. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4016` → after: `L4092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4092) · [Before (L4016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4016)

```diff
-         this.snapshot = ZZ, this.jI(ZZ)
+         this.snapshot = hh, this.OW(hh)
```

#### 269. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4068` → after: `L4144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4144) · [Before (L4068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4068)

```diff
-         }, this.cv = ZZ => {
+         }, this.AH = hh => {
```

#### 270. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4078` → after: `L4154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4154) · [Before (L4078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4078)

```diff
-               sZ = aZ.tideChartLit & ~(null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.tideChartLit) && void 0 !== QZ ? QZ : 0);
+               Vh = xh.tideChartLit & ~(null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.tideChartLit) && void 0 !== Bh ? Bh : 0);
```

#### 271. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4091` → after: `L4167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4167) · [Before (L4091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4091)

```diff
-           sZ = null !== (QZ = null === aZ || void 0 === aZ ? void 0 : aZ.tideChartIsland) && void 0 !== QZ ? QZ : null,
+           Vh = null !== (Bh = null === xh || void 0 === xh ? void 0 : xh.tideChartIsland) && void 0 !== Bh ? Bh : null,
```

#### 272. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4141` → after: `L4217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4217) · [Before (L4141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4141)

```diff
-         return null !== (QZ = ZZ.tideCharts.find((ZZ => ZZ.tideChartIsland === fZ))) && void 0 !== QZ ? QZ : null
+         return null !== (Bh = hh.tideCharts.find((hh => hh.tideChartIsland === bh))) && void 0 !== Bh ? Bh : null
```

#### 273. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4164` → after: `L4240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4240) · [Before (L4164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4164)

```diff
-           CZ = [`${rZ}: ${NZ}.`];
+           Wh = [`${Zh}: ${Rh}.`];
```

#### 274. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4188` → after: `L4264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4264) · [Before (L4188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4188)

```diff
-           castToken: null !== (QZ = null === (aZ = this.cast) || void 0 === aZ ? void 0 : aZ.token) && void 0 !== QZ ? QZ : 0
+           castToken: null !== (Bh = null === (xh = this.cast) || void 0 === xh ? void 0 : xh.token) && void 0 !== Bh ? Bh : 0
```

#### 275. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4204` → after: `L4280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4280) · [Before (L4204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4204)

```diff
-           GZ = null !== (ZZ = null !== (fZ = null !== (QZ = this.findChart(aZ, this.open ? this.picked : null)) && void 0 !== QZ ? QZ : sZ) && void 0 !== fZ ? fZ : this.findChart(aZ, this.lastIsland)) && void 0 !== ZZ ? ZZ : aZ.tideCharts[0],
+           kh = null !== (hh = null !== (bh = null !== (Bh = this.findChart(xh, this.open ? this.picked : null)) && void 0 !== Bh ? Bh : Vh) && void 0 !== bh ? bh : this.findChart(xh, this.lastIsland)) && void 0 !== hh ? hh : xh.tideCharts[0],
```

#### 276. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4210` → after: `L4286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4286) · [Before (L4210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4210)

```diff
-           card: GZ === sZ ? pZ : this.describe(GZ),
+           card: kh === Vh ? Oh : this.describe(kh),
```

#### 277. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4331` → after: `L4407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4407) · [Before (L4331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4331)

```diff
-           pZ = null !== (ZZ = null !== (fZ = null === (QZ = GZ.find((ZZ => ZZ.id === this.selected))) || void 0 === QZ ? void 0 : QZ.id) && void 0 !== fZ ? fZ : null === (aZ = GZ[0]) || void 0 === aZ ? void 0 : aZ.id) && void 0 !== ZZ ? ZZ : "";
+           Oh = null !== (hh = null !== (bh = null === (Bh = kh.find((hh => hh.id === this.selected))) || void 0 === Bh ? void 0 : Bh.id) && void 0 !== bh ? bh : null === (xh = kh[0]) || void 0 === xh ? void 0 : xh.id) && void 0 !== hh ? hh : "";
```

#### 278. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4346` → after: `L4422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4422) · [Before (L4346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4346)

```diff
-         this.jI = ZZ, this.snapshot = null
+         this.OW = hh, this.snapshot = null
```

#### 279. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4359` → after: `L4435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4435) · [Before (L4359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4359)

```diff
-             const ZZ = null !== (GZ = sZ.get(pZ)) && void 0 !== GZ ? GZ : [];
+             const hh = null !== (kh = Vh.get(Oh)) && void 0 !== kh ? kh : [];
```

#### 280. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4385` → after: `L4461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4461) · [Before (L4385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4385)

```diff
-         }(ZZ), this.jI(this.snapshot)
+         }(hh), this.OW(this.snapshot)
```

#### 281. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4449` → after: `L4525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4525) · [Before (L4449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4449)

```diff
-         const sZ = null !== QZ.npcId && aZ.includes(QZ.npcId) ? QZ.npcId : null !== (ZZ = aZ[0]) && void 0 !== ZZ ? ZZ : null;
+         const Vh = null !== Bh.npcId && xh.includes(Bh.npcId) ? Bh.npcId : null !== (hh = xh[0]) && void 0 !== hh ? hh : null;
```

#### 282. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4456` → after: `L4532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4532) · [Before (L4456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4456)

```diff
-               styling: null !== (fZ = null === (QZ = this.speakers.get(ZZ)) || void 0 === QZ ? void 0 : QZ.dialogueSpeakerStyling) && void 0 !== fZ ? fZ : ZZ,
+               styling: null !== (bh = null === (Bh = this.speakers.get(hh)) || void 0 === Bh ? void 0 : Bh.dialogueSpeakerStyling) && void 0 !== bh ? bh : hh,
```

#### 283. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4490` → after: `L4566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4566) · [Before (L4490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4490)

```diff
-           return [fZ, "string" === typeof QZ ? QZ : this.translate(QZ.translationKey)]
+           return [bh, "string" === typeof Bh ? Bh : this.translate(Bh.translationKey)]
```

#### 284. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4494-L4496` → after: `L4570-L4572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4570-L4572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4570-L4572) · [Before (L4494-L4496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4494-L4496)

```diff
-     var ma = QZ(450),
-       la = QZ(1573),
-       xa = QZ(116);
+     var rx = Bh(391),
+       Ux = Bh(1535),
+       Ax = Bh(87);
```

#### 285. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4500` → after: `L4576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4576) · [Before (L4500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4500)

```diff
-       const fZ = ma.i[ZZ];
+       const bh = rx.f[hh];
```

#### 286. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4533` → after: `L4609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4609) · [Before (L4533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4533)

```diff
-         const fZ = null !== (ZZ = this.signatures) && void 0 !== ZZ ? ZZ : [],
+         const bh = null !== (hh = this.signatures) && void 0 !== hh ? hh : [],
```

#### 287. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4538-L4539` → after: `L4614-L4615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4614-L4615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4614-L4615) · [Before (L4538-L4539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4538-L4539)

```diff
-             key: `${ZZ.autographSignedAtMs}|${ZZ.autographSignerName}`,
-             name: (0, la.e)(ZZ.autographSignerName, !xa.featureFlags.canSeeRealPlayerNames),
+             key: `${hh.autographSignedAtMs}|${hh.autographSignerName}`,
+             name: (0, Ux.c)(hh.autographSignerName, !Ax.featureFlags.canSeeRealPlayerNames),
```

#### 288. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4559` → after: `L4635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4635) · [Before (L4559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4559)

```diff
-     class as {
+     class xV {
```

#### 289. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4657` → after: `L4733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4733) · [Before (L4657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4657)

```diff
-         }), BZ), this.mailbox = new dQ(uZ, (() => tZ() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), kZ), this.quests.translateWithIcons = null !== QZ && void 0 !== QZ ? QZ : null, this.skills.onLevelUp = ZZ => {
+         }), uh), this.mailbox = new SB(th, (() => Nh() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), zh), this.quests.translateWithIcons = null !== Bh && void 0 !== Bh ? Bh : null, this.skills.onLevelUp = hh => {
```

#### 290. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4664` → after: `L4740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4740) · [Before (L4664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4664)

```diff
-         return null === ZZ || fZ <= 0 || !("hudPurseCoins" in ZZ) ? ZZ : {
+         return null === hh || bh <= 0 || !("hudPurseCoins" in hh) ? hh : {
```

#### 291. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4681` → after: `L4757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4757) · [Before (L4681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4681)

```diff
-         this.quests.translateWithIcons = null !== QZ && void 0 !== QZ ? QZ : null, this.navigation.setTranslator(ZZ, fZ), this.lampLight.setTranslator(ZZ, fZ), this.mailbox.setItemName(aZ);
+         this.quests.translateWithIcons = null !== Bh && void 0 !== Bh ? Bh : null, this.navigation.setTranslator(hh, bh), this.lampLight.setTranslator(hh, bh), this.mailbox.setItemName(xh);
```

#### 292. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4689` → after: `L4765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4765) · [Before (L4689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4689)

```diff
-     var ss = QZ(1360),
+     var VV = Bh(1326),
```

#### 293. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4691-L4699` → after: `L4767-L4775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4767-L4775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4767-L4775) · [Before (L4691-L4699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4691-L4699)

```diff
-       ps = QZ(20),
-       ys = QZ(42900),
-       rs = QZ(6829),
-       Ns = QZ(2820),
-       gs = QZ(2593),
-       Is = QZ(10445),
-       Cs = QZ(1509),
-       Ks = QZ(1900),
-       vs = QZ(1395);
+       OV = Bh(19),
+       vV = Bh(42840),
+       ZV = Bh(6915),
+       RV = Bh(2802),
+       nV = Bh(2601),
+       oV = Bh(10503),
+       WV = Bh(1467),
+       TV = Bh(1910),
+       HV = Bh(1364);
```

#### 294. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4707` → after: `L4783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4783) · [Before (L4707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4707)

```diff
-       const sZ = (0, Ks.k)(Zs, fZ.getHudSnapshot()),
+       const Vh = (0, TV.i)(hV, bh.getHudSnapshot()),
```

#### 295. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4709` → after: `L4785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4785) · [Before (L4709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4709)

```diff
-       (0, Ks.i)(Ff, (ZZ => {
+       (0, TV.h)(Gb, (hh => {
```

#### 296. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4713` → after: `L4789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4789) · [Before (L4713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4713)

```diff
-       (0, Ks.i)(SQ, (ZZ => {
+       (0, TV.h)(LB, (hh => {
```

#### 297. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4720` → after: `L4796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4796) · [Before (L4720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4720)

```diff
-             transform: `scale(${QZ})`
+             transform: `scale(${Bh})`
```

#### 298. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4731` → after: `L4807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4807) · [Before (L4731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4731)

```diff
-       } = (0, Cs.J)(), {
+       } = (0, WV.D)(), {
```

#### 299. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4733-L4734` → after: `L4809-L4810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4809-L4810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4809-L4810) · [Before (L4733-L4734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4733-L4734)

```diff
-       } = (0, ps.p)(["isTouchScreen"]), [gZ, IZ] = (0, AZ.useState)(null);
-       return (0, rs.p)(gZ, ".SkyblockRightHud"), null !== sZ || QZ ? (0, vs.jsx)(ys.e, {
+       } = (0, OV.m)(["isTouchScreen"]), [nh, oh] = (0, Qh.useState)(null);
+       return (0, ZV.u)(nh, ".SkyblockRightHud"), null !== Vh || Bh ? (0, HV.jsx)(vV.g, {
```

#### 300. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4753` → after: `L4829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4829) · [Before (L4753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4753)

```diff
-                       color: CZ.t.cyanUiText
+                       color: Wh.q.cyanUiText
```

#### 301. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4758` → after: `L4834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4834) · [Before (L4758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4758)

```diff
-                       color: CZ.t.goldUiText
+                       color: Wh.q.goldUiText
```

#### 302. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4769` → after: `L4845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4845) · [Before (L4769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4769)

```diff
-                     children: (0, vs.jsx)(Ns.d, {
+                     children: (0, HV.jsx)(RV.e, {
```

#### 303. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4789` → after: `L4865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4865) · [Before (L4789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4789)

```diff
-     var qs = QZ(66504);
+     var fV = Bh(66467);
```

#### 304. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4797` → after: `L4873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4873) · [Before (L4797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4797)

```diff
-       } = (0, Cs.J)();
+       } = (0, WV.D)();
```

#### 305. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4802` → after: `L4878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4878) · [Before (L4802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4802)

```diff
-         children: (0, vs.jsx)(qs.b, {
+         children: (0, HV.jsx)(fV.c, {
```

#### 306. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4807` → after: `L4883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4883) · [Before (L4807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4807)

```diff
-     const hs = QZ(66722),
+     const KV = Bh(66677),
```

#### 307. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4812` → after: `L4888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4888) · [Before (L4812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4812)

```diff
-       return null !== (QZ = os[ZZ]) && void 0 !== QZ ? QZ : os[fZ]
+       return null !== (Bh = mV[hh]) && void 0 !== Bh ? Bh : mV[bh]
```

#### 308. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4863-L4864` → after: `L4939-L4940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4939-L4940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4939-L4940) · [Before (L4863-L4864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4863-L4864)

```diff
-     var bs = QZ(7453),
-       As = QZ(1909);
+     var CV = Bh(7498),
+       iV = Bh(1924);
```

#### 309. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4904` → after: `L4980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4980) · [Before (L4904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4904)

```diff
-             transform: `scaleX(${fZ/100})`
+             transform: `scaleX(${bh/100})`
```

#### 310. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4988` → after: `L5064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5064) · [Before (L4988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4988)

```diff
-               ZZ.style.left = `${fZ.x}px`, ZZ.style.top = `${fZ.y}px`
+               hh.style.left = `${bh.x}px`, hh.style.top = `${bh.y}px`
```

#### 311. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5000-L5001` → after: `L5076-L5077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5076-L5077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5076-L5077) · [Before (L5000-L5001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5000-L5001)

```diff
-     var Xs = QZ(66498),
-       ds = QZ(66484);
+     var IV = Bh(66458),
+       JV = Bh(66441);
```

#### 312. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5009` → after: `L5085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5085) · [Before (L5009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5009)

```diff
-       const yZ = (0, Ks.k)(gZ, GZ.getSnapshot()),
+       const vh = (0, TV.i)(nh, kh.getSnapshot()),
```

#### 313. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5012` → after: `L5088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5088) · [Before (L5012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5012)

```diff
-         } = (0, Cs.J)(),
+         } = (0, WV.D)(),
```

#### 314. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5018` → after: `L5094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5094) · [Before (L5018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5018)

```diff
-         uZ = (0, Xs.e)(CZ, vZ, `${yZ.open}|${yZ.tab}|${null===IZ||void 0===IZ||null===(fZ=IZ.background)||void 0===fZ?void 0:fZ.geometryKey}`, null !== (QZ = null === IZ || void 0 === IZ || null === (aZ = IZ.background) || void 0 === aZ ? void 0 : aZ.ratio) && void 0 !== QZ ? QZ  … [truncated]
+         th = (0, IV.b)(Wh, Hh, `${vh.open}|${vh.tab}|${null===oh||void 0===oh||null===(bh=oh.background)||void 0===bh?void 0:bh.geometryKey}`, null !== (Bh = null === oh || void 0 === oh || null === (xh = oh.background) || void 0 === xh ? void 0 : xh.ratio) && void 0 !== Bh ? Bh  … [truncated]
```

#### 315. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5022` → after: `L5098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5098) · [Before (L5022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5022)

```diff
-           "--map-ratio": String(null !== (sZ = null === qZ || void 0 === qZ ? void 0 : qZ.ratio) && void 0 !== sZ ? sZ : 2),
+           "--map-ratio": String(null !== (Vh = null === fh || void 0 === fh ? void 0 : fh.ratio) && void 0 !== Vh ? Vh : 2),
```

#### 316. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5027` → after: `L5103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5103) · [Before (L5027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5027)

```diff
-           transform: `translate(${100*uZ.view.x}%, ${100*uZ.view.y}%) scale(${uZ.view.zoom})`
+           transform: `translate(${100*th.view.x}%, ${100*th.view.y}%) scale(${th.view.zoom})`
```

#### 317. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5029` → after: `L5105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5105) · [Before (L5029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5029)

```diff
-       return (0, vs.jsx)(bs.e, {
+       return (0, HV.jsx)(CV.c, {
```

#### 318. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5068` → after: `L5144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5144) · [Before (L5068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5068)

```diff
-             }), (0, vs.jsx)(As.h, {
+             }), (0, HV.jsx)(iV.j, {
```

#### 319. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5085` → after: `L5161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5161) · [Before (L5085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5085)

```diff
-                 style: vZ ? hZ : void 0,
+                 style: Hh ? Kh : void 0,
```

#### 320. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5118-L5119` → after: `L5194-L5195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5194-L5195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5194-L5195) · [Before (L5118-L5119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5118-L5119)

```diff
-                         left: `${ZZ.position[0]}%`,
-                         top: `${ZZ.position[1]}%`
+                         left: `${hh.position[0]}%`,
+                         top: `${hh.position[1]}%`
```

#### 321. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5121` → after: `L5197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5197) · [Before (L5121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5121)

```diff
-                       children: [(0, vs.jsxs)(As.d, {
+                       children: [(0, HV.jsxs)(iV.c, {
```

#### 322. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5137` → after: `L5213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5213) · [Before (L5137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5137)

```diff
-                           children: (0, vs.jsx)(qs.b, {
+                           children: (0, HV.jsx)(fV.c, {
```

#### 323. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5154-L5155` → after: `L5230-L5231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5230-L5231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5230-L5231) · [Before (L5154-L5155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5154-L5155)

```diff
-                       left: `clamp(3rem, ${ZZ.position[0]}%, calc(100% - 3rem))`,
-                       top: `clamp(2rem, ${ZZ.position[1]}%, calc(100% - 2rem))`
+                       left: `clamp(3rem, ${hh.position[0]}%, calc(100% - 3rem))`,
+                       top: `clamp(2rem, ${hh.position[1]}%, calc(100% - 2rem))`
```

#### 324. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5157` → after: `L5233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5233) · [Before (L5157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5157)

```diff
-                     children: (0, vs.jsxs)(As.d, {
+                     children: (0, HV.jsxs)(iV.c, {
```

#### 325. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5169` → after: `L5245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5245) · [Before (L5169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5169)

```diff
-                         children: (0, vs.jsx)(qs.b, {
+                         children: (0, HV.jsx)(fV.c, {
```

#### 326. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5181` → after: `L5257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5257) · [Before (L5181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5181)

```diff
-               }), vZ && (0, vs.jsx)(ds.e, {
+               }), Hh && (0, HV.jsx)(JV.d, {
```

#### 327. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5221` → after: `L5297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5297) · [Before (L5221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5221)

```diff
-       } = (0, Cs.J)(), {
+       } = (0, WV.D)(), {
```

#### 328. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5223` → after: `L5299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5299) · [Before (L5223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5223)

```diff
-       } = (0, ps.p)(["isTouchScreen"]);
+       } = (0, OV.m)(["isTouchScreen"]);
```

#### 329. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5227` → after: `L5303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5303) · [Before (L5227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5227)

```diff
-         children: [GZ && (0, vs.jsx)(As.d, {
+         children: [kh && (0, HV.jsx)(iV.c, {
```

#### 330. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5253-L5254` → after: `L5329-L5330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5329-L5330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5329-L5330) · [Before (L5253-L5254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5253-L5254)

```diff
-                 left: `${ZZ.position[0]}%`,
-                 top: `${ZZ.position[1]}%`,
+                 left: `${hh.position[0]}%`,
+                 top: `${hh.position[1]}%`,
```

#### 331. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5258` → after: `L5334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5334) · [Before (L5258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5258)

```diff
-               children: (0, vs.jsx)(qs.b, {
+               children: (0, HV.jsx)(fV.c, {
```

#### 332. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5265` → after: `L5341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5341) · [Before (L5265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5265)

```diff
-             children: (0, vs.jsx)(qs.b, {
+             children: (0, HV.jsx)(fV.c, {
```

#### 333. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5303` → after: `L5379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5379) · [Before (L5303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5303)

```diff
-       } = (0, Cs.J)(), sZ = (0, Ks.k)(Ff, fZ.getSnapshot()), GZ = Ss();
+       } = (0, WV.D)(), Vh = (0, TV.i)(Gb, bh.getSnapshot()), kh = QV();
```

#### 334. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5305` → after: `L5381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5381) · [Before (L5305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5305)

```diff
-         children: ["hud" === QZ && (0, vs.jsx)(ys.e, {
+         children: ["hud" === Bh && (0, HV.jsx)(vV.g, {
```

#### 335. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5326` → after: `L5402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5402) · [Before (L5326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5326)

```diff
-         }), "hud" === QZ && (0, vs.jsx)(ys.e, {
+         }), "hud" === Bh && (0, HV.jsx)(vV.g, {
```

#### 336. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5350` → after: `L5426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5426) · [Before (L5350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5350)

```diff
-         }), "menu" === QZ && (0, vs.jsx)(bs.e, {
+         }), "menu" === Bh && (0, HV.jsx)(CV.c, {
```

#### 337. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5372` → after: `L5448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5448) · [Before (L5372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5372)

```diff
-               }), (0, vs.jsx)(As.h, {
+               }), (0, HV.jsx)(iV.j, {
```

#### 338. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5381` → after: `L5457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5457) · [Before (L5381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5381)

```diff
-                 children: sZ.skills.map((ZZ => (0, vs.jsxs)(As.d, {
+                 children: Vh.skills.map((hh => (0, HV.jsxs)(iV.c, {
```

#### 339. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5391` → after: `L5467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5467) · [Before (L5391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5391)

```diff
-                     children: (0, vs.jsx)(Ns.d, {
+                     children: (0, HV.jsx)(RV.e, {
```

#### 340. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5406` → after: `L5482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5482) · [Before (L5406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5406)

```diff
-                       label: `${ZZ.label}: ${ZZ.xp}`
+                       label: `${hh.label}: ${hh.xp}`
```

#### 341. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5417` → after: `L5493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5493) · [Before (L5417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5417)

```diff
-                   children: (0, vs.jsx)(Ns.d, {
+                   children: (0, HV.jsx)(RV.e, {
```

#### 342. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5453-L5455` → after: `L5529-L5531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5529-L5531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5529-L5531) · [Before (L5453-L5455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5453-L5455)

```diff
-     var Us = QZ(1794),
-       ks = QZ(8420),
-       Vs = QZ(481);
+     var FV = Bh(1815),
+       sV = Bh(8443),
+       qV = Bh(429);
```

#### 343. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5464` → after: `L5540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5540) · [Before (L5464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5464)

```diff
-         children: (0, vs.jsx)(Ns.d, {
+         children: (0, HV.jsx)(RV.e, {
```

#### 344. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5481` → after: `L5557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5557) · [Before (L5481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5481)

```diff
-           label: `${(0,Vs.Ob)(fZ)}: ${aZ}`
+           label: `${(0,qV.Wb)(bh)}: ${xh}`
```

#### 345. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5513` → after: `L5589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5589) · [Before (L5513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5513)

```diff
-                   children: (0, vs.jsx)(ks.b, {
+                   children: (0, HV.jsx)(sV.d, {
```

#### 346. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5517` → after: `L5593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5593) · [Before (L5517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5517)

```diff
-                   children: (0, vs.jsx)(ks.b, {
+                   children: (0, HV.jsx)(sV.d, {
```

#### 347. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5530` → after: `L5606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5606) · [Before (L5530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5530)

```diff
-           return fZ ? (0, vs.jsx)(Us.h, {
+           return bh ? (0, HV.jsx)(FV.f, {
```

#### 348. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5535` → after: `L5611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5611) · [Before (L5535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5535)

```diff
-                 children: (0, vs.jsx)(ks.b, {
+                 children: (0, HV.jsx)(sV.d, {
```

#### 349. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5555-L5556` → after: `L5631-L5632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5631-L5632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5631-L5632) · [Before (L5555-L5556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5555-L5556)

```diff
-       } = (0, Cs.J)(), sZ = fZ.focusStep;
-       return (0, vs.jsxs)(As.d, {
+       } = (0, WV.D)(), Vh = bh.focusStep;
+       return (0, HV.jsxs)(iV.c, {
```

#### 350. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5567` → after: `L5643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5643) · [Before (L5567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5567)

```diff
-             children: (0, vs.jsx)(ks.b, {
+             children: (0, HV.jsx)(sV.d, {
```

#### 351. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5595` → after: `L5671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5671) · [Before (L5595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5595)

```diff
-       const aZ = (0, Ks.k)(lf, fZ.getSnapshot()),
+       const xh = (0, TV.i)(Ub, bh.getSnapshot()),
```

#### 352. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5598` → after: `L5674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5674) · [Before (L5598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5598)

```diff
-         } = (0, Cs.J)(),
+         } = (0, WV.D)(),
```

#### 353. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5616` → after: `L5692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5692) · [Before (L5616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5616)

```diff
-                   children: (0, vs.jsx)(ks.b, {
+                   children: (0, HV.jsx)(sV.d, {
```

#### 354. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5628` → after: `L5704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5704) · [Before (L5628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5628)

```diff
-         }), "menu" === QZ && (0, vs.jsx)(bs.e, {
+         }), "menu" === Bh && (0, HV.jsx)(CV.c, {
```

#### 355. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5648` → after: `L5724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5724) · [Before (L5648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5648)

```diff
-               }), (0, vs.jsx)(As.h, {
+               }), (0, HV.jsx)(iV.j, {
```

#### 356. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5693` → after: `L5769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5769) · [Before (L5693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5693)

```diff
-                   children: (0, vs.jsx)(ks.b, {
+                   children: (0, HV.jsx)(sV.d, {
```

#### 357. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5698` → after: `L5774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5774) · [Before (L5698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5698)

```diff
-                   children: (0, vs.jsx)(ks.b, {
+                   children: (0, HV.jsx)(sV.d, {
```

#### 358. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5713` → after: `L5789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5789) · [Before (L5713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5713)

```diff
-                 }), !aZ.detail.completed && !aZ.detail.tracked && (0, vs.jsx)(As.k, {
+                 }), !xh.detail.completed && !xh.detail.tracked && (0, HV.jsx)(iV.l, {
```

#### 359. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5717` → after: `L5793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5793) · [Before (L5717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5717)

```diff
-                 }), aZ.detail.canViewDialogue && (0, vs.jsx)(As.d, {
+                 }), xh.detail.canViewDialogue && (0, HV.jsx)(iV.c, {
```

#### 360. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5728-L5729` → after: `L5804-L5805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5804-L5805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5804-L5805) · [Before (L5728-L5729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5728-L5729)

```diff
-     var Rs = QZ(1829),
-       ms = QZ(1770);
+     var GV = Bh(1835),
+       yV = Bh(1787);
```

#### 361. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5732-L5733` → after: `L5808-L5809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5808-L5809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5808-L5809) · [Before (L5732-L5733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5732-L5733)

```diff
-       const GZ = ZZ => "linear" === sZ ? ZZ : {
-           hG: sZ,
+       const kh = hh => "linear" === Vh ? hh : {
+           yx: Vh,
```

#### 362. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5742` → after: `L5818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5818) · [Before (L5742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5742)

```diff
-         KG: fZ,
+         qx: bh,
```

#### 363. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5744` → after: `L5820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5820) · [Before (L5744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5744)

```diff
-         uG: pZ
+         Dx: Oh
```

#### 364. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5902-L5904` → after: `L5978-L5980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5978-L5980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5978-L5980) · [Before (L5902-L5904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5902-L5904)

```diff
-     var rG = QZ(42695),
-       NG = QZ(66234),
-       gG = QZ(42688);
+     var kk = Bh(42657),
+       Ok = Bh(66204),
+       vk = Bh(42648);
```

#### 365. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5912-L5913` → after: `L5988-L5989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5988-L5989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5988-L5989) · [Before (L5912-L5913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5912-L5913)

```diff
-         [pZ, yZ] = null !== (aZ = ZZ.legs) && void 0 !== aZ ? aZ : [0, 0],
-         [rZ, NZ] = null !== (sZ = fZ.legs) && void 0 !== sZ ? sZ : [0, 0];
+         [Oh, vh] = null !== (xh = hh.legs) && void 0 !== xh ? xh : [0, 0],
+         [Zh, Rh] = null !== (Vh = bh.legs) && void 0 !== Vh ? Vh : [0, 0];
```

#### 366. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6119` → after: `L6195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6195) · [Before (L6119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6119)

```diff
-         return [fZ, (0, gG.c)((0, rG.e)(QZ), fZ)]
+         return [bh, (0, vk.c)((0, kk.c)(Bh), bh)]
```

#### 367. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6125-L6126` → after: `L6201-L6202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6201-L6202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6201-L6202) · [Before (L6125-L6126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6125-L6126)

```diff
-         const QZ = (0, NG.b)(ZZ).poseRig;
-         return null !== (fZ = oG[ZZ]) && void 0 !== fZ ? fZ : void 0 === QZ ? null : hG[QZ]
+         const Bh = (0, Ok.e)(hh).poseRig;
+         return null !== (bh = Xk[hh]) && void 0 !== bh ? bh : void 0 === Bh ? null : fk[Bh]
```

#### 368. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6136` → after: `L6212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6212) · [Before (L6136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6136)

```diff
-     const bG = (0, AZ.lazy)((() => (0, ms.e)(QZ.e(292).then((() => QZ(68814))), (ZZ => ZZ.MobPreview))));
+     const lk = (0, Qh.lazy)((() => (0, yV.b)(Bh.e(294).then((() => Bh(68770))), (hh => hh.MobPreview))));
```

#### 369. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6146` → after: `L6222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6222) · [Before (L6146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6146)

```diff
-       } = (0, Cs.J)(), yZ = Ss(), {
+       } = (0, WV.D)(), vh = QV(), {
```

#### 370. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6165` → after: `L6241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6241) · [Before (L6165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6165)

```diff
-           }), (0, vs.jsx)(As.h, {
+           }), (0, HV.jsx)(iV.j, {
```

#### 371. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6173` → after: `L6249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6249) · [Before (L6173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6173)

```diff
-             children: [(0, vs.jsx)(As.d, {
+             children: [(0, HV.jsx)(iV.c, {
```

#### 372. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6179` → after: `L6255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6255) · [Before (L6179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6179)

```diff
-                 children: (0, vs.jsx)(Rs.d, {
+                 children: (0, HV.jsx)(GV.b, {
```

#### 373. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6195` → after: `L6271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6271) · [Before (L6195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6195)

```diff
-                   animation: null !== (fZ = JG(rZ.bossMobType)) && void 0 !== fZ ? fZ : void 0
+                   animation: null !== (bh = mk(Zh.bossMobType)) && void 0 !== bh ? bh : void 0
```

#### 374. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6202` → after: `L6278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6278) · [Before (L6202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6202)

```diff
-             }), (0, vs.jsx)(As.d, {
+             }), (0, HV.jsx)(iV.c, {
```

#### 375. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6208` → after: `L6284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6284) · [Before (L6208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6208)

```diff
-                 children: (0, vs.jsx)(Rs.d, {
+                 children: (0, HV.jsx)(GV.b, {
```

#### 376. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6223` → after: `L6299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6299) · [Before (L6223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6223)

```diff
-               children: null !== (QZ = rZ.bossName) && void 0 !== QZ ? QZ : "???"
+               children: null !== (Bh = Zh.bossName) && void 0 !== Bh ? Bh : "???"
```

#### 377. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6235` → after: `L6311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6311) · [Before (L6235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6235)

```diff
-                     children: (0, vs.jsx)(Ns.d, {
+                     children: (0, HV.jsx)(RV.e, {
```

#### 378. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6241` → after: `L6317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6317) · [Before (L6241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6241)

```diff
-               }), null === rZ.lockedHintHighlight && (null !== (aZ = rZ.lockedHint) && void 0 !== aZ ? aZ : rZ.summary)]
+               }), null === Zh.lockedHintHighlight && (null !== (xh = Zh.lockedHint) && void 0 !== xh ? xh : Zh.summary)]
```

#### 379. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6253` → after: `L6329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6329) · [Before (L6253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6253)

```diff
-           }), (0, vs.jsx)(As.o, {
+           }), (0, HV.jsx)(iV.r, {
```

#### 380. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6268` → after: `L6344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6344) · [Before (L6268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6268)

```diff
-       return (0, vs.jsxs)(As.d, {
+       return (0, HV.jsxs)(iV.c, {
```

#### 381. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6303` → after: `L6379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6379) · [Before (L6303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6303)

```diff
-       const QZ = (0, Ks.k)(Bf, fZ.getSnapshot()),
+       const Bh = (0, TV.i)(ub, bh.getSnapshot()),
```

#### 382. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6306` → after: `L6382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6382) · [Before (L6306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6306)

```diff
-         } = (0, Cs.J)(),
+         } = (0, WV.D)(),
```

#### 383. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6308` → after: `L6384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6384) · [Before (L6308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6308)

```diff
-       return QZ.enabled ? (0, vs.jsxs)(bs.e, {
+       return Bh.enabled ? (0, HV.jsxs)(CV.c, {
```

#### 384. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6333` → after: `L6409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6409) · [Before (L6333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6333)

```diff
-             }), (0, vs.jsx)(As.h, {
+             }), (0, HV.jsx)(iV.j, {
```

#### 385. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6379` → after: `L6455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6455) · [Before (L6379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6379)

```diff
-       return (0, vs.jsxs)(As.d, {
+       return (0, HV.jsxs)(iV.c, {
```

#### 386. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6390` → after: `L6466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6466) · [Before (L6390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6390)

```diff
-           children: (0, vs.jsx)(Ns.d, {
+           children: (0, HV.jsx)(RV.e, {
```

#### 387. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6405` → after: `L6481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6481) · [Before (L6405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6405)

```diff
-             label: `${fZ.name}: ${fZ.progress}`
+             label: `${bh.name}: ${bh.progress}`
```

#### 388. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6420` → after: `L6496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6496) · [Before (L6420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6420)

```diff
-       } = (0, Cs.J)();
+       } = (0, WV.D)();
```

#### 389. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6425` → after: `L6501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6501) · [Before (L6425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6425)

```diff
-           children: (0, vs.jsx)(Ns.d, {
+           children: (0, HV.jsx)(RV.e, {
```

#### 390. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6456` → after: `L6532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6532) · [Before (L6456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6456)

```diff
-       const QZ = (0, Ks.k)(nQ, fZ.getSnapshot()),
+       const Bh = (0, TV.i)(wB, bh.getSnapshot()),
```

#### 391. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6459` → after: `L6535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6535) · [Before (L6459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6459)

```diff
-         } = (0, Cs.J)(),
+         } = (0, WV.D)(),
```

#### 392. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6461` → after: `L6537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6537) · [Before (L6461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6461)

```diff
-       return QZ.enabled ? (0, vs.jsx)(bs.e, {
+       return Bh.enabled ? (0, HV.jsx)(CV.c, {
```

#### 393. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6483` → after: `L6559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6559) · [Before (L6483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6483)

```diff
-             }), (0, vs.jsx)(As.h, {
+             }), (0, HV.jsx)(iV.j, {
```

#### 394. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6490` → after: `L6566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6566) · [Before (L6490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6490)

```diff
-             children: QZ.categories.map((ZZ => (0, vs.jsxs)(As.d, {
+             children: Bh.categories.map((hh => (0, HV.jsxs)(iV.c, {
```

#### 395. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6501` → after: `L6577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6577) · [Before (L6501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6501)

```diff
-                 children: (0, vs.jsx)(Ns.d, {
+                 children: (0, HV.jsx)(RV.e, {
```

#### 396. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6538` → after: `L6614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6614) · [Before (L6538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6538)

```diff
-       const QZ = (0, Ks.k)(EQ, fZ.getSnapshot()),
+       const Bh = (0, TV.i)(aB, bh.getSnapshot()),
```

#### 397. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6541` → after: `L6617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6617) · [Before (L6541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6541)

```diff
-         } = (0, Cs.J)(),
+         } = (0, WV.D)(),
```

#### 398. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6543` → after: `L6619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6619) · [Before (L6543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6543)

```diff
-       return QZ.enabled ? (0, vs.jsx)(bs.e, {
+       return Bh.enabled ? (0, HV.jsx)(CV.c, {
```

#### 399. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6565` → after: `L6641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6641) · [Before (L6565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6565)

```diff
-             }), (0, vs.jsx)(As.h, {
+             }), (0, HV.jsx)(iV.j, {
```

#### 400. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6572` → after: `L6648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6648) · [Before (L6572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6572)

```diff
-               children: aZ(`skyblockDevQuests:state_${ZZ}`)
+               children: xh(`skyblockDevQuests:state_${hh}`)
```

#### 401. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6586` → after: `L6662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6662) · [Before (L6586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6586)

```diff
-               }), aZ(`skyblockDevQuests:edge_${ZZ}`)]
+               }), xh(`skyblockDevQuests:edge_${hh}`)]
```

#### 402. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6667` → after: `L6743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6743) · [Before (L6667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6667)

```diff
-         "--pop-at": `${RQ}ms`,
+         "--pop-at": `${PB}ms`,
```

#### 403. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6673` → after: `L6749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6749) · [Before (L6673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6673)

```diff
-         "--ember-left": `${(4+92*(.618034*fZ%1)).toFixed(1)}%`,
+         "--ember-left": `${(4+92*(.618034*bh%1)).toFixed(1)}%`,
```

#### 404. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6676-L6677` → after: `L6752-L6753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6752-L6753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6752-L6753) · [Before (L6676-L6677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6676-L6677)

```diff
-         "--ember-duration": `${(5.5+7*fZ%5*.9).toFixed(1)}s`,
-         "--ember-delay": `${(-1.37*fZ%8).toFixed(2)}s`
+         "--ember-duration": `${(5.5+7*bh%5*.9).toFixed(1)}s`,
+         "--ember-delay": `${(-1.37*bh%8).toFixed(2)}s`
```

#### 405. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6701` → after: `L6777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6777) · [Before (L6701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6701)

```diff
-       ZZ.style.setProperty("--part-size", `${Math.floor(Math.max(aZ,Math.min(...GZ)))}px`)
+       hh.style.setProperty("--part-size", `${Math.floor(Math.max(xh,Math.min(...kh)))}px`)
```

#### 406. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6709` → after: `L6785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6785) · [Before (L6709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6709)

```diff
-       const yZ = (0, Ks.k)(Za, pZ.getSnapshot()),
+       const vh = (0, TV.i)(hx, Oh.getSnapshot()),
```

#### 407. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6712` → after: `L6788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6788) · [Before (L6712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6712)

```diff
-         } = (0, Cs.J)(),
+         } = (0, WV.D)(),
```

#### 408. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6741` → after: `L6817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6817) · [Before (L6741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6741)

```diff
-         qZ = null !== (QZ = null === uZ || void 0 === uZ ? void 0 : uZ.preview.tier) && void 0 !== QZ ? QZ : 0,
+         fh = null !== (Bh = null === th || void 0 === th ? void 0 : th.preview.tier) && void 0 !== Bh ? Bh : 0,
```

#### 409. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6757-L6760` → after: `L6833-L6836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6833-L6836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6833-L6836) · [Before (L6757-L6760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6757-L6760)

```diff
-                 "--x0": `${(.15*GZ).toFixed(2)}rem`,
-                 "--y0": `${(.15*pZ).toFixed(2)}rem`,
-                 "--x": `${GZ.toFixed(2)}rem`,
-                 "--y": `${pZ.toFixed(2)}rem`,
+                 "--x0": `${(.15*kh).toFixed(2)}rem`,
+                 "--y0": `${(.15*Oh).toFixed(2)}rem`,
+                 "--x": `${kh.toFixed(2)}rem`,
+                 "--y": `${Oh.toFixed(2)}rem`,
```

#### 410. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6762-L6763` → after: `L6838-L6839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6838-L6839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6838-L6839) · [Before (L6762-L6763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6762-L6763)

```diff
-                 "--size": `${NZ.toFixed(2)}rem`,
-                 "--duration": `${Math.round(gZ)}ms`,
+                 "--size": `${Rh.toFixed(2)}rem`,
+                 "--duration": `${Math.round(nh)}ms`,
```

#### 411. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6775` → after: `L6851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6851) · [Before (L6775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6775)

```diff
-         cZ = null !== oZ && (0, vs.jsx)(Ns.d, {
+         Ch = null !== mh && (0, HV.jsx)(RV.e, {
```

#### 412. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6780` → after: `L6856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6856) · [Before (L6780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6780)

```diff
-       return (0, vs.jsx)(bs.e, {
+       return (0, HV.jsx)(CV.c, {
```

#### 413. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6808` → after: `L6884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6884) · [Before (L6808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6808)

```diff
-             }), (0, vs.jsx)(As.h, {
+             }), (0, HV.jsx)(iV.j, {
```

#### 414. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6836` → after: `L6912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6912) · [Before (L6836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6836)

```diff
-                     children: (0, vs.jsx)(Ns.d, {
+                     children: (0, HV.jsx)(RV.e, {
```

#### 415. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6848` → after: `L6924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6924) · [Before (L6848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6848)

```diff
-                 "--tier": null === oZ ? "transparent" : CZ.ib[oZ.enchantmentTier]
+                 "--tier": null === mh ? "transparent" : Wh.bb[mh.enchantmentTier]
```

#### 416. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6861` → after: `L6937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6937) · [Before (L6861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6861)

```diff
-                     children: (0, vs.jsx)(Ns.d, {
+                     children: (0, HV.jsx)(RV.e, {
```

#### 417. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6933` → after: `L7009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7009) · [Before (L6933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6933)

```diff
-               }), (0, vs.jsxs)(As.o, {
+               }), (0, HV.jsxs)(iV.r, {
```

#### 418. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6944-L6945` → after: `L7020-L7021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7020-L7021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7020-L7021) · [Before (L6944-L6945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6944-L6945)

```diff
-                       "--settle-y": `${QZ.f.toFixed(2)}px`,
-                       "--settle-turn": `${(180*Math.atan2(QZ.b,QZ.a)/Math.PI).toFixed(2)}deg`
+                       "--settle-y": `${Bh.f.toFixed(2)}px`,
+                       "--settle-turn": `${(180*Math.atan2(Bh.b,Bh.a)/Math.PI).toFixed(2)}deg`
```

#### 419. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6947` → after: `L7023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7023) · [Before (L6947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6947)

```diff
-                   }(KZ.current), BQ(), pZ.forge(!(0, tf.b)())
+                   }(Th.current), uB(), Oh.forge(!(0, Fb.d)())
```

#### 420. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6955-L6956` → after: `L7031-L7032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7031-L7032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7031-L7032) · [Before (L6955-L6956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6955-L6956)

```diff
-                     children: (0, vs.jsx)(Ns.d, {
-                       itemName: UQ.c,
+                     children: (0, HV.jsx)(RV.e, {
+                       itemName: qB.e,
```

#### 421. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7006` → after: `L7082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7082) · [Before (L7006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7006)

```diff
-     var kG = QZ(66540);
+     var sk = Bh(66497);
```

#### 422. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7020` → after: `L7096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7096) · [Before (L7020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7020)

```diff
-           children: (0, vs.jsx)(Ns.d, {
+           children: (0, HV.jsx)(RV.e, {
```

#### 423. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7044` → after: `L7120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7120) · [Before (L7044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7044)

```diff
-       } = (0, Cs.J)(), yZ = function(ZZ) {
+       } = (0, WV.D)(), vh = function(hh) {
```

#### 424. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7064` → after: `L7140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7140) · [Before (L7064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7064)

```diff
-           children: [(0, vs.jsx)(Ns.d, {
+           children: [(0, HV.jsx)(RV.e, {
```

#### 425. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7083` → after: `L7159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7159) · [Before (L7083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7083)

```diff
-           }), (0, vs.jsx)(As.d, {
+           }), (0, HV.jsx)(iV.c, {
```

#### 426. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7092` → after: `L7168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7168) · [Before (L7092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7092)

```diff
-       }, QZ.justBought ? sZ : 0)
+       }, Bh.justBought ? Vh : 0)
```

#### 427. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7112-L7113` → after: `L7188-L7189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7188-L7189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7188-L7189) · [Before (L7112-L7113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7112-L7113)

```diff
-       } = (0, Cs.J)(), vZ = (0, kG.d)(fZ, pZ, QZ);
-       return (0, vs.jsx)(bs.e, {
+       } = (0, WV.D)(), Hh = (0, sk.e)(bh, Oh, Bh);
+       return (0, HV.jsx)(CV.c, {
```

#### 428. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7157` → after: `L7233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7233) · [Before (L7157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7157)

```diff
-               }), (0, vs.jsx)(As.h, {
+               }), (0, HV.jsx)(iV.j, {
```

#### 429. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7201` → after: `L7277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7277) · [Before (L7201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7201)

```diff
-       const QZ = (0, Ks.k)(aa, fZ.getSnapshot()),
+       const Bh = (0, TV.i)(xx, bh.getSnapshot()),
```

#### 430. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7247` → after: `L7323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7323) · [Before (L7247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7247)

```diff
-         className: Gs()("SkyblockMoon", `Moon-${fZ}`, QZ),
+         className: kV()("SkyblockMoon", `Moon-${bh}`, Bh),
```

#### 431. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7256` → after: `L7332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7332) · [Before (L7256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7256)

```diff
-       const QZ = (0, Ks.k)(pa, fZ.getSnapshot()),
+       const Bh = (0, TV.i)(Ox, bh.getSnapshot()),
```

#### 432. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7259-L7260` → after: `L7335-L7336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7335-L7336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7335-L7336) · [Before (L7259-L7260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7259-L7260)

```diff
-         } = (0, Cs.J)();
-       return QZ.enabled ? (0, vs.jsx)(ys.e, {
+         } = (0, WV.D)();
+       return Bh.enabled ? (0, HV.jsx)(vV.g, {
```

#### 433. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7291` → after: `L7367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7367) · [Before (L7291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7291)

```diff
-           children: (0, vs.jsx)(Ns.d, {
+           children: (0, HV.jsx)(RV.e, {
```

#### 434. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7312` → after: `L7388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7388) · [Before (L7312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7312)

```diff
-       const QZ = (0, Ks.k)(pa, fZ.getSnapshot()),
+       const Bh = (0, TV.i)(Ox, bh.getSnapshot()),
```

#### 435. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7315` → after: `L7391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7391) · [Before (L7315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7315)

```diff
-         } = (0, Cs.J)(),
+         } = (0, WV.D)(),
```

#### 436. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7317` → after: `L7393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7393) · [Before (L7317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7317)

```diff
-       return QZ.enabled ? (0, vs.jsx)(bs.e, {
+       return Bh.enabled ? (0, HV.jsx)(CV.c, {
```

#### 437. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7343` → after: `L7419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7419) · [Before (L7343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7343)

```diff
-             }), (0, vs.jsx)(As.h, {
+             }), (0, HV.jsx)(iV.j, {
```

#### 438. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7408` → after: `L7484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7484) · [Before (L7408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7408)

```diff
-       } = (0, Cs.J)(), pZ = aZ.shop, yZ = (null === (fZ = aZ.sparkle) || void 0 === fZ ? void 0 : fZ.id) === QZ.id;
+       } = (0, WV.D)(), Oh = xh.shop, vh = (null === (bh = xh.sparkle) || void 0 === bh ? void 0 : bh.id) === Bh.id;
```

#### 439. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7437` → after: `L7513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7513) · [Before (L7437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7437)

```diff
-             }), (0, vs.jsx)(As.U, {
+             }), (0, HV.jsx)(iV._, {
```

#### 440. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7447` → after: `L7523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7523) · [Before (L7447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7447)

```diff
-           }) : (0, vs.jsx)(As.d, {
+           }) : (0, HV.jsx)(iV.c, {
```

#### 441. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7456` → after: `L7532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7532) · [Before (L7456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7456)

```diff
-           }) : (0, vs.jsx)(As.d, {
+           }) : (0, HV.jsx)(iV.c, {
```

#### 442. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7480` → after: `L7556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7556) · [Before (L7480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7480)

```diff
-       } = (0, Cs.J)();
+       } = (0, WV.D)();
```

#### 443. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7495` → after: `L7571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7571) · [Before (L7495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7495)

```diff
-         }) : (0, vs.jsx)(As.d, {
+         }) : (0, HV.jsx)(iV.c, {
```

#### 444. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7515` → after: `L7591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7591) · [Before (L7515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7515)

```diff
-       const QZ = (0, Ks.k)(oa, fZ.getSnapshot()),
+       const Bh = (0, TV.i)(mx, bh.getSnapshot()),
```

#### 445. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7518` → after: `L7594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7594) · [Before (L7518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7518)

```diff
-         } = (0, Cs.J)(),
+         } = (0, WV.D)(),
```

#### 446. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7600` → after: `L7676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7676) · [Before (L7600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7600)

```diff
-               }) : (0, vs.jsx)(As.d, {
+               }) : (0, HV.jsx)(iV.c, {
```

#### 447. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7624` → after: `L7700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7700) · [Before (L7624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7624)

```diff
-       const QZ = (0, Ks.k)(oa, fZ.getSnapshot()),
+       const Bh = (0, TV.i)(mx, bh.getSnapshot()),
```

#### 448. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7627-L7628` → after: `L7703-L7704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7703-L7704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7703-L7704) · [Before (L7627-L7628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7627-L7628)

```diff
-         } = (0, Cs.J)();
-       return QZ.releasing ? (0, vs.jsx)(ys.e, {
+         } = (0, WV.D)();
+       return Bh.releasing ? (0, HV.jsx)(vV.g, {
```

#### 449. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7661` → after: `L7737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7737) · [Before (L7661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7661)

```diff
-       } = (0, Cs.J)(), GZ = fZ.featuredFish;
+       } = (0, WV.D)(), kh = bh.featuredFish;
```

#### 450. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7663` → after: `L7739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7739) · [Before (L7663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7663)

```diff
-         className: Gs()("SkyblockKeepersChairIsland", `Island-${fZ.id}`, fZ.favoured && "Aimed", !fZ.relit && "Dark"),
+         className: kV()("SkyblockKeepersChairIsland", `Island-${bh.id}`, bh.favoured && "Aimed", !bh.relit && "Dark"),
```

#### 451. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7673` → after: `L7749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7749) · [Before (L7673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7673)

```diff
-             children: (0, vs.jsx)(Ns.d, {
+             children: (0, HV.jsx)(RV.e, {
```

#### 452. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7690` → after: `L7766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7766) · [Before (L7690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7690)

```diff
-         }) : (0, vs.jsx)(As.d, {
+         }) : (0, HV.jsx)(iV.c, {
```

#### 453. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7709-L7710` → after: `L7785-L7786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7785-L7786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7785-L7786) · [Before (L7709-L7710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7709-L7710)

```diff
-       const aZ = (0, Ks.k)(Ia, fZ.getSnapshot()),
-         sZ = (0, Ks.k)(oa, QZ.getSnapshot()),
+       const xh = (0, TV.i)(ox, bh.getSnapshot()),
+         Vh = (0, TV.i)(mx, Bh.getSnapshot()),
```

#### 454. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7714` → after: `L7790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7790) · [Before (L7714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7714)

```diff
-         } = (0, Cs.J)(),
+         } = (0, WV.D)(),
```

#### 455. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7718` → after: `L7794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7794) · [Before (L7718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7718)

```diff
-       return (0, vs.jsx)(bs.e, {
+       return (0, HV.jsx)(CV.c, {
```

#### 456. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7740` → after: `L7816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7816) · [Before (L7740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7740)

```diff
-             }), (0, vs.jsx)(As.h, {
+             }), (0, HV.jsx)(iV.j, {
```

#### 457. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7785` → after: `L7861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7861) · [Before (L7785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7785)

```diff
-       } = (0, Cs.J)();
+       } = (0, WV.D)();
```

#### 458. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7815` → after: `L7891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7891) · [Before (L7815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7815)

```diff
-           }), fZ.aimed && (0, vs.jsx)(As.U, {
+           }), bh.aimed && (0, HV.jsx)(iV._, {
```

#### 459. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7837` → after: `L7913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7913) · [Before (L7837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7837)

```diff
-       } = (0, Cs.J)(), aZ = (0, Ks.k)(Ka, fZ.getSnapshot());
+       } = (0, WV.D)(), xh = (0, TV.i)(Tx, bh.getSnapshot());
```

#### 460. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7842` → after: `L7918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7918) · [Before (L7842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7842)

```diff
-       return (0, vs.jsx)(ys.e, {
+       return (0, HV.jsx)(vV.g, {
```

#### 461. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7853` → after: `L7929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7929) · [Before (L7853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7853)

```diff
-           }, `pulse:${aZ.newsToken}`), (0, vs.jsx)("span", {
+           }, `pulse:${xh.newsToken}`), (0, HV.jsx)("span", {
```

#### 462. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7856` → after: `L7932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7932) · [Before (L7856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7856)

```diff
-             children: (0, vs.jsx)(Ns.d, {
+             children: (0, HV.jsx)(RV.e, {
```

#### 463. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7860` → after: `L7936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7936) · [Before (L7860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7860)

```diff
-           }, `icon:${aZ.newsToken}`), aZ.freshCount > 0 && (0, vs.jsx)("span", {
+           }, `icon:${xh.newsToken}`), xh.freshCount > 0 && (0, HV.jsx)("span", {
```

#### 464. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7884` → after: `L7960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7960) · [Before (L7884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7884)

```diff
-       } = (0, Cs.J)();
+       } = (0, WV.D)();
```

#### 465. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7892` → after: `L7968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7968) · [Before (L7892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7892)

```diff
-             children: (0, vs.jsx)(Ns.d, {
+             children: (0, HV.jsx)(RV.e, {
```

#### 466. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7941` → after: `L8017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8017) · [Before (L7941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7941)

```diff
-       } = (0, Cs.J)(), sZ = (0, Ks.k)(Ua, fZ.getSnapshot()), GZ = sZ.islands.find((ZZ => ZZ.id === QZ));
+       } = (0, WV.D)(), Vh = (0, TV.i)(qx, bh.getSnapshot()), kh = Vh.islands.find((hh => hh.id === Bh));
```

#### 467. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7958` → after: `L8034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8034) · [Before (L7958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7958)

```diff
-           children: (0, vs.jsx)(Ns.d, {
+           children: (0, HV.jsx)(RV.e, {
```

#### 468. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7971` → after: `L8047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8047) · [Before (L7971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7971)

```diff
-       const aZ = (0, Ks.k)(Ua, QZ.getSnapshot()),
+       const xh = (0, TV.i)(qx, Bh.getSnapshot()),
```

#### 469. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7974` → after: `L8050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8050) · [Before (L7974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7974)

```diff
-         } = (0, Cs.J)(),
+         } = (0, WV.D)(),
```

#### 470. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7977-L7978` → after: `L8053-L8054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8053-L8054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8053-L8054) · [Before (L7977-L7978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7977-L7978)

```diff
-       const pZ = null !== (fZ = aZ.islands.find((ZZ => ZZ.id === aZ.selected))) && void 0 !== fZ ? fZ : null;
-       return (0, vs.jsx)(bs.e, {
+       const Oh = null !== (bh = xh.islands.find((hh => hh.id === xh.selected))) && void 0 !== bh ? bh : null;
+       return (0, HV.jsx)(CV.c, {
```

#### 471. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8000` → after: `L8076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8076) · [Before (L8000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8000)

```diff
-             }), (0, vs.jsx)(As.h, {
+             }), (0, HV.jsx)(iV.j, {
```

#### 472. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8016` → after: `L8092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8092) · [Before (L8016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8016)

```diff
-                 className: Gs()("SkyblockReachLogTab", `Island-${ZZ.id}`, fZ && "Selected", ZZ.charm.given && "GoldPage"),
+                 className: kV()("SkyblockReachLogTab", `Island-${hh.id}`, bh && "Selected", hh.charm.given && "GoldPage"),
```

#### 473. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8027` → after: `L8103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8103) · [Before (L8027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8027)

```diff
-             className: Gs()("SkyblockRegularsPage", null !== pZ && `Island-${pZ.id}`),
+             className: kV()("SkyblockRegularsPage", null !== Oh && `Island-${Oh.id}`),
```

#### 474. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8063-L8064` → after: `L8139-L8140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8139-L8140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8139-L8140) · [Before (L8063-L8064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8063-L8064)

```diff
-         "--x": `${(88*(.618034*fZ%1)).toFixed(1)}%`,
-         "--y": `${(10+37*fZ%70).toFixed(1)}%`,
+         "--x": `${(88*(.618034*bh%1)).toFixed(1)}%`,
+         "--y": `${(10+37*bh%70).toFixed(1)}%`,
```

#### 475. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8074` → after: `L8150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8150) · [Before (L8074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8074)

```diff
-         "--left": `${(3+94*((.618034*fZ+.3)%1)).toFixed(1)}%`,
+         "--left": `${(3+94*((.618034*bh+.3)%1)).toFixed(1)}%`,
```

#### 476. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8077-L8078` → after: `L8153-L8154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8153-L8154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8153-L8154) · [Before (L8077-L8078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8077-L8078)

```diff
-         "--duration": `${(8+7*fZ%6*1.1).toFixed(1)}s`,
-         "--delay": `${(-1.73*fZ%12).toFixed(2)}s`
+         "--duration": `${(8+7*bh%6*1.1).toFixed(1)}s`,
+         "--delay": `${(-1.73*bh%12).toFixed(2)}s`
```

#### 477. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8085` → after: `L8161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8161) · [Before (L8085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8085)

```diff
-           className: Gs()("SkyblockReachLogDepths", null !== fZ && `Island-${fZ}`),
+           className: kV()("SkyblockReachLogDepths", null !== bh && `Island-${bh}`),
```

#### 478. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8090` → after: `L8166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8166) · [Before (L8090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8090)

```diff
-           }, `shaft${fZ}`))), Kp.map(((ZZ, fZ) => (0, vs.jsx)("span", {
+           }, `shaft${bh}`))), oO.map(((hh, bh) => (0, HV.jsx)("span", {
```

#### 479. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8093` → after: `L8169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8169) · [Before (L8093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8093)

```diff
-           }, `mote${fZ}`))), vp.map(((ZZ, fZ) => (0, vs.jsx)("span", {
+           }, `mote${bh}`))), WO.map(((hh, bh) => (0, HV.jsx)("span", {
```

#### 480. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8096` → after: `L8172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8172) · [Before (L8096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8096)

```diff
-           }, `bubble${fZ}`)))]
+           }, `bubble${bh}`)))]
```

#### 481. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8107` → after: `L8183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8183) · [Before (L8107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8107)

```diff
-       } = (0, Cs.J)();
+       } = (0, WV.D)();
```

#### 482. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8116` → after: `L8192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8192) · [Before (L8116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8116)

```diff
-         title: `${QZ("skyblockGame:hiddenWatersTitle")}: ${sZ}`,
+         title: `${Bh("skyblockGame:hiddenWatersTitle")}: ${Vh}`,
```

#### 483. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8119` → after: `L8195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8195) · [Before (L8119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8119)

```diff
-           viewBox: `0 0 100 ${aZ}`,
+           viewBox: `0 0 100 ${xh}`,
```

#### 484. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8153` → after: `L8229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8229) · [Before (L8153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8153)

```diff
-       } = (0, Cs.J)(), sZ = null === fZ || void 0 === fZ ? void 0 : fZ.glimpses.get(QZ);
+       } = (0, WV.D)(), Vh = null === bh || void 0 === bh ? void 0 : bh.glimpses.get(Bh);
```

#### 485. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8164` → after: `L8240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8240) · [Before (L8164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8164)

```diff
-             children: (0, vs.jsx)(Ns.d, {
+             children: (0, HV.jsx)(RV.e, {
```

#### 486. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8189` → after: `L8265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8265) · [Before (L8189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8189)

```diff
-       return ZZ ? Jp : cp
+       return hh ? KO : mO
```

#### 487. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8199` → after: `L8275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8275) · [Before (L8199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8199)

```diff
-       } = (0, Cs.J)();
+       } = (0, WV.D)();
```

#### 488. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8224` → after: `L8300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8300) · [Before (L8224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8224)

```diff
-       } = (0, Cs.J)();
+       } = (0, WV.D)();
```

#### 489. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8264` → after: `L8340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8340) · [Before (L8264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8264)

```diff
-           children: (0, vs.jsx)(Ns.d, {
+           children: (0, HV.jsx)(RV.e, {
```

#### 490. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8282` → after: `L8358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8358) · [Before (L8282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8282)

```diff
-       } = (0, Cs.J)();
+       } = (0, WV.D)();
```

#### 491. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8298` → after: `L8374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8374) · [Before (L8298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8298)

```diff
-           }), (0, vs.jsx)(Ns.d, {
+           }), (0, HV.jsx)(RV.e, {
```

#### 492. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8329` → after: `L8405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8405) · [Before (L8329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8329)

```diff
-       } = (0, Cs.J)();
+       } = (0, WV.D)();
```

#### 493. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8354` → after: `L8430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8430) · [Before (L8354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8354)

```diff
-       const pZ = (0, Ks.k)(Ka, aZ.getSnapshot()),
+       const Oh = (0, TV.i)(Tx, xh.getSnapshot()),
```

#### 494. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8356` → after: `L8432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8432) · [Before (L8356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8356)

```diff
-           return (0, Ks.k)(Oa, ZZ.getSnapshot())
+           return (0, TV.i)(ex, hh.getSnapshot())
```

#### 495. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8358` → after: `L8434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8434) · [Before (L8358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8358)

```diff
-         rZ = (0, Ks.k)(Ua, sZ.getSnapshot()),
+         Zh = (0, TV.i)(qx, Vh.getSnapshot()),
```

#### 496. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8361` → after: `L8437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8437) · [Before (L8361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8361)

```diff
-         } = (0, Cs.J)(),
+         } = (0, WV.D)(),
```

#### 497. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8364-L8365` → after: `L8440-L8441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8440-L8441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8440-L8441) · [Before (L8364-L8365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8364-L8365)

```diff
-       const IZ = null !== (fZ = pZ.pages.find((ZZ => ZZ.id === pZ.selected))) && void 0 !== fZ ? fZ : null;
-       return (0, vs.jsx)(bs.e, {
+       const oh = null !== (bh = Oh.pages.find((hh => hh.id === Oh.selected))) && void 0 !== bh ? bh : null;
+       return (0, HV.jsx)(CV.c, {
```

#### 498. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8379` → after: `L8455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8455) · [Before (L8379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8379)

```diff
-             island: null !== (QZ = null === IZ || void 0 === IZ ? void 0 : IZ.id) && void 0 !== QZ ? QZ : null
+             island: null !== (Bh = null === oh || void 0 === oh ? void 0 : oh.id) && void 0 !== Bh ? Bh : null
```

#### 499. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8391` → after: `L8467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8467) · [Before (L8391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8391)

```diff
-             }), (0, vs.jsx)(As.h, {
+             }), (0, HV.jsx)(iV.j, {
```

#### 500. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8408` → after: `L8484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8484) · [Before (L8408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8408)

```diff
-                 className: Gs()("SkyblockReachLogTab", `Island-${ZZ.id}`, fZ && "Selected", !ZZ.awake && "Asleep", ZZ.gold && "GoldPage", QZ && "HasNews"),
+                 className: kV()("SkyblockReachLogTab", `Island-${hh.id}`, bh && "Selected", !hh.awake && "Asleep", hh.gold && "GoldPage", Bh && "HasNews"),
```

#### 501. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8425` → after: `L8501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8501) · [Before (L8425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8425)

```diff
-             className: Gs()("SkyblockReachLogPage", null !== IZ && `Island-${IZ.id}`),
+             className: kV()("SkyblockReachLogPage", null !== oh && `Island-${oh.id}`),
```

#### 502. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8439` → after: `L8515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8515) · [Before (L8439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8439)

```diff
-             className: Gs()("SkyblockReachLogFooter", null !== IZ && `Island-${IZ.id}`, !0 === (null === IZ || void 0 === IZ ? void 0 : IZ.gold) && "GoldPage"),
+             className: kV()("SkyblockReachLogFooter", null !== oh && `Island-${oh.id}`, !0 === (null === oh || void 0 === oh ? void 0 : oh.gold) && "GoldPage"),
```

#### 503. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8456` → after: `L8532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8532) · [Before (L8456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8456)

```diff
-     var Xp = QZ(8413);
+     var pO = Bh(8437);
```

#### 504. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8472` → after: `L8548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8548) · [Before (L8472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8472)

```diff
-         }), fZ.lines.map((ZZ => (0, vs.jsx)(Xp.c, {
+         }), bh.lines.map((hh => (0, HV.jsx)(pO.e, {
```

#### 505. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8484` → after: `L8560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8560) · [Before (L8484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8484)

```diff
-       } = (0, Cs.J)(), aZ = (0, Ks.k)(Ta, fZ.getSnapshot()), sZ = Ss();
+       } = (0, WV.D)(), xh = (0, TV.i)(yx, bh.getSnapshot()), Vh = QV();
```

#### 506. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8487` → after: `L8563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8563) · [Before (L8487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8487)

```diff
-       return (0, vs.jsx)(bs.e, {
+       return (0, HV.jsx)(CV.c, {
```

#### 507. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8509` → after: `L8585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8585) · [Before (L8509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8509)

```diff
-             }), (0, vs.jsx)(As.h, {
+             }), (0, HV.jsx)(iV.j, {
```
