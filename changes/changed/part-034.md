# Changed — Bundle Modifications Report (Part 034 / 123)

- **Updated at**: `2026-12-28T01:01 JST`
- **Part**: `34 / 123` (**323** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 033](part-033.md) · [Part 035 →](part-035.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/206.js` (bh5xp.f7492d1c → vulf6.a745cd61 · continued)

- **File**: `bundles/bloxd.io/chunks/js/206.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643)

#### 25. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4332-L4349` → after: `L170-L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L170-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L170-L173) · [Before (L4332-L4349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L4332-L4349)

```diff
-     function ct(tt) {
-       const rt = {
-         variantFlags: new Uint16Array(St),
-         hooks: new Uint8Array(St * Nt),
-         moduleCodes: Array(St).fill(""),
-         reads: Array(2 * St).fill("")
-       };
-       for (const Bt of tt) {
-         const tt = Ot(Bt.key),
-           kt = (tt, rt) => null === Bt.hooks.surface || Bt.reads.fragment.includes(tt) ? 0 : rt;
-         rt.variantFlags[tt] = (Bt.sceneDepth ? gt : 0) | (Bt.movesVertices ? Lt : 0) | (Bt.sunShadow ? Yt : 0) | (Bt.airShadow ? Dt : 0) | (Bt.discards ? dt : 0) | kt("localPosition", xt) | kt("enchantSpeed", nt) | kt("enchantTier", Ut) | Pt(Bt.sky) | (Bt.noise ? Wt : 0) | (Bt.st … [truncated]
-       }
-       if (tt.some((tt => void 0 !== tt.retryModuleCode))) {
-         const Bt = Array(St).fill("");
-         for (const rt of tt) Bt[Ot(rt.key)] = rt.retryModuleCode ?? "";
-         rt.moduleCodes.push(...Bt)
- ... (2 more removed lines; see GitHub link above)
+     function tZ() {
+       return qZ((async () => {
+         (0, yZ.h)(null)
+       }))
```

#### 26. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4352-L4388` → after: `L176-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L176-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L176-L177) · [Before (L4352-L4388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L4352-L4388)

```diff
-     function bt(tt) {
-       const {
-         hooks: rt,
-         moduleCodes: Bt,
-         reads: xt
-       } = tt;
-       return Array.from(tt.variantFlags, ((tt, nt) => {
-         const Ut = nt * Nt,
-           Xt = Bt[St + nt];
-         return {
-           key: ht(nt),
-           hooks: {
-             vertex: wt(rt[Ut]),
-             surface: wt(rt[Ut + 1]),
-             light: wt(rt[Ut + 2])
-           },
- ... (21 more removed lines; see GitHub link above)
+     function iZ(ZZ, fZ) {
+       null !== ZZ && LZ(ZZ, fZ) && !(0, rZ.shaderPackPresetTestStopsForcing)(ZZ) ? (0, yZ.h)(null !== (0, pZ.k)(ZZ) ? "builtIn" : "active") : (0, yZ.h)(null)
```

#### 27. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4391` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L180) · [Before (L4391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L4391)

```diff
-   42008: (tt, rt, Bt) => {
+   10859: (ZZ, fZ, QZ) => {
```

#### 28. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4401-L4408` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L183) · [Before (L4401-L4408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L4401-L4408)

```diff
-       i: () => kt,
-       k: () => it,
-       n: () => Ut,
-       o: () => Xt,
-       q: () => dt,
-       u: () => xt,
-       w: () => Nt,
-       z: () => Dt
+       shaderPackTextures: () => yZ
```

#### 29. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4410-L4476` → after: `L185-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L185-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L185-L187) · [Before (L4410-L4476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L4410-L4476)

```diff
-     const kt = 3,
-       St = 0,
-       Nt = 1,
-       gt = 2,
-       Lt = {
-         uniform: 3,
-         cU: 4,
-         special: 5,
-         volume: 6,
-         sampler: 7,
-         entities: 8,
-         entityGrids: 9
-       },
-       Yt = 10,
-       Dt = {
-         uniform: 11,
- ... (51 more removed lines; see GitHub link above)
+     var aZ = QZ(8604);
+     let sZ = null,
+       GZ = null;
```

#### 30. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4479-L4496` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L190) · [Before (L4479-L4496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L4479-L4496)

```diff
-       const tt = new Uint8Array(xt * xt * 4);
-       for (let rt = 0; rt < tt.length; rt++) {
-         let Bt = rt ^ rt >>> 16;
-         Bt = Math.imul(Bt, 2146121005), Bt ^= Bt >>> 15, Bt = Math.imul(Bt, 2221713035), tt[rt] = (Bt ^ Bt >>> 16) >>> 24
-       }
-       return tt
-     }
- 
-     function Kt(tt, rt) {
-       const Bt = new DataView(tt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, it),
-         [kt, St, Nt, gt, Lt, Yt] = Mt;
-       Bt.setFloat32(kt.offset, rt.seconds, !0), Bt.setUint32(St.offset, rt.lit ? 1 : 0, !0);
-       for (let Dt = 0; Dt < 3; Dt++) Bt.setInt32(Nt.offset + 4 * Dt, rt.renderOffset[Dt], !0), Bt.setFloat32(gt.offset + 4 * Dt, rt.sunDirection[Dt], !0), Bt.setFloat32(Lt.offset + 4 * Dt, rt.eyePosition[Dt], !0), Bt.setFloat32(Yt.offset + 4 * Dt, rt.shadowDirection[Dt], !0)
-     }
- 
-     function Zt(tt) {
- ... (2 more removed lines; see GitHub link above)
+       return GZ ??= Promise.all([QZ.e(101), QZ.e(177)]).then((() => QZ(44392))).then((ZZ => {
```

#### 31. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4498-L4499` → after: `L192-L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L192-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L192-L194) · [Before (L4498-L4499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L4498-L4499)

```diff
-           id: kt,
-           rotation: St
+           FORMER_BLOCK_IMAGE_NAMES: fZ,
+           textureNameToIndex: QZ,
+           textureAnimationData: GZ
```

#### 32. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4501` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L196) · [Before (L4501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L4501)

```diff
-         rt[Bt] = 65535 & kt | (3 & St) << 16
+         return sZ ??= (0, aZ.l)(QZ, GZ, fZ), sZ
```

#### 33. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4547-L4548` → after: `L200-L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L200-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L200-L202) · [Before (L4547-L4548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L4547-L4548)

```diff
-     function Yt(tt) {
-       return tt.replace(/\s*\n\s*/g, " / ").slice(0, Lt)
+     function yZ() {
+       if (null === sZ) throw new Error("Shader pack textures read before loadShaderPackTextures");
+       return sZ
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/207.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/207.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376)

#### 1. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/207.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/207.js#L4)

```diff
-   10644: (tt, rt, Bt) => {
+   10866: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L6-L9` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/207.js#L6-L9) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/207.js#L6-L9)

```diff
-       b: () => ct,
-       f: () => bt,
-       j: () => Ot,
-       k: () => ht
+       c: () => LZ,
+       d: () => eZ,
+       e: () => AZ,
+       g: () => bZ
```

#### 3. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/207.js#L11) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/207.js#L11)

```diff
-     var kt = Bt(6052);
+     var aZ = QZ(6282);
```

#### 4. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/207.js#L28) · [Before (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/207.js#L28)

```diff
-       Xt = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", kt.l, kt.j];
+       nZ = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", aZ.k, aZ.h];
```

#### 5. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L33` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/207.js#L33) · [Before (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/207.js#L33)

```diff
-       if (rt <= 0) throw new Error(`"${tt}" is not a shader pack hook function`);
+       if (fZ <= 0) throw new Error(`"${ZZ}" is not a shader pack hook function`);
```

#### 6. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L40-L45` → after: `L40-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L40-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/207.js#L40-L45) · [Before (L40-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/207.js#L40-L45)

```diff
-       if (void 0 === rt) throw new Error(`${tt} is not a shader pack hook function id`);
-       return rt
-     }
- 
-     function ht(tt) {
-       const rt = kt.d.length;
+       if (void 0 === fZ) throw new Error(`${ZZ} is not a shader pack hook function id`);
+       return fZ
+     }
+ 
+     function bZ(ZZ) {
+       const fZ = aZ.c.length;
```

#### 7. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L48-L53` → after: `L48-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L48-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/207.js#L48-L53) · [Before (L48-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/207.js#L48-L53)

```diff
-         program: kt.d[tt % rt]
-       }
-     }
- 
-     function Ot(tt) {
-       return Number(tt.strict) * kt.d.length + kt.d.indexOf(tt.program)
+         program: aZ.c[ZZ % fZ]
+       }
+     }
+ 
+     function AZ(ZZ) {
+       return Number(ZZ.strict) * aZ.c.length + aZ.c.indexOf(ZZ.program)
```

#### 8. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L62-L64` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L62-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/207.js#L62-L64) · [Before (L62-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/207.js#L62-L64)

```diff
-       if (tt === kt.l) return Mt;
-       if (tt === kt.j) return it;
-       throw new Error(`"${tt}" is not what bloxdSky calls`)
+       if (ZZ === aZ.k) return vZ;
+       if (ZZ === aZ.h) return uZ;
+       throw new Error(`"${ZZ}" is not what bloxdSky calls`)
```

#### 9. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/207.js#L77) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/207.js#L77)

```diff
-         rt.variantFlags[tt] = (Bt.sceneDepth ? gt : 0) | (Bt.movesVertices ? Lt : 0) | (Bt.sunShadow ? Yt : 0) | (Bt.airShadow ? Dt : 0) | (Bt.discards ? dt : 0) | kt("localPosition", xt) | kt("enchantSpeed", nt) | kt("enchantTier", Ut) | Pt(Bt.sky) | (Bt.noise ? Wt : 0) | (Bt.st … [truncated]
+         fZ.variantFlags[ZZ] = (QZ.sceneDepth ? pZ : 0) | (QZ.movesVertices ? yZ : 0) | (QZ.sunShadow ? rZ : 0) | (QZ.airShadow ? NZ : 0) | (QZ.discards ? gZ : 0) | aZ("localPosition", IZ) | aZ("enchantSpeed", CZ) | aZ("enchantTier", KZ) | SZ(QZ.sky) | (QZ.noise ? qZ : 0) | (QZ.st … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L109` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/207.js#L109) · [Before (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/207.js#L109)

```diff
-           sky: 0 !== (tt & Mt) ? kt.l : 0 !== (tt & it) ? kt.j : null,
+           sky: 0 !== (ZZ & vZ) ? aZ.k : 0 !== (ZZ & uZ) ? aZ.h : null,
```

#### 11. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L126` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/207.js#L126) · [Before (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/207.js#L126)

```diff
-   42008: (tt, rt, Bt) => {
+   42480: (ZZ, fZ, QZ) => {
```

#### 12. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L128-L129` → after: `L128-L130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L128-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/207.js#L128-L130) · [Before (L128-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/207.js#L128-L129)

```diff
-       D: () => Lt,
-       H: () => Yt,
+       C: () => pZ,
+       G: () => oZ,
+       J: () => qZ,
```

#### 13. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L131-L134` → after: `L132-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L132-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/207.js#L132-L134) · [Before (L131-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/207.js#L131-L134)

```diff
-       M: () => Zt,
-       P: () => Wt,
-       Q: () => ft,
-       R: () => Kt,
+       O: () => hZ,
+       c: () => sZ,
+       d: () => aZ,
```

#### 14. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/207.js#L136) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/207.js#L136)

```diff
-       i: () => kt,
+       h: () => KZ,
```

#### 15. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/207.js#L141) · [Before (L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/207.js#L141)

```diff
-       u: () => xt,
+       s: () => NZ,
```

#### 16. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/207.js#L151) · [Before (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/207.js#L151)

```diff
-         cU: 4,
+         RK: 4,
```

#### 17. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L206` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/207.js#L206) · [Before (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/207.js#L206)

```diff
-           return `    ${rt}: ${Bt},\n`
+           return `    ${fZ}: ${QZ},\n`
```

#### 18. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L208` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/207.js#L208) · [Before (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/207.js#L208)

```diff
-         rt = `@group(${kt})`,
+         fZ = `@group(${aZ})`,
```

#### 19. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L210` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/207.js#L210) · [Before (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/207.js#L210)

```diff
-       return `struct ${nt} {\n${tt}}\n${rt} @binding(${St}) var<uniform> ${Ut}: ${nt};\n${rt} @binding(${Bt.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${rt} @binding(${Bt.sampler}) var bloxdNoiseSampler: sampler;\n`
+       return `struct ${CZ} {\n${ZZ}}\n${fZ} @binding(${sZ}) var<uniform> ${KZ}: ${CZ};\n${fZ} @binding(${QZ.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${fZ} @binding(${QZ.sampler}) var bloxdNoiseSampler: sampler;\n`
```

#### 20. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/207.js#L245) · [Before (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/207.js#L245)

```diff
-   54506: (tt, rt, Bt) => {
+   55014: (ZZ, fZ, QZ) => {
```

#### 21. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L248-L263` → after: `L248-L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L248-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/207.js#L248-L263) · [Before (L248-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/207.js#L248-L263)

```diff
-       SHADER_PACK_INPUTS_BINDING: () => gt.e,
-       SHADER_PACK_INPUTS_GROUP: () => gt.i,
-       SHADER_PACK_INPUTS_SIZE: () => gt.k,
-       SHADER_PACK_INPUTS_VAR: () => gt.n,
-       SHADER_PACK_MODES: () => gt.o,
-       SHADER_PACK_NOISE_BINDINGS: () => gt.q,
-       SHADER_PACK_NOISE_SIZE: () => gt.u,
-       SHADER_PACK_PROGRAMS: () => kt.d,
-       SHADER_PACK_SCENE_DEPTH_BINDING: () => gt.w,
-       SHADER_PACK_SKY_BINDINGS: () => gt.z,
-       SHADER_PACK_SUN_SHADOW_BINDINGS: () => gt.D,
-       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => gt.H,
-       SHADER_PACK_TEXTURES_BINDING: () => gt.K,
-       SKY_ACCESSOR: () => kt.g,
-       SKY_DEFAULT_ACCESSOR: () => kt.j,
-       SKY_HOOK: () => kt.l,
+       SHADER_PACK_INPUTS_BINDING: () => pZ.c,
+       SHADER_PACK_INPUTS_GROUP: () => pZ.d,
+       SHADER_PACK_INPUTS_SIZE: () => pZ.e,
+       SHADER_PACK_INPUTS_VAR: () => pZ.h,
+       SHADER_PACK_MODES: () => pZ.k,
+       SHADER_PACK_NOISE_BINDINGS: () => pZ.l,
+       SHADER_PACK_NOISE_SIZE: () => pZ.n,
+       SHADER_PACK_PROGRAMS: () => aZ.c,
+       SHADER_PACK_SCENE_DEPTH_BINDING: () => pZ.q,
+       SHADER_PACK_SKY_BINDINGS: () => pZ.s,
+       SHADER_PACK_SUN_SHADOW_BINDINGS: () => pZ.w,
+       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => pZ.z,
+       SHADER_PACK_TEXTURES_BINDING: () => pZ.C,
+       SKY_ACCESSOR: () => aZ.d,
+       SKY_DEFAULT_ACCESSOR: () => aZ.h,
+       SKY_HOOK: () => aZ.k,
```

#### 22. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/207.js#L265) · [Before (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/207.js#L265)

```diff
-       builtInPresetLevers: () => St.g,
+       builtInPresetLevers: () => sZ.f,
```

#### 23. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L267-L278` → after: `L267-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L267-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/207.js#L267-L278) · [Before (L267-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/207.js#L267-L278)

```diff
-       encodeTextureLayers: () => gt.M,
-       flattenVariants: () => Nt.b,
-       hasPlantlessTwin: () => St.l,
-       isBuiltInPreset: () => St.n,
-       isVariantOff: () => kt.p,
-       packRunsIn: () => kt.s,
-       pagePackRunsIn: () => St.o,
-       shaderPackInputsWgsl: () => gt.P,
-       shaderPackNoiseTexels: () => gt.Q,
-       shaderPackVariantKeys: () => kt.u,
-       variantKeyId: () => kt.y,
-       writeShaderPackInputs: () => gt.R
+       encodeTextureLayers: () => pZ.G,
+       flattenVariants: () => GZ.c,
+       hasPlantlessTwin: () => sZ.k,
+       isBuiltInPreset: () => sZ.o,
+       isVariantOff: () => aZ.l,
+       packRunsIn: () => aZ.m,
+       pagePackRunsIn: () => sZ.p,
+       shaderPackInputsWgsl: () => pZ.J,
+       shaderPackNoiseTexels: () => pZ.K,
+       shaderPackVariantKeys: () => aZ.n,
+       variantKeyId: () => aZ.o,
+       writeShaderPackInputs: () => pZ.O
```

#### 24. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L280-L283` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L280-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/207.js#L280-L283) · [Before (L280-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/207.js#L280-L283)

```diff
-     var kt = Bt(6052),
-       St = Bt(6046),
-       Nt = Bt(10644),
-       gt = Bt(42008)
+     var aZ = QZ(6282),
+       sZ = QZ(6280),
+       GZ = QZ(10866),
+       pZ = QZ(42480)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/208.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/208.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1)

#### 1. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/208.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/208.js#L4)

```diff
-   54531: (tt, rt, Bt) => {
+   55026: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L10-L14` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L10-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/208.js#L10-L14) · [Before (L10-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/208.js#L10-L14)

```diff
-     var kt = Bt(10617),
-       St = Bt(10652),
-       Nt = Bt(10638),
-       gt = Bt(10647),
-       Lt = Bt(10649);
+     var aZ = QZ(10843),
+       sZ = QZ(10893),
+       GZ = QZ(10859),
+       pZ = QZ(10875),
+       yZ = QZ(10884);
```

#### 3. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L31-L32` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L31-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/208.js#L31-L32) · [Before (L31-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/208.js#L31-L32)

```diff
-       const dt = () => Dt ??= Bt.RJ((0, St.storedShaderPackFiles)(Yt), (0, Nt.shaderPackTextures)()),
-         xt = await (0, gt.f)(Yt, Bt, dt),
+       const gZ = () => NZ ??= QZ.bY((0, sZ.storedShaderPackFiles)(rZ), (0, GZ.shaderPackTextures)()),
+         IZ = await (0, pZ.e)(rZ, QZ, gZ),
```

#### 4. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/208.js#L64) · [Before (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/208.js#L64)

```diff
-   10647: (tt, rt, Bt) => {
+   10875: (ZZ, fZ, QZ) => {
```

#### 5. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L66-L67` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L66-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/208.js#L66-L67) · [Before (L66-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/208.js#L66-L67)

```diff
-       b: () => dt,
-       f: () => Ut,
+       d: () => gZ,
+       e: () => KZ,
```

#### 6. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L70-L74` → after: `L70-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L70-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/208.js#L70-L74) · [Before (L70-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/208.js#L70-L74)

```diff
-     var kt = Bt(6035),
-       St = Bt(10649),
-       Nt = Bt(10652),
-       gt = Bt(10638),
-       Lt = Bt(814);
+     var aZ = QZ(6268),
+       sZ = QZ(10884),
+       GZ = QZ(10893),
+       pZ = QZ(10859),
+       yZ = QZ(781);
```

#### 7. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/208.js#L80) · [Before (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/208.js#L80)

```diff
-       const Bt = null !== (rt = tt.warnings) && void 0 !== rt ? rt : [],
+       const QZ = null !== (fZ = ZZ.warnings) && void 0 !== fZ ? fZ : [],
```

#### 8. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L94-L95` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L94-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/208.js#L94-L95) · [Before (L94-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/208.js#L94-L95)

```diff
-       let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Lt.y)();
-       return nt(tt, tt.RJ(rt, (0, gt.shaderPackTextures)()), Bt, kt)
+       let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, yZ.B)();
+       return CZ(ZZ, ZZ.bY(fZ, (0, pZ.shaderPackTextures)()), QZ, aZ)
```

#### 9. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/208.js#L101) · [Before (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/208.js#L101)

```diff
-         return (0, Lt.e)(tt, "validate the shader pack")
+         return (0, yZ.b)(ZZ, "validate the shader pack")
```

#### 10. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/208.js#L104) · [Before (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/208.js#L104)

```diff
-       if (void 0 !== Bt && (0, kt.z)(Bt)) return Mt(tt, [], rt);
+       if (void 0 !== QZ && (0, aZ.p)(QZ)) return vZ(ZZ, [], fZ);
```

#### 11. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L137` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/208.js#L137) · [Before (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/208.js#L137)

```diff
-         return Yt ? null : Mt(tt, tt.Yq(Bt.flat()), rt)
+         return rZ ? null : vZ(ZZ, ZZ.EY(QZ.flat()), fZ)
```

#### 12. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/208.js#L146) · [Before (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/208.js#L146)

```diff
-       let Yt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => rt.RJ((0, Nt.storedShaderPackFiles)(tt), (0, gt.shaderPackTextures)());
+       let rZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => fZ.bY((0, GZ.storedShaderPackFiles)(ZZ), (0, pZ.shaderPackTextures)());
```

#### 13. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/208.js#L148) · [Before (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/208.js#L148)

```diff
-       const Dt = await nt(rt, Yt(), (0, St.shippedPresetOf)(tt), (0, Lt.y)());
+       const NZ = await CZ(fZ, rZ(), (0, sZ.shippedPresetOf)(ZZ), (0, yZ.B)());
```

#### 14. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/208.js#L153) · [Before (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/208.js#L153)

```diff
-           validation: dt ? Dt : {
+           validation: gZ ? NZ : {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/209.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/209.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9)

#### 1. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/209.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/209.js#L4)

```diff
-   10652: (tt, rt, Bt) => {
+   10893: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L24-L31` → after: `L24-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L24-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/209.js#L24-L31) · [Before (L24-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/209.js#L24-L31)

```diff
-     var kt = Bt(8334),
-       St = Bt(8330),
-       Nt = Bt(31),
-       gt = Bt(6035),
-       Lt = Bt(1073),
-       Yt = Bt(5990),
-       Dt = Bt(10657),
-       dt = Bt(10638);
+     var aZ = QZ(8604),
+       sZ = QZ(8598),
+       GZ = QZ(34),
+       pZ = QZ(6268),
+       yZ = QZ(1093),
+       rZ = QZ(6233),
+       NZ = QZ(10897),
+       gZ = QZ(10859);
```

#### 3. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/209.js#L38) · [Before (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/209.js#L38)

```diff
-         files: (0, kt.p)(tt.files),
+         files: (0, aZ.y)(ZZ.files),
```

#### 4. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/209.js#L62) · [Before (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/209.js#L62)

```diff
-         return Bt && void 0 === tt.preset && await Nt.e.removeItem(xt), Bt
+         return QZ && void 0 === ZZ.preset && await GZ.g.removeItem(IZ), QZ
```

#### 5. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L68-L69` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L68-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/209.js#L68-L69) · [Before (L68-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/209.js#L68-L69)

```diff
-         const Bt = await (0, Dt.g)(!0);
-         return !(null !== Bt && void 0 === Bt.preset && !await Nt.e.setItem(xt, Bt)) && (null === tt ? (await Ot(), !0) : ht(tt, rt))
+         const QZ = await (0, NZ.c)(!0);
+         return !(null !== QZ && void 0 === QZ.preset && !await GZ.g.setItem(IZ, QZ)) && (null === ZZ ? (await AZ(), !0) : bZ(ZZ, fZ))
```

#### 6. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L76-L77` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L76-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/209.js#L76-L77) · [Before (L76-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/209.js#L76-L77)

```diff
-         const Bt = null !== (rt = await Nt.e.getItem(xt)) && void 0 !== rt ? rt : null;
-         return null !== Bt && await ht(Bt, tt) ? (await Nt.e.removeItem(xt), Bt) : null
+         const QZ = null !== (fZ = await GZ.g.getItem(IZ)) && void 0 !== fZ ? fZ : null;
+         return null !== QZ && await bZ(QZ, ZZ) ? (await GZ.g.removeItem(IZ), QZ) : null
```

#### 7. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/209.js#L82) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/209.js#L82)

```diff
-       return null !== (tt = await Nt.e.getItem(xt)) && void 0 !== tt ? tt : null
+       return null !== (ZZ = await GZ.g.getItem(IZ)) && void 0 !== ZZ ? ZZ : null
```

#### 8. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/209.js#L87) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/209.js#L87)

```diff
-         await Nt.e.removeItem(xt)
+         await GZ.g.removeItem(IZ)
```

#### 9. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L92` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/209.js#L92) · [Before (L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/209.js#L92)

```diff
-       return Wt((async () => JSON.stringify(await (0, Dt.g)()) === JSON.stringify(tt) && (null === rt ? (await Ot(), !0) : ht(rt, Bt))))
+       return qZ((async () => JSON.stringify(await (0, NZ.c)()) === JSON.stringify(ZZ) && (null === fZ ? (await AZ(), !0) : bZ(fZ, QZ))))
```

#### 10. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/209.js#L95) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/209.js#L95)

```diff
-       const Bt = await Nt.e.setItem(Dt.c, tt);
+       const QZ = await GZ.g.setItem(NZ.b, ZZ);
```

#### 11. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L99` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/209.js#L99) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/209.js#L99)

```diff
-       await Nt.e.removeItem(Dt.c), (0, Lt.f)(null)
+       await GZ.g.removeItem(NZ.b), (0, yZ.h)(null)
```

#### 12. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/209.js#L108) · [Before (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/209.js#L108)

```diff
-         const rt = await (0, Dt.g)(!0);
+         const fZ = await (0, NZ.c)(!0);
```

#### 13. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/209.js#L123) · [Before (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/209.js#L123)

```diff
-       if ((0, gt.m)(tt)) return {
+       if ((0, pZ.j)(ZZ)) return {
```

#### 14. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/209.js#L151) · [Before (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/209.js#L151)

```diff
-       return !(0, St.i)(tt.manifest.apiVersion)
+       return !(0, sZ.k)(ZZ.manifest.apiVersion)
```

#### 15. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L155` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/209.js#L155) · [Before (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/209.js#L155)

```diff
-       return nt ??= tt.YV((0, dt.shaderPackTextures)()), nt
+       return CZ ??= ZZ.GV((0, gZ.shaderPackTextures)()), CZ
```

#### 16. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L165-L166` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L165-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/209.js#L165-L166) · [Before (L165-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/209.js#L165-L166)

```diff
-         const rt = await (0, Dt.g)(!0);
-         (null !== tt || null !== rt && null !== (0, gt.q)(rt)) && Ct(rt, tt)
+         const fZ = await (0, NZ.c)(!0);
+         (null !== ZZ || null !== fZ && null !== (0, pZ.k)(fZ)) && iZ(fZ, ZZ)
```

#### 17. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L172` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/209.js#L172) · [Before (L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/209.js#L172)

```diff
-         (0, Lt.f)(null)
+         (0, yZ.h)(null)
```

#### 18. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/209.js#L177) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/209.js#L177)

```diff
-       null !== tt && ct(tt, rt) && !(0, Yt.shaderPackPresetTestStopsForcing)(tt) ? (0, Lt.f)(null !== (0, gt.q)(tt) ? "builtIn" : "active") : (0, Lt.f)(null)
+       null !== ZZ && LZ(ZZ, fZ) && !(0, rZ.shaderPackPresetTestStopsForcing)(ZZ) ? (0, yZ.h)(null !== (0, pZ.k)(ZZ) ? "builtIn" : "active") : (0, yZ.h)(null)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/210.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/210.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2)

#### 1. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/210.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/210.js#L4)

```diff
-   13313: (tt, rt, Bt) => {
+   10927: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L6-L3223` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/210.js#L6-L9) · [Before (L6-L3223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/210.js#L6-L3223)

```diff
-       e: () => Lt
-     });
-     var kt = Bt(13),
-       St = Bt(1452),
-       Nt = Bt(10678),
-       gt = Bt(1338);
- 
-     function Lt(tt) {
-       let {
-         note: rt
-       } = tt;
-       const {
-         t: Bt
-       } = (0, St.B)(), {
-         clientEscMenuOptions: Lt
-       } = (0, kt.j)(["clientEscMenuOptions"]);
- ... (3202 more removed lines; see GitHub link above)
+       b: () => zZ,
+       f: () => bZ,
+       g: () => hZ,
+       i: () => cZ
```

#### 3. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L3225-L3230` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L11-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/210.js#L11-L16) · [Before (L3225-L3230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/210.js#L3225-L3230)

```diff
-     var kt = Bt(69),
-       St = Bt(10683),
-       Nt = Bt(6920),
-       gt = Bt(1787),
-       Lt = Bt(5200),
-       Yt = Bt(1313),
+     var aZ = QZ(74),
+       sZ = QZ(10935),
+       GZ = QZ(7242),
+       pZ = QZ(1794),
+       yZ = QZ(5467),
+       rZ = QZ(1360),
```

#### 4. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L3232-L3238` → after: `L18-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L18-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/210.js#L18-L24) · [Before (L3232-L3238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/210.js#L3232-L3238)

```diff
-       dt = Bt(13),
-       xt = Bt(2127),
-       nt = Bt(1781),
-       Ut = Bt(2320),
-       Mt = Bt(10676),
-       it = Bt(10700),
-       Wt = Bt(1338);
+       gZ = QZ(20),
+       IZ = QZ(2126),
+       CZ = QZ(1782),
+       KZ = QZ(2333),
+       vZ = QZ(10918),
+       uZ = QZ(10958),
+       qZ = QZ(1395);
```

#### 5. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L3264` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/210.js#L50) · [Before (L3264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/210.js#L3264)

```diff
-             children: (0, Wt.jsx)(Nt.e, {
+             children: (0, qZ.jsx)(GZ.c, {
```

#### 6. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L3318` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/210.js#L104) · [Before (L3318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/210.js#L3318)

```diff
-         Ft = mt && Kt && (!Zt || ct) ? Kt : Xt,
+         dZ = MZ && hZ && (!oZ || LZ) ? hZ : nZ,
```

#### 7. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L3321` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/210.js#L107) · [Before (L3321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/210.js#L3321)

```diff
-           children: [`${rt}: ${nt?nt(Ot):Ot}`, dt && (0, Wt.jsx)(gt.e, {
+           children: [`${fZ}: ${CZ?CZ(AZ):AZ}`, gZ && (0, qZ.jsx)(pZ.e, {
```

#### 8. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L3365` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/210.js#L151) · [Before (L3365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/210.js#L3365)

```diff
-       return (null !== (rt = String(tt).split(".")[1]) && void 0 !== rt ? rt : "").length
+       return (null !== (fZ = String(ZZ).split(".")[1]) && void 0 !== fZ ? fZ : "").length
```

#### 9. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L3391` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/210.js#L177) · [Before (L3391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/210.js#L3391)

```diff
-         const kt = null !== (tt = null === (rt = Ot.current) || void 0 === rt ? void 0 : rt.querySelector(".rangeslider")) && void 0 !== tt ? tt : null;
+         const aZ = null !== (ZZ = null === (fZ = AZ.current) || void 0 === fZ ? void 0 : fZ.querySelector(".rangeslider")) && void 0 !== ZZ ? ZZ : null;
```

#### 10. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L3441` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/210.js#L227) · [Before (L3441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/210.js#L3441)

```diff
-       return (0, Mt.f)(jt, {
+       return (0, vZ.i)(WZ, {
```

#### 11. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L3444` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/210.js#L230) · [Before (L3444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/210.js#L3444)

```diff
-           const kt = null !== wt && void 0 !== wt ? wt : Math.max(gt, Math.round((Nt - Bt) / 20 / gt) * gt),
+           const aZ = null !== cZ && void 0 !== cZ ? cZ : Math.max(pZ, Math.round((GZ - QZ) / 20 / pZ) * pZ),
```

#### 12. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L3450` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/210.js#L236) · [Before (L3450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/210.js#L3450)

```diff
-           const kt = ct(Bt + (Dt ? 1 - tt : tt) * (Nt - Bt));
+           const aZ = LZ(QZ + (NZ ? 1 - ZZ : ZZ) * (GZ - QZ));
```

#### 13. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L3461-L3485` → after: `L247-L712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L247-L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/210.js#L247-L712) · [Before (L3461-L3485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/210.js#L3461-L3485)

```diff
-         ...it.c,
-         children: (0, Wt.jsx)(St.b, {
-           ref: mt,
-           value: rt,
-           min: Bt,
-           max: Nt,
-           step: gt,
-           onChange: (tt, rt) => {
-             if ("keydown" !== rt.type) {
-               if ("mousemove" === rt.type && 0 === rt.buttons) return void mt.current.handleEnd();
-               if (mt.current.state.limit <= 0) return
-             }
-             Lt(ct(tt))
-           },
-           orientation: Yt,
-           reverse: Dt,
- ... (9 more removed lines; see GitHub link above)
+         ...uZ.e,
+         children: (0, qZ.jsx)(sZ.d, {
+           ref: MZ,
+           value: fZ,
+           min: QZ,
+           max: GZ,
+           step: pZ,
+           onChange: (ZZ, fZ) => {
+             if ("keydown" !== fZ.type) {
+               if ("mousemove" === fZ.type && 0 === fZ.buttons) return void MZ.current.handleEnd();
+               if (MZ.current.state.limit <= 0) return
+             }
+             yZ(LZ(ZZ))
+           },
+           orientation: rZ,
+           reverse: NZ,
+ ... (450 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L3490-L3501` → after: `L746-L804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L746-L804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/210.js#L746-L804) · [Before (L3490-L3501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/210.js#L3490-L3501)

```diff
-     async function wt() {
-       const tt = nt.NotificationProvider.showPromptPopup({
-         title: "settingsMenu:reloadPagePopupTitle",
-         subtitle: "settingsMenu:reloadPagePopupSubtitle",
-         confirmText: "settingsMenu:reloadPagePopupConfirm",
-         confirmTooltip: "",
-         cancelText: "general:cancel",
-         cancelTooltip: "",
-         unlockPointerKey: "reloadToApplyPopup",
-         padStartsOn: "inGame" !== dt.e.get("gameState") || (0, xt.s)() ? "confirm" : "cancel"
-       });
-       !0 === await tt.getResult() && (0, Ut.reloadBloxd)()
+     var lZ = QZ(10927),
+       xZ = QZ(1018),
+       wZ = QZ(1084),
+       jZ = QZ(10897);
+     const BZ = {
+       compiler: "shaderPack:compilerUnavailable",
+       download: "shaderPackListing:useDownloadFailed",
+       apiVersion: "shaderPackListing:useOtherApiVersion",
+       invalid: "shaderPackListing:useInvalid",
+       errors: "shaderPackListing:useFailsHere",
+       save: "shaderPack:saveFailed"
+     };
+ 
+     function Zf(ZZ) {
+       const {
+         userContext: fZ
+ ... (43 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L3506-L3511` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/210.js#L809) · [Before (L3506-L3511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/210.js#L3506-L3511)

```diff
-         label: rt,
-         options: Bt,
-         value: kt,
-         onChange: St,
-         circleInfoText: Nt,
-         note: Yt
+         packUse: fZ
```

#### 16. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L3514-L3525` → after: `L821-L828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L821-L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/210.js#L821-L828) · [Before (L3514-L3525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/210.js#L3514-L3525)

```diff
-         className: "SettingBox SegmentedSettingRow",
-         children: [(0, Wt.jsxs)("div", {
-           className: "SliderText",
-           children: [rt, Nt && (0, Wt.jsx)(gt.e, {
-             className: "SettingsTextInputCircleInfo",
-             hoverInfo: Nt
-           })]
-         }), (0, Wt.jsx)(Lt.c, {
-           ariaLabel: rt,
-           options: Bt,
-           value: kt,
-           onChange: St
+         className: "ShaderPackUse",
+         children: [(0, MZ.jsxs)(vZ.k, {
+           disabled: !0 !== aZ || sZ || rZ,
+           loading: GZ,
+           onClick: yZ,
+           children: [(0, MZ.jsx)(WZ.d, {
+             name: NZ ? "check" : "download"
+           }), " ", QZ(NZ ? "shaderPackListing:inUse" : "shaderPackListing:use")]
```

#### 17. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L3527-L3528` → after: `L830-L837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L830-L837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/210.js#L830-L837) · [Before (L3527-L3528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/210.js#L3527-L3528)

```diff
-           className: "SettingNote",
-           children: Yt
+           className: "ShaderPackUseNote",
+           children: QZ("shaderPack:pausedOnIos")
+         }), !rZ && !1 === aZ && (0, MZ.jsx)("div", {
+           className: "ShaderPackUseNote",
+           children: QZ((0, xZ.k)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
+         }), pZ && (0, MZ.jsx)("div", {
+           className: "ShaderPackUseNote Error",
+           children: QZ(pZ)
```

#### 18. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L3532-L3575` → after: `L841-L863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L841-L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/210.js#L841-L863) · [Before (L3532-L3575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/210.js#L3532-L3575)

```diff
-   },
-   13019: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       b: () => ft,
-       e: () => Wt,
-       g: () => dt,
-       h: () => Kt,
-       k: () => Zt,
-       o: () => nt
-     });
-     var kt = Bt(2231),
-       St = Bt(7030);
-     const Nt = tt => tt >= 56320 && tt <= 57343,
-       gt = tt => tt >= 55296 && tt <= 56319,
-       Lt = (tt, rt) => rt >= 2 && Nt(tt.charCodeAt(rt - 1)) && gt(tt.charCodeAt(rt - 2)) ? rt - 2 : Math.max(0, rt - 1),
-       Yt = (tt, rt) => {
- ... (28 more removed lines; see GitHub link above)
+ 
+     function Qf() {
+       var ZZ;
+       const {
+         t: fZ
+       } = (0, bZ.J)(), {
+         packId: QZ
+       } = (0, yZ.H)(), {
+         userContext: aZ,
+         isUserContextUpdating: rZ
+       } = (0, nZ.d)(), [NZ, gZ] = (0, pZ.useState)(null), [KZ, uZ] = (0, pZ.useState)(null), [zZ, hZ] = (0, pZ.useState)(0), cZ = (0, pZ.useRef)(0), {
+         label: AZ,
+         goBack: WZ
+       } = (0, LZ.h)();
+       (0, oZ.c)(WZ), (0, pZ.useEffect)((() => {
+         if (rZ || void 0 === QZ) return;
+ ... (7 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L3577-L3655` → after: `L865-L1045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L865-L1045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/210.js#L865-L1045) · [Before (L3577-L3655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/210.js#L3577-L3655)

```diff
-       };
-     let Mt = !1;
-     const it = (tt, rt) => !!document.execCommand(tt, !1, rt) || (Mt || (Mt = !0, console.warn(`execCommand("${tt}") failed; the on-screen keyboard is setting the value directly`)), !1),
-       Wt = (tt, rt) => {
-         it("insertText", rt) || Ut(tt, function(tt, rt) {
-           let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
-           const kt = tt.value.slice(0, tt.start),
-             St = tt.value.slice(tt.end);
-           let Nt = Bt < 0 ? rt.length : Math.max(0, Bt - kt.length - St.length);
-           Nt > 0 && Nt < rt.length && gt(rt.charCodeAt(Nt - 1)) && Nt--;
-           const Lt = rt.slice(0, Nt),
-             Yt = kt.length + Lt.length;
-           return {
-             value: kt + Lt + St,
-             start: Yt,
-             end: Yt
- ... (63 more removed lines; see GitHub link above)
+       }), [QZ, aZ, rZ, zZ]);
+       const SZ = () => {
+           hZ((ZZ => ZZ + 1))
+         },
+         XZ = (null === NZ || void 0 === NZ ? void 0 : NZ.packId) === QZ ? NZ : null,
+         EZ = (0, UZ.j)(),
+         tZ = Zf(null !== (ZZ = null === XZ || void 0 === XZ ? void 0 : XZ.live) && void 0 !== ZZ ? ZZ : null),
+         iZ = null !== XZ && void 0 !== XZ && XZ.live ? (0, MZ.jsx)(af, {
+           item: XZ.live,
+           favourites: EZ,
+           packUse: tZ
+         }) : null;
+       return (0, MZ.jsxs)("article", {
+         className: sZ()("ShaderPackInformation AnimFadeIn", (0, GZ.n)()),
+         children: [null !== XZ && (0, MZ.jsx)(qZ.e, {
+           meta: (0, IZ.R)(XZ.name)
+ ... (165 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L3665` → after: `L1060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R1060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/210.js#L1060) · [Before (L3665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/210.js#L3665)

```diff
-   13003: (tt, rt, Bt) => {
+   10958: (ZZ, fZ, QZ) => {
```

#### 21. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L3667-L3682` → after: `L1062-L1063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R1062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L1062-L1063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/210.js#L1062-L1063) · [Before (L3667-L3682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/210.js#L3667-L3682)

```diff
-       B: () => Pt,
-       F: () => wt,
-       J: () => ht,
-       L: () => Wt,
-       P: () => Yt,
-       S: () => dt,
-       b: () => ft,
-       d: () => jt,
-       h: () => Qt,
-       i: () => Xt,
-       k: () => Mt,
-       m: () => it,
-       p: () => nt,
-       t: () => Ut,
-       x: () => Ot,
-       y: () => Dt
+       e: () => GZ,
+       h: () => IZ
```

#### 22. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L3684-L3802` → after: `L1065-L1068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R1065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L1065-L1068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/210.js#L1065-L1068) · [Before (L3684-L3802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/210.js#L3684-L3802)

```diff
-     var kt = Bt(19),
-       St = Bt(2231),
-       Nt = Bt(13010),
-       gt = Bt(13019),
-       Lt = Bt(3129);
-     const Yt = tt => (0, gt.g)(tt),
-       Dt = tt => {
-         const rt = tt.getBoundingClientRect();
-         return {
-           x: rt.left + rt.width / 2,
-           y: rt.top + rt.height / 2
-         }
-       },
-       dt = (tt, rt, Bt) => ({
-         bubbles: !0,
-         cancelable: !0,
- ... (103 more removed lines; see GitHub link above)
+     var aZ = QZ(74);
+     const sZ = "data-tab-swipe-ignore",
+       GZ = {
+         [sZ]: ""
```

#### 23. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L3804-L3807` → after: `L1070-L1119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R1070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L1070-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/210.js#L1070-L1119) · [Before (L3804-L3807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/210.js#L3804-L3807)

```diff
-       Pt = tt => {
-         var rt, Bt, kt, St;
-         return null !== (rt = null !== (Bt = null !== (kt = tt.getAttribute("data-pad-key")) && void 0 !== kt ? kt : tt.getAttribute("href")) && void 0 !== Bt ? Bt : null === (St = tt.querySelector("a[href]")) || void 0 === St ? void 0 : St.getAttribute("href")) && void 0 !== rt  … [truncated]
-       }
+       pZ = 60,
+       yZ = 2.5,
+       rZ = 700,
+       NZ = 24,
+       gZ = `input, textarea, select, [contenteditable], [${sZ}]`;
+ 
+     function IZ(ZZ, fZ, QZ) {
+       const sZ = (0, aZ.useRef)(QZ);
+       sZ.current = QZ, (0, aZ.useEffect)((() => {
+         const QZ = ZZ.current;
+         if (!fZ || null === QZ) return;
+         let aZ = null;
+         const GZ = ZZ => {
+             aZ = null;
+             const fZ = ZZ.touches[0];
+             1 !== ZZ.touches.length || !(ZZ.target instanceof Element) || fZ.clientX < NZ || fZ.clientX > window.innerWidth - NZ || null !== ZZ.target.closest(gZ) || (aZ = {
+ ... (34 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L3809` → after: `L1121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R1121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L1121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/210.js#L1121) · [Before (L3809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/210.js#L3809)

```diff
-   10676: (tt, rt, Bt) => {
+   10918: (ZZ, fZ, QZ) => {
```

#### 25. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L3811-L3812` → after: `L1123-L1124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R1123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L1123-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/210.js#L1123-L1124) · [Before (L3811-L3812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/210.js#L3811-L3812)

```diff
-       c: () => Nt,
-       f: () => gt
+       e: () => GZ,
+       i: () => pZ
```

#### 26. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L3814` → after: `L1126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R1126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L1126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/210.js#L1126) · [Before (L3814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/210.js#L3814)

```diff
-     var kt = Bt(69);
+     var aZ = QZ(74);
```

#### 27. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L3819` → after: `L1131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R1131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L1131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/210.js#L1131) · [Before (L3819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/210.js#L3819)

```diff
-         return Bt && null !== (rt = St.get(Bt)) && void 0 !== rt ? rt : null
+         return QZ && null !== (fZ = sZ.get(QZ)) && void 0 !== fZ ? fZ : null
```

#### 28. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L3840` → after: `L1152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R1152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L1152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/210.js#L1152) · [Before (L3840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/210.js#L3840)

```diff
-   13322: (tt, rt, Bt) => {
+   10897: (ZZ, fZ, QZ) => {
```

#### 29. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L3843-L3845` → after: `L1155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R1155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L1155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/210.js#L1155) · [Before (L3843-L3845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/210.js#L3843-L3845)

```diff
-       d: () => gt,
-       e: () => Lt,
-       i: () => Yt
+       c: () => GZ
```

#### 30. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L3847-L3860` → after: `L1157-L1162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R1157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L1157-L1162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/210.js#L1157-L1162) · [Before (L3847-L3860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/210.js#L3847-L3860)

```diff
-     var kt = Bt(19);
-     const St = "touchSprintChanged";
-     let Nt = !0;
- 
-     function gt() {
-       return Nt
-     }
- 
-     function Lt(tt) {
-       tt !== Nt && (Nt = tt, kt.g.Fx(St, tt))
-     }
- 
-     function Yt(tt, rt) {
-       return null !== tt && null !== rt && tt > rt
+     var aZ = QZ(34);
+     const sZ = "shaderPack";
+     async function GZ() {
+       var ZZ;
+       let fZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (ZZ = await aZ.g.getItem(sZ, fZ)) && void 0 !== ZZ ? ZZ : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/211.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/211.js` (83 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56)

#### 1. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L2)

```diff
- export const ids = [211, 293];
+ export const ids = [211];
```

#### 2. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L4)

```diff
-   42099: (tt, rt, Bt) => {
+   13532: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L6-L8` → after: `L6-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L6-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L6-L38) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L6-L8)

```diff
-       d: () => Wt,
-       h: () => Ut,
-       i: () => it
+       b: () => yZ
+     });
+     var aZ = QZ(20),
+       sZ = QZ(1509),
+       GZ = QZ(10927),
+       pZ = QZ(1395);
+ 
+     function yZ(ZZ) {
+       let {
+         note: fZ
+       } = ZZ;
+       const {
+         t: QZ
+       } = (0, sZ.J)(), {
+         clientEscMenuOptions: yZ
+       } = (0, aZ.p)(["clientEscMenuOptions"]);
+ ... (17 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L10` → after: `L40-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L40-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L40-L44) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L10)

```diff
-     var kt = Bt(1313),
+     var aZ = QZ(1509),
+       sZ = QZ(74),
+       GZ = QZ(2611),
+       pZ = QZ(2619),
+       yZ = QZ(1360),
```

#### 5. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L12-L18` → after: `L46-L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L46-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L46-L185) · [Before (L12-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L12-L18)

```diff
-       Nt = Bt(4607),
-       gt = Bt(42123),
-       Lt = Bt(42143),
-       Yt = Bt(1452),
-       Dt = Bt(42105),
-       dt = Bt(42139),
-       xt = Bt(1338);
+       NZ = QZ(1581),
+       gZ = QZ(1909),
+       IZ = QZ(20),
+       CZ = QZ(116),
+       KZ = QZ(774),
+       vZ = QZ(10927),
+       uZ = QZ(4573),
+       qZ = QZ(2623),
+       zZ = QZ(2626),
+       hZ = QZ(13528),
+       oZ = QZ(13532),
+       nZ = QZ(481),
+       JZ = QZ(1395);
+     const cZ = {
+       floating: "settingsMenu:joystickFloating",
+       fixed_shown: "settingsMenu:joystickFixed",
+ ... (124 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L22-L23` → after: `L189-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L189-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L189-L195) · [Before (L22-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L22-L23)

```diff
-         achievementKey: rt,
-         unlockedAt: Bt
+         id: fZ,
+         elements: QZ,
+         actionButtons: sZ,
+         keyNames: GZ,
+         className: pZ,
+         keepPlace: yZ,
+         onHidden: rZ
```

#### 7. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L26-L37` → after: `L198-L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L198-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L198-L215) · [Before (L26-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L26-L37)

```diff
-         t: kt,
-         selectedLanguage: St
-       } = (0, Yt.B)(), Lt = (0, Nt.l)(rt), nt = gt.d.getDefinition(rt);
-       if (!Lt || !nt) return null;
-       const Ut = null === Bt ? nt.title : `${nt.title}\n${kt("achievements:unlockedOn",{date:(0,dt.c)(St.code,Bt)})}`;
-       return (0, xt.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: Ut,
-         children: (0, xt.jsx)(Dt.c, {
-           scope: Lt.scope,
-           id: Lt.name,
-           locked: !1
+         t: NZ
+       } = (0, aZ.J)();
+       if (!PZ.m[fZ].hide) return (0, JZ.jsx)(UZ, {
+         className: pZ,
+         keepPlace: yZ
+       });
+       const IZ = (0, SZ.y)(QZ, fZ);
+       return (0, JZ.jsx)(gZ.U, {
+         className: pZ,
+         ariaLabel: NZ(IZ ? "hudLayout:showElement" : "hudLayout:hideElement", {
+           name: (0, PZ.x)(fZ, sZ, NZ, GZ)
+         }),
+         pressed: !IZ,
+         onClick: () => {
+           rZ(fZ, !IZ)
+         },
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L43` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L221) · [Before (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L43)

```diff
-       var rt;
+       var fZ, QZ;
```

#### 9. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L45-L46` → after: `L223-L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L223-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L223-L232) · [Before (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L45-L46)

```diff
-         unlock: Bt,
-         onPick: kt
+         id: sZ,
+         elements: GZ,
+         actionButtons: pZ,
+         keyNames: yZ,
+         className: rZ,
+         keepPlace: NZ,
+         onlyWhenMoved: IZ,
+         locked: CZ,
+         sizeOnly: KZ = !1,
+         onReset: vZ
```

#### 10. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L50-L59` → after: `L236-L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L236-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L236-L254) · [Before (L50-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L50-L59)

```diff
-       } = (0, Yt.B)(), Nt = null === Bt.achKey ? null : gt.d.getDefinition(Bt.achKey);
-       if (null !== Bt.achKey && !Nt) return null;
-       const Lt = null !== Bt.achKey ? (0, xt.jsx)(nt, {
-         achievementKey: Bt.achKey,
-         unlockedAt: Bt.achUnlockedAt
-       }) : (0, xt.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: St("achievements:secretTitle"),
-         children: (0, xt.jsx)(Mt, {
-           scope: Bt.achScope
+       } = (0, aZ.J)(), qZ = KZ ? 1 === (null !== (fZ = null === (QZ = GZ[sZ]) || void 0 === QZ ? void 0 : QZ[2]) && void 0 !== fZ ? fZ : 1) : (0, SZ.N)(GZ[sZ]);
+       return IZ && qZ ? (0, JZ.jsx)(UZ, {
+         className: rZ,
+         keepPlace: NZ
+       }) : (0, JZ.jsx)(gZ.U, {
+         className: rZ,
+         disabled: qZ || CZ,
+         ariaLabel: uZ("hudLayout:resetElement", {
+           name: (0, PZ.x)(sZ, pZ, uZ, yZ)
+         }),
+         analyticsClick: {
+           id: "hud_layout.reset_element",
+           value: sZ
+         },
+         onClick: ZZ => {
+           IZ && OZ(ZZ.currentTarget), vZ(sZ)
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L61-L68` → after: `L256-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L256-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L256-L293) · [Before (L61-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L61-L68)

```diff
-       });
-       return kt ? (0, xt.jsx)("button", {
-         type: "button",
-         className: "RecentAchievementButton",
-         "aria-label": null !== (rt = null === Nt || void 0 === Nt ? void 0 : Nt.title) && void 0 !== rt ? rt : St("achievements:secretTitle"),
-         onClick: kt,
-         children: Lt
-       }) : Lt
+       })
+     }
+ 
+     function DZ(ZZ) {
+       let {
+         id: fZ,
+         actionButtons: QZ,
+         keyNames: sZ,
+         className: GZ,
+         keepPlace: pZ,
+         locked: yZ,
+         lockable: rZ,
+         onLocked: NZ
+       } = ZZ;
+       const {
+         t: IZ
+ ... (22 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L73` → after: `L298-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L298-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L298-L301) · [Before (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L73)

```diff
-         scope: rt
+         className: fZ,
+         open: QZ,
+         name: sZ,
+         onToggle: GZ
```

#### 13. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L75-L79` → after: `L303-L321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L303-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L303-L321) · [Before (L75-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L75-L79)

```diff
-       return (0, xt.jsx)(Dt.c, {
-         scope: rt,
-         id: "",
-         locked: !1,
-         hidden: !0
+       const {
+         t: pZ
+       } = (0, aZ.J)();
+       return (0, JZ.jsx)(gZ.U, {
+         className: fZ,
+         ariaLabel: pZ(QZ ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
+           name: sZ
+         }),
+         pressed: QZ,
+         analyticsClick: {
+           id: "hud_layout.children",
+           value: QZ ? "close" : "open"
+         },
+         onClick: () => {
+           GZ(!QZ)
+         },
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L84` → after: `L326-L351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L326-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L326-L351) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L84)

```diff
-       return gt.d.getKnownKeys(tt)
+       const fZ = ZZ.closest("[data-hud-row]"),
+         QZ = null === fZ || void 0 === fZ ? void 0 : fZ.querySelector(".HudElementRowName");
+       fZ && QZ && function(ZZ, fZ) {
+         var QZ;
+         ZZ.contains(document.activeElement) && fZ.focus({
+           preventScroll: !0
+         }), null === (QZ = (0, HZ.e)()) || void 0 === QZ || QZ.handOverPadFocus(ZZ, fZ)
+       }(fZ, QZ)
+     }
+ 
+     function FZ() {
+       const {
+         t: ZZ
+       } = (0, aZ.J)();
+       return (0, JZ.jsx)(gZ.U, {
+         className: "HudFixJoystickButton",
+ ... (10 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L89-L92` → after: `L379-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L379-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L379-L385) · [Before (L89-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L89-L92)

```diff
-         showcase: rt,
-         compact: Bt = !1,
-         showsEmptySlots: kt = !1,
-         onPick: Nt
+         id: fZ,
+         slot: QZ,
+         icon: aZ,
+         label: GZ,
+         hidden: pZ,
+         className: yZ,
+         face: NZ
```

#### 16. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L94-L97` → after: `L387-L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L387-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L387-L392) · [Before (L94-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L94-L97)

```diff
-       const Yt = it(rt);
-       return (0, xt.jsx)("div", {
-         className: St()("AchievementShowcaseBanner", {
-           Compact: Bt
+       const gZ = (0, sZ.useRef)(null);
+       return (0, sZ.useLayoutEffect)((() => {
+         NZ && gZ.current && (0, gf.k)(gZ.current, NZ)
+       }), [NZ]), (0, JZ.jsxs)("div", {
+         className: rZ()("TouchKeyHit", `TouchSlot${QZ}`, yZ, {
+           HudPreviewGhost: pZ.has(fZ)
```

#### 17. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L99-L124` → after: `L394-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L394-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L394-L407) · [Before (L99-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L99-L124)

```diff
-         children: Array.from({
-           length: kt ? Lt.e : Yt.length
-         }, ((tt, rt) => {
-           const kt = rt < Yt.length ? Yt[rt] : null,
-             Lt = null === kt ? null : gt.d.getDefinition(kt),
-             Dt = (0, xt.jsxs)(xt.Fragment, {
-               children: [null !== kt && (0, xt.jsx)(nt, {
-                 achievementKey: kt,
-                 unlockedAt: null
-               }), !Bt && Lt && (0, xt.jsx)("span", {
-                 className: "AchievementShowcaseSlotTitle",
-                 children: Lt.title
-               })]
-             });
-           return Nt && null !== kt && Lt ? (0, xt.jsx)("button", {
-             type: "button",
- ... (10 more removed lines; see GitHub link above)
+         ...Cf(fZ),
+         children: [NZ && (0, JZ.jsx)("div", {
+           ref: gZ,
+           className: rZ()("TouchKey", {
+             Labelled: NZ.classList.contains("Labelled")
+           })
+         }), !NZ && (0, JZ.jsxs)("div", {
+           className: rZ()("TouchKey", {
+             Labelled: void 0 !== GZ
+           }),
+           children: [aZ && (0, JZ.jsx)(tZ.d, {
+             name: aZ
+           }), void 0 !== GZ && (0, JZ.jsx)("span", {
+             className: "TouchKeyLabel",
```

#### 18. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L126-L127` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L409-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L409-L410) · [Before (L126-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L126-L127)

```diff
-           }, null !== kt && void 0 !== kt ? kt : `empty${rt}`)
-         }))
+           })]
+         })]
```

#### 19. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L152-L154` → after: `L416-L417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L416-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L416-L417) · [Before (L152-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L152-L154)

```diff
-         player: rt,
-         own: Bt,
-         openOnKey: kt
+         item: fZ,
+         selected: QZ
```

#### 20. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L156-L164` → after: `L419-L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L419-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L419-L426) · [Before (L156-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L156-L164)

```diff
-       const St = (0, Ut.usePlayerAchievements)({
-         ...(0, Ut.getPlayerAchievementsRequest)(rt),
-         achAll: !0
-       });
-       return (0, Mt.jsx)(Wt, {
-         name: rt.name,
-         state: St,
-         own: Bt,
-         openOnKey: kt
+       const aZ = (0, sZ.useRef)(null);
+       return (0, sZ.useLayoutEffect)((() => {
+         aZ.current && (0, gf.k)(aZ.current, fZ)
+       }), [fZ]), (0, JZ.jsx)("div", {
+         ref: aZ,
+         className: rZ()("InvenItem", {
+           Selected: QZ
+         })
```

#### 21. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L170-L173` → after: `L439-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L439-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L439-L442) · [Before (L170-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L170-L173)

```diff
-         name: rt,
-         state: Bt,
-         own: kt = null,
-         openOnKey: St = null
+         id: fZ,
+         hidden: QZ,
+         parked: aZ,
+         unslotted: sZ
```

#### 22. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L175-L194` → after: `L444-L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L444-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L444-L460) · [Before (L175-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L175-L194)

```diff
-       const {
-         t: Lt
-       } = (0, Nt.B)(), Dt = (0, dt.d)(), Ut = "loaded" === Bt.status ? Bt.response : null, it = (0, Yt.g)(Ut, kt), {
-         snapshot: Wt
-       } = it, ft = {
-         claims: it.claims,
-         saveShowcase: it.saveShowcase,
-         rarities: Dt,
-         friends: null
-       };
-       return (0, Mt.jsxs)("div", {
-         className: "PlayerAchievementsCabinet",
-         children: [(0, Mt.jsx)(nt.e, {
-           children: Lt("achievements:playerAchievements", {
-             name: rt
-           })
- ... (4 more removed lines; see GitHub link above)
+       return (0, JZ.jsx)("div", {
+         className: rZ()("TopRightIcon", pf.p[fZ], {
+           HudPreviewGhost: QZ.has(fZ),
+           [Gf.b]: void 0 !== aZ,
+           [Gf.e]: sZ
+         }),
+         style: void 0 === aZ ? void 0 : {
+           "--parked": aZ
+         },
+         children: (0, JZ.jsx)("div", {
+           className: "UiItemIcon SmallTextBold",
+           ...Cf(fZ),
+           children: (0, JZ.jsx)("div", {
+             className: "ScaleOnHover",
+             children: (0, JZ.jsx)(tZ.d, {
+               name: uf[fZ]
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L196-L206` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L462) · [Before (L196-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L196-L206)

```diff
-         }), "loading" === Bt.status && (0, Mt.jsx)("div", {
-           className: "PlayerAchievementsCabinetLoading"
-         }), ("failed" === Bt.status || Ut && !Wt) && (0, Mt.jsx)("div", {
-           className: "PlayerAchievementsCabinetNote",
-           children: Lt("achievements:loadFailed")
-         }), Wt && (0, Mt.jsx)(xt.b, {
-           snapshot: Wt,
-           context: ft,
-           openOnKey: St,
-           tabsInMenuBar: !1
-         })]
+         })
```

#### 24. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L219-L220` → after: `L468-L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L468-L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L468-L470) · [Before (L219-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L219-L220)

```diff
-         claim: rt,
-         onClaim: Bt
+         portraitPhone: fZ,
+         hidden: QZ,
+         moved: aZ
```

#### 25. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L222-L253` → after: `L472-L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L472-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L472-L498) · [Before (L222-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L222-L253)

```diff
-       const {
-         t: kt,
-         selectedLanguage: St
-       } = (0, Nt.B)(), gt = St.code, Lt = (0, ht.j)(rt.keys.join()), Yt = rt.keys.length, Dt = Yt > 0, dt = (0, Zt.M)(kt, gt, rt.xp);
-       let xt = null;
-       if (rt.inGames > 0) {
-         const tt = {
-           count: rt.inGames.toLocaleString(gt)
-         };
-         xt = null === rt.inGameScope ? kt(Dt ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", tt) : kt(Dt ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
-           ...tt,
-           game: (0, Zt.t)(kt, rt.inGameScope)
-         })
-       }
-       return (0, Mt.jsxs)("div", {
-         className: "PlayerProfileAchievementsClaim",
- ... (16 more removed lines; see GitHub link above)
+       const sZ = [...SZ.L].reverse(),
+         GZ = sZ.filter((ZZ => QZ.has(ZZ) && !aZ.has(ZZ))),
+         pZ = (0, If.c)();
+       return (0, JZ.jsx)("div", {
+         className: rZ()("TopRightIcons TouchInGame", {
+           Column: fZ
+         }),
+         children: sZ.map((ZZ => {
+           const fZ = GZ.indexOf(ZZ);
+           return [(0, JZ.jsx)(qf, {
+             id: ZZ,
+             hidden: QZ,
+             parked: fZ < 0 ? void 0 : fZ,
+             unslotted: QZ.has(ZZ) && aZ.has(ZZ)
+           }, ZZ), "settings" === ZZ && pZ && (0, JZ.jsx)("div", {
+             className: "TopRightIcon TopRightPlayerList",
+ ... (11 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L259-L260` → after: `L504-L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L504-L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L504-L506) · [Before (L259-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L259-L260)

```diff
-         player: rt,
-         isOwnProfile: Bt
+         social: fZ,
+         hidden: QZ,
+         moved: aZ
```

#### 27. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L262-L276` → after: `L508-L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L508-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L508-L578) · [Before (L262-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L262-L276)

```diff
-       const kt = (0, Ut.usePlayerAchievements)((0, Ut.getPlayerAchievementsRequest)(rt));
-       return (0, Mt.jsx)(Pt, {
-         state: kt,
-         isOwnProfile: Bt,
-         onClaim: Lt.d,
-         onSeeAll: tt => {
-           ! function(tt, rt) {
-             let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-             Dt.NotificationProvider.showCustomPopup({
-               body: (0, Mt.jsx)(it, {
-                 player: tt,
-                 own: rt,
-                 openOnKey: Bt
-               }),
-               middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
+       const sZ = SZ.Z.filter((ZZ => fZ || "social" !== ZZ)),
+         GZ = sZ.filter((ZZ => QZ.has(ZZ) && !aZ.has(ZZ)));
+       return (0, JZ.jsx)("div", {
+         className: "LeftMenuButtons",
+         ...Cf("menuRow"),
+         children: sZ.map((ZZ => {
+           const fZ = GZ.indexOf(ZZ);
+           return (0, JZ.jsxs)("div", {
+             className: rZ()("SecondaryButton LeftMenuButton", pf.p[ZZ], {
+               HudPreviewGhost: QZ.has(ZZ),
+               [Gf.b]: fZ >= 0
+             }),
+             style: fZ < 0 ? void 0 : {
+               "--parked": fZ
+             },
+             ...Cf(ZZ),
+ ... (55 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L278-L279` → after: `L580-L581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L580-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L580-L581) · [Before (L278-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L278-L279)

```diff
-           }(rt, Bt ? Yt.c : null, tt)
-         }
+           })
+         })
```

#### 29. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L286-L289` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L603) · [Before (L286-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L286-L289)

```diff
-         state: Bt,
-         isOwnProfile: kt,
-         onClaim: St,
-         onSeeAll: gt
+         ghost: fZ
```

#### 30. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L293-L315` → after: `L607-L646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L607-L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L607-L646) · [Before (L293-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L293-L315)

```diff
-       } = (0, Nt.B)(), Yt = (0, Xt.b)(), Dt = "loaded" === Bt.status ? Bt.response.achView : void 0;
-       if (null === Dt || Dt && !(0, Qt.n)(Dt, kt)) return null;
-       const dt = "loaded" === Bt.status && kt ? Bt.response.achOwnClaimable : null;
-       return (0, Mt.jsxs)("section", {
-         className: "PlayerProfileAchievements",
-         children: [(0, Mt.jsx)("h2", {
-           className: "PlayerProfileAchievementsTitle SmallTextBold",
-           children: Lt("achievements:tab")
-         }), "loading" === Bt.status && (0, Mt.jsx)("div", {
-           className: "PlayerProfileAchievementsLoading"
-         }), "failed" === Bt.status && (0, Mt.jsx)("div", {
-           className: "PlayerProfileAchievementsNote",
-           children: Lt("achievements:loadFailed")
-         }), Dt && ((null !== (rt = Dt.achXp) && void 0 !== rt ? rt : 0) > 0 || (0, Qt.k)(Dt) ? (0, Mt.jsx)(ct, {
-           view: Dt,
-           isOwnProfile: kt,
- ... (7 more removed lines; see GitHub link above)
+       } = (0, aZ.J)();
+       return (0, JZ.jsx)("div", {
+         className: rZ()("EffectInfosWrapper", {
+           HudPreviewGhost: fZ
+         }),
+         ...Cf("effects"),
+         children: nf.map((ZZ => {
+           let {
+             icon: fZ,
+             labelKey: aZ,
+             level: sZ,
+             leftMs: GZ
+           } = ZZ;
+           return (0, JZ.jsxs)("div", {
+             className: "EffectInfo",
+             children: [(0, JZ.jsx)("span", {
+ ... (24 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L322-L326` → after: `L676-L684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L676-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L676-L684) · [Before (L322-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L322-L326)

```diff
-         view: Bt,
-         isOwnProfile: Lt,
-         claim: Yt,
-         onClaim: Dt,
-         onSeeAll: dt
+         presence: fZ,
+         portraitPhone: QZ,
+         hidden: sZ,
+         actionButtons: GZ,
+         joystickFixed: pZ,
+         keysAbove: yZ,
+         auraBar: gZ,
+         moved: IZ,
+         newHud: KZ = !1
```

#### 32. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L329-L331` → after: `L687-L704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L687-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L687-L704) · [Before (L329-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L329-L331)

```diff
-         t: xt,
-         selectedLanguage: nt
-       } = (0, Nt.B)(), [Ut, it] = (0, kt.useState)(!1), Wt = (0, Kt.i)(Bt.achShowcase), Xt = (0, Qt.h)(Bt), wt = (0, Qt.g)(Xt.length), ht = (0, Qt.b)(Bt);
+         t: vZ
+       } = (0, aZ.J)(), {
+         faces: uZ,
+         items: qZ
+       } = fZ, zZ = ZZ => ({
+         HudPreviewGhost: (0, PZ.F)(ZZ, KZ).some((ZZ => sZ.has(ZZ)))
+       }), hZ = (0, JZ.jsxs)("div", {
+         className: "InGameHeader",
+         children: [(0, JZ.jsx)("div", {
+           className: "InGameHeaderLogo",
+           children: "bloxd.io"
+         }), (0, JZ.jsx)("div", {
+           className: "InGameHeaderSpacer"
+         }), (0, JZ.jsx)("div", {
+           className: "InGameHeaderGameName",
+           children: vZ("hudLayout:previewGameName")
+ ... (2 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L333-L348` → after: `L706-L714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L706-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L706-L714) · [Before (L333-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L333-L348)

```diff
-         className: "PlayerProfileAchievementsBody",
-         children: [St.b && (0, Mt.jsx)(gt.b, {
-           level: (0, St.m)(null !== (rt = Bt.achXp) && void 0 !== rt ? rt : 0),
-           totalXp: Lt ? Bt.achXp : void 0
-         }), Yt && (0, Mt.jsx)(Ot, {
-           claim: Yt,
-           onClaim: Dt
-         }), (Wt.length > 0 || Lt) && (0, Mt.jsxs)("div", {
-           className: "PlayerProfileAchievementsPennant",
-           children: [(0, Mt.jsx)(Kt.d, {
-             showcase: Wt,
-             showsEmptySlots: Lt,
-             onPick: dt
-           }), Lt && 0 === Wt.length && (0, Mt.jsx)("div", {
-             className: "PlayerProfileAchievementsNote",
-             children: xt("achievements:showcaseHint")
+         className: rZ()("InGameUi HudPreviewInGameUi", {
+           [bf.e]: KZ
+         }),
+         children: [KZ && (0, JZ.jsxs)("div", {
+           className: Af.q,
+           children: [hZ, (0, JZ.jsx)(hf, {
+             social: CZ.featureFlags.useSocialFeatures,
+             hidden: sZ,
+             moved: IZ
```

#### 34. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L350-L360` → after: `L716-L787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L716-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L716-L787) · [Before (L350-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L350-L360)

```diff
-         }), Xt.length > 0 && (0, Mt.jsx)("div", {
-           className: "PlayerProfileAchievementsSets",
-           children: (Ut ? Xt : Xt.slice(0, wt)).map((tt => (0, Mt.jsxs)("div", {
-             className: "PlayerProfileAchievementsSet",
-             children: [(0, Mt.jsx)("span", {
-               className: "PlayerProfileAchievementsSetName",
-               children: (0, Zt.t)(xt, tt.achScope)
-             }), (0, Mt.jsx)(ft.c, {
-               value: tt.achUnlocked,
-               target: tt.achTotal,
-               compact: !0
+         }), !KZ && (0, JZ.jsx)("div", {
+           className: "InGameHeaderContainer Touchscreen",
+           children: hZ
+         }), (0, JZ.jsx)("div", {
+           className: "TopLeftElements",
+           children: (0, JZ.jsx)("div", {
+             className: "InGameHeaderAndChat",
+             children: (0, JZ.jsxs)("div", {
+               className: rZ()("Chat", {
+                 MinTouchText: KZ
+               }),
+               children: [(0, JZ.jsx)("div", {
+                 className: "ChatMessages HideScrollbar",
+                 children: [vZ("hudLayout:previewChatLine"), vZ("hudLayout:previewChatJoined", {
+                   name: "Arthur"
+                 }), vZ("hudLayout:previewChatJoined", {
+ ... (56 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L373-L393` → after: `L790-L1029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L790-L1029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L790-L1029) · [Before (L373-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L373-L393)

```diff
-         }), ht.length > 0 && (0, Mt.jsxs)("div", {
-           className: "PlayerProfileAchievementsRecent",
-           children: [(0, Mt.jsx)("span", {
-             className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
-             children: xt("achievements:latest")
-           }), ht.map(((tt, rt) => {
-             var Bt;
-             return (0, Mt.jsx)(Kt.h, {
-               unlock: tt,
-               onPick: () => {
-                 dt(tt.achKey)
-               }
-             }, null !== (Bt = tt.achKey) && void 0 !== Bt ? Bt : `secret${rt}`)
-           }))]
-         }), (0, Mt.jsx)("button", {
-           type: "button",
- ... (5 more removed lines; see GitHub link above)
+         }), (0, JZ.jsx)("div", {
+           className: "HudPreviewCrosshair"
+         }), (0, JZ.jsx)("div", {
+           className: "TouchInteractHit HudPreviewInteract",
+           children: (0, JZ.jsxs)("div", {
+             className: "TouchInteractKey",
+             ...Cf("interact"),
+             children: [(0, JZ.jsx)("div", {
+               className: "TouchInteractIcon",
+               children: (0, JZ.jsx)(tZ.d, {
+                 name: "hand-back-point-up"
+               })
+             }), (0, JZ.jsx)("div", {
+               children: vZ("hudLayout:previewInteract")
+             })]
+           })
+ ... (224 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L397-L409` → after: `L1033-L1047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1033-L1047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L1033-L1047) · [Before (L397-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L397-L409)

```diff
-   },
-   42157: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       b: () => nt,
-       d: () => Yt,
-       g: () => xt,
-       h: () => Dt,
-       k: () => gt,
-       n: () => Lt
-     });
-     var kt = Bt(42123),
-       St = Bt(4610),
-       Nt = Bt(4607);
+     var Xf = QZ(1415),
+       df = QZ(7349),
+       Ef = QZ(7362);
+     const tf = "HudPreviewDoc",
+       Hf = {
+         hotbar: "TouchHotbar",
+         keysAbove: "TouchHotbarKeysAbove",
+         bagOnly: "TouchHotbarBagOnly",
+         hasShop: "TouchHotbarHasShop",
+         hasBag: "TouchHotbarHasBag"
+       },
+       Pf = new Set([tf, ...Object.values(Hf), ...Object.values(Ef.b)]),
+       Uf = new Set(SZ.E.map(pf.D)),
+       kf = new Set(pf.g),
+       Vf = 'style, link[rel="stylesheet"]';
```

#### 37. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L411-L412` → after: `L1049-L1104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1049-L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L1049-L1104) · [Before (L411-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L411-L412)

```diff
-     function gt(tt) {
-       return tt.achRecent.length > 0 || tt.achSets.some((tt => tt.achUnlocked > 0))
+     function Df(ZZ, fZ, QZ, aZ) {
+       const sZ = new Map,
+         GZ = new Set,
+         pZ = new URL(ZZ.baseURI).origin,
+         yZ = fZ => {
+           var QZ;
+           if ("LINK" !== fZ.nodeName) return !0;
+           const aZ = null === (QZ = fZ.getAttribute("href")) || void 0 === QZ ? void 0 : QZ.trim();
+           if (!aZ) return !1;
+           try {
+             return new URL(aZ, ZZ.baseURI).origin === pZ
+           } catch {
+             return !1
+           }
+         };
+       let rZ = null;
+ ... (40 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L415-L417` → after: `L1107-L1111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1107-L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L1107-L1111) · [Before (L415-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L415-L417)

```diff
-     function Lt(tt, rt) {
-       var Bt;
-       return rt || (null !== (Bt = tt.achXp) && void 0 !== Bt ? Bt : 0) > 0 || gt(tt)
+     function Yf(ZZ, fZ, QZ) {
+       const aZ = [...ZZ.documentElement.classList].filter((ZZ => !Pf.has(ZZ) && !kf.has(ZZ))),
+         sZ = [...fZ.documentElement.classList].filter((ZZ => kf.has(ZZ))),
+         GZ = [tf, Hf.hotbar, Hf.hasShop, Hf.hasBag, ...Object.values(Ef.b)];
+       "above" === QZ ? GZ.push(Hf.keysAbove) : "bagOnly" === QZ && GZ.push(Hf.bagOnly), fZ.documentElement.className = [...aZ, ...GZ, ...sZ].join(" ")
```

#### 39. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L420-L436` → after: `L1116-L1133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1116-L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L1116-L1133) · [Before (L420-L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L420-L436)

```diff
-     function Yt(tt, rt) {
-       let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kt.d;
-       const gt = [],
-         Lt = [];
-       let Yt = 0;
-       for (const kt of tt) {
-         const tt = Bt.getDefinition(kt);
-         tt && Bt.givesClaimAt(kt, rt) && (Bt.isClaimableIn(kt, []) ? (gt.push(kt), Yt += (0, St.Z)(tt)) : Lt.push((0, Nt.l)(kt).scope))
-       }
-       if (0 === gt.length && 0 === Lt.length) return null;
-       const Dt = new Set(Lt);
-       return {
-         keys: gt,
-         xp: Yt,
-         inGames: Lt.length,
-         inGameScope: 1 === Dt.size ? [...Dt][0] : null
- ... (1 more removed lines; see GitHub link above)
+     function Tf(ZZ, fZ, QZ, aZ, sZ) {
+       let GZ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const pZ = (0, SZ.G)(QZ, aZ, "joystick"),
+         yZ = (0, pf.H)((0, pf.V)(QZ, aZ, sZ), aZ),
+         rZ = yZ.classes.filter((ZZ => !Uf.has(ZZ))),
+         NZ = fZ.documentElement,
+         gZ = QZ.hudLayouts[aZ].hudSafe,
+         IZ = (0, pf.L)(gZ, window.innerWidth, window.innerHeight, Rf(), gZ ? (0, pf.Z)(fZ) : 0);
+       (0, pf.ab)({
+         ...yZ,
+         classes: rZ
+       }, {
+         vars: NZ,
+         safe: NZ,
+         classes: NZ
+       }), NZ.style.setProperty("--preview-joystick-shift-left", `${IZ[3]}px`), NZ.style.setProperty("--preview-joystick-shift-bottom", `${IZ[2]}px`), NZ.style.setProperty("--preview-joystick-scale", String(pZ[2])), (0, df.e)(NZ, fZ, QZ, aZ, GZ);
+ ... (2 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L439-L440` → after: `L1136-L1137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1136-L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L1136-L1137) · [Before (L439-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L439-L440)

```diff
-     function Dt(tt) {
-       return tt.achSets.filter((tt => tt.achScope !== St.db && tt.achUnlocked > 0)).sort(((tt, rt) => rt.achUnlocked - tt.achUnlocked || rt.achUnlocked / rt.achTotal - tt.achUnlocked / tt.achTotal))
+     function Rf() {
+       return (0, pf.U)(IZ.e.get("notchSize"), window.innerWidth, window.innerHeight)
```

#### 41. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L445` → after: `L1141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L1141) · [Before (L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L445)

```diff
-       return tt > dt + 1 ? dt : tt
+       return (0, pf.y)(Rf(), (0, pf.Z)(ZZ))
```

#### 42. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L448-L449` → after: `L1144-L1154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1144-L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L1144-L1154) · [Before (L448-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L448-L449)

```diff
-     function nt(tt) {
-       return tt.achRecent.filter((rt => null === rt.achKey || !tt.achShowcase.includes(rt.achKey)))
+     function lf(ZZ, fZ, QZ) {
+       const aZ = ZZ.documentElement.style,
+         sZ = (0, pf.R)(fZ),
+         GZ = aZ.getPropertyValue(sZ);
+       try {
+         return QZ((ZZ => {
+           aZ.setProperty(sZ, String(ZZ))
+         }))
+       } finally {
+         "" === GZ ? aZ.removeProperty(sZ) : aZ.setProperty(sZ, GZ)
+       }
```

#### 43. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L471-L480` → after: `L1157-L3129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1157-L3129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L1157-L3129) · [Before (L471-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L471-L480)

```diff
-     function ft(tt) {
-       let {
-         tabs: rt,
-         value: Bt,
-         onChange: kt,
-         ariaLabel: ft,
-         reselectable: Kt,
-         rowRef: Zt,
-         swipeable: Xt = !1,
-         dropdown: Qt = !1
+     function xf(ZZ, fZ) {
+       const [QZ, aZ] = lf(ZZ, "hotbar", (fZ => {
+         const QZ = QZ => {
+           var aZ, sZ;
+           return fZ(QZ), null !== (aZ = null === (sZ = ZZ.querySelector(".HotBarGameItemsContainer")) || void 0 === sZ ? void 0 : sZ.getBoundingClientRect().width) && void 0 !== aZ ? aZ : 0
+         };
+         return [QZ(1), QZ(SZ.h)]
+       }));
+       return QZ <= 0 ? SZ.h : Math.min(SZ.h, Math.max(1, Math.floor(aZ / QZ / fZ + 1e-6) * fZ))
+     }
+     const wf = 3,
+       jf = .5,
+       Bf = ZZ => ZZ.right - ZZ.left;
+     const ZQ = (ZZ, fZ) => Math.abs((0, lZ.b)(ZZ).x - (0, lZ.b)(fZ).x) + Math.abs((0, lZ.b)(ZZ).y - (0, lZ.b)(fZ).y) + Math.abs(Bf(ZZ) - Bf(fZ));
+ 
+     function fQ(ZZ, fZ, QZ, aZ, sZ) {
+ ... (1957 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L482-L508` → after: `L3131-L3141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3131-L3141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3131-L3141) · [Before (L482-L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L482-L508)

```diff
-       const wt = (0, Nt.useRef)(null),
-         ht = null !== Zt && void 0 !== Zt ? Zt : wt,
-         {
-           tabs: Ot,
-           body: jt,
-           pageTabs: Pt
-         } = (0, Nt.useContext)(Yt.k);
-       (0, Dt.d)(jt, Xt && null !== Ot, (tt => {
-         const St = rt.findIndex((tt => tt.value === Bt)),
-           Nt = rt[St + tt];
-         void 0 !== Nt && kt(Nt.value)
-       }));
-       const ct = (0, Mt.n)(nt.v),
-         bt = rt.length > 1 && (ct || Qt || Pt),
-         mt = Pt && rt.length < 2;
-       if ((0, Ut.c)(ht, {
- ... (11 more removed lines; see GitHub link above)
+       return (0, GZ.jsxs)("button", {
+         ref: fZ,
+         type: "button",
+         className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
+         "aria-expanded": yZ,
+         onClick: rZ,
+         children: [(0, GZ.jsx)(sZ.d, {
+           name: QZ,
+           className: "FeaturedSettingsEntryIcon"
+         }), (0, GZ.jsxs)("span", {
+           className: "FeaturedSettingsEntryText",
```

#### 45. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L510-L513` → after: `L3143-L3144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3143-L3144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3143-L3144) · [Before (L510-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L510-L513)

```diff
-             className: "MenuBarTabIcon",
-             children: (0, Wt.jsx)(Lt.b, {
-               icon: tt.icon
-             })
+             className: "FeaturedSettingsEntryTitle",
+             children: aZ
```

#### 46. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L515-L516` → after: `L3146-L3147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3146-L3147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3146-L3147) · [Before (L515-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L515-L516)

```diff
-             className: "MenuBarTabLabel",
-             children: tt.label
+             className: "FeaturedSettingsEntrySub",
+             children: pZ
```

#### 47. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L518-L541` → after: `L3149-L3151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3149-L3151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3149-L3151) · [Before (L518-L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L518-L541)

```diff
-         }),
-         ariaLabel: tt.label
-       })));
-       return (0, gt.createPortal)((0, Wt.jsxs)("div", {
-         ref: ht,
-         className: St()({
-           MenuBarTabsDropdown: bt,
-           MenuBarTabs: !bt
-         }),
-         children: [bt && (0, Wt.jsx)(dt.e, {
-           options: yt,
-           value: Bt,
-           menuClassName: "MenuBarTabsDropdownMenu",
-           keyboard: !0,
-           onChange: tt => {
-             kt(tt.value)
- ... (8 more removed lines; see GitHub link above)
+         }), (0, GZ.jsx)("span", {
+           className: "FeaturedSettingsEntryChevron",
+           children: "\u25be"
```

#### 48. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L543-L544` → after: `L3153-L3154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3153-L3154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3153-L3154) · [Before (L543-L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L543-L544)

```diff
-       }), Ot)
-     }
+       })
+     }))
```

#### 49. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L546` → after: `L3156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3156) · [Before (L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L546)

```diff
-   39177: (tt, rt, Bt) => {
+   13556: (ZZ, fZ, QZ) => {
```

#### 50. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L548` → after: `L3158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3158) · [Before (L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L548)

```diff
-       c: () => St
+       b: () => pZ
```

#### 51. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L550` → after: `L3160-L3162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3160-L3162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3160-L3162) · [Before (L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L550)

```diff
-     var kt = Bt(69);
+     var aZ = QZ(1360),
+       sZ = QZ.n(aZ),
+       GZ = QZ(1395);
```

#### 52. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L554-L571` → after: `L3166-L3216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3166-L3216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3166-L3216) · [Before (L554-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L554-L571)

```diff
-         attached: rt = !0,
-         onWheel: Bt
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const St = (0, kt.useRef)(Bt);
-       St.current = Bt, (0, kt.useEffect)((() => {
-         if (!rt) return;
-         const Bt = tt.current;
- 
-         function kt(tt) {
-           var rt;
-           null === (rt = St.current) || void 0 === rt || rt.call(St), Math.abs(tt.deltaY) <= Math.abs(tt.deltaX) || Bt.scrollWidth <= Bt.clientWidth || (tt.preventDefault(), Bt.scrollLeft += tt.deltaY)
-         }
-         return Bt.addEventListener("wheel", kt, {
-           passive: !1
-         }), () => {
-           Bt.removeEventListener("wheel", kt)
- ... (2 more removed lines; see GitHub link above)
+         label: fZ,
+         value: QZ,
+         swatches: aZ,
+         customLabel: pZ,
+         onChange: yZ
+       } = ZZ;
+       const rZ = !aZ.some((ZZ => ZZ.colour === QZ));
+       return (0, GZ.jsxs)("div", {
+         className: "SettingBox SettingsColourRow",
+         children: [(0, GZ.jsx)("div", {
+           className: "SliderText",
+           children: fZ
+         }), (0, GZ.jsxs)("div", {
+           className: "SettingsSwatches",
+           role: "radiogroup",
+           "aria-label": fZ,
+ ... (35 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L574` → after: `L3219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3219) · [Before (L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L574)

```diff
-   39149: (tt, rt, Bt) => {
+   10927: (ZZ, fZ, QZ) => {
```

#### 54. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L576-L579` → after: `L3221-L3224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3221-L3224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3221-L3224) · [Before (L576-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L576-L579)

```diff
-       e: () => gt,
-       h: () => Lt,
-       k: () => Nt,
-       o: () => Yt
+       b: () => zZ,
+       f: () => bZ,
+       g: () => hZ,
+       i: () => cZ
```

#### 55. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L581-L587` → after: `L3226-L3259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3226-L3259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3226-L3259) · [Before (L581-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L581-L587)

```diff
-     var kt = Bt(69),
-       St = Bt(91);
-     const Nt = (0, kt.createContext)({
-         page: null,
-         tabs: null,
-         body: {
-           current: null
+     var aZ = QZ(74),
+       sZ = QZ(10935),
+       GZ = QZ(7242),
+       pZ = QZ(1794),
+       yZ = QZ(5467),
+       rZ = QZ(1360),
+       NZ = QZ.n(rZ),
+       gZ = QZ(20),
+       IZ = QZ(2126),
+       CZ = QZ(1782),
+       KZ = QZ(2333),
+       vZ = QZ(10918),
+       uZ = QZ(10958),
+       qZ = QZ(1395);
+ 
+     function zZ(ZZ) {
+ ... (18 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L589-L593` → after: `L3261-L3286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3261-L3286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3261-L3286) · [Before (L589-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L589-L593)

```diff
-         pageTabs: !1
-       }),
-       gt = (0, kt.createContext)((() => {
-         console.warn("useMenuBarHidden outside EverythingMenu")
-       }));
+         children: [(0, qZ.jsxs)("div", {
+           className: "CheckboxInputAndText",
+           children: [(0, qZ.jsx)("label", {
+             className: "CheckboxClickableLabel",
+             children: (0, qZ.jsx)(GZ.c, {
+               className: "SettingsCheckbox",
+               checked: aZ,
+               disabled: rZ,
+               onChange: () => {}
+             })
+           }), (0, qZ.jsxs)("div", {
+             className: "CheckboxText",
+             children: [fZ, sZ && (0, qZ.jsx)("span", {
+               onClick: ZZ => ZZ.stopPropagation(),
+               children: (0, qZ.jsx)(pZ.e, {
+                 className: "SettingsTextInputCircleInfo",
+ ... (10 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L597` → after: `L3290-L3307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3290-L3307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3290-L3307) · [Before (L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L597)

```diff
-         children: rt
+         name: fZ,
+         onChange: QZ,
+         min: sZ,
+         max: GZ,
+         step: yZ,
+         initValue: rZ,
+         circleInfoText: gZ,
+         format: IZ,
+         formatLabel: CZ = IZ,
+         className: KZ,
+         padStep: vZ,
+         disabled: uZ = !1,
+         selectableMax: zZ,
+         cappedNote: hZ,
+         cappedNoteOnPush: oZ = !1,
+         note: nZ,
+ ... (2 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L599-L600` → after: `L3309-L3360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3309-L3360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3309-L3360) · [Before (L599-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L599-L600)

```diff
-       const Bt = (0, kt.useContext)(Nt).page;
-       return null === Bt ? null : (0, St.createPortal)(rt, Bt)
+       const [AZ, WZ] = (0, aZ.useState)(rZ), SZ = (0, aZ.useRef)(rZ), [LZ, eZ] = (0, aZ.useState)(!1);
+       (0, aZ.useEffect)((() => {
+         rZ !== SZ.current && eZ(!1), SZ.current = rZ, WZ(rZ)
+       }), [rZ]), (0, aZ.useEffect)((() => {
+         eZ(!1)
+       }), [zZ]);
+       const MZ = void 0 !== zZ && zZ < GZ,
+         XZ = MZ ? {
+           "--slider-selectable": (zZ - sZ) / (GZ - sZ)
+         } : void 0,
+         dZ = MZ && hZ && (!oZ || LZ) ? hZ : nZ,
+         EZ = (0, qZ.jsxs)("div", {
+           className: "SliderText",
+           children: [`${fZ}: ${CZ?CZ(AZ):AZ}`, gZ && (0, qZ.jsx)(pZ.e, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: gZ
+ ... (36 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L604-L609` → after: `L3365-L3366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3365-L3366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3365-L3366) · [Before (L604-L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L604-L609)

```diff
-       const rt = (0, kt.useContext)(gt);
-       (0, kt.useLayoutEffect)((() => {
-         if (tt) return rt((tt => tt + 1)), () => {
-           rt((tt => tt - 1))
-         }
-       }), [tt, rt])
+       var fZ;
+       return (null !== (fZ = String(ZZ).split(".")[1]) && void 0 !== fZ ? fZ : "").length
```

#### 60. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L621` → after: `L3371-L3386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3371-L3386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3371-L3386) · [Before (L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L621)

```diff
-         icon: rt
+         value: fZ,
+         min: QZ,
+         max: GZ,
+         step: pZ,
+         onChange: yZ,
+         orientation: rZ,
+         reverse: NZ,
+         setIsChanging: gZ,
+         tooltip: IZ,
+         labels: CZ,
+         handleLabel: KZ,
+         format: zZ,
+         onChangeStart: hZ,
+         onChangeComplete: JZ,
+         padStep: cZ,
+         disabled: bZ = !1
```

#### 61. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L623-L645` → after: `L3388-L3405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3388-L3405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3388-L3405) · [Before (L623-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L623-L645)

```diff
-       return "string" === typeof rt ? (0, St.jsx)(kt.b, {
-         name: rt
-       }) : (0, St.jsx)(rt, {})
-     }
-   },
-   10700: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       c: () => Nt,
-       d: () => xt
-     });
-     var kt = Bt(69);
-     const St = "data-tab-swipe-ignore",
-       Nt = {
-         [St]: ""
-       },
-       gt = 60,
- ... (7 more removed lines; see GitHub link above)
+       const AZ = (0, aZ.useRef)(null),
+         WZ = (0, aZ.useRef)(null);
+       (0, aZ.useLayoutEffect)((() => {
+         var ZZ, fZ, QZ;
+         const aZ = null !== (ZZ = null === (fZ = AZ.current) || void 0 === fZ ? void 0 : fZ.querySelector(".rangeslider")) && void 0 !== ZZ ? ZZ : null;
+         null === aZ || void 0 === aZ || aZ.setAttribute("data-pad-slider", ""), null === aZ || void 0 === aZ || aZ.setAttribute("data-pad-focusable", ""), null === aZ || void 0 === aZ || null === (QZ = aZ.querySelector(".rangeslider__handle")) || void 0 === QZ || QZ.setAttribute( … [truncated]
+       }), []), (0, aZ.useLayoutEffect)((() => {
+         var ZZ, fZ;
+         bZ ? null === (ZZ = WZ.current) || void 0 === ZZ || ZZ.setAttribute("aria-disabled", "true") : null === (fZ = WZ.current) || void 0 === fZ || fZ.removeAttribute("aria-disabled")
+       }), [bZ]);
+       const SZ = Math.max(nZ(pZ), nZ(QZ)),
+         LZ = ZZ => {
+           if (ZZ >= GZ) return GZ;
+           if (ZZ <= QZ) return QZ;
+           const fZ = Number((Math.round((ZZ - QZ) / pZ) * pZ + QZ).toFixed(SZ));
+           return Math.min(GZ, Math.max(QZ, fZ))
+ ... (2 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L648-L649` → after: `L3408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3408) · [Before (L648-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L648-L649)

```diff
-         if (!rt || null === Bt) return;
-         let kt = null;
+         if (!ZZ) return;
```

#### 63. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L651-L658` → after: `L3410-L3426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3410-L3426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3410-L3426) · [Before (L651-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L651-L658)

```diff
-             kt = null;
-             const rt = tt.touches[0];
-             1 !== tt.touches.length || !(tt.target instanceof Element) || rt.clientX < Dt || rt.clientX > window.innerWidth - Dt || null !== tt.target.closest(dt) || (kt = {
-               x: rt.clientX,
-               y: rt.clientY,
-               time: tt.timeStamp,
-               target: tt.target
-             })
+           var fZ;
+           oZ.has(ZZ.key) && (null === (fZ = eZ.current) || void 0 === fZ || fZ.call(eZ))
+         };
+         return ZZ.addEventListener("keyup", fZ), () => {
+           ZZ.removeEventListener("keyup", fZ)
+         }
+       }), []);
+       const MZ = (0, aZ.useRef)(null),
+         XZ = (0, aZ.useRef)((() => {}));
+       XZ.current = () => {
+         null === gZ || void 0 === gZ || gZ(!1), null === JZ || void 0 === JZ || JZ()
+       }, (0, aZ.useLayoutEffect)((() => {
+         const ZZ = MZ.current,
+           fZ = AZ.current;
+         let QZ = !1;
+         const aZ = () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L661-L672` → after: `L3429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3429) · [Before (L661-L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L661-L672)

```diff
-             const rt = kt;
-             if (kt = null, null === rt || tt.touches.length > 0 || tt.timeStamp - rt.time > Yt) return;
-             const Nt = tt.changedTouches[0],
-               Dt = Nt.clientX - rt.x,
-               dt = Nt.clientY - rt.y;
-             Math.abs(Dt) >= gt && Math.abs(Dt) >= Lt * Math.abs(dt) && ! function(tt, rt) {
-               for (let Bt = tt; null !== Bt && Bt !== rt; Bt = Bt.parentElement)
-                 if (Bt.scrollWidth > Bt.clientWidth + 1) {
-                   const tt = getComputedStyle(Bt).overflowX;
-                   if ("auto" === tt || "scroll" === tt) return !0
-                 } return !1
-             }(rt.target, Bt) && St.current(Dt < 0 ? 1 : -1)
+             QZ = Array.from(ZZ.touches).some((ZZ => ZZ.target instanceof Node && fZ.contains(ZZ.target))), "touchcancel" !== ZZ.type || QZ || aZ()
```

#### 65. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L675` → after: `L3432-L3435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3432-L3435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3432-L3435) · [Before (L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L675)

```diff
-             kt = null
+             QZ || document.hasFocus() || aZ()
+           },
+           pZ = ZZ => {
+             QZ || ZZ.buttons !== 1 << [0, 2, 1][ZZ.button] || aZ()
```

#### 66. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L677-L684` → after: `L3437-L3455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3437-L3455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3437-L3455) · [Before (L677-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L677-L684)

```diff
-         return Bt.addEventListener("touchstart", Nt, {
-           passive: !0
-         }), Bt.addEventListener("touchend", xt, {
-           passive: !0
-         }), Bt.addEventListener("touchcancel", nt, {
-           passive: !0
-         }), () => {
-           Bt.removeEventListener("touchstart", Nt), Bt.removeEventListener("touchend", xt), Bt.removeEventListener("touchcancel", nt)
+         return fZ.addEventListener("touchstart", sZ, !0), fZ.addEventListener("touchend", sZ, !0), fZ.addEventListener("touchcancel", sZ, !0), window.addEventListener("blur", GZ), document.addEventListener("mousedown", pZ, !0), () => {
+           fZ.removeEventListener("touchstart", sZ, !0), fZ.removeEventListener("touchend", sZ, !0), fZ.removeEventListener("touchcancel", sZ, !0), window.removeEventListener("blur", GZ), document.removeEventListener("mousedown", pZ, !0), document.removeEventListener("mousemove",  … [truncated]
+         }
+       }), []);
+       const dZ = (0, aZ.useRef)(!1);
+       return (0, vZ.i)(WZ, {
+         adjust: ZZ => {
+           if (bZ) return;
+           const aZ = null !== cZ && void 0 !== cZ ? cZ : Math.max(pZ, Math.round((GZ - QZ) / 20 / pZ) * pZ),
+             sZ = LZ(fZ + ZZ * aZ * (NZ ? -1 : 1));
+           sZ !== fZ && (null === hZ || void 0 === hZ || hZ(), yZ(sZ), null === JZ || void 0 === JZ || JZ())
+         },
+         setFraction: ZZ => {
+           if (bZ) return;
+           const aZ = LZ(QZ + (NZ ? 1 - ZZ : ZZ) * (GZ - QZ));
+           aZ !== fZ && (dZ.current || (dZ.current = !0, null === hZ || void 0 === hZ || hZ()), yZ(aZ))
+ ... (3 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L686` → after: `L3457-L3531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3457-L3531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3457-L3531) · [Before (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L686)

```diff
-       }), [tt, rt])
+       }), (0, qZ.jsx)("div", {
+         ref: AZ,
+         style: {
+           display: "contents"
+         },
+         ...uZ.e,
+         children: (0, qZ.jsx)(sZ.d, {
+           ref: MZ,
+           value: fZ,
+           min: QZ,
+           max: GZ,
+           step: pZ,
+           onChange: (ZZ, fZ) => {
+             if ("keydown" !== fZ.type) {
+               if ("mousemove" === fZ.type && 0 === fZ.buttons) return void MZ.current.handleEnd();
+               if (MZ.current.state.limit <= 0) return
+ ... (59 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L689` → after: `L3534-L3636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3534-L3636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3534-L3636) · [Before (L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L689)

```diff
-   13329: (tt, rt, Bt) => {
+   13279: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => zZ,
+       g: () => qZ,
+       i: () => gZ,
+       k: () => hZ,
+       o: () => oZ,
+       s: () => CZ
+     });
+     var aZ = QZ(2237),
+       sZ = QZ(7364);
+     const GZ = ZZ => ZZ >= 56320 && ZZ <= 57343,
+       pZ = ZZ => ZZ >= 55296 && ZZ <= 56319,
+       yZ = (ZZ, fZ) => fZ >= 2 && GZ(ZZ.charCodeAt(fZ - 1)) && pZ(ZZ.charCodeAt(fZ - 2)) ? fZ - 2 : Math.max(0, fZ - 1),
+       rZ = (ZZ, fZ) => {
+         let QZ;
+ ... (87 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L692` → after: `L3639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3639) · [Before (L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L692)

```diff
-       f: () => Yt
+       i: () => gZ
```

#### 70. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L694-L701` → after: `L3641-L3696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3641-L3696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3641-L3696) · [Before (L694-L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L694-L701)

```diff
-     var kt = Bt(13),
-       St = Bt(1759),
-       Nt = Bt(112);
-     const gt = {
-       blockMined: {
-         pattern: [18],
-         priority: 1,
-         minGapMs: 120
+     var aZ = QZ(74),
+       sZ = QZ(1900),
+       GZ = QZ(2631),
+       pZ = QZ(1857),
+       yZ = QZ(1878),
+       rZ = QZ(1395);
+     const NZ = () => {
+         const ZZ = (0, pZ.s)();
+         if ((0, aZ.useEffect)((() => {
+             (0, pZ.k)()
+           }), []), !ZZ) return null;
+         const {
+           ControllerCategory: fZ
+         } = ZZ;
+         return (0, rZ.jsx)(yZ.c, {
+           children: (0, rZ.jsx)(fZ, {})
+ ... (40 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L703-L706` → after: `L3698-L3771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3698-L3771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3698-L3771) · [Before (L703-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L703-L706)

```diff
-       hitLanded: {
-         pattern: [20],
-         priority: 2,
-         minGapMs: 80
+       gZ = (ZZ, fZ, QZ) => ({
+         bubbles: !0,
+         cancelable: !0,
+         composed: !0,
+         view: window,
+         clientX: ZZ.x,
+         clientY: ZZ.y,
+         screenX: ZZ.x,
+         screenY: ZZ.y,
+         button: fZ,
+         buttons: QZ,
+         pointerId: 1,
+         pointerType: "mouse",
+         isPrimary: !0
+       }),
+       IZ = (ZZ, fZ) => {
+ ... (58 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L708-L711` → after: `L3773-L3777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3773-L3777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3773-L3777) · [Before (L708-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L708-L711)

```diff
-       damageTaken: {
-         pattern: [45],
-         priority: 3,
-         minGapMs: 250
+       zZ = ZZ => {
+         if (rZ(ZZ)) return void qZ(ZZ);
+         const fZ = ZZ.hasAttribute("data-pad-focusable") ? ZZ.querySelector("a[href]") : null,
+           QZ = null !== fZ && void 0 !== fZ ? fZ : ZZ;
+         vZ(QZ, NZ(QZ))
```

#### 73. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L713-L716` → after: `L3779-L3782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3779-L3782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3779-L3782) · [Before (L713-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L713-L716)

```diff
-       fishBite: {
-         pattern: null,
-         priority: 3,
-         minGapMs: 0
+       hZ = ".Dropdown-root.is-open",
+       oZ = ZZ => {
+         const fZ = ZZ.querySelector(".Dropdown-control");
+         return zZ(fZ), fZ
```

#### 74. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L718-L721` → after: `L3784-L3790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3784-L3790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3784-L3790) · [Before (L718-L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L718-L721)

```diff
-       death: {
-         pattern: [60, 70, 120],
-         priority: 4,
-         minGapMs: 0
+       nZ = ZZ => {
+         var fZ;
+         const QZ = null !== (fZ = ZZ.closest(hZ)) && void 0 !== fZ ? fZ : ZZ.querySelector(hZ);
+         return QZ ? oZ(QZ) : null
+       },
+       JZ = ZZ => {
+         for (const fZ of document.querySelectorAll(hZ)) fZ.contains(ZZ) || oZ(fZ)
```

#### 75. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L723-L726` → after: `L3792-L3795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3792-L3795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3792-L3795) · [Before (L723-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L723-L726)

```diff
-       lockReady: {
-         pattern: [8],
-         priority: 2,
-         minGapMs: 0
+       cZ = ZZ => null !== ZZ.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
+       bZ = ZZ => {
+         const fZ = ZZ ? document.elementFromPoint(ZZ.x, ZZ.y) : null;
+         return !(null === fZ || void 0 === fZ || !fZ.closest("[data-pad-repeat]"))
```

#### 76. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L728-L731` → after: `L3797-L3799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3797-L3799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3797-L3799) · [Before (L728-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L728-L731)

```diff
-       lockLocked: {
-         pattern: [15, 50, 15],
-         priority: 2,
-         minGapMs: 0
+       AZ = ZZ => {
+         var fZ;
+         return null !== (fZ = [...ZZ.querySelectorAll("[data-pad-back]")].find(yZ.q)) && void 0 !== fZ ? fZ : null
```

#### 77. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L733-L736` → after: `L3801-L3803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3801-L3803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3801-L3803) · [Before (L733-L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L733-L736)

```diff
-       autorunLedgeStop: {
-         pattern: [40],
-         priority: 3,
-         minGapMs: 0
+       WZ = ZZ => {
+         const fZ = AZ(ZZ);
+         return !!fZ && (zZ(fZ), !0)
```

#### 78. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L738-L741` → after: `L3805-L3807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3805-L3807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3805-L3807) · [Before (L738-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L738-L741)

```diff
-       badgePickedUp: {
-         pattern: [10],
-         priority: 1,
-         minGapMs: 0
+       SZ = ZZ => {
+         var fZ, QZ, aZ, sZ;
+         return null !== (fZ = null !== (QZ = null !== (aZ = ZZ.getAttribute("data-pad-key")) && void 0 !== aZ ? aZ : ZZ.getAttribute("href")) && void 0 !== QZ ? QZ : null === (sZ = ZZ.querySelector("a[href]")) || void 0 === sZ ? void 0 : sZ.getAttribute("href")) && void 0 !== fZ  … [truncated]
```

#### 79. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L743` → after: `L3809-L3846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3809-L3846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3809-L3846) · [Before (L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L743)

```diff
-     };
+   },
+   10918: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => GZ,
+       i: () => pZ
+     });
+     var aZ = QZ(74);
+     const sZ = new WeakMap,
+       GZ = ZZ => {
+         var fZ;
+         const QZ = ZZ.closest("[data-pad-slider]");
+         return QZ && null !== (fZ = sZ.get(QZ)) && void 0 !== fZ ? fZ : null
+       },
+       pZ = (ZZ, fZ) => {
+         const QZ = (0, aZ.useRef)(fZ);
+         QZ.current = fZ, (0, aZ.useEffect)((() => {
+ ... (22 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L746` → after: `L3849-L3853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3849-L3853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3849-L3853) · [Before (L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L746)

```diff
-       return (0, Nt.isMobile)() && "function" === typeof navigator.vibrate
+       aZ = performance.now()
+     }
+ 
+     function GZ() {
+       return aZ
```

#### 81. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L769` → after: `L3856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3856) · [Before (L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L769)

```diff
-   39491: (tt, rt, Bt) => {
+   13539: (ZZ, fZ, QZ) => {
```

#### 82. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L771` → after: `L3858-L3861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3858-L3861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3858-L3861) · [Before (L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L771)

```diff
-       e: () => kt
+       d: () => sZ,
+       g: () => pZ,
+       h: () => yZ,
+       l: () => rZ
```

#### 83. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L773` → after: `L3863-L3877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R3863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L3863-L3877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/211.js#L3863-L3877) · [Before (L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/211.js#L773)

```diff
-     const kt = 10
+     var aZ = QZ(23);
+     const sZ = "touchSprintChanged";
+     let GZ = !0;
+ 
+     function pZ() {
+       return GZ
+     }
+ 
+     function yZ(ZZ) {
+       ZZ !== GZ && (GZ = ZZ, aZ.l.jI(sZ, ZZ))
+     }
+ 
+     function rZ(ZZ, fZ) {
+       return null !== ZZ && null !== fZ && ZZ > fZ
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/212.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/212.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02)

#### 1. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/212.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/212.js#L2)

```diff
- export const ids = [212];
+ export const ids = [212, 294];
```

#### 2. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L4-L12` → after: `L4-L788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L4-L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/212.js#L4-L788) · [Before (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/212.js#L4-L12)

```diff
-   10708: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       encodeBinaryMessageWithMetricsCookies: () => St
-     });
-     var kt = Bt(3371);
- 
-     function St(tt) {
-       return kt.h.toBuffer(tt)
-     }
+   42557: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => qZ,
+       d: () => KZ,
+       g: () => uZ
+     });
+     var aZ = QZ(1360),
+       sZ = QZ.n(aZ),
+       GZ = QZ(4768),
+       pZ = QZ(42574),
+       yZ = QZ(42606),
+       rZ = QZ(1509),
+       NZ = QZ(42560),
+       gZ = QZ(42598),
+       IZ = QZ(1395);
+ 
+ ... (769 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/213.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/213.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723)

#### 1. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/213.js#L4-L6) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/213.js#L4-L8)

```diff
-   10741: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       BloxdDiscordSDK: () => Wt,
-       DiscordLoginCancelledError: () => it,
-       discordPopupTimeoutMs: () => Mt
+   10964: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       encodeBinaryMessageWithMetricsCookies: () => sZ
```

#### 2. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L10-L141` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/213.js#L8) · [Before (L10-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/213.js#L10-L141)

```diff
-     var kt = Bt(459),
-       St = Bt(782),
-       Nt = Bt(1375),
-       gt = Bt(1393),
-       Lt = Bt.n(gt),
-       Yt = Bt(1465),
-       Dt = Bt(31),
-       dt = Bt(467),
-       xt = Bt(2460),
-       nt = Bt(1781),
-       Ut = Bt(1470);
-     const Mt = 6e5;
-     class it extends Error {
-       constructor() {
-         super(...arguments), this.name = Nt.discordLoginCancelledErrorName
-       }
- ... (116 more removed lines; see GitHub link above)
+     var aZ = QZ(3493);
```

#### 3. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L144` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/213.js#L11) · [Before (L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/213.js#L144)

```diff
-       return tt instanceof kt.c && 435 === tt.httpCode && !(0, xt.e)(tt)
+       return aZ.g.toBuffer(ZZ)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/214.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/214.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352)

#### 1. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/214.js#L4-L8) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/214.js#L4-L7)

```diff
-   10751: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       b: () => gt,
-       e: () => Lt
+   10988: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       BloxdDiscordSDK: () => qZ,
+       DiscordLoginCancelledError: () => uZ,
+       discordPopupTimeoutMs: () => vZ
```

#### 2. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L9-L14` → after: `L10-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L10-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/214.js#L10-L140) · [Before (L9-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/214.js#L9-L14)

```diff
-     var kt = Bt(112);
-     const St = "AW-16469618203",
-       Nt = !(0, kt.isMobileApp)();
- 
-     function gt() {
-       Nt && window.gtag("config", St)
+     var aZ = QZ(459),
+       sZ = QZ(754),
+       GZ = QZ(1428),
+       pZ = QZ(1449),
+       yZ = QZ.n(pZ),
+       rZ = QZ(1514),
+       NZ = QZ(34),
+       gZ = QZ(472),
+       IZ = QZ(2509),
+       CZ = QZ(1782),
+       KZ = QZ(1521);
+     const vZ = 6e5;
+     class uZ extends Error {
+       constructor() {
+         super(...arguments), this.name = GZ.discordLoginCancelledErrorName
+       }
+ ... (115 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L17-L180` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L143-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/214.js#L143-L144) · [Before (L17-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/214.js#L17-L180)

```diff
-     function Lt() {
-       Nt && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${St}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
-     }
-   },
-   10748: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       BloxdFirebaseSdk: () => Ut
-     });
-     var kt = Bt(1156),
-       St = Bt(5939),
-       Nt = Bt(10751),
-       gt = Bt(122),
-       Lt = Bt(112),
-       Yt = Bt(2256),
- ... (148 more removed lines; see GitHub link above)
+     function zZ(ZZ) {
+       return ZZ instanceof aZ.e && 435 === ZZ.httpCode && !(0, IZ.e)(ZZ)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/215.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/215.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17)

#### 1. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L4` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L4-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/215.js#L4-L23) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/215.js#L4)

```diff
-   10753: (tt, rt, Bt) => {
+   11001: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => pZ,
+       f: () => yZ
+     });
+     var aZ = QZ(116);
+     const sZ = "AW-16469618203",
+       GZ = !(0, aZ.isMobileApp)();
+ 
+     function pZ() {
+       GZ && window.gtag("config", sZ)
+     }
+ 
+     function yZ() {
+       GZ && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${sZ}/ipUBCJKWoJUZEJvcqa09`
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L6` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/215.js#L25) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/215.js#L6)

```diff
-       BloxdDiscordActivitySdk: () => ht
+       BloxdFirebaseSdk: () => KZ
```

#### 3. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L8-L18` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L27-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/215.js#L27-L33) · [Before (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/215.js#L8-L18)

```diff
-     var kt = Bt(10760),
-       St = Bt(782),
-       Nt = Bt(467),
-       gt = Bt(2320),
-       Lt = Bt(1759),
-       Yt = Bt(13),
-       Dt = Bt(1470),
-       dt = Bt(136),
-       xt = Bt(1452),
-       nt = Bt(1503),
-       Ut = Bt(3078);
+     var aZ = QZ(1203),
+       sZ = QZ(6186),
+       GZ = QZ(11001),
+       pZ = QZ(128),
+       yZ = QZ(116),
+       rZ = QZ(2282),
+       NZ = QZ(2873);
```

#### 4. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L20-L92` → after: `L35-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L35-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/215.js#L35-L43) · [Before (L20-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/215.js#L20-L92)

```diff
-         Minigames: "Playing",
-         Puzzle: "Solving",
-         Escape: "Escaping",
-         Parkour: "Parkouring",
-         "Cool Parkour": "Parkouring",
-         "Two Player Parkour": "Parkouring",
-         "Clutch Parkour": "Parkouring",
-         "Challenging Parkour": "Parkouring",
-         "Progressive Parkour": "Parkouring",
-         "Themed Parkour": "Parkouring",
-         Obby: "Parkouring",
-         Tower: "Climbing",
-         Roleplay: "Roleplaying",
-         Arena: "Battling",
-         Duels: "Duelling",
-         Shooting: "Shooting",
- ... (57 more removed lines; see GitHub link above)
+       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+       authDomain: "bloxd-ee1aa.firebaseapp.com",
+       projectId: "bloxd-ee1aa",
+       storageBucket: "bloxd-ee1aa.appspot.com",
+       messagingSenderId: "758847442742",
+       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
+     };
+     var IZ = QZ(2379),
+       CZ = QZ(2310);
```

#### 5. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L94-L102` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/215.js#L45-L46) · [Before (L94-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/215.js#L94-L102)

```diff
-       constructor(tt, rt, Bt) {
-         this.fetchCount = tt, this.subscribeToCount = rt, this.onChange = Bt, this.count = null
-       }
-       async start() {
-         this.subscribeToCount((tt => {
-           this.set(tt)
-         })).catch((tt => {
-           console.error("Failed to follow the Discord Activity's participants:", tt)
-         }));
+       constructor() {}
+       static async setup() {
```

#### 6. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L104-L105` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/215.js#L48) · [Before (L104-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/215.js#L104-L105)

```diff
-           const tt = await this.fetchCount();
-           null === this.count && (this.count = tt)
+           return await KZ.setupInternal()
```

#### 7. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L107` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/215.js#L50) · [Before (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/215.js#L107)

```diff
-           console.error("Failed to get the Discord Activity's participants:", tt)
+           return console.error("Failed to setup Firebase SDK:", ZZ), null
```

#### 8. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L110-L133` → after: `L53-L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L53-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/215.js#L53-L108) · [Before (L110-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/215.js#L110-L133)

```diff
-       getCount() {
-         return this.count
-       }
-       set(tt) {
-         tt !== this.count && (this.count = tt, this.onChange())
-       }
-     }
-     var Zt = Bt(2464);
-     class Xt {
-       constructor(tt) {
-         this.discordSdk = tt
-       }
-       async getSkus() {
-         const {
-           skus: tt
-         } = await (0, Zt.g)("getSkus", this.discordSdk.commands.getSkus()), rt = nt.d.get().getCurrentLanguageCode();
- ... (8 more removed lines; see GitHub link above)
+       static async setupInternal() {
+         const ZZ = await Promise.all([QZ.e(340), QZ.e(339)]).then((() => QZ(44404))),
+           fZ = await Promise.all([QZ.e(340), QZ.e(341)]).then((() => QZ(44434))),
+           vZ = await Promise.all([QZ.e(340), QZ.e(342)]).then((() => QZ(44439))),
+           uZ = ZZ.initializeApp({
+             ...gZ,
+             measurementId: sZ.bloxdGa4MeasurementId
+           });
+         (0, sZ.setUpGtag)(), window.gtag("config", sZ.bloxdGa4MeasurementId), (0, sZ.markBloxdGa4Configured)(), (0, GZ.e)();
+         const qZ = fZ.getAnalytics(uZ),
+           zZ = {
+             portal: pZ.currentUrl.getSearchParam("portal") || "root",
+             loggedIn: !1
+           };
+         fZ.setUserProperties(qZ, zZ);
+         const hZ = vZ.initializeAuth(uZ, {
+ ... (40 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L152-L155` → after: `L111-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L111-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/215.js#L111-L137) · [Before (L152-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/215.js#L152-L155)

```diff
-         return await (0, Zt.g)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", rt)), () => {
-           (0, Zt.g)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", rt)).catch((tt => {
-             console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", tt)
-           }))
+         class SZ extends KZ {
+           setUserProperties(ZZ) {
+             fZ.setUserProperties(qZ, ZZ)
+           }
+           onIdTokenChanged(ZZ) {
+             vZ.onIdTokenChanged(hZ, ZZ)
+           }
+           canSignIn() {
+             return !0
+           }
+           async signInWithPopup(ZZ) {
+             var fZ;
+             const QZ = await vZ.signInWithPopup(hZ, cZ[ZZ]);
+             return null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.user) && void 0 !== fZ ? fZ : null
+           }
+           async getCurrentUser(ZZ) {
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L157-L202` → after: `L139-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L139-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/215.js#L139-L145) · [Before (L157-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/215.js#L157-L202)

```diff
-       }
-     }
-     var Qt = function(tt) {
-         return tt.APPLICATION_COMMANDS = "applications.commands", tt.IDENTIFY = "identify", tt.GUILDS = "guilds", tt.READ_DM_CHANNELS = "dm_channels.read", tt.WRITE_ACTIVITIES = "rpc.activities.write", tt
-       }(Qt || {}),
-       wt = function(tt) {
-         return tt[tt.PLAYING = 0] = "PLAYING", tt
-       }(wt || {});
-     class ht {
-       constructor(tt) {
-         this.discordSdk = tt, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new Kt((async () => {
-           const {
-             participants: tt
-           } = await (0, Zt.g)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
-           return tt.length
-         }), (tt => (0, Zt.g)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (rt => {
- ... (30 more removed lines; see GitHub link above)
+         async function LZ(ZZ, fZ) {
+           const QZ = await rZ.appBridge.request(`${ZZ}.${fZ}`, {});
+           if (null === QZ) return null;
+           const aZ = "google" === ZZ ? vZ.GoogleAuthProvider.credential(QZ.idToken) : nZ.credential({
+             idToken: QZ.idToken
+           });
+           return (await vZ.signInWithCredential(hZ, aZ)).user
```

#### 11. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L204-L242` → after: `L147-L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L147-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/215.js#L147-L164) · [Before (L204-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/215.js#L204-L242)

```diff
-       }
-       async updateActivityDescription(tt) {
-         const rt = ++this.activityUpdateId,
-           {
-             primary: Bt,
-             secondary: kt
-           } = "homePage" === tt ? {
-             primary: "Chilling in the Main Menu",
-             secondary: void 0
-           } : await Wt();
-         var St, Nt;
-         rt === this.activityUpdateId && (this.presence = {
-           details: Bt,
-           state: kt,
-           partyCap: (St = "homePage" === tt, Nt = (0, Lt.h)((0, Lt.b)()), St || Nt ? ft.d : null)
-         }, await this.sendPresence())
- ... (23 more removed lines; see GitHub link above)
+         class eZ extends KZ {
+           setUserProperties(ZZ) {
+             fZ.setUserProperties(qZ, ZZ)
+           }
+           onIdTokenChanged(ZZ) {
+             vZ.onIdTokenChanged(hZ, ZZ)
+           }
+           canSignIn(ZZ) {
+             return null !== (0, NZ.d)(ZZ)
+           }
+           async signInWithPopup(ZZ) {
+             const fZ = (0, NZ.d)(ZZ);
+             if (null === fZ) return console.warn(`The app can't sign in with ${ZZ}; check canSignIn first`), null;
+             try {
+               return await LZ(fZ, "signIn")
+             } catch (QZ) {
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L245-L253` → after: `L167-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L167-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/215.js#L167-L189) · [Before (L245-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/215.js#L245-L253)

```diff
-         })).catch((rt => {
-           console.error(`Failed to update Discord activity rich presence with description="${tt}":`, rt)
-         }))
-       }
-       async invite(tt, rt) {
-         try {
-           return await (0, Zt.g)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
-         } catch (kt) {
-           console.log("Discord's invite dialog didn't open, so sharing a link instead:", kt)
+           async getCurrentUser(ZZ) {
+             const fZ = await bZ(ZZ);
+             if (null !== fZ) return fZ;
+             const QZ = (0, NZ.d)(ZZ);
+             if (null === QZ) return null;
+             try {
+               return await LZ(QZ, "getCurrentUser")
+             } catch (aZ) {
+               return console.error(`Failed to get the current ${ZZ} user from the app:`, aZ), null
+             }
+           }
+           rememberCurrentUser() {
+             return WZ()
+           }
+           async getCurrentUserEmail(ZZ) {
+             return await AZ(ZZ)
+ ... (7 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L255-L388` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/215.js#L191) · [Before (L255-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/215.js#L255-L388)

```diff
-         const {
-           success: Bt
-         } = await (0, Zt.g)("shareLink", this.discordSdk.commands.shareLink({
-           message: rt,
-           custom_id: null !== tt && void 0 !== tt ? tt : void 0
-         }));
-         return Bt ? "share_link" : "share_link_closed"
-       }
-       getLaunchCustomId() {
-         return this.discordSdk.customId
-       }
-       getCurrentChannelType() {
-         const {
-           channelId: tt,
-           guildId: rt
-         } = this.getCurrentChannelAndGuild();
- ... (118 more removed lines; see GitHub link above)
+         return (0, yZ.isMobileApp)() ? (await rZ.appBridge.ready, new eZ) : new SZ
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/216.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/216.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc)

#### 1. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L4-L11` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L4) · [Before (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L4-L11)

```diff
-   10760: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       b: () => CN,
-       e: () => EB,
-       h: () => fg,
-       j: () => IB
-     });
-     var kt = {};
+   11004: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L13-L200` → after: `L6-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L6-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L6-L49) · [Before (L13-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L13-L200)

```diff
-       d: () => Tk,
-       i: () => Ak,
-       e: () => Jk,
-       m: () => ck,
-       q: () => Pk,
-       u: () => xS,
-       z: () => Fk,
-       w: () => pk,
-       A: () => MS,
-       E: () => NS,
-       F: () => US,
-       J: () => bk,
-       M: () => mk,
-       P: () => LS,
-       Q: () => dS,
-       S: () => nS,
- ... (172 more removed lines; see GitHub link above)
+       BloxdDiscordActivitySdk: () => bZ
+     });
+     var aZ = QZ(11006),
+       sZ = QZ(754),
+       GZ = QZ(472),
+       pZ = QZ(2333),
+       yZ = QZ(1756),
+       rZ = QZ(20),
+       NZ = QZ(1521),
+       gZ = QZ(143),
+       IZ = QZ(1509),
+       CZ = QZ(1559),
+       KZ = QZ(3146);
+     const vZ = {
+         Minigames: "Playing",
+         Puzzle: "Solving",
+ ... (28 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L202-L344` → after: `L51-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L51-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L51-L55) · [Before (L202-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L202-L344)

```diff
-       Mt = Yt.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_inters … [truncated]
-     class it extends Error {
-       constructor(tt) {
-         var rt;
-         super(), rt = this, this.issues = [], this.addIssue = tt => {
-           this.issues = [...this.issues, tt]
-         }, this.addIssues = function() {
-           let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
-           rt.issues = [...rt.issues, ...tt]
-         };
-         const Bt = new.target.prototype;
-         Object.setPrototypeOf ? Object.setPrototypeOf(this, Bt) : this.__proto__ = Bt, this.name = "ZodError", this.issues = tt
-       }
-       get errors() {
-         return this.issues
-       }
- ... (127 more removed lines; see GitHub link above)
+       uZ = {
+         goalRush: "Playing",
+         heroesvbrainrots: "Battling",
+         hideseek: "Playing",
+         bingo: "Playing"
```

#### 4. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L346-L349` → after: `L57-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L57-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L57-L82) · [Before (L346-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L346-L349)

```diff
-       if (void 0 !== St.message) return {
-         ...St,
-         path: Nt,
-         message: St.message
+     async function qZ() {
+       const ZZ = (0, yZ.e)(),
+         {
+           verb: fZ,
+           title: QZ
+         } = await async function(ZZ) {
+           var fZ;
+           const QZ = "Playing";
+           if ((0, GZ.I)(ZZ)) return {
+             verb: QZ,
+             title: "Bloxd"
+           };
+           const aZ = (0, gZ.r)(ZZ);
+           var sZ;
+           if (null !== aZ) return {
+             verb: null !== (sZ = uZ[ZZ]) && void 0 !== sZ ? sZ : vZ[aZ.type],
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L351-L360` → after: `L84-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L84-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L84-L89) · [Before (L351-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L351-L360)

```diff
-       let Lt = "";
-       const Yt = kt.filter((tt => !!tt)).slice().reverse();
-       for (const Dt of Yt) Lt = Dt(gt, {
-         data: rt,
-         defaultError: Lt
-       }).message;
-       return {
-         ...St,
-         path: Nt,
-         message: Lt
+       const aZ = `${fZ} in ${QZ}`;
+       return (0, GZ.I)(ZZ.lobbyName) ? {
+         primary: aZ
+       } : {
+         primary: aZ,
+         secondary: `Lobby ${ZZ.lobbyName}`
```

#### 6. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L375-L392` → after: `L94-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L94-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L94-L107) · [Before (L375-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L375-L392)

```diff
-       constructor() {
-         this.value = "valid"
-       }
-       gC() {
-         "valid" === this.value && (this.value = "gC")
-       }
-       abort() {
-         "aborted" !== this.value && (this.value = "aborted")
-       }
-       static mergeArray(tt, rt) {
-         const Bt = [];
-         for (const kt of rt) {
-           if ("aborted" === kt.status) return wt;
-           "gC" === kt.status && tt.gC(), Bt.push(kt.value)
-         }
-         return {
- ... (2 more removed lines; see GitHub link above)
+       constructor(ZZ, fZ, QZ) {
+         this.fetchCount = ZZ, this.subscribeToCount = fZ, this.onChange = QZ, this.count = null
+       }
+       async start() {
+         this.subscribeToCount((ZZ => {
+           this.set(ZZ)
+         })).catch((ZZ => {
+           console.error("Failed to follow the Discord Activity's participants:", ZZ)
+         }));
+         try {
+           const ZZ = await this.fetchCount();
+           null === this.count && (this.count = ZZ)
+         } catch (ZZ) {
+           console.error("Failed to get the Discord Activity's participants:", ZZ)
```

#### 7. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L395-L405` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L110-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L110-L111) · [Before (L395-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L395-L405)

```diff
-       static async mergeObjectAsync(tt, rt) {
-         const Bt = [];
-         for (const kt of rt) {
-           const tt = await kt.key,
-             rt = await kt.value;
-           Bt.push({
-             key: tt,
-             value: rt
-           })
-         }
-         return Qt.mergeObjectSync(tt, Bt)
+       getCount() {
+         return this.count
```

#### 8. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L407-L421` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L113-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L113-L114) · [Before (L407-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L407-L421)

```diff
-       static mergeObjectSync(tt, rt) {
-         const Bt = {};
-         for (const kt of rt) {
-           const {
-             key: rt,
-             value: St
-           } = kt;
-           if ("aborted" === rt.status) return wt;
-           if ("aborted" === St.status) return wt;
-           "gC" === rt.status && tt.gC(), "gC" === St.status && tt.gC(), "__proto__" === rt.value || "undefined" === typeof St.value && !kt.alwaysSet || (Bt[rt.value] = St.value)
-         }
-         return {
-           status: tt.value,
-           value: Bt
-         }
+       set(ZZ) {
+         ZZ !== this.count && (this.count = ZZ, this.onChange())
```

#### 9. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L424-L455` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L117) · [Before (L424-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L424-L455)

```diff
-     const wt = Object.freeze({
-         status: "aborted"
-       }),
-       ht = tt => ({
-         status: "gC",
-         value: tt
-       }),
-       Ot = tt => ({
-         status: "valid",
-         value: tt
-       }),
-       jt = tt => "aborted" === tt.status,
-       Pt = tt => "gC" === tt.status,
-       ct = tt => "valid" === tt.status,
-       bt = tt => "undefined" !== typeof Promise && tt instanceof Promise;
- 
- ... (16 more removed lines; see GitHub link above)
+     var oZ = QZ(2522);
```

#### 10. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L457-L476` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L119-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L119-L120) · [Before (L457-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L457-L476)

```diff
-       constructor(tt, rt, Bt, kt) {
-         this._cachedPath = [], this.parent = tt, this.data = rt, this._path = Bt, this._key = kt
-       }
-       get path() {
-         return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
-       }
-     }
-     const Vt = (tt, rt) => {
-       if (ct(rt)) return {
-         success: !0,
-         data: rt.value
-       };
-       if (!tt.common.issues.length) throw new Error("Validation failed but no issues detected.");
-       return {
-         success: !1,
-         get error() {
- ... (4 more removed lines; see GitHub link above)
+       constructor(ZZ) {
+         this.discordSdk = ZZ
```

#### 11. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L478-L497` → after: `L122-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L122-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L122-L129) · [Before (L478-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L478-L497)

```diff
-     };
- 
-     function Tt(tt) {
-       if (!tt) return {};
-       const {
-         errorMap: rt,
-         invalid_type_error: Bt,
-         required_error: kt,
-         description: St
-       } = tt;
-       if (rt && (Bt || kt)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
-       if (rt) return {
-         errorMap: rt,
-         description: St
-       };
-       return {
- ... (4 more removed lines; see GitHub link above)
+       async getSkus() {
+         const {
+           skus: ZZ
+         } = await (0, oZ.e)("getSkus", this.discordSdk.commands.getSkus()), fZ = CZ.f.get().getCurrentLanguageCode();
+         return ZZ.map((ZZ => {
+           let {
+             id: QZ,
+             price: sZ
```

#### 12. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L499-L506` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L131-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L131-L133) · [Before (L499-L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L499-L506)

```diff
-           return "invalid_enum_value" === rt.code ? {
-             message: null !== Lt && void 0 !== Lt ? Lt : St.defaultError
-           } : "undefined" === typeof St.data ? {
-             message: null !== (Nt = null !== Lt && void 0 !== Lt ? Lt : kt) && void 0 !== Nt ? Nt : St.defaultError
-           } : "invalid_type" !== rt.code ? {
-             message: St.defaultError
-           } : {
-             message: null !== (gt = null !== Lt && void 0 !== Lt ? Lt : Bt) && void 0 !== gt ? gt : St.defaultError
+           return {
+             id: QZ,
+             displayPrice: aZ.f.formatPrice(sZ, fZ)
```

#### 13. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L508-L514` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L135) · [Before (L508-L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L508-L514)

```diff
-         },
-         description: St
-       }
-     }
-     class ut {
-       constructor(tt) {
-         this.spa = this.safeParseAsync, this._def = tt, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine  … [truncated]
+         }))
```

#### 14. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L516-L517` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L137-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L137-L138) · [Before (L516-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L516-L517)

```diff
-       get description() {
-         return this._def.description
+       async getEntitlements() {
+         return (await (0, oZ.e)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
```

#### 15. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L519-L520` → after: `L140-L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L140-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L140-L143) · [Before (L519-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L519-L520)

```diff
-       _getType(tt) {
-         return Ut(tt.data)
+       startPurchase(ZZ) {
+         return (0, oZ.e)("startPurchase", this.discordSdk.commands.startPurchase({
+           sku_id: ZZ
+         }))
```

#### 16. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L522-L529` → after: `L145-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L145-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L145-L155) · [Before (L522-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L522-L529)

```diff
-       _getOrReturnCtx(tt, rt) {
-         return rt || {
-           common: tt.parent.common,
-           data: tt.data,
-           parsedType: Ut(tt.data),
-           schemaErrorMap: this._def.errorMap,
-           path: tt.path,
-           parent: tt.parent
+       async onEntitlementCreated(ZZ) {
+         const fZ = fZ => {
+           let {
+             entitlement: QZ
+           } = fZ;
+           ZZ(QZ)
+         };
+         return await (0, oZ.e)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", fZ)), () => {
+           (0, oZ.e)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", fZ)).catch((ZZ => {
+             console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", ZZ)
+           }))
```

#### 17. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L532-L542` → after: `L158-L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L158-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L158-L202) · [Before (L532-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L532-L542)

```diff
-       _processInputParams(tt) {
-         return {
-           status: new Qt,
-           ctx: {
-             common: tt.parent.common,
-             data: tt.data,
-             parsedType: Ut(tt.data),
-             schemaErrorMap: this._def.errorMap,
-             path: tt.path,
-             parent: tt.parent
-           }
+     }
+     var JZ = function(ZZ) {
+         return ZZ.APPLICATION_COMMANDS = "applications.commands", ZZ.IDENTIFY = "identify", ZZ.GUILDS = "guilds", ZZ.READ_DM_CHANNELS = "dm_channels.read", ZZ.WRITE_ACTIVITIES = "rpc.activities.write", ZZ
+       }(JZ || {}),
+       cZ = function(ZZ) {
+         return ZZ[ZZ.PLAYING = 0] = "PLAYING", ZZ
+       }(cZ || {});
+     class bZ {
+       constructor(ZZ) {
+         this.discordSdk = ZZ, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new hZ((async () => {
+           const {
+             participants: ZZ
+           } = await (0, oZ.e)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
+           return ZZ.length
+         }), (ZZ => (0, oZ.e)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (fZ => {
+           let {
+ ... (29 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L545-L565` → after: `L205-L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L205-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L205-L236) · [Before (L545-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L545-L565)

```diff
-       _parseSync(tt) {
-         const rt = this._parse(tt);
-         if (bt(rt)) throw new Error("Synchronous parse encountered promise.");
-         return rt
-       }
-       _parseAsync(tt) {
-         const rt = this._parse(tt);
-         return Promise.resolve(rt)
-       }
-       parse(tt, rt) {
-         const Bt = this.safeParse(tt, rt);
-         if (Bt.success) return Bt.data;
-         throw Bt.error
-       }
-       safeParse(tt, rt) {
-         var Bt;
- ... (5 more removed lines; see GitHub link above)
+       async updateActivityDescription(ZZ) {
+         const fZ = ++this.activityUpdateId,
+           {
+             primary: QZ,
+             secondary: aZ
+           } = "homePage" === ZZ ? {
+             primary: "Chilling in the Main Menu",
+             secondary: void 0
+           } : await qZ();
+         var sZ, GZ;
+         fZ === this.activityUpdateId && (this.presence = {
+           details: QZ,
+           state: aZ,
+           partyCap: (sZ = "homePage" === ZZ, GZ = (0, yZ.h)((0, yZ.e)()), sZ || GZ ? zZ.b : null)
+         }, await this.sendPresence())
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L567-L590` → after: `L238-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L238-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L238-L239) · [Before (L567-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L567-L590)

```diff
-             path: (null === rt || void 0 === rt ? void 0 : rt.path) || [],
-             schemaErrorMap: this._def.errorMap,
-             parent: null,
-             data: tt,
-             parsedType: Ut(tt)
-           },
-           St = this._parseSync({
-             data: tt,
-             path: kt.path,
-             parent: kt
-           });
-         return Vt(kt, St)
-       }
-       async parseAsync(tt, rt) {
-         const Bt = await this.safeParseAsync(tt, rt);
-         if (Bt.success) return Bt.data;
- ... (8 more removed lines; see GitHub link above)
+             timestamps: {
+               start: this.startTime
```

#### 20. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L592-L663` → after: `L241-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L241-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L241-L243) · [Before (L592-L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L592-L663)

```diff
-             path: (null === rt || void 0 === rt ? void 0 : rt.path) || [],
-             schemaErrorMap: this._def.errorMap,
-             parent: null,
-             data: tt,
-             parsedType: Ut(tt)
-           },
-           kt = this._parse({
-             data: tt,
-             path: Bt.path,
-             parent: Bt
-           }),
-           St = await (bt(kt) ? kt : Promise.resolve(kt));
-         return Vt(Bt, St)
-       }
-       refine(tt, rt) {
-         const Bt = tt => "string" === typeof rt || "undefined" === typeof rt ? {
- ... (56 more removed lines; see GitHub link above)
+             party: null === aZ ? void 0 : {
+               size: aZ
+             }
```

#### 21. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L665-L707` → after: `L245-L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L245-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L245-L247) · [Before (L665-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L665-L707)

```diff
-         })
-       }
-       default (tt) {
-         const rt = "function" === typeof tt ? tt : () => tt;
-         return new ur({
-           ...Tt(this._def),
-           innerType: this,
-           defaultValue: rt,
-           typeName: vr.ZodDefault
-         })
-       }
-       brand() {
-         return new zr({
-           typeName: vr.ZodBranded,
-           type: this,
-           ...Tt(this._def)
- ... (27 more removed lines; see GitHub link above)
+         })).catch((fZ => {
+           console.error(`Failed to update Discord activity rich presence with description="${ZZ}":`, fZ)
+         }))
```

#### 22. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L709-L822` → after: `L249-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L249-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L249-L251) · [Before (L709-L822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L709-L822)

```diff
-     }
-     const Jt = /^c[^\s-]{8,}$/i,
-       At = /^[0-9a-z]+$/,
-       qt = /^[0-9A-HJKMNP-TV-Z]{26}$/,
-       zt = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
-       lt = /^[a-z0-9_-]{21}$/i,
-       ot = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(? … [truncated]
-       et = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
-     let Ht;
-     const vt = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
-       It = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1, … [truncated]
-       Gt = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
-       Rt = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
-       Et = new RegExp(`^${Rt}$`);
- 
-     function tr(tt) {
- ... (98 more removed lines; see GitHub link above)
+       async invite(ZZ, fZ) {
+         try {
+           return await (0, oZ.e)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
```

#### 23. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L824-L894` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L253) · [Before (L824-L894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L824-L894)

```diff
-           Bt = this._getOrReturnCtx(tt, Bt), Xt(Bt, {
-             validation: "url",
-             code: Mt.invalid_string,
-             message: St.message
-           }), rt.gC()
-         } else if ("regex" === St.kind) {
-           St.regex.lastIndex = 0;
-           St.regex.test(tt.data) || (Bt = this._getOrReturnCtx(tt, Bt), Xt(Bt, {
-             validation: "regex",
-             code: Mt.invalid_string,
-             message: St.message
-           }), rt.gC())
-         } else if ("trim" === St.kind) tt.data = tt.data.trim();
-         else if ("includes" === St.kind) tt.data.includes(St.value, St.position) || (Bt = this._getOrReturnCtx(tt, Bt), Xt(Bt, {
-           code: Mt.invalid_string,
-           validation: {
- ... (55 more removed lines; see GitHub link above)
+           console.log("Discord's invite dialog didn't open, so sharing a link instead:", aZ)
```

#### 24. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L897-L1157` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L263-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L263-L264) · [Before (L897-L1157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L897-L1157)

```diff
-       _regex(tt, rt, Bt) {
-         return this.refinement((rt => tt.test(rt)), {
-           validation: rt,
-           code: Mt.invalid_string,
-           ...Ft.errToObj(Bt)
-         })
-       }
-       _addCheck(tt) {
-         return new kr({
-           ...this._def,
-           checks: [...this._def.checks, tt]
-         })
-       }
-       email(tt) {
-         return this._addCheck({
-           kind: "email",
- ... (245 more removed lines; see GitHub link above)
+       getLaunchCustomId() {
+         return this.discordSdk.customId
```

#### 25. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L1159-L1167` → after: `L266-L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L266-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L266-L281) · [Before (L1159-L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L1159-L1167)

```diff
-       _parse(tt) {
-         this._def.coerce && (tt.data = Number(tt.data));
-         if (this._getType(tt) !== nt.number) {
-           const rt = this._getOrReturnCtx(tt);
-           return Xt(rt, {
-             code: Mt.invalid_type,
-             expected: nt.number,
-             received: rt.parsedType
-           }), wt
+       getCurrentChannelType() {
+         const {
+           channelId: ZZ,
+           guildId: fZ
+         } = this.getCurrentChannelAndGuild();
+         return null !== fZ ? sZ.b.GUILD : null !== ZZ ? sZ.b.DM : null
+       }
+       getRequiredScopeForCurrentChannel() {
+         const ZZ = this.getCurrentChannelType(),
+           fZ = [JZ.APPLICATION_COMMANDS, JZ.IDENTIFY, JZ.GUILDS, JZ.WRITE_ACTIVITIES];
+         switch (ZZ) {
+           case sZ.b.DM:
+           case sZ.b.GUILD:
+             return [...fZ];
+           default:
+             throw new Error(`Unknown Discord channel type: ${ZZ}`)
```

#### 26. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L1169-L1203` → after: `L283-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L283-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L283-L288) · [Before (L1169-L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L1169-L1203)

```diff
-         let rt;
-         const Bt = new Qt;
-         for (const kt of this._def.checks)
-           if ("int" === kt.kind) Yt.isInteger(tt.data) || (rt = this._getOrReturnCtx(tt, rt), Xt(rt, {
-             code: Mt.invalid_type,
-             expected: "integer",
-             received: "float",
-             message: kt.message
-           }), Bt.gC());
-           else if ("min" === kt.kind) {
-           (kt.inclusive ? tt.data < kt.value : tt.data <= kt.value) && (rt = this._getOrReturnCtx(tt, rt), Xt(rt, {
-             code: Mt.too_small,
-             minimum: kt.value,
-             type: "number",
-             inclusive: kt.inclusive,
-             exact: !1,
- ... (19 more removed lines; see GitHub link above)
+       }
+       getCurrentChannelAndGuild() {
+         const {
+           channelId: ZZ,
+           guildId: fZ
+         } = this.discordSdk;
```

#### 27. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L1205-L1206` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L290-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L290-L291) · [Before (L1205-L1206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L1205-L1206)

```diff
-           status: Bt.value,
-           value: tt.data
+           channelId: null !== ZZ && void 0 !== ZZ ? ZZ : null,
+           guildId: null !== fZ && void 0 !== fZ ? fZ : null
```

#### 28. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L1209-L1210` → after: `L294-L305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L294-L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L294-L305) · [Before (L1209-L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L1209-L1210)

```diff
-       gte(tt, rt) {
-         return this.setLimit("min", tt, !0, Ft.toString(rt))
+       async askDiscordUserForAuthorization() {
+         const ZZ = this.getRequiredScopeForCurrentChannel(),
+           {
+             code: fZ
+           } = await (0, oZ.e)("authorize", this.discordSdk.commands.authorize({
+             client_id: NZ.e.discordClientID,
+             response_type: "code",
+             state: "",
+             prompt: "none",
+             scope: ZZ
+           }));
+         return fZ
```

#### 29. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L1212-L1213` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L307-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L307-L308) · [Before (L1212-L1213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L1212-L1213)

```diff
-       gt(tt, rt) {
-         return this.setLimit("min", tt, !1, Ft.toString(rt))
+       getCachedAccessToken() {
+         return this.cachedAccessToken
```

#### 30. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L1215-L1216` → after: `L310-L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L310-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L310-L311) · [Before (L1215-L1216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L1215-L1216)

```diff
-       lte(tt, rt) {
-         return this.setLimit("max", tt, !0, Ft.toString(rt))
+       setCachedAccessToken(ZZ) {
+         this.cachedAccessToken = ZZ
```

#### 31. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L1218-L1219` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L313-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L313-L314) · [Before (L1218-L1219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L1218-L1219)

```diff
-       lt(tt, rt) {
-         return this.setLimit("max", tt, !1, Ft.toString(rt))
+       isAuthenticatedWith(ZZ) {
+         return this.authenticatedAccessToken === ZZ
```

#### 32. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L1221-L1230` → after: `L316-L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L316-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L316-L323) · [Before (L1221-L1230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L1221-L1230)

```diff
-       setLimit(tt, rt, Bt, kt) {
-         return new Nr({
-           ...this._def,
-           checks: [...this._def.checks, {
-             kind: tt,
-             value: rt,
-             inclusive: Bt,
-             message: Ft.toString(kt)
-           }]
-         })
+       setGuilds(ZZ) {
+         this.guildNameCache = Object.fromEntries(ZZ.map((ZZ => {
+           let {
+             id: fZ,
+             name: QZ
+           } = ZZ;
+           return [fZ, QZ]
+         })))
```

#### 33. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L1232-L1236` → after: `L325-L330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L325-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L325-L330) · [Before (L1232-L1236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L1232-L1236)

```diff
-       _addCheck(tt) {
-         return new Nr({
-           ...this._def,
-           checks: [...this._def.checks, tt]
-         })
+       async authenticate(ZZ) {
+         await (0, oZ.e)("authenticate", this.discordSdk.commands.authenticate({
+           access_token: ZZ
+         }));
+         const fZ = null === this.authenticatedAccessToken;
+         this.authenticatedAccessToken = ZZ, fZ && this.participants.start().then((() => this.sendPresence()))
```

#### 34. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L1238-L1242` → after: `L332-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L332-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L332-L340) · [Before (L1238-L1242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L1238-L1242)

```diff
-       int(tt) {
-         return this._addCheck({
-           kind: "int",
-           message: Ft.toString(tt)
-         })
+       async getUserLocale() {
+         try {
+           const {
+             locale: ZZ
+           } = await (0, oZ.e)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
+           return ZZ
+         } catch (ZZ) {
+           return console.error("Failed to get user locale from Discord:", ZZ), null
+         }
```

#### 35. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L1244-L1250` → after: `L342-L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L342-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L342-L345) · [Before (L1244-L1250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L1244-L1250)

```diff
-       positive(tt) {
-         return this._addCheck({
-           kind: "min",
-           value: 0,
-           inclusive: !1,
-           message: Ft.toString(tt)
-         })
+       async getChannelName(ZZ) {
+         return (0, oZ.e)("getChannel", this.discordSdk.commands.getChannel({
+           channel_id: ZZ
+         })).then((ZZ => ZZ.name)).catch((() => "Your Current Discord Chat"))
```

#### 36. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L1252-L1257` → after: `L347-L352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L347-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L347-L352) · [Before (L1252-L1257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L1252-L1257)

```diff
-       negative(tt) {
-         return this._addCheck({
-           kind: "max",
-           value: 0,
-           inclusive: !1,
-           message: Ft.toString(tt)
+       async getDiscordContextFromChannelId(ZZ) {
+         const fZ = await this.getChannelName(ZZ);
+         return sZ.e.from({
+           type: sZ.b.DM,
+           channelId: ZZ,
+           channelName: fZ
```

#### 37. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L1260-L1265` → after: `L355-L360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L355-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L355-L360) · [Before (L1260-L1265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L1260-L1265)

```diff
-       nonpositive(tt) {
-         return this._addCheck({
-           kind: "max",
-           value: 0,
-           inclusive: !0,
-           message: Ft.toString(tt)
+       getDiscordContextFromGuildId(ZZ) {
+         const fZ = this.guildNameCache[ZZ];
+         return (0, GZ.I)(fZ) ? null : sZ.d.from({
+           type: sZ.b.GUILD,
+           guildId: ZZ,
+           guildName: fZ
```

#### 38. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L1268-L1274` → after: `L363-L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L363-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L363-L373) · [Before (L1268-L1274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L1268-L1274)

```diff
-       nonnegative(tt) {
-         return this._addCheck({
-           kind: "min",
-           value: 0,
-           inclusive: !0,
-           message: Ft.toString(tt)
-         })
+       async getCurrentDiscordContext() {
+         const {
+           channelId: ZZ,
+           guildId: fZ
+         } = this.getCurrentChannelAndGuild();
+         return null !== fZ ? this.getDiscordContextFromGuildId(fZ) : null !== ZZ ? this.getDiscordContextFromChannelId(ZZ) : null
+       }
+       async openExternalLink(ZZ) {
+         await (0, oZ.e)("openExternalLink", this.discordSdk.commands.openExternalLink({
+           url: ZZ
+         }))
```

#### 39. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L1276-L1281` → after: `L375-L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L375-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L375-L376) · [Before (L1276-L1281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L1276-L1281)

```diff
-       multipleOf(tt, rt) {
-         return this._addCheck({
-           kind: "multipleOf",
-           value: tt,
-           message: Ft.toString(rt)
-         })
+       exit(ZZ) {
+         console.log("Exiting Discord Activity:", ZZ), this.discordSdk.close(aZ.g.CLOSE_NORMAL, ZZ)
```

#### 40. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L1283-L1287` → after: `L378-L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L378-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L378-L379) · [Before (L1283-L1287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L1283-L1287)

```diff
-       finite(tt) {
-         return this._addCheck({
-           kind: "finite",
-           message: Ft.toString(tt)
-         })
+       isMobilePlatform() {
+         return this.discordSdk.platform === aZ.e.MOBILE
```

#### 41. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L1289-L1299` → after: `L381-L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L381-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/216.js#L381-L393) · [Before (L1289-L1299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/216.js#L1289-L1299)

```diff
-       safe(tt) {
-         return this._addCheck({
-           kind: "min",
-           inclusive: !0,
-           value: Number.MIN_SAFE_INTEGER,
-           message: Ft.toString(tt)
-         })._addCheck({
-           kind: "max",
-           inclusive: !0,
-           value: Number.MAX_SAFE_INTEGER,
-           message: Ft.toString(tt)
+       applyDiscordSafeAreaNotch() {
+         const ZZ = getComputedStyle(document.documentElement),
+           fZ = (fZ, QZ) => {
+             const aZ = parseFloat(ZZ.getPropertyValue(`--discord-safe-area-inset-${fZ}`));
+             return isNaN(aZ) || 0 === QZ ? 0 : aZ / QZ * 100
+           };
+         rZ.e.set({
+           notchSize: {
+             top: fZ("top", window.innerHeight),
+             right: Math.max(fZ("right", window.innerWidth), 7),
+             bottom: 0,
+             left: fZ("left", window.innerWidth)
+           }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/217.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/217.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0)

#### 1. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L4` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/217.js#L4-L11) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/217.js#L4)

```diff
-   10766: (tt, rt, Bt) => {
+   11006: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       b: () => kG,
+       e: () => Za,
+       f: () => Jp,
+       g: () => wQ
+     });
+     var aZ = {};
```

#### 2. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L6-L7` → after: `L13-L5253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L13-L5253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/217.js#L13-L5253) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/217.js#L6-L7)

```diff
-       BloxdMsnAccountSdk: () => xt,
-       MsnSdkAdaptor: () => it
+       c: () => ka,
+       k: () => Ya,
+       g: () => Da,
+       m: () => ea,
+       p: () => La,
+       q: () => Is,
+       v: () => Ea,
+       s: () => ta,
+       x: () => vs,
+       A: () => Gs,
+       D: () => Ks,
+       F: () => Ma,
+       G: () => Xa,
+       H: () => ys,
+       J: () => gs,
+       L: () => Cs,
+ ... (5225 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L9-L15` → after: `L5255-L5264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R5255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L5255-L5264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/217.js#L5255-L5264) · [Before (L9-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/217.js#L9-L15)

```diff
-     var kt = Bt(1751),
-       St = Bt(1427),
-       Nt = Bt(6602),
-       gt = Bt(467),
-       Lt = Bt(2306);
-     const Yt = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
-     let Dt = null;
+     const ms = IQ({
+         code: jf(),
+         message: wf().optional()
+       }),
+       ls = IQ({
+         evt: wf().nullable(),
+         nonce: wf().nullable(),
+         data: yQ().nullable(),
+         cmd: wf()
+       }).passthrough();
```

#### 4. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L17-L21` → after: `L5266-L5425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R5266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L5266-L5425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/217.js#L5266-L5425) · [Before (L17-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/217.js#L17-L21)

```diff
-     function dt() {
-       return Dt ??= async function() {
-         await (0, St.d)(Yt, {}, !1);
-         for (let tt = 0; tt < 50 && !window.$msstart; tt++) await (0, gt.I)(100)
-       }(), Dt
+     function xs(ZZ) {
+       const fZ = ls.parse(ZZ);
+       return null != fZ.evt ? fZ.evt === us ? hs.parse(fZ) : function(ZZ) {
+         const fZ = ZZ.evt;
+         if (!(fZ in qs)) throw new Error(`Unrecognized event type ${ZZ.evt}`);
+         return cs[fZ].payload.parse(ZZ)
+       }(ns.parse(fZ)) : function(ZZ) {
+         return Object.assign(Object.assign({}, ZZ), {
+           data: Rs(ZZ)
+         })
+       }(Ts.passthrough().parse(fZ))
+     }
+ 
+     function ws(ZZ, fZ, QZ) {
+       let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
+       const sZ = Ma.extend({
+ ... (144 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L24-L30` → after: `L5433-L5558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R5433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L5433-L5558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/217.js#L5433-L5558) · [Before (L24-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/217.js#L24-L30)

```diff
-       constructor() {}
-       static async setup() {
-         if (null !== (0, Lt.d)()) return new xt;
-         try {
-           await Promise.race([dt(), (0, gt.I)(1e4).then((() => {
-             throw new Error("Not loaded after 10000ms")
-           }))])
+       getTransfer(ZZ) {
+         var fZ;
+         switch (ZZ.cmd) {
+           case ea.SUBSCRIBE:
+           case ea.UNSUBSCRIBE:
+             return;
+           default:
+             return null !== (fZ = ZZ.transfer) && void 0 !== fZ ? fZ : void 0
+         }
+       }
+       constructor(ZZ, fZ) {
+         var QZ;
+         if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new IZ, this.pendingCommands = new Map, this.sendCommand = ZZ => {
+             var fZ;
+             if (null == this.source) throw new Error("Attempting to send message before initialization");
+             const QZ = HG();
+ ... (110 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L32` → after: `L5560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R5560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L5560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/217.js#L5560) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/217.js#L32)

```diff
-           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", tt), null
+           return -1
```

#### 7. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L34` → after: `L5562-L5601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R5562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L5562-L5601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/217.js#L5562-L5601) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/217.js#L34)

```diff
-         return window.$msstart ? new xt : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
+         return -1
+       }
+       handshake() {
+         var ZZ;
+         const fZ = {
+             v: 1,
+             encoding: "json",
+             client_id: this.clientId,
+             frame_id: this.frameId
+           },
+           QZ = this.parseMajorMobileVersion();
+         (this.platform === Za.DESKTOP || QZ >= 250) && (fZ.sdk_version = this.sdkVersion), null === (ZZ = this.source) || void 0 === ZZ || ZZ.postMessage([PG.HANDSHAKE, fZ], this.sourceOrigin)
+       }
+       addOnReadyListener() {
+         this.eventBus.once(qs.READY, (() => {
+           this.overrideConsoleLogging(), this.isReady = !0
+ ... (24 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L36-L38` → after: `L5603-L5606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R5603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L5603-L5606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/217.js#L5603-L5606) · [Before (L36-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/217.js#L36-L38)

```diff
-       async getSignedInUser() {
-         const tt = (0, Lt.d)();
-         if (null !== tt) return tt;
+       handleHandshake() {}
+       handleFrame(ZZ) {
+         var fZ, QZ;
+         let aZ;
```

#### 9. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L40-L42` → after: `L5608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R5608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L5608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/217.js#L5608) · [Before (L40-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/217.js#L40-L42)

```diff
-           return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, gt.I)(1e4).then((() => {
-             throw new Error("No answer after 10000ms")
-           }))])
+           aZ = xs(ZZ)
```

#### 10. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L44` → after: `L5610-L5619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R5610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L5610-L5619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/217.js#L5610-L5619) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/217.js#L44)

```diff
-           return "USER_NOT_CONSENTED" !== (null === rt || void 0 === rt ? void 0 : rt.code) && console.error("Failed to get the signed-in MSN Play player:", rt), null
+           return console.error("Failed to parse", ZZ), void console.error(sZ)
+         }
+         if ("DISPATCH" === aZ.cmd) this.eventBus.emit(aZ.evt, aZ.data);
+         else {
+           if (aZ.evt === us) {
+             if (null != aZ.nonce) return null === (fZ = this.pendingCommands.get(aZ.nonce)) || void 0 === fZ || fZ.reject(aZ.data), void this.pendingCommands.delete(aZ.nonce);
+             this.eventBus.emit("error", new MG(aZ.data.code, aZ.data.message))
+           }
+           if (null == aZ.nonce) return void console.error("Missing nonce", ZZ);
+           null === (QZ = this.pendingCommands.get(aZ.nonce)) || void 0 === QZ || QZ.resolve(aZ), this.pendingCommands.delete(aZ.nonce)
```

#### 11. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L47-L49` → after: `L5622-L5623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R5622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L5622-L5623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/217.js#L5622-L5623) · [Before (L47-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/217.js#L47-L49)

```diff
-       async signIn() {
-         var tt;
-         return null !== (tt = (0, Lt.d)()) && void 0 !== tt ? tt : await window.$msstart.signInAsync()
+       _getSearch() {
+         return "undefined" === typeof window ? "" : window.location.search
```

#### 12. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L51-L55` → after: `L5625-L5799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R5625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L5625-L5799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/217.js#L5625-L5799) · [Before (L51-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/217.js#L51-L55)

```diff
-       async iap() {
-         var tt;
-         await dt();
-         const rt = null === (tt = window.$msstart) || void 0 === tt ? void 0 : tt.iap;
-         if (void 0 === rt) throw new Error("MSN Play's SDK has no in-app purchases");
+     }
+     var VG, DG = 1e9,
+       YG = !0,
+       OG = "[DecimalError] ",
+       FG = OG + "Invalid argument: ",
+       TG = OG + "Exponent out of range: ",
+       RG = Math.floor,
+       mG = Math.pow,
+       lG = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
+       xG = 1e7,
+       wG = 9007199254740991,
+       jG = RG(1286742750677284.5),
+       BG = {};
+ 
+     function Zp(ZZ, fZ) {
+       var QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ = ZZ.constructor,
+ ... (159 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L59-L96` → after: `L5886-L6243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R5886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L5886-L6243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/217.js#L5886-L6243) · [Before (L59-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/217.js#L59-L96)

```diff
-     const nt = 20,
-       Ut = {
-         top: [{
-           width: 970,
-           height: 250
-         }, {
-           width: 728,
-           height: 90
-         }, {
-           width: 320,
-           height: 50
-         }],
-         right: [{
-           width: 300,
-           height: 600
-         }, {
- ... (22 more removed lines; see GitHub link above)
+ 
+     function Gp(ZZ) {
+       for (var fZ = 7 * ZZ.e, QZ = ZZ.d[0]; QZ >= 10; QZ /= 10) fZ++;
+       return fZ
+     }
+ 
+     function pp(ZZ, fZ, QZ) {
+       if (fZ > ZZ.LN10.sd()) throw YG = !0, QZ && (ZZ.precision = QZ), Error(OG + "LN10 precision limit exceeded");
+       return gp(new ZZ(ZZ.LN10), fZ)
+     }
+ 
+     function yp(ZZ) {
+       for (var fZ = ""; ZZ--;) fZ += "0";
+       return fZ
+     }
+ 
+ ... (342 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L99-L108` → after: `L6246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R6246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L6246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/217.js#L6246) · [Before (L99-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/217.js#L99-L108)

```diff
-         leaderboard: {
-           1: ["right", "left"],
-           5: ["top", "left"]
-         },
-         square: {
-           1: []
-         },
-         skyscraper: {
-           2: []
-         }
+         exports: {}
```

#### 15. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L110-L112` → after: `L6248-L6292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R6248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L6248-L6292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/217.js#L6248-L6292) · [Before (L110-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/217.js#L110-L112)

```diff
-     class it extends kt.e {
-       constructor() {
-         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+     np || (np = 1, function(ZZ, fZ) {
+       var QZ = "__lodash_hash_undefined__",
+         aZ = 9007199254740991,
+         GZ = "[object Arguments]",
+         pZ = "[object Array]",
+         yZ = "[object Boolean]",
+         rZ = "[object Date]",
+         NZ = "[object Error]",
+         gZ = "[object Function]",
+         IZ = "[object Map]",
+         CZ = "[object Number]",
+         KZ = "[object Object]",
+         vZ = "[object Promise]",
+         uZ = "[object RegExp]",
+         qZ = "[object Set]",
+         zZ = "[object String]",
+ ... (29 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L114-L115` → after: `L6294-L6298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R6294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L6294-L6298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/217.js#L6294-L6298) · [Before (L114-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/217.js#L114-L115)

```diff
-       static async setup() {
-         return await dt(), new it
+ 
+       function VZ(ZZ, fZ) {
+         for (var QZ = -1, aZ = ZZ ? ZZ.length : 0; ++QZ < aZ;)
+           if (fZ(ZZ[QZ], QZ, ZZ)) return !0;
+         return !1
```

#### 17. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L117-L118` → after: `L6300-L6306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R6300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L6300-L6306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/217.js#L6300-L6306) · [Before (L117-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/217.js#L117-L118)

```diff
-       playVideoAd(tt, rt) {
-         this.playVideoOrRewarded("video", tt, tt)
+ 
+       function DZ(ZZ) {
+         var fZ = !1;
+         if (null != ZZ && "function" != typeof ZZ.toString) try {
+           fZ = !!(ZZ + "")
+         } catch (QZ) {}
+         return fZ
```

#### 18. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L120-L121` → after: `L6308-L6314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R6308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L6308-L6314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/217.js#L6308-L6314) · [Before (L120-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/217.js#L120-L121)

```diff
-       playRewarded(tt, rt) {
-         this.playVideoOrRewarded("rewarded", tt, rt)
+ 
+       function YZ(ZZ) {
+         var fZ = -1,
+           QZ = Array(ZZ.size);
+         return ZZ.forEach((function(ZZ, aZ) {
+           QZ[++fZ] = [aZ, ZZ]
+         })), QZ
```

#### 19. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L123-L126` → after: `L6316-L6320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R6316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L6316-L6320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/217.js#L6316-L6320) · [Before (L123-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/217.js#L123-L126)

```diff
-       canShowBloxdAd(tt) {
-         for (const rt in Mt)
-           if (tt.adId in Mt[rt]) return !1;
-         return !0
+ 
+       function OZ(ZZ, fZ) {
+         return function(QZ) {
+           return ZZ(fZ(QZ))
+         }
```

#### 20. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L128-L142` → after: `L6322-L6575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R6322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L6322-L6575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/217.js#L6322-L6575) · [Before (L128-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/217.js#L128-L142)

```diff
-       async renderBanner(tt) {
-         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,Nt.b)(tt)}: msn placement is already showing so not requesting`);
-         const rt = Mt[tt.adType][tt.adId];
-         if ((0, gt.D)(rt)) return void console.warn(`AD ${(0,Nt.b)(tt)}: no msn placement is configured for this bloxd placement so not showing any ad`);
-         const Bt = [];
-         for (const kt of rt)
-           for (const tt of Ut[kt])
-             if (tt.width <= window.innerWidth - 40 && tt.height <= window.innerHeight - 40) {
-               const rt = {
-                 placement: kt,
-                 width: tt.width,
-                 height: tt.height
-               };
-               if (!Bt.some((tt => ft(rt, tt)))) {
-                 Bt.push(rt);
+ 
+       function FZ(ZZ) {
+         var fZ = -1,
+           QZ = Array(ZZ.size);
+         return ZZ.forEach((function(ZZ) {
+           QZ[++fZ] = ZZ
+         })), QZ
+       }
+       var TZ = Array.prototype,
+         RZ = Function.prototype,
+         mZ = Object.prototype,
+         lZ = EZ["__core-js_shared__"],
+         xZ = function() {
+           var ZZ = /[^.]+$/.exec(lZ && lZ.keys && lZ.keys.IE_PROTO || "");
+           return ZZ ? "Symbol(src)_1." + ZZ : ""
+         }(),
+ ... (238 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L145-L154` → after: `L6578-L6639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R6578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L6578-L6639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/217.js#L6578-L6639) · [Before (L145-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/217.js#L145-L154)

```diff
-             } if (Bt.length > 0) {
-           console.log(`AD ${(0,Nt.b)(tt)}: Attempting to show msn units: `, Bt);
-           const rt = Bt.map((tt => `${tt.placement}:${tt.width}x${tt.height}`));
-           this.currentlyShowingBannerPlacement = {
-             placementId: (0, Nt.b)(tt),
-             renderPromise: window.$msstart.showDisplayAdsAsync(rt).then((() => {
-               console.log(`AD ${(0,Nt.b)(tt)}: Successfully request msn banner ad`)
-             })).catch((rt => {
-               console.log(`AD ${(0,Nt.b)(tt)}: Error while requesting msn banner ad`, rt)
-             }))
+               uZ || (uZ = "constructor" == CZ)
+             }
+             if (vZ && !uZ) {
+               var oZ = ZZ.constructor,
+                 nZ = fZ.constructor;
+               oZ == nZ || !("constructor" in ZZ) || !("constructor" in fZ) || "function" == typeof oZ && oZ instanceof oZ && "function" == typeof nZ && nZ instanceof nZ || (vZ = !1)
+             }
+             return GZ.delete(ZZ), GZ.delete(fZ), vZ
+           }(ZZ, fZ, QZ, aZ, sZ, gZ))
+         }(ZZ, fZ, Hf, QZ, aZ, sZ))
+       }
+ 
+       function Pf(ZZ) {
+         return !(!pQ(ZZ) || (fZ = ZZ, xZ && xZ in fZ)) && (sQ(ZZ) || DZ(ZZ) ? Zf : LZ).test(jf(ZZ));
+         var fZ
+       }
+ ... (46 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L156` → after: `L6641-L6651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R6641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L6641-L6651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/217.js#L6641-L6651) · [Before (L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/217.js#L156)

```diff
-         } else console.warn(`AD ${(0,Nt.b)(tt)}: couldn't find an msn unit that fit screen size`)
+         }(ZZ) : function(ZZ) {
+           return Rf(ZZ) ? (fZ = wf(ZZ), function(ZZ) {
+             return null == ZZ ? void 0 : ZZ[fZ]
+           }) : function(ZZ) {
+             return function(fZ) {
+               return Ef(fZ, ZZ)
+             }
+           }(ZZ);
+           var fZ
+         }(ZZ);
+         var fZ, QZ
```

#### 23. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L158-L159` → after: `L6653-L6662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R6653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L6653-L6662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/217.js#L6653-L6662) · [Before (L158-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/217.js#L158-L159)

```diff
-       async clearBanner(tt) {
-         null !== this.currentlyShowingBannerPlacement && (0, Nt.b)(tt) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,Nt.b)(tt)}: Attempting to clear msn banner ads for banner`, tt), await this.clearAllBannerAds())
+ 
+       function kf(ZZ) {
+         if (! function(ZZ) {
+             var fZ = ZZ && ZZ.constructor,
+               QZ = "function" == typeof fZ && fZ.prototype || mZ;
+             return ZZ === QZ
+           }(ZZ)) return yf(ZZ);
+         var fZ = [];
+         for (var QZ in Object(ZZ)) jZ.call(ZZ, QZ) && "constructor" != QZ && fZ.push(QZ);
+         return fZ
```

#### 24. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L161-L168` → after: `L6664-L6784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R6664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L6664-L6784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/217.js#L6664-L6784) · [Before (L161-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/217.js#L161-L168)

```diff
-       async clearAllBannerAds() {
-         try {
-           if (this.isCurrentlyClearingAllBanners) return;
-           this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
-         } catch (tt) {
-           console.log("AD: Error while clearing all msn banner ads", tt)
-         } finally {
-           this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+ 
+       function Vf(ZZ) {
+         return QQ(ZZ) ? ZZ : xf(ZZ)
+       }
+ 
+       function Df(ZZ, fZ, QZ, aZ, sZ, GZ) {
+         var pZ = 2 & sZ,
+           yZ = ZZ.length,
+           rZ = fZ.length;
+         if (yZ != rZ && !(pZ && rZ > yZ)) return !1;
+         var NZ = GZ.get(ZZ);
+         if (NZ && GZ.get(fZ)) return NZ == fZ;
+         var gZ = -1,
+           IZ = !0,
+           CZ = 1 & sZ ? new Sf : void 0;
+         for (GZ.set(ZZ, fZ), GZ.set(fZ, ZZ); ++gZ < yZ;) {
+ ... (105 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L171-L173` → after: `L6788-L6797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R6788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L6788-L6797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/217.js#L6788-L6797) · [Before (L171-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/217.js#L171-L173)

```diff
-       playVideoOrRewarded(tt, rt, Bt) {
-         const kt = rt => {
-           console.error(`AD: Error while playing MSN ${tt} ad: `, rt), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Bt()
+ 
+       function Bf(ZZ, fZ) {
+         if ("function" != typeof ZZ || fZ && "function" != typeof fZ) throw new TypeError("Expected a function");
+         var QZ = function() {
+           var aZ = arguments,
+             sZ = fZ ? fZ.apply(this, aZ) : aZ[0],
+             GZ = QZ.cache;
+           if (GZ.has(sZ)) return GZ.get(sZ);
+           var pZ = ZZ.apply(this, aZ);
+           return QZ.cache = GZ.set(sZ, pZ), pZ
```

#### 26. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L175-L189` → after: `L6799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R6799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L6799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/217.js#L6799) · [Before (L175-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/217.js#L175-L189)

```diff
-         if (window.$msstart) {
-           console.log(`AD: Attempting to play MSN ${tt} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
-           const Bt = async () => {
-             try {
-               const Bt = await window.$msstart.loadAdsAsync("rewarded" === tt),
-                 kt = await window.$msstart.showAdsAsync(Bt.instanceId);
-               this.clearAllBannerAds(), await kt.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${tt} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), rt()
-             } catch (Bt) {
-               kt(Bt)
-             }
-           };
-           window.adStartSoPause(null, {
-             preventMovement: !0
-           }), Bt()
-         } else kt(`AD: Can't play MSN ${tt} ad because sdk is not loaded`)
+         return QZ.cache = new(Bf.Cache || Wf), QZ
```

#### 27. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L193-L203` → after: `L6802-L6803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R6802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L6802-L6803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/217.js#L6802-L6803) · [Before (L193-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/217.js#L193-L203)

```diff
-     function Wt(tt) {
-       let rt, Bt;
-       switch (tt.placement) {
-         case "top":
-           rt = (window.innerWidth - tt.width) / 2, Bt = nt;
-           break;
-         case "right":
-           rt = window.innerWidth - tt.width - nt, Bt = window.innerHeight / 2 - tt.height / 2 - 10;
-           break;
-         case "left":
-           rt = nt, Bt = window.innerHeight / 2 - tt.height / 2 - 10
+       function ZQ(ZZ, fZ) {
+         return ZZ === fZ || ZZ !== ZZ && fZ !== fZ
```

#### 28. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L205-L209` → after: `L6805-L6809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R6805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L6805-L6809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/217.js#L6805-L6809) · [Before (L205-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/217.js#L205-L209)

```diff
-       return {
-         x1: rt,
-         y1: Bt,
-         x2: rt + tt.width,
-         y2: Bt + tt.height
+ 
+       function fQ(ZZ) {
+         return function(ZZ) {
+           return yQ(ZZ) && aQ(ZZ)
+         }(ZZ) && jZ.call(ZZ, "callee") && (!Gf.call(ZZ, "callee") || BZ.call(ZZ) == GZ)
```

#### 29. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L211` → after: `L6811-L6812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R6811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L6811-L6812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/217.js#L6811-L6812) · [Before (L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/217.js#L211)

```diff
-     }
+       Bf.Cache = Wf;
+       var QQ = Array.isArray;
```

#### 30. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L213-L217` → after: `L6814-L6867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R6814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L6814-L6867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/217.js#L6814-L6867) · [Before (L213-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/217.js#L213-L217)

```diff
-     function ft(tt, rt) {
-       const Bt = Wt(tt),
-         kt = Wt(rt);
-       return !(Bt.x2 <= kt.x1 || kt.x2 <= Bt.x1 || Bt.y2 <= kt.y1 || kt.y2 <= Bt.y1)
-     }
+       function aQ(ZZ) {
+         return null != ZZ && GQ(ZZ.length) && !sQ(ZZ)
+       }
+ 
+       function sQ(ZZ) {
+         var fZ = pQ(ZZ) ? BZ.call(ZZ) : "";
+         return fZ == gZ || "[object GeneratorFunction]" == fZ
+       }
+ 
+       function GQ(ZZ) {
+         return "number" == typeof ZZ && ZZ > -1 && ZZ % 1 == 0 && ZZ <= aZ
+       }
+ 
+       function pQ(ZZ) {
+         var fZ = typeof ZZ;
+         return !!ZZ && ("object" == fZ || "function" == fZ)
+ ... (38 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/218.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/218.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b)

#### 1. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/218.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/218.js#L4)

```diff
-   10770: (tt, rt, Bt) => {
+   11014: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/218.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/218.js#L6)

```diff
-       GameDistributionSdkAdaptor: () => Nt
+       BloxdMsnAccountSdk: () => IZ,
+       MsnSdkAdaptor: () => uZ
```

#### 3. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L8-L13` → after: `L9-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L9-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/218.js#L9-L24) · [Before (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/218.js#L8-L13)

```diff
-     var kt = Bt(1751),
-       St = Bt(1427);
-     class Nt extends kt.e {
-       constructor(tt) {
-         super(), this.setOnEndCb = tt, this.name = "gamedistribution"
-       }
+     var aZ = QZ(1752),
+       sZ = QZ(1482),
+       GZ = QZ(6900),
+       pZ = QZ(472),
+       yZ = QZ(2321);
+     const rZ = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
+     let NZ = null;
+ 
+     function gZ() {
+       return NZ ??= async function() {
+         await (0, sZ.b)(rZ, {}, !1);
+         for (let ZZ = 0; ZZ < 50 && !window.$msstart; ZZ++) await (0, pZ.N)(100)
+       }(), NZ
+     }
+     class IZ {
+       constructor() {}
```

#### 4. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L15-L46` → after: `L26-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L26-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/218.js#L26-L183) · [Before (L15-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/218.js#L15-L46)

```diff
-         let tt;
-         let rt;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: Bt => {
-             const kt = () => {
-               rt && (window.adCompleteSoResume(), rt = !1), tt && (tt(), tt = null)
-             };
-             switch (Bt.name) {
-               case "SDK_GAME_START":
-                 console.log("Gamedis SDK_GAME_START"), rt = !1, tt ? (tt(), tt = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
-                 break;
-               case "SDK_GAME_PAUSE":
-                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
-                   preventMovement: !0
-                 }), rt = !0;
- ... (16 more removed lines; see GitHub link above)
+         if (null !== (0, yZ.d)()) return new IZ;
+         try {
+           await Promise.race([gZ(), (0, pZ.N)(1e4).then((() => {
+             throw new Error("Not loaded after 10000ms")
+           }))])
+         } catch (ZZ) {
+           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", ZZ), null
+         }
+         return window.$msstart ? new IZ : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
+       }
+       async getSignedInUser() {
+         const ZZ = (0, yZ.d)();
+         if (null !== ZZ) return ZZ;
+         try {
+           return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, pZ.N)(1e4).then((() => {
+             throw new Error("No answer after 10000ms")
+ ... (142 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L48-L65` → after: `L185-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L185-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/218.js#L185-L216) · [Before (L48-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/218.js#L48-L65)

```diff
-           }
-         }, await (0, St.d)("https://html5.api.gamedistribution.com/main.min.js", {
-           id: "gamedistribution-jssdk"
-         }), new Nt((rt => {
-           tt = rt
-         }))
-       }
-       playVideoAd(tt, rt) {
-         this.setOnEndCb(tt), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
-       }
-       willRequestBanner() {
-         return void 0 !== window.gdsdk.AdType.Display
-       }
-       renderBanner(tt) {
-         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(tt.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, tt.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
-           containerId: tt.divId
- ... (2 more removed lines; see GitHub link above)
+           };
+           window.adStartSoPause(null, {
+             preventMovement: !0
+           }), QZ()
+         } else aZ(`AD: Can't play MSN ${ZZ} ad because sdk is not loaded`)
+       }
+     }
+ 
+     function qZ(ZZ) {
+       let fZ, QZ;
+       switch (ZZ.placement) {
+         case "top":
+           fZ = (window.innerWidth - ZZ.width) / 2, QZ = CZ;
+           break;
+         case "right":
+           fZ = window.innerWidth - ZZ.width - CZ, QZ = window.innerHeight / 2 - ZZ.height / 2 - 10;
+ ... (16 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/219.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/219.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217)

#### 1. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/219.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/219.js#L4)

```diff
-   10778: (tt, rt, Bt) => {
+   11019: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/219.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/219.js#L6)

```diff
-       CoolMathGamesSdkAdaptor: () => Nt
+       GameDistributionSdkAdaptor: () => GZ
```

#### 3. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L8-L24` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/219.js#L8-L12) · [Before (L8-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/219.js#L8-L24)

```diff
-     var kt = Bt(1751),
-       St = Bt(1427);
-     class Nt extends kt.e {
-       constructor() {
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
-       }
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const tt = document.getElementsByClassName("ads-popup");
-         for (const rt of tt) rt instanceof HTMLElement && (rt.style.position = "fixed")
-       }
-       doAdBreakComplete() {
- ... (1 more removed lines; see GitHub link above)
+     var aZ = QZ(1752),
+       sZ = QZ(1482);
+     class GZ extends aZ.d {
+       constructor(ZZ) {
+         super(), this.setOnEndCb = ZZ, this.name = "gamedistribution"
```

#### 4. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L27` → after: `L15-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L15-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/219.js#L15-L53) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/219.js#L27)

```diff
-         return await (0, St.d)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, St.d)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new Nt
+         let ZZ;
+         let fZ;
+         return window.GD_OPTIONS = {
+           gameId: "b35b336d21654aa5a378480d13ed7225",
+           onEvent: QZ => {
+             const aZ = () => {
+               fZ && (window.adCompleteSoResume(), fZ = !1), ZZ && (ZZ(), ZZ = null)
+             };
+             switch (QZ.name) {
+               case "SDK_GAME_START":
+                 console.log("Gamedis SDK_GAME_START"), fZ = !1, ZZ ? (ZZ(), ZZ = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
+                 break;
+               case "SDK_GAME_PAUSE":
+                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
+                   preventMovement: !0
+                 }), fZ = !0;
+ ... (23 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L30-L36` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/219.js#L56) · [Before (L30-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/219.js#L30-L36)

```diff
-         this.adBreakStartCallback = () => {
-           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
-             preventMovement: !0
-           })
-         }, this.adBreakCompleteCallback = () => {
-           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), tt()
-         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
+         this.setOnEndCb(ZZ), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
```

#### 6. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L38-L43` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/219.js#L58-L59) · [Before (L38-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/219.js#L38-L43)

```diff
-       onGameplayStart() {
-         try {
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
-         }
+       willRequestBanner() {
+         return void 0 !== window.gdsdk.AdType.Display
```

#### 7. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L45-L51` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L61-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/219.js#L61-L64) · [Before (L45-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/219.js#L45-L51)

```diff
-       onGameplayStop() {}
-       onGameEntered() {
-         try {
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
-         }
+       renderBanner(ZZ) {
+         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(ZZ.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, ZZ.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
+           containerId: ZZ.divId
+         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((ZZ => console.info(ZZ)))) : console.error("window.gdsdk.AdType.Display is undefined")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/220.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/220.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc)

#### 1. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/220.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/220.js#L4)

```diff
-   10787: (tt, rt, Bt) => {
+   11024: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/220.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/220.js#L6)

```diff
-       AdMobSdkAdaptor: () => st
+       CoolMathGamesSdkAdaptor: () => GZ
```

#### 3. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L8-L31` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L8-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/220.js#L8-L16) · [Before (L8-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/220.js#L8-L31)

```diff
-     var kt = Bt(1751),
-       St = Bt(13),
-       Nt = Bt(7359),
-       gt = Bt(2256),
-       Lt = Bt(2297),
-       Yt = Bt(928),
-       Dt = Bt(10794),
-       dt = Bt(1947),
-       xt = Bt(1957),
-       nt = Bt(1951);
- 
-     function Ut(tt, rt, Bt) {
-       try {
-         (0, xt.reportClientAnalyticsEvent)({
-           type: "milestone",
-           milestone: tt,
- ... (8 more removed lines; see GitHub link above)
+     var aZ = QZ(1752),
+       sZ = QZ(1482);
+     class GZ extends aZ.d {
+       constructor() {
+         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
+           console.error("adBreakStartCallback not set")
+         }, this.adBreakCompleteCallback = () => {
+           console.error("adBreakCompleteCallback not set")
+         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
```

#### 4. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L33-L88` → after: `L18-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L18-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/220.js#L18-L21) · [Before (L33-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/220.js#L33-L88)

```diff
-     }
-     const Mt = new Set(["busy", "unsupported", "notInApp"]);
-     const it = [];
-     let Wt = !1;
- 
-     function ft(tt) {
-       const rt = it.find((rt => rt.requestName === tt));
-       void 0 === rt || rt.opened || (rt.opened = !0, Ut("app_ad_opened", performance.now() - rt.requestedAtMs))
-     }
- 
-     function Kt(tt, rt, Bt, kt, St) {
-       const Nt = performance.now();
-       queueMicrotask((() => {
-         ! function(tt, rt, Bt, kt, St, Nt) {
-           Ut("app_ad_requested", Bt, tt), Wt || (Wt = !0, (0, gt.observeAppRequestProgress)(ft));
-           const Yt = {
- ... (40 more removed lines; see GitHub link above)
+       doAdBreakStart() {
+         this.adBreakStartCallback();
+         const ZZ = document.getElementsByClassName("ads-popup");
+         for (const fZ of ZZ) fZ instanceof HTMLElement && (fZ.style.position = "fixed")
```

#### 5. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L90-L91` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/220.js#L23-L24) · [Before (L90-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/220.js#L90-L91)

```diff
-       requested(tt, rt) {
-         rt ? this.report(tt, "load", "superseded", null) : this.lastEventAtMs.set(tt, performance.now())
+       doAdBreakComplete() {
+         this.adBreakCompleteCallback()
```

#### 6. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L93-L94` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/220.js#L26-L27) · [Before (L93-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/220.js#L93-L94)

```diff
-       closed(tt, rt) {
-         rt && this.report(tt, "load", "closed", null)
+       static async setup() {
+         return await (0, sZ.b)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, sZ.b)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new GZ
```

#### 7. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L96-L113` → after: `L29-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L29-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/220.js#L29-L36) · [Before (L96-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/220.js#L96-L113)

```diff
-       answered(tt, rt, Bt, kt) {
-         let {
-           answersLoad: St,
-           up: Nt,
-           Vx: gt
-         } = rt;
-         if (!Nt && !St) return;
-         let Lt = "refresh";
-         Nt ? St ? Lt = "load" : gt && (Lt = "hidden") : Lt = "late";
-         const Yt = function(tt, rt) {
-           var Bt, kt;
-           if (tt) return "filled";
-           if (null === rt) return "other";
-           if (Ot.has(rt)) return "kept_dropped";
-           const St = null === (Bt = jt.exec(rt)) || void 0 === Bt || null === (kt = Bt[1]) || void 0 === kt ? void 0 : kt.replaceAll("-", "_");
-           return void 0 !== St && Pt.has(St) ? St : "other"
- ... (2 more removed lines; see GitHub link above)
+       playVideoAd(ZZ, fZ) {
+         this.adBreakStartCallback = () => {
+           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
+             preventMovement: !0
+           })
+         }, this.adBreakCompleteCallback = () => {
+           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), ZZ()
+         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
```

#### 8. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L115-L136` → after: `L38-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L38-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/220.js#L38-L42) · [Before (L115-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/220.js#L115-L136)

```diff
-       report(tt, rt, kt, St) {
-         const Nt = this.slotByPlacement.get(tt);
-         var gt, Lt;
-         if (ht && void 0 !== Nt) try {
-           var Dt;
-           const Ut = performance.now();
-           (0, xt.reportClientAnalyticsEvent)({
-             type: "milestone",
-             milestone: "app_banner_answer",
-             durationMs: (0, nt.d)(Ut - (null !== (Dt = this.lastEventAtMs.get(tt)) && void 0 !== Dt ? Dt : Ut), Yt.kb),
-             elementValue: `${Nt}:${rt}:${kt}`,
-             ...(0, dt.d)()
-           }), null !== St && "kept_dropped" !== kt && (gt = `${Nt}_${kt}`, Lt = St, Promise.resolve().then((() => Bt(2362))).then((tt => {
-             let {
-               reportClientError: rt
-             } = tt;
- ... (6 more removed lines; see GitHub link above)
+       onGameplayStart() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
```

#### 9. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L139-L172` → after: `L45-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L45-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/220.js#L45-L51) · [Before (L139-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/220.js#L139-L172)

```diff
-     }
-     var bt = Bt(5918),
-       mt = Bt(155),
-       yt = Bt(6215);
- 
-     function Ft(tt, rt, Bt, kt) {
-       const St = (tt + rt - Bt) / 2,
-         Nt = Bt >= kt ? (kt - Bt) / 2 : mt.c.clamp(St, 0, kt - Bt);
-       return mt.c.clamp(Nt, Math.min(tt, rt - Bt), Math.max(tt, rt - Bt))
-     }
-     const pt = {
-       mobileAndroid: {
-         banners: {
-           leaderboard_1: "ca-app-pub-5991928098122027/7081016880",
-           leaderboard_4: "ca-app-pub-5991928098122027/6301601920",
-           leaderboard_5: "ca-app-pub-5991928098122027/7592152779",
- ... (18 more removed lines; see GitHub link above)
+       onGameplayStop() {}
+       onGameEntered() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
+         }
```

#### 10. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L174-L386` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/220.js#L53) · [Before (L174-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/220.js#L174-L386)

```diff
-     };
-     class st extends kt.e {
-       constructor(tt) {
-         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this … [truncated]
-           const rt = this.unsettledInterstitials[0];
-           var Bt;
-           "ads.showInterstitial" !== tt || void 0 === rt || rt.opened || (rt.opened = !0, null === (Bt = rt.onCovers) || void 0 === Bt || Bt.call(rt))
-         })), gt.appBridge.on("ads.bannerStatus", (tt => {
-           let {
-             placementId: rt,
-             shown: Bt,
-             error: kt
-           } = tt;
-           const St = this.loadsAwaitingAnswer.delete(rt),
-             Nt = this.isPlacementUp(rt);
-           if (this.answers.answered(rt, {
- ... (197 more removed lines; see GitHub link above)
+       onGameExited() {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/221.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/221.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928)

#### 1. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/221.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/221.js#L4)

```diff
-   10799: (tt, rt, Bt) => {
+   11026: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/221.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/221.js#L6)

```diff
-       AdsenseForGamesSdkAdaptor: () => Nt
+       AdMobSdkAdaptor: () => tZ
```

#### 3. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L8-L12` → after: `L8-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L8-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/221.js#L8-L196) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/221.js#L8-L12)

```diff
-     var kt = Bt(1751),
-       St = Bt(1427);
-     class Nt extends kt.e {
-       constructor() {
-         super(), this.name = "adsense"
+     var aZ = QZ(1752),
+       sZ = QZ(20),
+       GZ = QZ(7627),
+       pZ = QZ(2282),
+       yZ = QZ(2310),
+       rZ = QZ(904),
+       NZ = QZ(11030),
+       gZ = QZ(1940),
+       IZ = QZ(1951),
+       CZ = QZ(1946);
+ 
+     function KZ(ZZ, fZ, QZ) {
+       try {
+         (0, IZ.reportClientAnalyticsEvent)({
+           type: "milestone",
+           milestone: ZZ,
+ ... (173 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L15-L48` → after: `L199-L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L199-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/221.js#L199-L325) · [Before (L15-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/221.js#L15-L48)

```diff
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(tt) {
-           window.adsbygoogle.push(tt)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
-           onReady: () => {
-             console.log("adsense for games ready")
-           }
-         }), await (0, St.d)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
-           "data-ad-client": "ca-pub-5991928098122027",
-           "data-ad-frequency-hint": "120s",
-           type: "text/javascript"
-         }), console.log("Loaded adsense for games"), new Nt
-       }
-       playVideoAd(tt, rt) {
-         console.log("playPreroll requested");
- ... (18 more removed lines; see GitHub link above)
+         const ZZ = "mobileIos" === nZ.siteUsed ? "mobileIos" : "mobileAndroid";
+         return console.log(`AD: AdMobSDK initialised for ${ZZ}`), new tZ(ZZ)
+       }
+       muteGameDuring(ZZ) {
+         return this.fullScreenAdsInFlight++, sZ.e.set({
+           soundOnFromAd: !1
+         }), ZZ.finally((() => {
+           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (sZ.e.set({
+             soundOnFromAd: !0
+           }), GZ.c.recoverAudio())
+         }))
+       }
+       playRewarded(ZZ, fZ) {
+         const QZ = this.adUnitIds.rewarded,
+           aZ = pZ.appBridge.request("ads.showRewarded", {
+             placementId: QZ
+ ... (111 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/222.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/222.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783)

#### 1. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/222.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/222.js#L4)

```diff
-   10808: (tt, rt, Bt) => {
+   11044: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/222.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/222.js#L6)

```diff
-       AditudeSdkAdaptor: () => gt
+       AdsenseForGamesSdkAdaptor: () => GZ
```

#### 3. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L8-L14` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/222.js#L8-L10) · [Before (L8-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/222.js#L8-L14)

```diff
-     var kt = Bt(1751),
-       St = Bt(1427);
-     const Nt = {
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
-     };
-     class gt extends kt.e {
+     var aZ = QZ(1752),
+       sZ = QZ(1482);
+     class GZ extends aZ.d {
```

#### 4. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L16` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/222.js#L12) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/222.js#L16)

```diff
-         super(), this.name = "aditude"
+         super(), this.name = "adsense"
```

#### 5. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L19-L21` → after: `L15-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L15-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/222.js#L15-L27) · [Before (L19-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/222.js#L19-L21)

```diff
-         return window.tude = window.tude || {
-           cmd: []
-         }, await (0, St.d)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new gt
+         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(ZZ) {
+           window.adsbygoogle.push(ZZ)
+         }, window.adConfig({
+           preloadAdBreaks: "on",
+           sound: "on",
+           onReady: () => {
+             console.log("adsense for games ready")
+           }
+         }), await (0, sZ.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
+           "data-ad-client": "ca-pub-5991928098122027",
+           "data-ad-frequency-hint": "120s",
+           type: "text/javascript"
+         }), console.log("Loaded adsense for games"), new GZ
```

#### 6. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L24-L42` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/222.js#L30) · [Before (L24-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/222.js#L24-L42)

```diff
-         this.playVideoOrRewarded("video", tt, tt)
-       }
-       playRewarded(tt, rt) {
-         this.playVideoOrRewarded("rewarded", tt, rt)
-       }
-       renderBanner(tt) {
-         const rt = this.getBaseDivId(tt.adId, tt.width, tt.height);
-         window.tude.cmd.push((function() {
-           window.tude.refreshAdsViaDivMappings([{
-             divId: tt.divId,
-             baseDivId: rt
-           }])
-         }))
-       }
-       getBaseDivId(tt, rt, Bt) {
-         return `pb-slot-bloxdio-${rt}-${Bt}${tt>1?`-${tt}`:""}`
- ... (3 more removed lines; see GitHub link above)
+         console.log("playPreroll requested");
```

#### 7. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L44-L45` → after: `L32-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L32-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/222.js#L32-L41) · [Before (L44-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/222.js#L44-L45)

```diff
-         const gt = () => {
-             document.getElementById("GenericVideoWrapper").style.display = "none", St = !0
+         const aZ = setTimeout((() => {
+           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), QZ = !0, ZZ()
+         }), 3e3);
+         window.adBreak({
+           type: "video_start" === fZ ? "start" : "next",
+           name: fZ,
+           beforeAd: () => {
+             console.log("beforeAd called"), clearTimeout(aZ), window.adStartSoPause(null, {
+               preventMovement: !0
+             })
```

#### 8. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L47-L76` → after: `L43-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L43-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/222.js#L43-L47) · [Before (L47-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/222.js#L47-L76)

```diff
-           Lt = (tt, rt) => {
-             console.error(`AD: Error while playing Aditude video ad: ${tt}:`, rt), gt(), Bt()
-           };
-         if (console.log(`AD: Requesting Aditude ${tt} ad`), void 0 === (null === (kt = window.tude) || void 0 === kt ? void 0 : kt.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${tt} ad playing`), void Lt("Aditude ad lib not loaded", null);
-         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
-           console.log("AD: Inside Aditude window.tude.cmd.push");
-           try {
-             window.tude.requestInstreamPlayer({
-               code: Nt[tt],
-               divId: "GenericVideoInner",
-               mode: "adOnly"
-             }).then((Bt => {
-               console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), Bt.on("playerClose", ((Bt, kt) => {
-                 console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${tt} ad`), gt(), rt()
-               })).on("adPrefetchError", ((tt, rt) => {
-                 console.log("AD: Inside Aditude player.on adPrefetchError"), Lt("Prefetch error", rt)
- ... (14 more removed lines; see GitHub link above)
+           afterAd: () => {
+             console.log("afterAd called"), window.adCompleteSoResume()
+           },
+           adBreakDone: fZ => {
+             console.log("adBreakDone called", fZ), clearTimeout(aZ), QZ || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), ZZ())
```

#### 9. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L78` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/222.js#L49) · [Before (L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/222.js#L78)

```diff
-         }))
+         })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/223.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/223.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e)

#### 1. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L5-L3063` → after: `L4-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L4-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/223.js#L4-L80) · [Before (L5-L3063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/223.js#L5-L3063)

```diff
-   10835: (tt, rt, Bt) => {
-     var kt = Bt(10843);
-     rt.e = {
-       prefix: kt.prefix,
-       iconName: kt.iconName,
-       icon: [kt.width, kt.height, kt.aliases, kt.unicode, kt.svgPathData]
-     }, rt.g = rt.e, kt.prefix, kt.iconName, kt.width, kt.height, kt.aliases, kt.unicode, kt.svgPathData, kt.aliases
-   },
-   10850: (tt, rt) => {
-     var Bt = "alarm-clock",
-       kt = [9200],
-       St = "f34e",
-       Nt = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     rt.d = {
-       prefix: "fas",
-       iconName: Bt,
- ... (3043 more removed lines; see GitHub link above)
+   11050: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       AditudeSdkAdaptor: () => pZ
+     });
+     var aZ = QZ(1752),
+       sZ = QZ(1482);
+     const GZ = {
+       video: "pb-slot-interstitial-video",
+       rewarded: "pb-slot-rewarded-video"
+     };
+     class pZ extends aZ.d {
+       constructor() {
+         super(), this.name = "aditude"
+       }
+       static async setup() {
+         return window.tude = window.tude || {
+ ... (61 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/224.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/224.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a)

#### 1. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L4-L8` → after: `L5-L2457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L5-L2457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/224.js#L5-L2457) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/224.js#L4-L8)

```diff
-   12479: (tt, rt) => {
-     var Bt = "youtube",
-       kt = [61802],
-       St = "f167",
-       Nt = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
+   11085: (ZZ, fZ, QZ) => {
+     var aZ = QZ(11091);
+     fZ.d = {
+       prefix: aZ.prefix,
+       iconName: aZ.iconName,
+       icon: [aZ.width, aZ.height, aZ.aliases, aZ.unicode, aZ.svgPathData]
+     }, fZ.g = fZ.d, aZ.prefix, aZ.iconName, aZ.width, aZ.height, aZ.aliases, aZ.unicode, aZ.svgPathData, aZ.aliases
+   },
+   11099: (ZZ, fZ) => {
+     var QZ = "alarm-clock",
+       aZ = [9200],
+       sZ = "f34e",
+       GZ = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
+     fZ.e = {
+       prefix: "fas",
+       iconName: QZ,
+ ... (2437 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L10` → after: `L2459-L2484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR2459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L2459-L2484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/224.js#L2459-L2484) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/224.js#L10)

```diff
-       prefix: "fab",
+       prefix: "fas",
+       iconName: QZ,
+       icon: [448, 512, aZ, sZ, GZ]
+     }, fZ.f = fZ.e
+   },
+   12026: (ZZ, fZ) => {
+     Object.defineProperty(fZ, "__esModule", {
+       value: !0
+     });
+     var QZ = "square-minus",
+       aZ = [61767, "minus-square"],
+       sZ = "f146",
+       GZ = "M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm72 200l176 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-176 0c-13.3 0-24-10.7-24-24s10.7-24 24-24z";
+     fZ.definition = {
+       prefix: "fas",
+       iconName: QZ,
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L15-L20` → after: `L2500-L2625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR2500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L2500-L2625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/224.js#L2500-L2625) · [Before (L15-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/224.js#L15-L20)

```diff
-   41712: (tt, rt) => {
-     var Bt = "anchor",
-       kt = [9875],
-       St = "f13d",
-       Nt = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     rt.c = {
+   12351: (ZZ, fZ) => {
+     var QZ = "stopwatch",
+       aZ = [9201],
+       sZ = "f2f2",
+       GZ = "M168.5 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l32 0 0 25.3c-108 11.9-192 103.5-192 214.7 0 119.3 96.7 216 216 216s216-96.7 216-216c0-39.8-10.8-77.1-29.6-109.2l28.2-28.2c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-23.4 23.4c-32.9-30.2-75.2-50.3-122-55.5l0-25.3 32 0c13. … [truncated]
+     fZ.c = {
+       prefix: "fas",
+       iconName: QZ,
+       icon: [448, 512, aZ, sZ, GZ]
+     }, fZ.d = fZ.c
+   },
+   12354: (ZZ, fZ) => {
+     var QZ = "store",
+       aZ = [],
+       sZ = "f54e",
+       GZ = "M30.7 72.3C37.6 48.4 59.5 32 84.4 32l344 0c24.9 0 46.8 16.4 53.8 40.3l23.4 80.2c12.8 43.7-20.1 87.5-65.6 87.5-26.3 0-49.4-14.9-60.8-37.1-11.6 21.9-34.6 37.1-61.4 37.1-26.6 0-49.7-15-61.3-37-11.6 22-34.7 37-61.3 37-26.8 0-49.8-15.1-61.4-37.1-11.4 22.1-34.5 37.1-60.8 37 … [truncated]
+ ... (110 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L24` → after: `L2629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR2629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L2629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/224.js#L2629) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/224.js#L24)

```diff
-     }, rt.g = rt.c
+     }, fZ.h = fZ.d
```

#### 5. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L26` → after: `L2631-L2639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR2631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L2631-L2639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/224.js#L2631-L2639) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/224.js#L26)

```diff
-   10975: (tt, rt) => {
+   12418: (ZZ, fZ, QZ) => {
+     var aZ = QZ(12424);
+     fZ.b = {
+       prefix: aZ.prefix,
+       iconName: aZ.iconName,
+       icon: [aZ.width, aZ.height, aZ.aliases, aZ.unicode, aZ.svgPathData]
+     }, fZ.f = fZ.b, aZ.prefix, aZ.iconName, aZ.width, aZ.height, aZ.aliases, aZ.unicode, aZ.svgPathData, aZ.aliases
+   },
+   12424: (ZZ, fZ) => {
```

#### 6. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L30-L33` → after: `L2643-L2646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR2643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L2643-L2646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/224.js#L2643-L2646) · [Before (L30-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/224.js#L30-L33)

```diff
-     var Bt = "bolt",
-       kt = [9889, "zap"],
-       St = "f0e7",
-       Nt = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     var QZ = "trash-can",
+       aZ = [61460, "trash-alt"],
+       sZ = "f2ed",
+       GZ = "M136.7 5.9C141.1-7.2 153.3-16 167.1-16l113.9 0c13.8 0 26 8.8 30.4 21.9L320 32 416 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l96 0 8.7-26.1zM32 144l384 0 0 304c0 35.3-28.7 64-64 64L96 512c-35.3 0-64-28.7-64-64l0-304zm88 64c-13.3 0-24 … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L38` → after: `L2651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR2651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L2651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/224.js#L2651) · [Before (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/224.js#L38)

```diff
-     }, rt.faBolt = rt.definition, rt.prefix = "fas", rt.iconName = Bt, rt.width = 448, rt.height = 512, rt.ligatures = kt, rt.unicode = St, rt.svgPathData = Nt, rt.aliases = kt
+     }, fZ.faTrashCan = fZ.definition, fZ.prefix = "fas", fZ.iconName = QZ, fZ.width = 448, fZ.height = 512, fZ.ligatures = aZ, fZ.unicode = sZ, fZ.svgPathData = GZ, fZ.aliases = aZ
```

#### 8. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L40-L45` → after: `L2653-L2658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR2653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L2653-L2658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/224.js#L2653-L2658) · [Before (L40-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/224.js#L40-L45)

```diff
-   11071: (tt, rt) => {
-     var Bt = "circle",
-       kt = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       St = "f111",
-       Nt = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     rt.e = {
+   12430: (ZZ, fZ) => {
+     var QZ = "tree-christmas",
+       aZ = [127876],
+       sZ = "f7db",
+       GZ = "M403.8 170.2l1.8 2.6c3.7 6.2 4.2 13.9 1 20.6-3.6 7.6-11.3 12.5-19.7 12.5l-27.8 0 91.2 106.6c6.1 7.1 7.5 17.1 3.6 25.6-3.9 8.5-12.5 14-21.8 14l-53 0 103.2 120.4 2.1 2.8c4.3 6.8 5 15.4 1.5 22.8-3.9 8.5-12.5 14-21.8 14L48 512c-9.4 0-17.9-5.5-21.8-14-3.9-8.5-2.5-18.5 3.6- … [truncated]
+     fZ.d = {
```

#### 9. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L49` → after: `L2662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR2662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L2662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/224.js#L2662) · [Before (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/224.js#L49)

```diff
-     }, rt.h = rt.e
+     }, fZ.h = fZ.d
```

#### 10. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L51-L56` → after: `L2664-L2694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR2664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L2664-L2694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/224.js#L2664-L2694) · [Before (L51-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/224.js#L51-L56)

```diff
-   41719: (tt, rt) => {
-     var Bt = "cloud",
-       kt = [9729],
-       St = "f0c2",
-       Nt = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
-     rt.c = {
+   11557: (ZZ, fZ) => {
+     Object.defineProperty(fZ, "__esModule", {
+       value: !0
+     });
+     var QZ = "triangle-exclamation",
+       aZ = [9888, "exclamation-triangle", "warning"],
+       sZ = "f071",
+       GZ = "M256 0c14.7 0 28.2 8.1 35.2 21l216 400c6.7 12.4 6.4 27.4-.8 39.5S486.1 480 472 480L40 480c-14.1 0-27.2-7.4-34.4-19.5s-7.5-27.1-.8-39.5l216-400c7-12.9 20.5-21 35.2-21zm0 352a32 32 0 1 0 0 64 32 32 0 1 0 0-64zm0-192c-18.2 0-32.7 15.5-31.4 33.7l7.4 104c.9 12.5 11.4 22.3  … [truncated]
+     fZ.definition = {
+       prefix: "fas",
+       iconName: QZ,
+       icon: [512, 512, aZ, sZ, GZ]
+     }, fZ.faTriangleExclamation = fZ.definition, fZ.prefix = "fas", fZ.iconName = QZ, fZ.width = 512, fZ.height = 512, fZ.ligatures = aZ, fZ.unicode = sZ, fZ.svgPathData = GZ, fZ.aliases = aZ
+   },
+   12434: (ZZ, fZ) => {
+     var QZ = "trophy",
+ ... (15 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L60` → after: `L2698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR2698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L2698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/224.js#L2698) · [Before (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/224.js#L60)

```diff
-     }, rt.d = rt.c
+     }, fZ.e = fZ.b
```

#### 12. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L62-L66` → after: `L2700-L2704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR2700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L2700-L2704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/224.js#L2700-L2704) · [Before (L62-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/224.js#L62-L66)

```diff
-   41721: (tt, rt) => {
-     var Bt = "club",
-       kt = [9827],
-       St = "f327",
-       Nt = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
+   12444: (ZZ, fZ) => {
+     var QZ = "up-from-bracket",
+       aZ = [],
+       sZ = "e590",
+       GZ = "M241 7c-9.4-9.4-24.6-9.4-33.9 0L63 151c-6.9 6.9-8.9 17.2-5.2 26.2S70.3 192 80 192l80 0 0 112c0 26.5 21.5 48 48 48l32 0c26.5 0 48-21.5 48-48l0-112 80 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2L241 7zM64 352c0-17.7-14.3-32-32-32S0 334.3 0 352l0 64c0 53 43 96 96 96l256 … [truncated]
```

#### 13. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L70-L71` → after: `L2708-L2720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR2708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L2708-L2720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/224.js#L2708-L2720) · [Before (L70-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/224.js#L70-L71)

```diff
-       icon: [512, 512, kt, St, Nt]
-     }, rt.g = rt.c
+       icon: [448, 512, aZ, sZ, GZ]
+     }, fZ.d = fZ.c
+   },
+   12453: (ZZ, fZ) => {
+     var QZ = "upload",
+       aZ = [],
+       sZ = "f093",
+       GZ = "M256 109.3L256 320c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-210.7-41.4 41.4c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l96-96c12.5-12.5 32.8-12.5 45.3 0l96 96c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L256 109.3zM224 400c44.2 0 80-35.8 80-80l80 0c35.3 0 64 28.7 64 64 … [truncated]
+     fZ.d = {
+       prefix: "fas",
+       iconName: QZ,
+       icon: [448, 512, aZ, sZ, GZ]
+     }, fZ.e = fZ.d
```

#### 14. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L73-L77` → after: `L2722-L2726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR2722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L2722-L2726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/224.js#L2722-L2726) · [Before (L73-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/224.js#L73-L77)

```diff
-   41730: (tt, rt) => {
-     var Bt = "diamond",
-       kt = [9830],
-       St = "f219",
-       Nt = "M17 215L215 17C225.9 6.1 240.6 0 256 0s30.1 6.1 41 17L495 215c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41L297 495c-10.9 10.9-25.6 17-41 17s-30.1-6.1-41-17L17 297C6.1 286.1 0 271.4 0 256s6.1-30.1 17-41z";
+   12458: (ZZ, fZ) => {
+     var QZ = "user",
+       aZ = [128100, 62144, 62470, "user-alt", "user-large"],
+       sZ = "f007",
+       GZ = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z";
```

#### 15. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L81` → after: `L2730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR2730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L2730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/224.js#L2730) · [Before (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/224.js#L81)

```diff
-       icon: [512, 512, kt, St, Nt]
+       icon: [448, 512, aZ, sZ, GZ]
```

#### 16. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L84-L88` → after: `L2733-L2737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR2733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L2733-L2737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/224.js#L2733-L2737) · [Before (L84-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/224.js#L84-L88)

```diff
-   11426: (tt, rt) => {
-     var Bt = "flag",
-       kt = [127988, 61725],
-       St = "f024",
-       Nt = "M64 32C64 14.3 49.7 0 32 0S0 14.3 0 32L0 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-121.6 62.7-18.8c41.9-12.6 87.1-8.7 126.2 10.9 42.7 21.4 92.5 24 137.2 7.2l37.1-13.9c12.5-4.7 20.8-16.6 20.8-30l0-247.7c0-23-24.2-38-44.8-27.7l-11.8 5.9c-44.9 22.5-97.8 22.5-142.8 0-36.4- … [truncated]
+   12466: (ZZ, fZ) => {
+     var QZ = "user-astronaut",
+       aZ = [],
+       sZ = "f4fb",
+       GZ = "M224 336c74.6 0 138.4-46.4 164-112l4 0c13.3 0 24-10.7 24-24l0-80c0-13.3-10.7-24-24-24l-4 0C362.4 30.4 298.6-16 224-16S85.6 30.4 60 96l-4 0c-13.3 0-24 10.7-24 24l0 80c0 13.3 10.7 24 24 24l4 0c25.6 65.6 89.4 112 164 112zM208 80l32 0c53 0 96 43 96 96s-43 96-96 96l-32 0c- … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L93` → after: `L2742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR2742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L2742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/224.js#L2742) · [Before (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/224.js#L93)

```diff
-     }, rt.g = rt.d
+     }, fZ.f = fZ.d
```
